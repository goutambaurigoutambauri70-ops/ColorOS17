import React, { useEffect, useRef, useState } from 'react';
import { Clipboard, Copy, Download, Pin, Trash2, Vibrate, Volume2 } from 'lucide-react';
import { BUILTIN_WALLPAPERS } from '../../data/defaults';
import { playTone, triggerHaptic } from '../../store/useStudioStore';
import { FontChoice, SoundProfile, StudioState } from '../../types/coloros';
import {
  ActionButton,
  CapabilityNote,
  PanelTitle,
  RangeSlider,
  SegmentedTabs,
  SettingRow,
  SurfacePanel,
  ToggleSwitch,
} from '../ui/Primitives';

interface Props {
  state: StudioState;
  update: <K extends keyof StudioState>(key: K, value: StudioState[K]) => void;
  notify: (msg: string) => void;
}

export function ScreenshotStudioModule({ state, notify }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [caption, setCaption] = useState('ColorOS 17 Studio · Alpha 24');
  const [framePad, setFramePad] = useState(48);
  const [showBorder, setShowBorder] = useState(true);

  const wallpaper =
    [...BUILTIN_WALLPAPERS, ...state.customWallpapers].find(
      (w) => w.id === state.selectedWallpaperId,
    ) || BUILTIN_WALLPAPERS[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 640;
    const h = 420;
    canvas.width = w;
    canvas.height = h;

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, state.darkMode ? '#0F172A' : '#E2E8F0');
    grad.addColorStop(1, state.accentColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Draw phone card mockup
    const cardW = 190;
    const cardH = h - framePad * 2 - 20;
    const x = (w - cardW) / 2;
    const y = framePad;

    ctx.fillStyle = '#0B0F17';
    ctx.beginPath();
    ctx.roundRect(x - 6, y - 6, cardW + 12, cardH + 12, 28);
    ctx.fill();

    if (showBorder) {
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, cardW, cardH, 22);
      ctx.clip();
      ctx.drawImage(img, x, y, cardW, cardH);
      ctx.restore();

      // Clock overlay inside screenshot
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 34px Plus Jakarta Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 10;
      ctx.fillText(timeStr, w / 2, y + 74);
      ctx.shadowBlur = 0;

      // Bottom caption
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.font = '500 13px DM Sans, sans-serif';
      ctx.fillText(caption, w / 2, h - 18);
    };
    img.src = wallpaper.url;
  }, [caption, framePad, showBorder, state.accentColor, state.darkMode, wallpaper.url]);

  const downloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `coloros17-mockup-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    notify('Downloaded composed PNG screenshot');
  };

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Screenshot Composer"
          description="Render a clean framed preview of your current theme and wallpaper directly to PNG via HTML5 Canvas."
          action={
            <ActionButton variant="primary" onClick={downloadPng}>
              <Download className="h-3.5 w-3.5" />
              Export PNG
            </ActionButton>
          }
        />
        <div className="mb-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
          <canvas ref={canvasRef} className="block h-auto w-full" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Footer caption
            </label>
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <RangeSlider
            label="Frame padding"
            value={framePad}
            min={24}
            max={64}
            unit="px"
            onChange={setFramePad}
          />
        </div>
        <SettingRow
          label="Show metallic bezel highlight"
          control={
            <ToggleSwitch label="Bezel highlight" checked={showBorder} onChange={setShowBorder} />
          }
        />
      </SurfacePanel>
    </div>
  );
}

export function ClipboardManagerModule({ state, update, notify }: Props) {
  const [text, setText] = useState('');

  const addClip = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return;
    const category = trimmed.startsWith('http')
      ? 'link'
      : /[{};().]|gradlew|com\./.test(trimmed)
        ? 'code'
        : 'text';
    update('clipboardHistory', [
      { id: `c-${Date.now()}`, text: trimmed, pinned: false, timestamp: 'Just now', category },
      ...state.clipboardHistory.slice(0, 29),
    ]);
    setText('');
    notify('Saved snippet to local clipboard history');
  };

  const readSystemClipboard = async () => {
    try {
      const content = await navigator.clipboard.readText();
      if (content) addClip(content);
      else notify('Clipboard is currently empty');
    } catch {
      notify('Clipboard read permission was declined by the browser');
    }
  };

  const copyItem = async (val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      notify('Copied to system clipboard');
    } catch {
      notify('Copy blocked by browser context');
    }
  };

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Local Clipboard Manager"
          description="Save, pin, copy, and organize text snippets stored offline in your browser."
          action={
            <ActionButton onClick={readSystemClipboard}>
              <Clipboard className="h-3.5 w-3.5" />
              Paste System
            </ActionButton>
          }
        />
        <div className="mb-4 flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add snippet or command..."
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <ActionButton variant="primary" onClick={() => addClip(text)}>
            Save
          </ActionButton>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {state.clipboardHistory
            .slice()
            .sort((a, b) => Number(b.pinned) - Number(a.pinned))
            .map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="truncate font-mono text-xs text-slate-900 dark:text-slate-100">
                    {item.text}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-400">
                    {item.category} · {item.timestamp} {item.pinned ? '· Pinned' : ''}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    aria-label="Pin snippet"
                    onClick={() =>
                      update(
                        'clipboardHistory',
                        state.clipboardHistory.map((c) =>
                          c.id === item.id ? { ...c, pinned: !c.pinned } : c,
                        ),
                      )
                    }
                    className={`rounded-lg p-2 ${
                      item.pinned
                        ? 'coloros-accent-text bg-slate-100 dark:bg-slate-800'
                        : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Pin className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Copy snippet"
                    onClick={() => copyItem(item.text)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Delete snippet"
                    onClick={() =>
                      update(
                        'clipboardHistory',
                        state.clipboardHistory.filter((c) => c.id !== item.id),
                      )
                    }
                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-rose-600 dark:hover:bg-slate-800"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
        </div>
      </SurfacePanel>
    </div>
  );
}

