import React from 'react';
import { EdgeStyle, IslandMode, StudioState } from '../../types/coloros';
import {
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
}

export function DynamicIslandModule({ state, update }: Props) {
  const modes: { value: IslandMode; label: string }[] = [
    { value: 'idle', label: 'Idle' },
    { value: 'music', label: 'Music' },
    { value: 'charging', label: 'Charging' },
    { value: 'timer', label: 'Timer' },
    { value: 'call', label: 'Call' },
  ];

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Dynamic Island Pro"
          description="Interactive pill positioned at the top cutout of the device preview. Click the pill inside the preview to expand it."
        />
        <SettingRow
          label="Enable Dynamic Island"
          control={
            <ToggleSwitch
              label="Enable Dynamic Island"
              checked={state.dynamicIslandEnabled}
              onChange={(v) => update('dynamicIslandEnabled', v)}
            />
          }
        />
        <SettingRow
          label="Active capsule state"
          control={
            <SegmentedTabs
              value={state.islandMode}
              onChange={(v) => update('islandMode', v)}
              options={modes}
            />
          }
        />
        <RangeSlider
          label="Capsule scale"
          value={Math.round(state.islandScale * 100)}
          min={85}
          max={125}
          unit="%"
          onChange={(v) => update('islandScale', v / 100)}
        />
        <div className="pt-2">
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
            Now Playing Track Title
          </label>
          <input
            type="text"
            value={state.musicTrack}
            onChange={(e) => update('musicTrack', e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      </SurfacePanel>
    </div>
  );
}

export function EdgeLightingModule({ state, update }: Props) {
  const styles: { value: EdgeStyle; label: string }[] = [
    { value: 'glow', label: 'Glow' },
    { value: 'dual', label: 'Dual' },
    { value: 'comet', label: 'Comet' },
    { value: 'breath', label: 'Breath' },
  ];

  const colors = ['#0F9D78', '#2563EB', '#E11D48', '#D97706', '#6366F1', '#14B8A6'];

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Edge Lighting Pro"
          description="Perimeter glow notification indicator surrounding the device screen frame."
        />
        <SettingRow
          label="Enable Edge Lighting"
          control={
            <ToggleSwitch
              label="Enable Edge Lighting"
              checked={state.edgeLightingEnabled}
              onChange={(v) => update('edgeLightingEnabled', v)}
            />
          }
        />
        <SettingRow
          label="Animation style"
          control={
            <SegmentedTabs
              value={state.edgeStyle}
              onChange={(v) => update('edgeStyle', v)}
              options={styles}
            />
          }
        />
        <RangeSlider
          label="Stroke intensity"
          value={state.edgeWidth}
          min={1}
          max={6}
          unit="px"
          onChange={(v) => update('edgeWidth', v)}
        />
        <div className="pt-2">
          <div className="mb-2 text-sm font-medium text-slate-800 dark:text-slate-200">
            Edge hue
          </div>
          <div className="flex flex-wrap gap-2">
            {colors.map((c) => (
              <button
                key={c}
                type="button"
                aria-label={`Set edge color ${c}`}
                onClick={() => update('edgeColor', c)}
                className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-105 ${
                  state.edgeColor === c ? 'border-slate-900 dark:border-white' : 'border-transparent'
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>
      </SurfacePanel>
    </div>
  );
}

export function SmartSidebarModule({ state, update }: Props) {
  const allTools = ['Screenshot', 'Calculator', 'Notes', 'Translate', 'Recorder', 'Files'];
  const toggleTool = (tool: string) => {
    const exists = state.sidebarTools.includes(tool);
    update(
      'sidebarTools',
      exists ? state.sidebarTools.filter((t) => t !== tool) : [...state.sidebarTools, tool],
    );
  };

  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Smart Sidebar Dock"
          description="Tap the slim white handle along the edge of the live device preview to open the floating toolbar."
        />
        <SettingRow
          label="Enable Smart Sidebar"
          control={
            <ToggleSwitch
              label="Enable Smart Sidebar"
              checked={state.smartSidebarEnabled}
              onChange={(v) => update('smartSidebarEnabled', v)}
            />
          }
        />
        <SettingRow
          label="Edge anchor side"
          control={
            <SegmentedTabs
              value={state.sidebarSide}
              onChange={(v) => update('sidebarSide', v)}
              options={[
                { value: 'right', label: 'Right Edge' },
                { value: 'left', label: 'Left Edge' },
              ]}
            />
          }
        />
        <RangeSlider
          label="Panel opacity"
          value={Math.round(state.sidebarOpacity * 100)}
          min={40}
          max={100}
          unit="%"
          onChange={(v) => update('sidebarOpacity', v / 100)}
        />
        <div className="pt-2">
          <div className="mb-2 text-sm font-medium text-slate-800 dark:text-slate-200">
            Pinned quick tools
          </div>
          <div className="flex flex-wrap gap-2">
            {allTools.map((tool) => {
              const active = state.sidebarTools.includes(tool);
              return (
                <button
                  key={tool}
                  type="button"
                  onClick={() => toggleTool(tool)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'coloros-accent-bg border-transparent text-white'
                      : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {tool}
                </button>
              );
            })}
          </div>
        </div>
      </SurfacePanel>
    </div>
  );
}

export function GesturesModule({ state, update }: Props) {
  return (
    <div className="space-y-6">
      <SurfacePanel>
        <PanelTitle
          title="Gesture Control Center"
          description="Configure screen-off shortcuts, capture gestures, and navigation edge sensitivity."
        />
        <SettingRow
          label="Double-tap to sleep / wake"
          control={
            <ToggleSwitch
              label="Double-tap sleep"
              checked={state.gestureDoubleTapSleep}
              onChange={(v) => update('gestureDoubleTapSleep', v)}
            />
          }
        />
        <SettingRow
          label="Swipe down for global search"
          control={
            <ToggleSwitch
              label="Swipe down search"
              checked={state.gestureSwipeDownSearch}
              onChange={(v) => update('gestureSwipeDownSearch', v)}
            />
          }
        />
        <SettingRow
          label="Three-finger screenshot"
          control={
            <ToggleSwitch
              label="Three-finger screenshot"
              checked={state.gestureThreeFingerShot}
              onChange={(v) => update('gestureThreeFingerShot', v)}
            />
          }
        />
        <SettingRow
          label="Flip device to mute incoming calls"
          control={
            <ToggleSwitch
              label="Flip to mute"
              checked={state.gestureFlipMute}
              onChange={(v) => update('gestureFlipMute', v)}
            />
          }
        />
        <SettingRow
          label="Draw O to launch camera"
          control={
            <ToggleSwitch
              label="Circle to launch camera"
              checked={state.gestureCircleToLaunch}
              onChange={(v) => update('gestureCircleToLaunch', v)}
            />
          }
        />
        <RangeSlider
          label="Back gesture edge sensitivity"
          value={state.gestureBackSensitivity}
          min={20}
          max={100}
          unit="%"
          onChange={(v) => update('gestureBackSensitivity', v)}
        />
      </SurfacePanel>
    </div>
  );
}
