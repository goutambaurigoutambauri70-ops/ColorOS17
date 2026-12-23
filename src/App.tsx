import React, { useMemo, useState } from 'react';
import {
  Bell,
  Clock,
  Code2,
  Download,
  FolderKanban,
  Gauge,
  Grid,
  Hand,
  Image as ImageIcon,
  LayoutDashboard,
  Layers,
  Menu,
  Moon,
  Palette,
  PanelRight,
  Scissors,
  Settings,
  Shield,
  Sliders,
  Sparkles,
  Square,
  Sun,
  Type,
  Wand2,
  X,
  Clipboard,
  DatabaseBackup,
  AppWindow,
} from 'lucide-react';
import { downloadAndroidProjectZip } from './android-source/docsAndExport';
import { DevicePreview } from './components/DevicePreview';
import { AndroidSourceModule } from './components/modules/AndroidSourceModule';
import {
  AppDrawerModule,
  HomeDashboardModule,
  LauncherModule,
} from './components/modules/HomeAndLauncherModules';
import {
  AdvancedSettingsModule,
  AutomationModule,
  BackupRestoreModule,
  PerformanceModule,
  SecurityPrivacyModule,
  SmartAssistantModule,
} from './components/modules/IntelligenceSystemModules';
import {
  DynamicIslandModule,
  EdgeLightingModule,
  GesturesModule,
  SmartSidebarModule,
} from './components/modules/InteractiveOverlayModules';
import {
  AodModule,
  ControlCenterModule,
  LockScreenModule,
  NotificationCenterModule,
} from './components/modules/SystemShadeModules';
import {
  ClipboardManagerModule,
  FontSoundModule,
  ScreenshotStudioModule,
} from './components/modules/UtilityCreativeModules';
import {
  IconStudioModule,
  PersonalizationModule,
  ThemeStudioModule,
  WallpaperStudioModule,
  WidgetStudioModule,
} from './components/modules/VisualStudioModules';
import { MODULE_LIST } from './data/defaults';
import { useStudioStore } from './store/useStudioStore';
import { ModuleId } from './types/coloros';

const MODULE_ICONS: Record<ModuleId, React.ComponentType<{ className?: string }>> = {
  home: LayoutDashboard,
  launcher: Grid,
  appdrawer: FolderKanban,
  controlcenter: Sliders,
  notifications: Bell,
  lockscreen: Clock,
  aod: Moon,
  personalization: Palette,
  themes: Wand2,
  icons: Square,
  widgets: AppWindow,
  wallpapers: ImageIcon,
  dynamicisland: Layers,
  edgelighting: Sparkles,
  sidebar: PanelRight,
  gestures: Hand,
  screenshot: Scissors,
  clipboard: Clipboard,
  fontsound: Type,
  assistant: Sparkles,
  automation: Wand2,
  security: Shield,
  performance: Gauge,
  backup: DatabaseBackup,
  settings: Settings,
  androidsource: Code2,
};

const GROUPS: (typeof MODULE_LIST)[number]['group'][] = [
  'Core Experience',
  'Visual Studios',
  'Overlays & Input',
  'Utilities & Media',
  'Intelligence & System',
  'Source Project',
];

