import React, { useEffect, useState } from 'react';
import { Download, Lock, Mic, Play, Plus, Search, ShieldCheck, Unlock, Upload } from 'lucide-react';
import { ALPHA_MATRIX, MODULE_LIST, OEM_NOTES } from '../../data/defaults';
import { decryptBackupPayload, encryptBackupPayload } from '../../store/useStudioStore';
import { DeviceFormFactor, ModuleId, OemProfile, StudioState, UserProfile } from '../../types/coloros';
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
  setState: React.Dispatch<React.SetStateAction<StudioState>>;
  update: <K extends keyof StudioState>(key: K, value: StudioState[K]) => void;
  patch: (partial: Partial<StudioState>) => void;
  navigate: (id: ModuleId) => void;
  logAccess: (event: string, module: string, result?: 'Allowed' | 'Blocked' | 'Prompted') => void;
  notify: (msg: string) => void;
  resetAll: () => void;
}

export function SmartAssistantModule({ state, patch, navigate, notify }: Props) {
  const [query, setQuery] = useState('');
  const [listening, setListening] = useState(false);

  const matchedModules = MODULE_LIST.filter(
    (m) =>
      m.title.toLowerCase().includes(query.toLowerCase()) ||
      m.description.toLowerCase().includes(query.toLowerCase()) ||
      m.alphaTag.toLowerCase().includes(query.toLowerCase()),
  ).slice(0, 6);

  const startVoice = () => {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => { lang: string; onresult: (e: { results: { transcript: string }[][] }) => void; onend: () => void; start: () => void } }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => { lang: string; onresult: (e: { results: { transcript: string }[][] }) => void; onend: () => void; start: () => void } }).webkitSpeechRecognition;
    if (!SpeechRec) {
      notify('Voice recognition is unavailable in this browser.');
      return;
    }
    try {
      const rec = new SpeechRec();
      rec.lang = 'en-US';
      setListening(true);
      rec.onresult = (e) => {
        const transcript = e.results?.[0]?.[0]?.transcript || '';
        setQuery(transcript);
      };
      rec.onend = () => setListening(false);
      rec.start();
    } catch {
      setListening(false);
    }
  };

  const runAction = (cmd: string) => {
    if (cmd === 'theme:obsidian-night') {
      patch({
        activeThemeId: 'obsidian-night',
        darkMode: true,
        accentColor: '#10B981',
        selectedWallpaperId: 'obsidian-wave',
        clockStyle: 'stacked',
      });
      notify('Executed: Switched to Obsidian OLED');
    } else if (cmd === 'preview:controlcenter') {
      patch({ activePreviewScreen: 'controlcenter' });
      notify('Executed: Opened Control Center preview');
    } else if (cmd === 'perf:low-end') {
      patch({ lowEndMode: true, frameRateCap: 60, glassmorphism: false });
      notify('Executed: Low-End Saver enabled');
    }
  };

  const totalMinutes = state.apps.reduce((sum, a) => sum + a.usageMinutes, 0);

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Smart Search & Voice Command"
          description="Instant offline search across all 25 modules, Alpha specs, and quick studio actions."
        />
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search modules, Alpha 14, backup, island..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <ActionButton variant={listening ? 'primary' : 'secondary'} onClick={startVoice}>
            <Mic className="h-3.5 w-3.5" />
            {listening ? 'Listening' : 'Voice'}
          </ActionButton>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {matchedModules.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => navigate(m.id)}
              className="rounded-xl border border-slate-200 p-3 text-left hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
            >
              <div className="text-xs text-slate-400">{m.alphaTag}</div>
              <div className="text-sm font-medium text-slate-900 dark:text-slate-100">{m.title}</div>
            </button>
          ))}
        </div>
      </SurfacePanel>

      <SurfacePanel>
        <PanelTitle title="Custom Quick Actions & Wallpaper Suggestions" />
        <div className="flex flex-wrap gap-2">
          {state.customActions.map((act) => (
            <ActionButton key={act.id} onClick={() => runAction(act.command)}>
              {act.label}
            </ActionButton>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: 'Focus Day', wall: 'alpine-mist', accent: '#2563EB' },
            { label: 'OLED Night', wall: 'obsidian-wave', accent: '#0F9D78' },
            { label: 'Warm Studio', wall: 'amber-dune', accent: '#D97706' },
            { label: 'Fluid Calm', wall: 'silk-horizon', accent: '#0D9488' },
          ].map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => {
                patch({ selectedWallpaperId: s.wall, accentColor: s.accent });
                notify(`Applied suggestion: ${s.label}`);
              }}
              className="rounded-xl border border-slate-200 p-3 text-left text-xs font-medium hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
            >
              <div className="h-2 w-8 rounded-full" style={{ backgroundColor: s.accent }} />
              <div className="mt-2 text-slate-900 dark:text-slate-100">{s.label}</div>
            </button>
          ))}
        </div>
      </SurfacePanel>

      <SurfacePanel>
        <PanelTitle
          title="App Usage Snapshot"
          description={`Estimated daily total: ${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m (preview records)`}
        />
        <div className="space-y-2.5">
          {[...state.apps]
            .sort((a, b) => b.usageMinutes - a.usageMinutes)
            .slice(0, 5)
            .map((a) => (
              <div key={a.id} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-800 dark:text-slate-200">{a.name}</span>
                  <span className="text-slate-500 tabular-nums">{a.usageMinutes} min</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(100, (a.usageMinutes / 100) * 100)}%`,
                      backgroundColor: state.accentColor,
                    }}
                  />
                </div>
              </div>
            ))}
        </div>
      </SurfacePanel>
    </div>
  );
}

export function AutomationModule({ state, update, notify }: Props) {
  const [name, setName] = useState('');
  const [trigger, setTrigger] = useState('');
  const [action, setAction] = useState('');

  const addRule = () => {
    if (!name.trim() || !trigger.trim() || !action.trim()) return;
    update('automationRules', [
      {
        id: `auto-${Date.now()}`,
        name: name.trim(),
        trigger: trigger.trim(),
        action: action.trim(),
        enabled: true,
        runCount: 0,
      },
      ...state.automationRules,
    ]);
    setName('');
    setTrigger('');
    setAction('');
    notify('Added automation rule');
  };

  const runRuleNow = (id: string) => {
    update(
      'automationRules',
      state.automationRules.map((r) =>
        r.id === id ? { ...r, runCount: r.runCount + 1, lastRun: 'Just now' } : r,
      ),
    );
    notify('Simulated automation rule run');
  };

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Create Automation Rule"
          description="Mapped to Android WorkManager periodic/constraint tasks in the exported Kotlin project."
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Rule name"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <input
            type="text"
            value={trigger}
            onChange={(e) => setTrigger(e.target.value)}
            placeholder="Trigger (e.g. 22:00 daily)"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <input
            type="text"
            value={action}
            onChange={(e) => setAction(e.target.value)}
            placeholder="Action (e.g. Enable DND)"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
        <div className="mt-3">
          <ActionButton variant="primary" onClick={addRule}>
            <Plus className="h-3.5 w-3.5" />
            Add Rule
          </ActionButton>
        </div>
      </SurfacePanel>

      <SurfacePanel>
        <PanelTitle title="Configured Rules" />
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {state.automationRules.map((rule) => (
            <div key={rule.id} className="flex flex-wrap items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
              <div className="min-w-0">
                <div className="text-sm font-medium text-slate-900 dark:text-slate-100">{rule.name}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  When {rule.trigger} → {rule.action}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-400 tabular-nums">
                  {rule.runCount} runs {rule.lastRun ? `· Last: ${rule.lastRun}` : ''}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ActionButton onClick={() => runRuleNow(rule.id)}>
                  <Play className="h-3 w-3" />
                  Run
                </ActionButton>
                <ToggleSwitch
                  label={`Toggle ${rule.name}`}
                  checked={rule.enabled}
                  onChange={(v) =>
                    update(
                      'automationRules',
                      state.automationRules.map((r) => (r.id === rule.id ? { ...r, enabled: v } : r)),
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </SurfacePanel>
    </div>
  );
}

export function SecurityPrivacyModule({ state, update, logAccess, notify }: Props) {
  const [pinEntry, setPinEntry] = useState('');
  const [newNote, setNewNote] = useState('');

  const unlockFolder = () => {
    if (pinEntry === state.appLockPin) {
      update('privateFolderUnlocked', true);
      setPinEntry('');
      logAccess('Private folder unlocked via PIN', 'Security & Privacy', 'Allowed');
      notify('Private Folder unlocked');
    } else {
      logAccess('Invalid PIN entered for Private Folder', 'Security & Privacy', 'Blocked');
      notify('Incorrect PIN (default demo PIN is 2417)');
    }
  };

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="App Lock & Private Folder"
          description="Default local PIN is 2417. Mapped to Android BiometricPrompt + EncryptedSharedPreferences in Kotlin."
        />
        <SettingRow
          label="Enable App Lock"
          control={
            <ToggleSwitch
              label="App Lock"
              checked={state.appLockEnabled}
              onChange={(v) => update('appLockEnabled', v)}
            />
          }
        />
        <div className="pt-3">
          {!state.privateFolderUnlocked ? (
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="password"
                maxLength={8}
                value={pinEntry}
                onChange={(e) => setPinEntry(e.target.value)}
                placeholder="Enter PIN (2417)"
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              <ActionButton variant="primary" onClick={unlockFolder}>
                <Unlock className="h-3.5 w-3.5" />
                Unlock Folder
              </ActionButton>
            </div>
          ) : (
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Unlocked Private Notes
                </span>
                <ActionButton
                  onClick={() => {
                    update('privateFolderUnlocked', false);
                    logAccess('Private folder locked manually', 'Security & Privacy', 'Allowed');
                  }}
                >
                  <Lock className="h-3.5 w-3.5" />
                  Lock
                </ActionButton>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {state.privateNotes.map((note, idx) => (
                  <li key={idx} className="rounded-lg bg-white p-2 dark:bg-slate-800">
                    {note}
                  </li>
                ))}
              </ul>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add private note..."
                  className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs focus:outline-none dark:border-slate-700 dark:bg-slate-950"
                />
                <ActionButton
                  onClick={() => {
                    if (!newNote.trim()) return;
                    update('privateNotes', [...state.privateNotes, newNote.trim()]);
                    setNewNote('');
                  }}
                >
                  Add
                </ActionButton>
              </div>
            </div>
          )}
        </div>
      </SurfacePanel>

      <SurfacePanel>
        <PanelTitle title="Permission Dashboard" description="Explicit purpose disclosure with zero hidden permissions." />
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {state.permissions.map((perm) => (
            <div key={perm.id} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
              <div className="min-w-0">
                <div className="text-sm font-medium text-slate-900 dark:text-slate-100">{perm.name}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{perm.purpose}</div>
                <div className="mt-0.5 font-mono text-[11px] text-slate-400">{perm.androidApi}</div>
              </div>
              <ToggleSwitch
                label={perm.name}
                checked={perm.granted}
                onChange={(v) => {
                  update(
                    'permissions',
                    state.permissions.map((p) => (p.id === perm.id ? { ...p, granted: v } : p)),
                  );
                  logAccess(`${perm.name} ${v ? 'granted' : 'revoked'}`, 'Permission Dashboard', v ? 'Allowed' : 'Blocked');
                }}
              />
            </div>
          ))}
        </div>
      </SurfacePanel>

      <SurfacePanel>
        <PanelTitle title="Recent Access History" />
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {state.accessLogs.slice(0, 6).map((log) => (
            <div key={log.id} className="flex items-center justify-between gap-4 py-2.5 text-xs">
              <div>
                <div className="font-medium text-slate-800 dark:text-slate-200">{log.event}</div>
                <div className="text-slate-400">
                  {log.module} · {log.timestamp}
                </div>
              </div>
              <span
                className={
                  log.result === 'Blocked'
                    ? 'text-rose-600 dark:text-rose-400'
                    : log.result === 'Prompted'
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-emerald-600 dark:text-emerald-400'
                }
              >
                {log.result}
              </span>
            </div>
          ))}
        </div>
      </SurfacePanel>
    </div>
  );
}

export function PerformanceModule({ state, update, patch, notify }: Props) {
  const [batteryLevel, setBatteryLevel] = useState<string>('Unavailable');
  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4;
  const deviceMem =
    typeof navigator !== 'undefined' && 'deviceMemory' in navigator
      ? `${(navigator as unknown as { deviceMemory: number }).deviceMemory} GB`
      : 'Browser managed';

  useEffect(() => {
    const nav = navigator as unknown as { getBattery?: () => Promise<{ level: number; charging: boolean }> };
    if (typeof nav.getBattery === 'function') {
      nav
        .getBattery()
        .then((b) => setBatteryLevel(`${Math.round(b.level * 100)}%${b.charging ? ' · Charging' : ''}`))
        .catch(() => setBatteryLevel('Restricted by browser'));
    }
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: 'Logical CPU cores', value: String(cores) },
          { label: 'Reported memory', value: deviceMem },
          { label: 'Host battery', value: batteryLevel },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#131A26]"
          >
            <div className="text-xs text-slate-500 dark:text-slate-400">{item.label}</div>
            <div className="mt-1 font-display text-xl font-bold text-slate-900 tabular-nums dark:text-white">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <SurfacePanel>
        <PanelTitle
          title="Performance & Stability Engine"
          description="Tune rendering overhead for flagship displays or low-RAM Android devices."
        />
        <SettingRow
          label="Low-End Device Mode"
          description="Disables blur, parallax, and heavy transitions to minimize memory pressure."
          control={
            <ToggleSwitch
              label="Low-end mode"
              checked={state.lowEndMode}
              onChange={(v) => {
                patch({
                  lowEndMode: v,
                  ...(v ? { glassmorphism: false, depthEffect: false, frameRateCap: 60 } : {}),
                });
                notify(v ? 'Low-End Device Mode enabled' : 'Standard visual fidelity restored');
              }}
            />
          }
        />
        <SettingRow
          label="Target frame rate cap"
          control={
            <SegmentedTabs
              value={String(state.frameRateCap)}
              onChange={(v) => update('frameRateCap', Number(v) as 60 | 90 | 120)}
              options={[
                { value: '60', label: '60 Hz' },
                { value: '90', label: '90 Hz' },
                { value: '120', label: '120 Hz' },
              ]}
            />
          }
        />
        <SettingRow
          label="Stability crash guard"
          description="Wraps feature modules in safe error boundaries and OEM intent fallbacks."
          control={
            <ToggleSwitch
              label="Stability guard"
              checked={state.stabilityGuard}
              onChange={(v) => update('stabilityGuard', v)}
            />
          }
        />
        <RangeSlider
          label="Simulated RAM ceiling"
          value={state.ramLimitMb}
          min={2048}
          max={16384}
          step={512}
          unit=" MB"
          onChange={(v) => update('ramLimitMb', v)}
        />
      </SurfacePanel>
    </div>
  );
}

export function BackupRestoreModule({ state, setState, logAccess, notify }: Props) {
  const [passphrase, setPassphrase] = useState('coloros17-alpha24');
  const [lastHash, setLastHash] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const exportEncrypted = async () => {
    if (passphrase.length < 6) {
      setStatusMsg('Passphrase must be at least 6 characters.');
      return;
    }
    try {
      const payload = await encryptBackupPayload(state, passphrase);
      setLastHash(payload.sha256);
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `coloros17-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setStatusMsg('Encrypted backup downloaded and SHA-256 checksum recorded.');
      logAccess('Encrypted AES-256-GCM backup exported', 'Backup & Restore', 'Allowed');
      notify('Exported encrypted backup archive');
    } catch {
      setStatusMsg('Encryption failed in this browser context.');
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const raw = await file.text();
      const parsed = JSON.parse(raw);
      const restored = await decryptBackupPayload(parsed, passphrase);
      setState(restored);
      setStatusMsg('Backup decrypted, SHA-256 verified, and restored.');
      logAccess('Encrypted backup restored & verified', 'Backup & Restore', 'Allowed');
      notify('Restored configuration from backup');
    } catch {
      setStatusMsg('Restore failed: check passphrase or file integrity.');
      logAccess('Backup restore failed verification', 'Backup & Restore', 'Blocked');
    }
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="AES-256-GCM Encrypted Backup & Restore"
          description="Uses the real Web Crypto API with PBKDF2-SHA256 key derivation and SHA-256 integrity verification."
        />
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Backup encryption passphrase
            </label>
            <input
              type="password"
              value={passphrase}
              onChange={(e) => setPassphrase(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <ActionButton variant="primary" onClick={exportEncrypted}>
              <Download className="h-3.5 w-3.5" />
              Export Encrypted Backup
            </ActionButton>
            <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
              <Upload className="h-3.5 w-3.5" />
              Import Backup
              <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
            </label>
          </div>

          {statusMsg && (
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <ShieldCheck className="h-4 w-4 shrink-0 coloros-accent-text" />
              <span>{statusMsg}</span>
            </div>
          )}

          {lastHash && (
            <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
              <div className="text-[11px] font-medium text-slate-500">SHA-256 Integrity Digest</div>
              <div className="mt-1 break-all font-mono text-[11px] text-slate-700 dark:text-slate-300">
                {lastHash}
              </div>
            </div>
          )}
        </div>
      </SurfacePanel>
    </div>
  );
}

export function AdvancedSettingsModule({ state, update, resetAll }: Props) {
  const oems: OemProfile[] = ['OPPO', 'Realme', 'Samsung', 'Xiaomi', 'Vivo', 'Standard Android'];
  const forms: { value: DeviceFormFactor; label: string }[] = [
    { value: 'phone', label: 'Phone' },
    { value: 'foldable', label: 'Foldable' },
    { value: 'tablet', label: 'Tablet' },
  ];
  const profiles: { value: UserProfile; label: string }[] = [
    { value: 'Personal', label: 'Personal' },
    { value: 'Work', label: 'Work' },
    { value: 'Minimal', label: 'Minimal' },
  ];

  const oemNote = OEM_NOTES[state.oemProfile];

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Multi-OEM Compatibility & Form Factor"
          description="Target Android 7.0 (API 24) through Android 17 with version-aware API guards."
        />
        <SettingRow
          label="Preview form factor"
          control={
            <SegmentedTabs
              value={state.deviceFormFactor}
              onChange={(v) => update('deviceFormFactor', v)}
              options={forms}
            />
          }
        />
        <SettingRow
          label="Multi-profile mode"
          control={
            <SegmentedTabs
              value={state.activeProfile}
              onChange={(v) => update('activeProfile', v)}
              options={profiles}
            />
          }
        />
        <div className="pt-3">
          <div className="mb-2 text-sm font-medium text-slate-800 dark:text-slate-200">
            OEM adaptation profile
          </div>
          <div className="flex flex-wrap gap-2">
            {oems.map((oem) => (
              <button
                key={oem}
                type="button"
                onClick={() => update('oemProfile', oem)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-medium ${
                  state.oemProfile === oem
                    ? 'coloros-accent-bg border-transparent text-white'
                    : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                {oem}
              </button>
            ))}
          </div>
          <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-900/70 dark:text-slate-300">
            <div className="font-semibold text-slate-900 dark:text-white">
              {state.oemProfile} · {oemNote.os}
            </div>
            <div className="mt-1">{oemNote.quirks}</div>
            <div className="mt-1 text-slate-500 dark:text-slate-400">
              Path: {oemNote.settingsHint}
            </div>
          </div>
        </div>
      </SurfacePanel>

      <SurfacePanel>
        <PanelTitle
          title="Alpha 01–24 Feature Traceability Matrix"
          description="Every milestone mapped to the active interactive studio and exported Android Studio Kotlin source."
        />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-2 pr-3 font-medium">Alpha</th>
                <th className="py-2 pr-3 font-medium">Milestone</th>
                <th className="py-2 pr-3 font-medium">Capabilities</th>
                <th className="py-2 font-medium text-right">Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {ALPHA_MATRIX.map((row) => (
                <tr key={row.alpha}>
                  <td className="py-2.5 pr-3 font-mono text-slate-700 tabular-nums dark:text-slate-300 whitespace-nowrap">
                    {row.alpha}
                  </td>
                  <td className="py-2.5 pr-3 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                    {row.title}
                  </td>
                  <td className="py-2.5 pr-3 text-slate-500 dark:text-slate-400">{row.features}</td>
                  <td className="py-2.5 text-right whitespace-nowrap text-slate-600 dark:text-slate-300">
                    {row.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SurfacePanel>

      <SurfacePanel>
        <PanelTitle
          title="Reset Studio State"
          description="Clears all local preferences, custom themes, and clipboard items stored in this browser."
        />
        <ActionButton variant="danger" onClick={resetAll}>
          Reset All Defaults
        </ActionButton>
      </SurfacePanel>
    </div>
  );
}
