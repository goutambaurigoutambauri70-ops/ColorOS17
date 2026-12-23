import React, { useRef, useState } from 'react';
import { Download, Plus, Upload } from 'lucide-react';
import { ACCENT_PRESETS, BUILTIN_WALLPAPERS } from '../../data/defaults';
import { IconShape, StudioState, ThemePreset } from '../../types/coloros';
import {
  ActionButton,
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
  patch: (partial: Partial<StudioState>) => void;
  notify: (msg: string) => void;
}

export function PersonalizationModule({ state, update }: Props) {
  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Appearance & Accent Palette"
          description="Global light/dark mode and ColorOS accent color applied across the workspace and device preview."
        />
        <SettingRow
          label="Dark Mode"
          description="Switch full application and preview surfaces to OLED slate dark mode."
          control={
            <ToggleSwitch
              label="Dark mode"
              checked={state.darkMode}
              onChange={(v) => update('darkMode', v)}
            />
          }
        />
        <div className="pt-3">
          <div className="mb-2 text-sm font-medium text-slate-800 dark:text-slate-200">
            Accent color
          </div>
          <div className="flex flex-wrap gap-2">
            {ACCENT_PRESETS.map((preset) => {
              const active = state.accentColor.toLowerCase() === preset.value.toLowerCase();
              return (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => update('accentColor', preset.value)}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'border-slate-900 bg-slate-100 text-slate-900 dark:border-white dark:bg-slate-800 dark:text-white'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <span
                    className="h-4 w-4 rounded-full"
                    style={{ backgroundColor: preset.value }}
                  />
                  {preset.name}
                </button>
              );
            })}
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300">
              <input
                type="color"
                value={state.accentColor}
                onChange={(e) => update('accentColor', e.target.value)}
                className="h-4 w-4 cursor-pointer rounded border-0 bg-transparent p-0"
              />
              Custom
            </label>
          </div>
        </div>
      </SurfacePanel>

      <SurfacePanel>
        <PanelTitle
          title="Glassmorphism & Motion Physics"
          description="Control blur intensity, surface translucency, spring curves, and accessibility preferences."
        />
        <SettingRow
          label="Enable Glassmorphism blur"
          control={
            <ToggleSwitch
              label="Glassmorphism"
              checked={state.glassmorphism}
              onChange={(v) => update('glassmorphism', v)}
            />
          }
        />
        <RangeSlider
          label="Backdrop blur intensity"
          value={state.blurIntensity}
          min={0}
          max={32}
          unit="px"
          onChange={(v) => update('blurIntensity', v)}
        />
        <RangeSlider
          label="Glass surface opacity"
          value={Math.round(state.glassOpacity * 100)}
          min={35}
          max={95}
          unit="%"
          onChange={(v) => update('glassOpacity', v / 100)}
        />
        <SettingRow
          label="Fluid spring transitions"
          control={
            <ToggleSwitch
              label="Spring motion"
              checked={state.springMotion}
              onChange={(v) => update('springMotion', v)}
            />
          }
        />
        <SettingRow
          label="Reduced motion (Accessibility)"
          description="Disables parallax, ripples, and animated transitions."
          control={
            <ToggleSwitch
              label="Reduced motion"
              checked={state.reducedMotion}
              onChange={(v) => update('reducedMotion', v)}
            />
          }
        />
      </SurfacePanel>
    </div>
  );
}

