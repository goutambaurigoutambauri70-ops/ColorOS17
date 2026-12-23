import React, { useState } from 'react';
import { ArrowRight, Code2, Lock, Search } from 'lucide-react';
import { ALPHA_MATRIX, BUILTIN_THEMES, MODULE_LIST } from '../../data/defaults';
import { ModuleId, StudioState } from '../../types/coloros';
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
  patch: (partial: Partial<StudioState>) => void;
  navigate: (id: ModuleId) => void;
  notify: (msg: string) => void;
}

export function HomeDashboardModule({ state, patch, navigate, notify }: Props) {
  const activeWidgets = state.widgets.filter((w) => w.enabled).length;
  const enabledRules = state.automationRules.filter((r) => r.enabled).length;
  const unreadNotifs = state.notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: 'Integrated modules', value: '25 / 25', note: 'Alpha 01–24 covered' },
          { label: 'Active widgets', value: String(activeWidgets), note: 'Home Screen layout' },
          { label: 'Unread alerts', value: String(unreadNotifs), note: 'Notification Center' },
          { label: 'Automation rules', value: String(enabledRules), note: 'Active triggers' },
        ].map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#131A26]"
          >
            <div className="text-xs text-slate-500 dark:text-slate-400">{metric.label}</div>
            <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
              {metric.value}
            </div>
            <div className="mt-1 text-xs text-slate-400 dark:text-slate-500">{metric.note}</div>
          </div>
        ))}
      </div>

      <SurfacePanel>
        <PanelTitle
          title="Quick Theme Switcher"
          description="Apply a cohesive ColorOS 17 look across the live device preview and every studio module."
          action={
            <ActionButton variant="secondary" onClick={() => navigate('themes')}>
              Open Theme Studio
            </ActionButton>
          }
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {BUILTIN_THEMES.map((theme) => {
            const active = state.activeThemeId === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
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
                  notify(`Applied "${theme.name}" theme`);
                }}
                className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                  active
                    ? 'coloros-accent-border bg-slate-50 dark:bg-slate-800/70'
                    : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {theme.name}
                  </div>
                  <div className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                    {theme.subtitle}
                  </div>
                </div>
                <span
                  className="h-7 w-7 shrink-0 rounded-full border border-white/40"
                  style={{ backgroundColor: theme.accent }}
                />
              </button>
            );
          })}
        </div>
      </SurfacePanel>

      <SurfacePanel>
        <PanelTitle
          title="Native Android Studio Project"
          description="This web suite pairs all 25 interactive previews with a complete, downloadable Kotlin + Jetpack Compose + Gradle project."
          action={
            <ActionButton variant="primary" onClick={() => navigate('androidsource')}>
              <Code2 className="h-3.5 w-3.5" />
              Browse Source
            </ActionButton>
          }
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {MODULE_LIST.filter((m) =>
            ['lockscreen', 'dynamicisland', 'security', 'wallpapers', 'controlcenter', 'backup'].includes(m.id),
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => navigate(m.id)}
              className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-left transition-colors hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
            >
              <div className="min-w-0">
                <div className="text-xs text-slate-400">{m.alphaTag}</div>
                <div className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                  {m.shortTitle}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
            </button>
          ))}
        </div>
      </SurfacePanel>

      <CapabilityNote
        title="Build environment transparency"
        detail={`This live browser studio runs all ${ALPHA_MATRIX.length} Alpha milestones offline using localStorage, Web Crypto, Canvas, and Web Audio. Android SDK/Gradle are not installed in this cloud web container, so APK/AAB compilation must be run locally in Android Studio after exporting the ZIP.`}
      />
    </div>
  );
}

export function LauncherModule({ state, update }: Props) {
  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Home Screen Grid & Folders"
          description="Adjust column density, dock spacing, badge counters, and folder visual style."
        />
        <RangeSlider
          label="Grid columns"
          value={state.gridColumns}
          min={3}
          max={5}
          onChange={(v) => update('gridColumns', v)}
        />
        <RangeSlider
          label="Grid rows"
          value={state.gridRows}
          min={4}
          max={6}
          onChange={(v) => update('gridRows', v)}
        />
        <SettingRow
          label="Folder surface style"
          description="Applies directly to the Studio folder on the Home Screen preview."
          control={
            <SegmentedTabs
              value={state.folderStyle}
              onChange={(v) => update('folderStyle', v)}
              options={[
                { value: 'glass', label: 'Glass' },
                { value: 'solid', label: 'Solid' },
                { value: 'outlined', label: 'Outline' },
              ]}
            />
          }
        />
        <SettingRow
          label="Show icon labels"
          description="Toggle app name captions beneath Home Screen icons."
          control={
            <ToggleSwitch
              label="Show icon labels"
              checked={state.showIconLabels}
              onChange={(v) => update('showIconLabels', v)}
            />
          }
        />
        <SettingRow
          label="Notification badge counts"
          description="Display numeric badges on apps with unread alerts."
          control={
            <ToggleSwitch
              label="Notification badge counts"
              checked={state.appBadgeCount}
              onChange={(v) => update('appBadgeCount', v)}
            />
          }
        />
        <SettingRow
          label="Smart app suggestions"
          description="Surface frequently used apps inside the top suggestion row."
          control={
            <ToggleSwitch
              label="Smart app suggestions"
              checked={state.showAppSuggestions}
              onChange={(v) => update('showAppSuggestions', v)}
            />
          }
        />
      </SurfacePanel>

      <CapabilityNote
        title="Android Launcher API"
        detail="In the exported Kotlin project, LauncherHomeScreen discovers real installed apps via PackageManager.queryIntentActivities() and respects OEM adaptive icon masks."
      />
    </div>
  );
}

export function AppDrawerModule({ state, update, notify }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | 'System' | 'Social' | 'Media' | 'Tools'>('All');

  const filtered = state.apps.filter((app) => {
    const matchesCat = category === 'All' || app.category === category;
    const matchesQuery =
      app.name.toLowerCase().includes(query.toLowerCase()) ||
      app.pkg.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const sorted =
    state.drawerMode === 'alphabetical'
      ? [...filtered].sort((a, b) => a.name.localeCompare(b.name))
      : filtered;

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Drawer Layout & Filters"
          description="Search, categorize, and inspect every app package registered in the launcher."
        />
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search app name or package..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <SegmentedTabs
            value={state.drawerMode}
            onChange={(v) => update('drawerMode', v)}
            options={[
              { value: 'grid', label: 'Grid' },
              { value: 'alphabetical', label: 'A–Z' },
              { value: 'categories', label: 'Categories' },
            ]}
          />
        </div>

        <div className="mb-4 flex flex-wrap gap-1.5">
          {(['All', 'System', 'Social', 'Media', 'Tools'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                category === cat
                  ? 'coloros-accent-bg text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {sorted.map((app) => {
            const isLocked = state.lockedApps.includes(app.id);
            return (
              <div
                key={app.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-800"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white"
                    style={{ backgroundColor: state.adaptiveIcons ? state.accentColor : app.color }}
                  >
                    {app.symbol}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                      <span className="truncate">{app.name}</span>
                      {isLocked && <Lock className="h-3 w-3 shrink-0 text-slate-400" />}
                    </div>
                    <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {app.category} · {app.usageMinutes}m/day
                    </div>
                  </div>
                </div>
                <ActionButton
                  onClick={() => {
                    update('activePreviewScreen', 'appdrawer');
                    notify(`Simulated launch: ${app.pkg}`);
                  }}
                >
                  Open
                </ActionButton>
              </div>
            );
          })}
        </div>
      </SurfacePanel>
    </div>
  );
}