export default function App() {
  const { state, setState, update, patch, logAccess, resetAll, toast, notify } = useStudioStore();
  const [activeModule, setActiveModule] = useState<ModuleId>('home');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [exporting, setExporting] = useState(false);

  const currentModule = useMemo(
    () => MODULE_LIST.find((m) => m.id === activeModule) || MODULE_LIST[0],
    [activeModule],
  );

  const navigate = (id: ModuleId) => {
    setActiveModule(id);
    setMobileNavOpen(false);
    const target = MODULE_LIST.find((m) => m.id === id)?.previewTarget;
    if (target) {
      update('activePreviewScreen', target);
    }
  };

  const handleExportZip = async () => {
    setExporting(true);
    try {
      await downloadAndroidProjectZip();
      notify('Downloaded ColorOS17-Inspired-Alpha24-AndroidProject.zip');
    } finally {
      setExporting(false);
    }
  };

  const showSidePreview = activeModule !== 'androidsource';

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4 dark:border-slate-800">
        <div>
          <div className="font-display text-sm font-bold tracking-tight text-slate-900 dark:text-white">
            ColorOS 17 Studio
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            Alpha 24 · 25 Modules
          </div>
        </div>
        <button
          type="button"
          onClick={() => update('darkMode', !state.darkMode)}
          aria-label="Toggle dark mode"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {state.darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto thin-scroll px-3 py-3">
        {GROUPS.map((group) => {
          const items = MODULE_LIST.filter((m) => m.group === group);
          return (
            <div key={group} className="mb-4 last:mb-0">
              <div className="mb-1.5 px-2.5 text-[11px] font-medium text-slate-400 dark:text-slate-500">
                {group}
              </div>
              <div className="space-y-0.5">
                {items.map((item) => {
                  const Icon = MODULE_ICONS[item.id];
                  const active = activeModule === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(item.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                        active
                          ? 'coloros-accent-soft coloros-accent-text'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="truncate">{item.shortTitle}</span>
                      </span>
                      <span className="font-mono text-[10px] opacity-60 tabular-nums">
                        {item.number}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>
    </div>
  );

  const renderModule = () => {
    switch (activeModule) {
      case 'home':
        return (
          <HomeDashboardModule
            state={state}
            update={update}
            patch={patch}
            navigate={navigate}
            notify={notify}
          />
        );
      case 'launcher':
        return (
          <LauncherModule
            state={state}
            update={update}
            patch={patch}
            navigate={navigate}
            notify={notify}
          />
        );
      case 'appdrawer':
        return (
          <AppDrawerModule
            state={state}
            update={update}
            patch={patch}
            navigate={navigate}
            notify={notify}
          />
        );
      case 'controlcenter':
        return (
          <ControlCenterModule
            state={state}
            update={update}
            patch={patch}
            logAccess={logAccess}
            notify={notify}
          />
        );
      case 'notifications':
        return (
          <NotificationCenterModule
            state={state}
            update={update}
            patch={patch}
            logAccess={logAccess}
            notify={notify}
          />
        );
      case 'lockscreen':
        return (
          <LockScreenModule
            state={state}
            update={update}
            patch={patch}
            logAccess={logAccess}
            notify={notify}
          />
        );
      case 'aod':
        return (
          <AodModule
            state={state}
            update={update}
            patch={patch}
            logAccess={logAccess}
            notify={notify}
          />
        );
      case 'personalization':
        return (
          <PersonalizationModule
            state={state}
            update={update}
            patch={patch}
            notify={notify}
          />
        );
      case 'themes':
        return (
          <ThemeStudioModule state={state} update={update} patch={patch} notify={notify} />
        );
      case 'icons':
        return (
          <IconStudioModule state={state} update={update} patch={patch} notify={notify} />
        );
      case 'widgets':
        return (
          <WidgetStudioModule state={state} update={update} patch={patch} notify={notify} />
        );
      case 'wallpapers':
        return (
          <WallpaperStudioModule state={state} update={update} patch={patch} notify={notify} />
        );
      case 'dynamicisland':
        return <DynamicIslandModule state={state} update={update} />;
      case 'edgelighting':
        return <EdgeLightingModule state={state} update={update} />;
      case 'sidebar':
        return <SmartSidebarModule state={state} update={update} />;
      case 'gestures':
        return <GesturesModule state={state} update={update} />;
      case 'screenshot':
        return <ScreenshotStudioModule state={state} update={update} notify={notify} />;
      case 'clipboard':
        return <ClipboardManagerModule state={state} update={update} notify={notify} />;
      case 'fontsound':
        return <FontSoundModule state={state} update={update} notify={notify} />;
      case 'assistant':
        return (
          <SmartAssistantModule
            state={state}
            setState={setState}
            update={update}
            patch={patch}
            navigate={navigate}
            logAccess={logAccess}
            notify={notify}
            resetAll={resetAll}
          />
        );
      case 'automation':
        return (
          <AutomationModule
            state={state}
            setState={setState}
            update={update}
            patch={patch}
            navigate={navigate}
            logAccess={logAccess}
            notify={notify}
            resetAll={resetAll}
          />
        );
      case 'security':
        return (
          <SecurityPrivacyModule
            state={state}
            setState={setState}
            update={update}
            patch={patch}
            navigate={navigate}
            logAccess={logAccess}
            notify={notify}
            resetAll={resetAll}
          />
        );
      case 'performance':
        return (
          <PerformanceModule
            state={state}
            setState={setState}
            update={update}
            patch={patch}
            navigate={navigate}
            logAccess={logAccess}
            notify={notify}
            resetAll={resetAll}
          />
        );
      case 'backup':
        return (
          <BackupRestoreModule
            state={state}
            setState={setState}
            update={update}
            patch={patch}
            navigate={navigate}
            logAccess={logAccess}
            notify={notify}
            resetAll={resetAll}
          />
        );
      case 'settings':
        return (
          <AdvancedSettingsModule
            state={state}
            setState={setState}
            update={update}
            patch={patch}
            navigate={navigate}
            logAccess={logAccess}
            notify={notify}
            resetAll={resetAll}
          />
        );
      case 'androidsource':
        return <AndroidSourceModule notify={notify} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0B0F17] dark:text-slate-100">
      {/* Desktop Fixed Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[264px] border-r border-slate-200 bg-white lg:block dark:border-slate-800 dark:bg-[#0F1623]">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileNavOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-xs"
          />
          <aside className="relative z-10 w-[280px] max-w-[85vw] border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0F1623]">
            <button
              type="button"
              onClick={() => setMobileNavOpen(false)}
              aria-label="Close menu"
              className="absolute right-3 top-3.5 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-col lg:pl-[264px]">
        {/* Clean Header Contract */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b border-slate-200 bg-white/85 px-4 backdrop-blur-md sm:px-6 dark:border-slate-800 dark:bg-[#0B0F17]/85">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open module navigation"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-700 lg:hidden dark:border-slate-700 dark:text-slate-200"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <span className="hidden text-slate-400 sm:inline">{currentModule.group}</span>
              <span className="hidden text-slate-300 sm:inline dark:text-slate-700">/</span>
              <span className="truncate font-display font-semibold text-slate-900 dark:text-white">
                {currentModule.title}
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={exporting}
            onClick={handleExportZip}
            className="coloros-accent-bg inline-flex min-h-[36px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-4 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{exporting ? 'Exporting...' : 'Export Project'}</span>
          </button>
        </header>

        {/* Active Module + Live Interactive Device Preview */}
        <main className="mx-auto w-full max-w-[1380px] flex-1 p-4 sm:p-6">
          <div className="mb-6">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Module {currentModule.number} · {currentModule.alphaTag} · {state.oemProfile} profile
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {currentModule.title}
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
              {currentModule.description}
            </p>
          </div>

          <div
            className={
              showSidePreview
                ? 'grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_350px]'
                : 'block'
            }
          >
            <div className="min-w-0">{renderModule()}</div>

            {showSidePreview && (
              <div className="xl:sticky xl:top-20">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#131A26]">
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="font-display font-semibold text-slate-800 dark:text-slate-200">
                      Live Device Preview
                    </span>
                    <span className="text-slate-400 capitalize">{state.deviceFormFactor}</span>
                  </div>
                  <DevicePreview state={state} onUpdate={update} onNotify={notify} />
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Transient Feedback Toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg dark:border-slate-600 dark:bg-slate-800">
          {toast}
        </div>
      )}
    </div>
  );
}
