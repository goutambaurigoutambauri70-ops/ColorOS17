import React, { useMemo, useState } from 'react';
import {
  BatteryCharging,
  Bell,
  Bluetooth,
  Calculator,
  FileText,
  Flashlight,
  Languages,
  Lock,
  Music2,
  Navigation,
  Phone,
  Plane,
  RotateCw,
  Scissors,
  Search,
  Signal,
  Sun,
  Timer,
  Volume2,
  Wifi,
} from 'lucide-react';
import { BUILTIN_WALLPAPERS } from '../data/defaults';
import { IconShape, PreviewScreen, StudioState } from '../types/coloros';

function getIconRadiusClass(shape: IconShape): string {
  switch (shape) {
    case 'circle':
      return 'rounded-full';
    case 'squircle':
      return 'rounded-[30%]';
    case 'rounded':
      return 'rounded-xl';
    case 'teardrop':
      return 'rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-md';
  }
}

export function DevicePreview({
  state,
  onUpdate,
  onNotify,
}: {
  state: StudioState;
  onUpdate: <K extends keyof StudioState>(key: K, value: StudioState[K]) => void;
  onNotify: (msg: string) => void;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [islandExpanded, setIslandExpanded] = useState(false);
  const [drawerQuery, setDrawerQuery] = useState('');

  const allWallpapers = useMemo(
    () => [...BUILTIN_WALLPAPERS, ...state.customWallpapers],
    [state.customWallpapers],
  );
  const wallpaper =
    allWallpapers.find((w) => w.id === state.selectedWallpaperId) || BUILTIN_WALLPAPERS[0];

  const isLightBackdrop = wallpaper.id === 'silk-horizon' || wallpaper.id === 'alpine-mist' || wallpaper.id === 'amber-dune';
  const glassClass = state.glassmorphism && !state.lowEndMode
    ? 'backdrop-blur-md border border-white/25'
    : 'border border-slate-500/20';

  const frameWidth =
    state.deviceFormFactor === 'tablet'
      ? 'max-w-[520px] aspect-[4/3]'
      : state.deviceFormFactor === 'foldable'
        ? 'max-w-[400px] aspect-[4/4.4]'
        : 'max-w-[310px] aspect-[9/19.2]';

  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const dateLabel = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const parallaxX = state.depthEffect && !state.lowEndMode && !state.reducedMotion ? tilt.x * state.parallaxStrength : 0;
  const parallaxY = state.depthEffect && !state.lowEndMode && !state.reducedMotion ? tilt.y * state.parallaxStrength : 0;

  const fontStyle =
    state.fontChoice === 'mono'
      ? { fontFamily: 'var(--font-mono)' }
      : state.fontChoice === 'dm'
        ? { fontFamily: 'var(--font-body)' }
        : { fontFamily: 'var(--font-display)' };

  const visibleApps = state.apps.slice(0, state.gridColumns * 2);
  const filteredDrawerApps = state.apps.filter(
    (app) =>
      app.name.toLowerCase().includes(drawerQuery.toLowerCase()) ||
      app.category.toLowerCase().includes(drawerQuery.toLowerCase()),
  );

  const edgeBoxShadow = state.edgeLightingEnabled
    ? state.edgeStyle === 'dual'
      ? `inset 0 0 ${state.edgeWidth * 6}px ${state.edgeColor}, inset 0 0 ${state.edgeWidth * 3}px #38BDF8`
      : `inset 0 0 ${state.edgeWidth * 7}px ${state.edgeColor}`
    : 'none';

  const screenTabs: { id: PreviewScreen; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'lockscreen', label: 'Lock' },
    { id: 'aod', label: 'AOD' },
    { id: 'controlcenter', label: 'Control' },
    { id: 'notifications', label: 'Alerts' },
    { id: 'appdrawer', label: 'Drawer' },
  ];

  const renderClock = (forAod = false) => {
    const colorClass = forAod ? 'text-white/90' : isLightBackdrop && !state.darkMode ? 'text-slate-900' : 'text-white';
    const subColorClass = forAod ? 'text-white/55' : isLightBackdrop && !state.darkMode ? 'text-slate-700' : 'text-white/80';
    const scale = Math.min(1.15, Math.max(0.75, state.clockSize / 56));

    if (state.clockStyle === 'stacked') {
      return (
        <div className={`text-center ${colorClass}`} style={{ transform: `scale(${scale})` }}>
          <div className="font-display text-5xl font-bold leading-none tabular-nums">{hours}</div>
          <div className="font-display text-5xl font-bold leading-none tabular-nums" style={{ color: state.accentColor }}>
            {minutes}
          </div>
          {state.showDate && <div className={`mt-1.5 text-[11px] font-medium ${subColorClass}`}>{dateLabel}</div>}
        </div>
      );
    }
    if (state.clockStyle === 'split') {
      return (
        <div className={`flex items-center justify-center gap-3 ${colorClass}`} style={{ transform: `scale(${scale})` }}>
          <span className="font-display text-4xl font-semibold tabular-nums">
            {hours}:{minutes}
          </span>
          {state.showDate && (
            <div className={`border-l border-current/30 pl-3 text-left text-[10px] leading-tight ${subColorClass}`}>
              <div className="font-semibold">{dateLabel}</div>
              <div>{state.showBatteryOnLock ? '84% charged' : state.oemProfile}</div>
            </div>
          )}
        </div>
      );
    }
    if (state.clockStyle === 'minimal') {
      return (
        <div className={`text-left ${colorClass}`} style={{ transform: `scale(${scale})`, transformOrigin: 'left center' }}>
          <div className="font-mono text-4xl font-medium tracking-tight tabular-nums">
            {hours}:{minutes}
          </div>
          {state.showDate && <div className={`mt-0.5 text-[11px] ${subColorClass}`}>{dateLabel}</div>}
        </div>
      );
    }
    if (state.clockStyle === 'analog') {
      const hrDeg = ((now.getHours() % 12) + now.getMinutes() / 60) * 30;
      const minDeg = now.getMinutes() * 6;
      return (
        <div className="flex flex-col items-center gap-1.5">
          <div
            className="relative h-24 w-24 rounded-full border-2 border-white/60 bg-black/25 backdrop-blur-sm"
            style={{ transform: `scale(${scale})` }}
          >
            <div
              className="absolute bottom-1/2 left-1/2 h-6 w-1 -translate-x-1/2 origin-bottom rounded-full bg-white"
              style={{ transform: `rotate(${hrDeg}deg)` }}
            />
            <div
              className="absolute bottom-1/2 left-1/2 h-8 w-0.5 -translate-x-1/2 origin-bottom rounded-full"
              style={{ transform: `rotate(${minDeg}deg)`, backgroundColor: state.accentColor }}
            />
            <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
          </div>
          {state.showDate && <div className={`text-[11px] font-medium ${subColorClass}`}>{dateLabel}</div>}
        </div>
      );
    }
    // editorial default
    return (
      <div className={`text-center ${colorClass}`} style={{ transform: `scale(${scale})` }}>
        {state.showDate && <div className={`mb-0.5 text-[11px] font-medium ${subColorClass}`}>{dateLabel}</div>}
        <div className="font-display text-5xl font-bold tracking-tight tabular-nums">
          {hours}:{minutes}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Device Screen */}
      <div
        className={`relative w-full overflow-hidden rounded-[34px] border-[6px] border-slate-900 bg-slate-950 shadow-xl transition-all duration-300 dark:border-slate-700 ${frameWidth}`}
        style={fontStyle}
        onMouseMove={(e) => {
          if (!state.depthEffect || state.lowEndMode || state.reducedMotion) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          setTilt({ x: nx, y: ny });
        }}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        {/* Wallpaper Backdrop Layer */}
        {state.activePreviewScreen !== 'aod' ? (
          <div className="absolute inset-0 overflow-hidden bg-slate-900">
            <img
              src={wallpaper.url}
              alt={wallpaper.name}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-150 ease-out"
              style={{
                transform: `scale(1.08) translate(${parallaxX}px, ${parallaxY}px)`,
              }}
            />
            <div
              className={`absolute inset-0 ${
                state.activePreviewScreen === 'controlcenter' || state.activePreviewScreen === 'notifications'
                  ? 'bg-slate-950/55 backdrop-blur-md'
                  : state.darkMode
                    ? 'bg-slate-950/35'
                    : 'bg-slate-950/10'
              }`}
            />
          </div>
        ) : (
          <div className="absolute inset-0 bg-black" />
        )}

        {/* Edge Lighting Overlay */}
        {state.edgeLightingEnabled && (
          <div
            className={`pointer-events-none absolute inset-0 z-30 rounded-[28px] ${
              state.edgeStyle === 'breath' ? 'animate-edge-pulse' : ''
            }`}
            style={{ boxShadow: edgeBoxShadow }}
          />
        )}

        {/* Status Bar + Dynamic Island */}
        <div className="relative z-20 flex items-center justify-between px-5 pt-2.5 text-[10px] font-medium text-white">
          <span className="tabular-nums drop-shadow-sm">
            {hours}:{minutes}
          </span>
          {state.dynamicIslandEnabled ? (
            <button
              type="button"
              onClick={() => setIslandExpanded((v) => !v)}
              title="Toggle Dynamic Island details"
              className="flex items-center gap-1.5 rounded-full bg-black px-2.5 py-1 text-[9px] text-white transition-transform duration-200 hover:scale-105"
              style={{
                transform: `scale(${islandExpanded ? Math.min(1.22, state.islandScale * 1.1) : state.islandScale})`,
                boxShadow: state.islandMode === 'charging' ? `0 0 0 1px ${state.accentColor}` : 'none',
              }}
            >
              {state.islandMode === 'music' && <Music2 className="h-2.5 w-2.5 text-emerald-400" />}
              {state.islandMode === 'charging' && <BatteryCharging className="h-2.5 w-2.5 text-emerald-400" />}
              {state.islandMode === 'timer' && <Timer className="h-2.5 w-2.5 text-amber-400" />}
              {state.islandMode === 'call' && <Phone className="h-2.5 w-2.5 text-sky-400" />}
              {state.islandMode === 'idle' && <span className="h-2 w-2 rounded-full bg-slate-800" />}
              {state.islandMode !== 'idle' && (
                <span className="max-w-[78px] truncate">
                  {state.islandMode === 'music'
                    ? islandExpanded
                      ? state.musicTrack
                      : 'Playing'
                    : state.islandMode === 'charging'
                      ? '84%'
                      : state.islandMode === 'timer'
                        ? '04:12'
                        : '01:08'}
                </span>
              )}
            </button>
          ) : (
            <div className="h-3.5 w-3.5 rounded-full bg-black" />
          )}
          <div className="flex items-center gap-1 drop-shadow-sm">
            <Signal className="h-2.5 w-2.5" />
            <Wifi className="h-2.5 w-2.5" />
            <span className="tabular-nums">84</span>
          </div>
        </div>

        {/* Active Preview Screen Body */}
        <div className="relative z-10 flex h-[calc(100%-34px)] flex-col justify-between px-4 pb-4 pt-3">
          {/* HOME SCREEN */}
          {state.activePreviewScreen === 'home' && (
            <>
              <div className="space-y-3">
                {/* Active Widgets */}
                {state.widgets
                  .filter((w) => w.enabled)
                  .slice(0, 2)
                  .map((w) => (
                    <div
                      key={w.id}
                      className={`rounded-2xl p-3 text-white ${glassClass}`}
                      style={{
                        backgroundColor: state.darkMode
                          ? `rgba(15, 23, 42, ${w.tintOpacity * 0.72})`
                          : `rgba(15, 23, 42, ${w.tintOpacity * 0.48})`,
                      }}
                    >
                      {w.kind === 'clock' && (
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-xl font-bold leading-none tabular-nums">
                              {hours}:{minutes}
                            </div>
                            <div className="mt-0.5 text-[10px] text-white/75">{dateLabel}</div>
                          </div>
                          <div className="text-right text-[10px] text-white/80">
                            <div>24°C Clear</div>
                            <div>{state.oemProfile}</div>
                          </div>
                        </div>
                      )}
                      {w.kind === 'weather' && (
                        <div className="flex items-center justify-between text-xs">
                          <div>
                            <div className="font-semibold">24°C</div>
                            <div className="text-[10px] text-white/75">Clear Sky</div>
                          </div>
                          <Sun className="h-5 w-5 text-amber-300" />
                        </div>
                      )}
                      {w.kind === 'battery' && (
                        <div className="flex items-center justify-between text-xs">
                          <div>
                            <div className="font-semibold tabular-nums">84%</div>
                            <div className="text-[10px] text-white/75">Optimized charge</div>
                          </div>
                          <BatteryCharging className="h-5 w-5" style={{ color: state.accentColor }} />
                        </div>
                      )}
                      {w.kind === 'music' && (
                        <div className="flex items-center justify-between text-xs">
                          <div className="min-w-0">
                            <div className="truncate font-semibold">{state.musicTrack}</div>
                            <div className="truncate text-[10px] text-white/75">{state.musicArtist}</div>
                          </div>
                          <Music2 className="h-4 w-4 shrink-0" style={{ color: state.accentColor }} />
                        </div>
                      )}
                      {w.kind === 'usage' && (
                        <div className="text-xs">
                          <div className="font-semibold tabular-nums">3h 42m today</div>
                          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                            <div className="h-full w-3/5 rounded-full" style={{ backgroundColor: state.accentColor }} />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}

                {/* Custom Folder + App Grid */}
                <div
                  className="grid gap-x-2 gap-y-3 pt-1"
                  style={{ gridTemplateColumns: `repeat(${Math.min(5, Math.max(3, state.gridColumns))}, minmax(0, 1fr))` }}
                >
                  {/* Folder */}
                  <div className="flex flex-col items-center gap-1">
                    <div
                      className={`grid h-11 w-11 grid-cols-2 gap-0.5 p-1.5 ${getIconRadiusClass(state.iconShape)} ${
                        state.folderStyle === 'glass'
                          ? 'bg-white/25 backdrop-blur-md border border-white/30'
                          : state.folderStyle === 'solid'
                            ? 'bg-slate-900/85 border border-white/10'
                            : 'bg-transparent border border-white/60'
                      }`}
                    >
                      {state.apps.slice(0, 4).map((a) => (
                        <span
                          key={a.id}
                          className="rounded-sm"
                          style={{ backgroundColor: a.color }}
                        />
                      ))}
                    </div>
                    {state.showIconLabels && (
                      <span className="truncate text-[9px] font-medium text-white drop-shadow-sm">
                        Studio
                      </span>
                    )}
                  </div>

                  {visibleApps.slice(0, state.gridColumns * 2 - 1).map((app) => (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => onNotify(`Launched ${app.name} (${app.pkg})`)}
                      className="group flex flex-col items-center gap-1"
                    >
                      <div
                        className={`relative flex items-center justify-center font-display text-[11px] font-bold text-white shadow-sm transition-transform duration-150 group-hover:scale-105 ${getIconRadiusClass(state.iconShape)}`}
                        style={{
                          width: `${Math.max(34, Math.min(48, state.iconSize * 0.88))}px`,
                          height: `${Math.max(34, Math.min(48, state.iconSize * 0.88))}px`,
                          backgroundColor: state.adaptiveIcons ? state.accentColor : app.color,
                        }}
                      >
                        {app.symbol}
                        {state.appBadgeCount && app.id === 'app-msg' && (
                          <span className="absolute -right-1 -top-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-rose-500 px-0.5 text-[8px] font-bold text-white tabular-nums">
                            2
                          </span>
                        )}
                      </div>
                      {state.showIconLabels && (
                        <span className="max-w-full truncate text-[9px] font-medium text-white drop-shadow-sm">
                          {app.name}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dock */}
              <div className="space-y-2">
                <div
                  className={`flex items-center justify-around rounded-2xl px-2 py-2 ${glassClass}`}
                  style={{ backgroundColor: 'rgba(15, 23, 42, 0.38)' }}
                >
                  {state.apps.slice(0, 4).map((app) => (
                    <div
                      key={app.id}
                      className={`flex h-9 w-9 items-center justify-center text-[10px] font-bold text-white ${getIconRadiusClass(state.iconShape)}`}
                      style={{ backgroundColor: app.color }}
                    >
                      {app.symbol}
                    </div>
                  ))}
                </div>
                <div className="mx-auto h-1 w-20 rounded-full bg-white/75" />
              </div>
            </>
          )}

          {/* LOCK SCREEN */}
          {state.activePreviewScreen === 'lockscreen' && (
            <>
              <div className="mt-6 flex flex-col items-center gap-3">
                {renderClock(false)}
                {state.showBatteryOnLock && (
                  <div className="flex items-center gap-1.5 rounded-full bg-black/35 px-3 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
                    <BatteryCharging className="h-3 w-3" style={{ color: state.accentColor }} />
                    <span className="tabular-nums">84% · SuperVOOC ready</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col items-center gap-4">
                {state.notifications.filter((n) => !n.read).slice(0, 1).map((n) => (
                  <div
                    key={n.id}
                    className={`w-full rounded-2xl p-3 text-left text-white ${glassClass}`}
                    style={{ backgroundColor: 'rgba(15, 23, 42, 0.55)' }}
                  >
                    <div className="flex items-center justify-between text-[9px] text-white/70">
                      <span>{n.app}</span>
                      <span>{n.time}</span>
                    </div>
                    <div className="mt-0.5 text-xs font-semibold">{n.title}</div>
                    <div className="text-[10px] text-white/80">
                      {state.hidePrivateOnLock && n.privateContent
                        ? 'Content hidden until unlocked'
                        : n.body}
                    </div>
                  </div>
                ))}

                {/* Charging & Fingerprint Animation */}
                <div className="relative flex h-14 w-14 items-center justify-center">
                  {state.chargingAnimation && (
                    <span
                      className="animate-fp-ripple absolute inset-0 rounded-full border-2"
                      style={{ borderColor: state.accentColor }}
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => onUpdate('activePreviewScreen', 'home')}
                    title="Unlock to Home Screen"
                    className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-black/35 text-white backdrop-blur-sm transition-transform hover:scale-105"
                  >
                    <Lock className="h-4 w-4" style={{ color: state.accentColor }} />
                  </button>
                </div>
                <div className="mx-auto h-1 w-20 rounded-full bg-white/75" />
              </div>
            </>
          )}

          {/* ALWAYS-ON DISPLAY */}
          {state.activePreviewScreen === 'aod' && (
            <div
              className="flex flex-1 flex-col items-center justify-between py-10"
              style={{ opacity: Math.max(0.28, state.aodBrightness / 100) }}
            >
              {renderClock(true)}
              <div className="flex flex-col items-center gap-3 text-white/70">
                {state.aodShowNotifications && (
                  <div className="flex items-center gap-3 text-[10px]">
                    <Bell className="h-3.5 w-3.5" />
                    <span className="tabular-nums">
                      {state.notifications.filter((n) => !n.read).length} unread
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-1 text-[10px] tabular-nums">
                  <BatteryCharging className="h-3.5 w-3.5" style={{ color: state.accentColor }} />
                  84%
                </div>
              </div>
            </div>
          )}

          {/* CONTROL CENTER */}
          {state.activePreviewScreen === 'controlcenter' && (
            <div className="flex flex-1 flex-col justify-between py-2 text-white">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-semibold">Control Center</span>
                  <span className="text-[10px] text-white/70">{state.oemProfile}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { key: 'wifiOn' as const, label: 'Wi-Fi', icon: Wifi, on: state.wifiOn },
                    { key: 'bluetoothOn' as const, label: 'Bluetooth', icon: Bluetooth, on: state.bluetoothOn },
                    { key: 'mobileDataOn' as const, label: 'Data', icon: Signal, on: state.mobileDataOn },
                    { key: 'airplaneOn' as const, label: 'Airplane', icon: Plane, on: state.airplaneOn },
                  ].map((tile) => {
                    const Icon = tile.icon;
                    return (
                      <button
                        key={tile.key}
                        type="button"
                        onClick={() => onUpdate(tile.key, !tile.on)}
                        className={`flex items-center gap-2 p-2.5 text-left text-xs font-medium transition-colors ${
                          state.qsTileShape === 'pill'
                            ? 'rounded-full'
                            : state.qsTileShape === 'circle'
                              ? 'rounded-2xl'
                              : 'rounded-xl'
                        } ${tile.on ? 'text-white' : 'bg-white/15 text-white/80'}`}
                        style={tile.on ? { backgroundColor: state.accentColor } : undefined}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{tile.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {[
                    { key: 'flashlightOn' as const, icon: Flashlight, on: state.flashlightOn, label: 'Flash' },
                    { key: 'autoRotateOn' as const, icon: RotateCw, on: state.autoRotateOn, label: 'Rotate' },
                    { key: 'locationOn' as const, icon: Navigation, on: state.locationOn, label: 'GPS' },
                    { key: 'dndOn' as const, icon: Bell, on: state.dndOn, label: 'DND' },
                  ].map((t) => {
                    const Icon = t.icon;
                    return (
                      <button
                        key={t.key}
                        type="button"
                        onClick={() => onUpdate(t.key, !t.on)}
                        className={`flex flex-col items-center gap-1 rounded-xl p-2 text-[9px] transition-colors ${
                          t.on ? 'text-white' : 'bg-white/15 text-white/75'
                        }`}
                        style={t.on ? { backgroundColor: state.accentColor } : undefined}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {t.label}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2 rounded-2xl bg-white/10 p-3">
                  <div className="flex items-center gap-2 text-[10px]">
                    <Sun className="h-3.5 w-3.5 shrink-0" />
                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={state.brightness}
                      onChange={(e) => onUpdate('brightness', Number(e.target.value))}
                      className="w-full accent-[var(--coloros-accent)]"
                    />
                    <span className="w-6 text-right tabular-nums">{state.brightness}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px]">
                    <Volume2 className="h-3.5 w-3.5 shrink-0" />
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={state.mediaVolume}
                      onChange={(e) => onUpdate('mediaVolume', Number(e.target.value))}
                      className="w-full accent-[var(--coloros-accent)]"
                    />
                    <span className="w-6 text-right tabular-nums">{state.mediaVolume}</span>
                  </div>
                </div>
              </div>
              <div className="mx-auto h-1 w-20 rounded-full bg-white/75" />
            </div>
          )}

          {/* NOTIFICATIONS */}
          {state.activePreviewScreen === 'notifications' && (
            <div className="flex flex-1 flex-col justify-between py-2 text-white">
              <div className="space-y-2 overflow-y-auto thin-scroll">
                <div className="flex items-center justify-between pb-1">
                  <span className="font-display text-sm font-semibold">Notifications</span>
                  <span className="text-[10px] text-white/70 tabular-nums">
                    {state.notifications.length} items
                  </span>
                </div>
                {state.notifications.length === 0 ? (
                  <div className="rounded-2xl bg-white/10 p-4 text-center text-[11px] text-white/75">
                    All caught up
                  </div>
                ) : (
                  state.notifications.map((n) => (
                    <div key={n.id} className="rounded-2xl bg-white/15 p-3 backdrop-blur-sm">
                      <div className="flex items-center justify-between text-[9px] text-white/70">
                        <span>{n.app}</span>
                        <span>{n.time}</span>
                      </div>
                      <div className="mt-0.5 text-xs font-semibold">{n.title}</div>
                      <div className="text-[10px] text-white/80">{n.body}</div>
                    </div>
                  ))
                )}
              </div>
              <div className="mx-auto mt-2 h-1 w-20 rounded-full bg-white/75" />
            </div>
          )}

          {/* APP DRAWER */}
          {state.activePreviewScreen === 'appdrawer' && (
            <div className="flex flex-1 flex-col justify-between py-2 text-white">
              <div className="space-y-3 overflow-y-auto thin-scroll">
                <div className="flex items-center gap-2 rounded-xl bg-white/15 px-2.5 py-1.5 backdrop-blur-sm">
                  <Search className="h-3.5 w-3.5 text-white/75" />
                  <input
                    type="text"
                    value={drawerQuery}
                    onChange={(e) => setDrawerQuery(e.target.value)}
                    placeholder="Search apps..."
                    className="w-full bg-transparent text-[11px] text-white placeholder:text-white/60 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-4 gap-2.5">
                  {filteredDrawerApps.map((app) => (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => onNotify(`Opened ${app.name}`)}
                      className="flex flex-col items-center gap-1"
                    >
                      <div
                        className={`flex h-9 w-9 items-center justify-center text-[10px] font-bold text-white ${getIconRadiusClass(state.iconShape)}`}
                        style={{ backgroundColor: state.adaptiveIcons ? state.accentColor : app.color }}
                      >
                        {app.symbol}
                      </div>
                      <span className="max-w-full truncate text-[9px] text-white/90">{app.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="mx-auto mt-2 h-1 w-20 rounded-full bg-white/75" />
            </div>
          )}
        </div>

        {/* Smart Sidebar Edge Handle & Drawer */}
        {state.smartSidebarEnabled && (
          <>
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              title="Open Smart Sidebar"
              className={`absolute top-1/3 z-30 h-16 w-1.5 rounded-full bg-white/70 transition-all hover:w-2 ${
                state.sidebarSide === 'right' ? 'right-1' : 'left-1'
              }`}
            />
            {sidebarOpen && (
              <div
                className={`absolute top-1/4 z-30 flex flex-col gap-2 rounded-2xl border border-white/25 p-2 text-white backdrop-blur-md ${
                  state.sidebarSide === 'right' ? 'right-3' : 'left-3'
                }`}
                style={{ backgroundColor: `rgba(15, 23, 42, ${state.sidebarOpacity})` }}
              >
                {[
                  { label: 'Screenshot', icon: Scissors },
                  { label: 'Calculator', icon: Calculator },
                  { label: 'Notes', icon: FileText },
                  { label: 'Translate', icon: Languages },
                ].map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <button
                      key={tool.label}
                      type="button"
                      onClick={() => {
                        onNotify(`Smart Sidebar triggered ${tool.label}`);
                        setSidebarOpen(false);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25"
                      title={tool.label}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* Screen Switcher Bar */}
      <div className="flex flex-wrap items-center justify-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80">
        {screenTabs.map((tab) => {
          const active = state.activePreviewScreen === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onUpdate('activePreviewScreen', tab.id)}
              className={`min-h-[30px] whitespace-nowrap shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                active
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
