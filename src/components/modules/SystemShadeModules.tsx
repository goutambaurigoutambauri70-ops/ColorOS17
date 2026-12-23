import React, { useState } from 'react';
import { Bell, Bluetooth, Flashlight, Navigation, Plane, Plus, RotateCw, Signal, Trash2, Wifi } from 'lucide-react';
import { StudioState } from '../../types/coloros';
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
  logAccess: (event: string, module: string, result?: 'Allowed' | 'Blocked' | 'Prompted') => void;
  notify: (msg: string) => void;
}

export function ControlCenterModule({ state, update }: Props) {
  const tiles = [
    { key: 'wifiOn' as const, label: 'Wi-Fi', icon: Wifi, on: state.wifiOn },
    { key: 'bluetoothOn' as const, label: 'Bluetooth', icon: Bluetooth, on: state.bluetoothOn },
    { key: 'mobileDataOn' as const, label: 'Mobile Data', icon: Signal, on: state.mobileDataOn },
    { key: 'airplaneOn' as const, label: 'Airplane Mode', icon: Plane, on: state.airplaneOn },
    { key: 'flashlightOn' as const, label: 'Flashlight', icon: Flashlight, on: state.flashlightOn },
    { key: 'autoRotateOn' as const, label: 'Auto Rotate', icon: RotateCw, on: state.autoRotateOn },
    { key: 'locationOn' as const, label: 'Location', icon: Navigation, on: state.locationOn },
    { key: 'dndOn' as const, label: 'Do Not Disturb', icon: Bell, on: state.dndOn },
  ];

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Quick Settings Tiles"
          description="Toggle live states mirrored immediately inside the Control Center device preview."
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {tiles.map((tile) => {
            const Icon = tile.icon;
            return (
              <button
                key={tile.key}
                type="button"
                onClick={() => update(tile.key, !tile.on)}
                className={`flex min-h-[72px] flex-col items-start justify-between rounded-xl border p-3 text-left transition-colors ${
                  tile.on
                    ? 'border-transparent text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
                style={tile.on ? { backgroundColor: state.accentColor } : undefined}
              >
                <Icon className="h-4 w-4" />
                <div>
                  <div className="text-xs font-semibold">{tile.label}</div>
                  <div className={`text-[11px] ${tile.on ? 'text-white/80' : 'text-slate-400'}`}>
                    {tile.on ? 'On' : 'Off'}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </SurfacePanel>

      <SurfacePanel>
        <PanelTitle title="Brightness, Sound & Tile Geometry" />
        <RangeSlider
          label="Display brightness"
          value={state.brightness}
          min={10}
          max={100}
          unit="%"
          onChange={(v) => update('brightness', v)}
        />
        <RangeSlider
          label="Media volume"
          value={state.mediaVolume}
          min={0}
          max={100}
          unit="%"
          onChange={(v) => update('mediaVolume', v)}
        />
        <SettingRow
          label="Quick Settings tile shape"
          control={
            <SegmentedTabs
              value={state.qsTileShape}
              onChange={(v) => update('qsTileShape', v)}
              options={[
                { value: 'rounded', label: 'Rounded' },
                { value: 'pill', label: 'Pill' },
                { value: 'circle', label: 'Soft' },
              ]}
            />
          }
        />
      </SurfacePanel>

      <CapabilityNote
        title="Android System API mapping"
        detail="Flashlight uses CameraManager.setTorchMode(); Wi-Fi/Bluetooth/DND open real system panel intents on Android 10+ due to OS security restrictions."
      />
    </div>
  );
}

export function NotificationCenterModule({ state, update, logAccess, notify }: Props) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const addNotification = () => {
    if (!title.trim()) return;
    update('notifications', [
      {
        id: `n-${Date.now()}`,
        app: 'Studio Preview',
        title: title.trim(),
        body: body.trim() || 'Captured notification preview record.',
        time: 'Just now',
        category: 'alert',
        privateContent: false,
        read: false,
      },
      ...state.notifications,
    ]);
    setTitle('');
    setBody('');
    update('activePreviewScreen', 'notifications');
    notify('Added notification to panel & local history');
  };

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Notification Listener Service"
          description="Explicit user authorization controls live notification capture in Android."
        />
        <SettingRow
          label="Authorize listener simulation"
          description="Reflects BIND_NOTIFICATION_LISTENER_SERVICE consent state."
          control={
            <ToggleSwitch
              label="Authorize notification listener"
              checked={state.notificationListenerAuthorized}
              onChange={(v) => {
                update('notificationListenerAuthorized', v);
                logAccess(
                  v ? 'NotificationListenerService enabled' : 'NotificationListenerService revoked',
                  'Notification Center',
                  v ? 'Allowed' : 'Prompted',
                );
              }}
            />
          }
        />
        <SettingRow
          label="Hide sensitive content on lock screen"
          description="Masks message previews marked private until unlocked."
          control={
            <ToggleSwitch
              label="Hide sensitive content on lock screen"
              checked={state.hidePrivateOnLock}
              onChange={(v) => update('hidePrivateOnLock', v)}
            />
          }
        />
      </SurfacePanel>

      <SurfacePanel>
        <PanelTitle title="Add Preview Notification" />
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Notification title"
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <input
            type="text"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Short message body"
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <ActionButton variant="primary" onClick={addNotification}>
            <Plus className="h-3.5 w-3.5" />
            Send
          </ActionButton>
        </div>
      </SurfacePanel>

      <SurfacePanel>
        <PanelTitle
          title="Captured History"
          description={`${state.notifications.length} stored records`}
          action={
            <ActionButton
              onClick={() => {
                update('notifications', []);
                notify('Cleared notification history');
              }}
            >
              Clear All
            </ActionButton>
          }
        />
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {state.notifications.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">No stored notifications.</p>
          ) : (
            state.notifications.map((n) => (
              <div key={n.id} className="flex items-start justify-between gap-4 py-3">
                <div className="min-w-0">
                  <div className="text-xs text-slate-400">
                    {n.app} · {n.time} {n.privateContent ? '· Private' : ''}
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                    {n.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{n.body}</div>
                </div>
                <button
                  type="button"
                  aria-label="Delete notification"
                  onClick={() => update('notifications', state.notifications.filter((x) => x.id !== n.id))}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-rose-600 dark:hover:bg-slate-800"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </SurfacePanel>
    </div>
  );
}

export function LockScreenModule({ state, update }: Props) {
  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Clock Typography & Layout"
          description="Pick one of five clock designs rendered on both Lock Screen and Always-On Display."
        />
        <SettingRow
          label="Clock style"
          control={
            <SegmentedTabs
              value={state.clockStyle}
              onChange={(v) => {
                update('clockStyle', v);
                update('activePreviewScreen', 'lockscreen');
              }}
              options={[
                { value: 'editorial', label: 'Editorial' },
                { value: 'stacked', label: 'Stacked' },
                { value: 'split', label: 'Split' },
                { value: 'minimal', label: 'Minimal' },
                { value: 'analog', label: 'Analog' },
              ]}
            />
          }
        />
        <RangeSlider
          label="Clock scale"
          value={state.clockSize}
          min={42}
          max={68}
          unit="px"
          onChange={(v) => update('clockSize', v)}
        />
        <SettingRow
          label="Show date readout"
          control={
            <ToggleSwitch label="Show date" checked={state.showDate} onChange={(v) => update('showDate', v)} />
          }
        />
        <SettingRow
          label="Show battery status card"
          control={
            <ToggleSwitch
              label="Show battery"
              checked={state.showBatteryOnLock}
              onChange={(v) => update('showBatteryOnLock', v)}
            />
          }
        />
      </SurfacePanel>

      <SurfacePanel>
        <PanelTitle title="Fingerprint & Charging Animation" />
        <SettingRow
          label="Fingerprint ring animation"
          control={
            <SegmentedTabs
              value={state.fingerprintStyle}
              onChange={(v) => update('fingerprintStyle', v)}
              options={[
                { value: 'ripple', label: 'Ripple' },
                { value: 'halo', label: 'Halo' },
                { value: 'grid', label: 'Matrix' },
              ]}
            />
          }
        />
        <SettingRow
          label="Charging animation overlay"
          description="Displays accent ring pulse on the lock screen preview."
          control={
            <ToggleSwitch
              label="Charging animation"
              checked={state.chargingAnimation}
              onChange={(v) => update('chargingAnimation', v)}
            />
          }
        />
      </SurfacePanel>
    </div>
  );
}

export function AodModule({ state, update }: Props) {
  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Always-On Display Configuration"
          description="OLED-friendly black background preview synced with your Lock Screen clock."
          action={
            <ActionButton onClick={() => update('activePreviewScreen', 'aod')}>
              Preview AOD
            </ActionButton>
          }
        />
        <SettingRow
          label="Enable AOD Preview"
          control={
            <ToggleSwitch
              label="Enable AOD"
              checked={state.aodEnabled}
              onChange={(v) => update('aodEnabled', v)}
            />
          }
        />
        <RangeSlider
          label="Ambient brightness"
          value={state.aodBrightness}
          min={20}
          max={100}
          unit="%"
          onChange={(v) => {
            update('aodBrightness', v);
            update('activePreviewScreen', 'aod');
          }}
        />
        <SettingRow
          label="Show unread notification count"
          control={
            <ToggleSwitch
              label="Show notification count on AOD"
              checked={state.aodShowNotifications}
              onChange={(v) => update('aodShowNotifications', v)}
            />
          }
        />
      </SurfacePanel>
      <CapabilityNote
        title="OEM limitation"
        detail="Android restricts third-party apps from replacing firmware Always-On Display. The native project provides an in-app OLED ambient preview and system Display settings shortcut."
      />
    </div>
  );
}
