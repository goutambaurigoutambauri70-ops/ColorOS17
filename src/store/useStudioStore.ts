import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_STATE } from '../data/defaults';
import { SoundProfile, StudioState } from '../types/coloros';

const STORAGE_KEY = 'coloros17_alpha24_studio_v1';

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const r = parseInt(full.slice(0, 2), 16) || 15;
  const g = parseInt(full.slice(2, 4), 16) || 157;
  const b = parseInt(full.slice(4, 6), 16) || 120;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function playTone(profile: SoundProfile, volumePercent: number): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    const vol = Math.max(0.02, Math.min(0.35, (volumePercent / 100) * 0.25));

    const freqMap: Record<SoundProfile, [number, number, OscillatorType]> = {
      chime: [523.25, 783.99, 'sine'],
      glass: [880, 1174.66, 'triangle'],
      crisp: [440, 659.25, 'square'],
      zen: [329.63, 392.0, 'sine'],
    };
    const [f1, f2, type] = freqMap[profile];
    osc.type = type;
    osc.frequency.setValueAtTime(f1, now);
    osc.frequency.exponentialRampToValueAtTime(f2, now + 0.14);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);
  } catch {
    // Ignore audio context restriction errors
  }
}

export function triggerHaptic(pattern: number | number[] = 18, enabled = true): boolean {
  if (!enabled || typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') {
    return false;
  }
  try {
    return navigator.vibrate(pattern);
  } catch {
    return false;
  }
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function sha256Hex(text: string): Promise<string> {
  const buf = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function deriveAesKey(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(passphrase),
    'PBKDF2',
    false,
    ['deriveKey'],
  );
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt as unknown as BufferSource,
      iterations: 100000,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
}

export async function encryptBackupPayload(
  state: StudioState,
  passphrase: string,
): Promise<{ format: string; version: number; algorithm: string; salt: string; iv: string; ciphertext: string; sha256: string; exportedAt: string }> {
  const plaintext = JSON.stringify(state);
  const sha256 = await sha256Hex(plaintext);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(passphrase, salt);
  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: iv as unknown as BufferSource },
    key,
    new TextEncoder().encode(plaintext),
  );
  return {
    format: 'coloros17-alpha24-backup',
    version: 24,
    algorithm: 'AES-256-GCM / PBKDF2-SHA256',
    salt: bytesToBase64(salt),
    iv: bytesToBase64(iv),
    ciphertext: bytesToBase64(new Uint8Array(encrypted)),
    sha256,
    exportedAt: new Date().toISOString(),
  };
}

export async function decryptBackupPayload(
  payload: { salt: string; iv: string; ciphertext: string; sha256?: string },
  passphrase: string,
): Promise<StudioState> {
  const salt = base64ToBytes(payload.salt);
  const iv = base64ToBytes(payload.iv);
  const ciphertext = base64ToBytes(payload.ciphertext);
  const key = await deriveAesKey(passphrase, salt);
  const decrypted = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: iv as unknown as BufferSource },
    key,
    ciphertext as unknown as BufferSource,
  );
  const text = new TextDecoder().decode(decrypted);
  if (payload.sha256) {
    const computed = await sha256Hex(text);
    if (computed !== payload.sha256) {
      throw new Error('Backup integrity check (SHA-256) failed.');
    }
  }
  return { ...DEFAULT_STATE, ...(JSON.parse(text) as Partial<StudioState>) };
}

export function useStudioStore() {
  const [state, setState] = useState<StudioState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE;
      const parsed = JSON.parse(raw) as Partial<StudioState>;
      return { ...DEFAULT_STATE, ...parsed };
    } catch {
      return DEFAULT_STATE;
    }
  });

  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage quota fallback
    }
  }, [state]);

  // Sync theme, accent, reduced motion & font scale to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    if (state.reducedMotion || state.lowEndMode) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }
    root.style.setProperty('--coloros-accent', state.accentColor);
    root.style.setProperty('--coloros-accent-soft', hexToRgba(state.accentColor, 0.14));
    root.style.setProperty('--coloros-font-scale', String(state.fontScale));
  }, [state.darkMode, state.accentColor, state.reducedMotion, state.lowEndMode, state.fontScale]);

  const update = useCallback(<K extends keyof StudioState>(key: K, value: StudioState[K]) => {
    setState((prev) => ({ ...prev, [key]: value }));
  }, []);

  const patch = useCallback((partial: Partial<StudioState>) => {
    setState((prev) => ({ ...prev, ...partial }));
  }, []);

  const logAccess = useCallback((event: string, module: string, result: 'Allowed' | 'Blocked' | 'Prompted' = 'Allowed') => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    setState((prev) => ({
      ...prev,
      accessLogs: [
        { id: `log-${Date.now()}`, event, module, timestamp: `Today, ${hh}:${mm}`, result },
        ...prev.accessLogs.slice(0, 19),
      ],
    }));
  }, []);

  const resetAll = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
    notify('All studio preferences reset to Alpha 24 defaults');
  }, [notify]);

  return { state, setState, update, patch, logAccess, resetAll, toast, notify };
}