export function FontSoundModule({ state, update, notify }: Props) {
  const fonts: { value: FontChoice; label: string }[] = [
    { value: 'jakarta', label: 'Jakarta Sans' },
    { value: 'dm', label: 'DM Sans' },
    { value: 'mono', label: 'JetBrains Mono' },
  ];

  const sounds: { value: SoundProfile; label: string }[] = [
    { value: 'chime', label: 'Chime' },
    { value: 'glass', label: 'Glass' },
    { value: 'crisp', label: 'Crisp' },
    { value: 'zen', label: 'Zen' },
  ];

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Font Studio"
          description="Typography family and scaling reflected immediately across the device preview."
        />
        <SettingRow
          label="Preview typeface"
          control={
            <SegmentedTabs value={state.fontChoice} onChange={(v) => update('fontChoice', v)} options={fonts} />
          }
        />
        <RangeSlider
          label="Global text scale"
          value={Math.round(state.fontScale * 100)}
          min={85}
          max={120}
          unit="%"
          onChange={(v) => update('fontScale', v / 100)}
        />
      </SurfacePanel>

      <SurfacePanel>
        <PanelTitle
          title="Sound & Haptic Studio"
          description="Real Web Audio API tone synthesis and Vibration API feedback test."
        />
        <SettingRow
          label="Notification sound profile"
          control={
            <SegmentedTabs
              value={state.soundProfile}
              onChange={(v) => {
                update('soundProfile', v);
                playTone(v, state.soundVolume);
              }}
              options={sounds}
            />
          }
        />
        <RangeSlider
          label="Preview chime volume"
          value={state.soundVolume}
          min={10}
          max={100}
          unit="%"
          onChange={(v) => update('soundVolume', v)}
        />
        <SettingRow
          label="Haptic feedback enabled"
          control={
            <ToggleSwitch
              label="Haptic feedback"
              checked={state.hapticsEnabled}
              onChange={(v) => update('hapticsEnabled', v)}
            />
          }
        />
        <div className="flex flex-wrap gap-2 pt-3">
          <ActionButton
            variant="primary"
            onClick={() => {
              playTone(state.soundProfile, state.soundVolume);
              notify(`Played "${state.soundProfile}" sound tone`);
            }}
          >
            <Volume2 className="h-3.5 w-3.5" />
            Test Sound
          </ActionButton>
          <ActionButton
            onClick={() => {
              const ok = triggerHaptic([18, 30, 18], state.hapticsEnabled);
              notify(ok ? 'Triggered device haptic pattern' : 'Vibration API not supported on this device');
            }}
          >
            <Vibrate className="h-3.5 w-3.5" />
            Test Haptic
          </ActionButton>
        </div>
      </SurfacePanel>

      <CapabilityNote
        title="Browser audio note"
        detail="Haptic vibration runs on supported mobile browsers; desktop browsers silently skip navigator.vibrate()."
      />
    </div>
  );
}