export function ThemeStudioModule({ state, patch, update, notify }: Props) {
  const [name, setName] = useState('');

  const saveTheme = () => {
    if (!name.trim()) return;
    const newTheme: ThemePreset = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      subtitle: `${state.darkMode ? 'Dark' : 'Light'} · ${state.iconShape} · ${state.clockStyle} clock`,
      accent: state.accentColor,
      darkMode: state.darkMode,
      wallpaperId: state.selectedWallpaperId,
      iconShape: state.iconShape,
      clockStyle: state.clockStyle,
      edgeColor: state.edgeColor,
      glassOpacity: state.glassOpacity,
      author: 'Local Creator',
    };
    update('savedThemes', [newTheme, ...state.savedThemes]);
    update('activeThemeId', newTheme.id);
    setName('');
    notify(`Saved theme "${newTheme.name}"`);
  };

  const exportThemesJson = () => {
    const blob = new Blob([JSON.stringify(state.savedThemes, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'coloros17-themes.json';
    a.click();
    URL.revokeObjectURL(url);
    notify('Exported theme library JSON');
  };

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Save Current Configuration as Theme"
          description="Bundles accent color, dark/light mode, wallpaper, icon shape, clock style, and glass opacity."
        />
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="New theme name (e.g. Emerald Dusk)"
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <ActionButton variant="primary" onClick={saveTheme}>
            <Plus className="h-3.5 w-3.5" />
            Save Theme
          </ActionButton>
          <ActionButton onClick={exportThemesJson}>
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </ActionButton>
        </div>
      </SurfacePanel>

      <SurfacePanel>
        <PanelTitle title="Theme Library & Marketplace Preview" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {state.savedThemes.map((theme) => {
            const active = state.activeThemeId === theme.id;
            return (
              <div
                key={theme.id}
                className={`flex flex-col justify-between gap-3 rounded-xl border p-4 ${
                  active
                    ? 'coloros-accent-border bg-slate-50 dark:bg-slate-800/60'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {theme.name}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {theme.subtitle}
                    </div>
                    <div className="mt-1 text-[11px] text-slate-400">By {theme.author}</div>
                  </div>
                  <span
                    className="h-8 w-8 shrink-0 rounded-full border border-white/40"
                    style={{ backgroundColor: theme.accent }}
                  />
                </div>
                <div className="flex items-center justify-end gap-2">
                  <ActionButton
                    variant={active ? 'primary' : 'secondary'}
                    onClick={() => {
                      patch({
                        activeThemeId: theme.id,
                        accentColor: theme.accent,
                        darkMode: theme.darkMode,
                        selectedWallpaperId: theme.wallpaperId,
                        iconShape: theme.iconShape,
                        clockStyle: theme.clockStyle,
                        edgeColor: theme.edgeColor,
                        glassOpacity: theme.glassOpacity,
                      });
                      notify(`Applied theme "${theme.name}"`);
                    }}
                  >
                    {active ? 'Active' : 'Apply Theme'}
                  </ActionButton>
                </div>
              </div>
            );
          })}
        </div>
      </SurfacePanel>
    </div>
  );
}

export function IconStudioModule({ state, update, notify }: Props) {
  const shapes: { value: IconShape; label: string }[] = [
    { value: 'circle', label: 'Circle' },
    { value: 'squircle', label: 'Squircle' },
    { value: 'rounded', label: 'Rounded' },
    { value: 'teardrop', label: 'Teardrop' },
  ];

  const exportIconSpec = () => {
    const spec = {
      iconShape: state.iconShape,
      iconSizeDp: state.iconSize,
      adaptiveIcons: state.adaptiveIcons,
      showLabels: state.showIconLabels,
      accentTint: state.accentColor,
    };
    const blob = new Blob([JSON.stringify(spec, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'coloros17-icon-pack.json';
    a.click();
    URL.revokeObjectURL(url);
    notify('Exported icon pack manifest JSON');
  };

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Icon Geometry & Masking"
          description="Customize icon silhouette, scale, adaptive tinting, and label visibility."
          action={
            <ActionButton onClick={exportIconSpec}>
              <Download className="h-3.5 w-3.5" />
              Export Spec
            </ActionButton>
          }
        />
        <SettingRow
          label="Icon shape mask"
          control={
            <SegmentedTabs
              value={state.iconShape}
              onChange={(v) => update('iconShape', v)}
              options={shapes}
            />
          }
        />
        <RangeSlider
          label="Icon size"
          value={state.iconSize}
          min={36}
          max={60}
          unit="dp"
          onChange={(v) => update('iconSize', v)}
        />
        <SettingRow
          label="Adaptive monochrome tint"
          description="Applies accent color uniformly across supported adaptive icons."
          control={
            <ToggleSwitch
              label="Adaptive tint"
              checked={state.adaptiveIcons}
              onChange={(v) => update('adaptiveIcons', v)}
            />
          }
        />
        <SettingRow
          label="Preview icons"
          control={
            <div className="flex items-center gap-2">
              {state.apps.slice(0, 4).map((app) => (
                <div
                  key={app.id}
                  className={`flex h-10 w-10 items-center justify-center text-xs font-bold text-white ${
                    state.iconShape === 'circle'
                      ? 'rounded-full'
                      : state.iconShape === 'squircle'
                        ? 'rounded-[30%]'
                        : state.iconShape === 'rounded'
                          ? 'rounded-xl'
                          : 'rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-md'
                  }`}
                  style={{ backgroundColor: state.adaptiveIcons ? state.accentColor : app.color }}
                >
                  {app.symbol}
                </div>
              ))}
            </div>
          }
        />
      </SurfacePanel>
    </div>
  );
}

export function WidgetStudioModule({ state, update }: Props) {
  const toggleWidget = (id: string) => {
    update(
      'widgets',
      state.widgets.map((w) => (w.id === id ? { ...w, enabled: !w.enabled } : w)),
    );
  };

  const setOpacity = (id: string, val: number) => {
    update(
      'widgets',
      state.widgets.map((w) => (w.id === id ? { ...w, tintOpacity: val } : w)),
    );
  };

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Home Screen Widgets"
          description="Enable up to two live preview cards rendered directly on the simulated Home Screen."
        />
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {state.widgets.map((w) => (
            <div key={w.id} className="space-y-2 py-3.5 first:pt-0 last:pb-0">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {w.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Size {w.size} · Kind: {w.kind}
                  </div>
                </div>
                <ToggleSwitch
                  label={`Toggle ${w.title}`}
                  checked={w.enabled}
                  onChange={() => toggleWidget(w.id)}
                />
              </div>
              {w.enabled && (
                <RangeSlider
                  label="Card translucency"
                  value={Math.round(w.tintOpacity * 100)}
                  min={25}
                  max={95}
                  unit="%"
                  onChange={(v) => setOpacity(w.id, v / 100)}
                />
              )}
            </div>
          ))}
        </div>
      </SurfacePanel>
    </div>
  );
}

export function WallpaperStudioModule({ state, update, notify }: Props) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const allWallpapers = [...BUILTIN_WALLPAPERS, ...state.customWallpapers];

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const newWall = {
        id: `custom-${Date.now()}`,
        name: file.name.replace(/\.[^.]+$/, ''),
        category: 'Custom' as const,
        url: reader.result,
        depthReady: true,
        palette: [state.accentColor, '#334155', '#E2E8F0'],
        description: 'Imported locally via file picker.',
      };
      update('customWallpapers', [newWall, ...state.customWallpapers]);
      update('selectedWallpaperId', newWall.id);
      notify(`Imported wallpaper "${newWall.name}"`);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Wallpaper Collection & Import"
          description="Select built-in ColorOS-inspired wallpapers or import your own image locally."
          action={
            <>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={handleImport}
                className="hidden"
              />
              <ActionButton variant="primary" onClick={() => fileRef.current?.click()}>
                <Upload className="h-3.5 w-3.5" />
                Import Image
              </ActionButton>
            </>
          }
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {allWallpapers.map((w) => {
            const active = state.selectedWallpaperId === w.id;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  update('selectedWallpaperId', w.id);
                  notify(`Applied "${w.name}"`);
                }}
                className={`group overflow-hidden rounded-2xl border text-left transition-all ${
                  active
                    ? 'coloros-accent-border ring-2 ring-[var(--coloros-accent)]/30'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="relative aspect-[9/14] w-full overflow-hidden bg-slate-900">
                  <img
                    src={w.url}
                    alt={w.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-2.5 text-white">
                    <div className="truncate text-xs font-semibold">{w.name}</div>
                    <div className="text-[10px] text-white/75">{w.category}</div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </SurfacePanel>

      <SurfacePanel>
        <PanelTitle
          title="Depth Effect & 3D Parallax"
          description="Move your cursor over the live device preview to test gyroscopic depth offset."
        />
        <SettingRow
          label="Enable 3D depth parallax"
          control={
            <ToggleSwitch
              label="Depth parallax"
              checked={state.depthEffect}
              onChange={(v) => update('depthEffect', v)}
            />
          }
        />
        <RangeSlider
          label="Parallax travel distance"
          value={state.parallaxStrength}
          min={0}
          max={24}
          unit="px"
          onChange={(v) => update('parallaxStrength', v)}
        />
      </SurfacePanel>
    </div>
  );
}
