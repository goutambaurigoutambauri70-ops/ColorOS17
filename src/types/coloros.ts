export type ModuleId =
  | 'home'
  | 'launcher'
  | 'appdrawer'
  | 'controlcenter'
  | 'notifications'
  | 'lockscreen'
  | 'aod'
  | 'personalization'
  | 'themes'
  | 'icons'
  | 'widgets'
  | 'wallpapers'
  | 'dynamicisland'
  | 'edgelighting'
  | 'sidebar'
  | 'gestures'
  | 'screenshot'
  | 'clipboard'
  | 'fontsound'
  | 'assistant'
  | 'automation'
  | 'security'
  | 'performance'
  | 'backup'
  | 'settings'
  | 'androidsource';

export type PreviewScreen =
  | 'home'
  | 'lockscreen'
  | 'aod'
  | 'controlcenter'
  | 'notifications'
  | 'appdrawer';

export type DeviceFormFactor = 'phone' | 'foldable' | 'tablet';
export type IconShape = 'circle' | 'squircle' | 'rounded' | 'teardrop';
export type ClockStyle = 'editorial' | 'stacked' | 'minimal' | 'analog' | 'split';
export type DrawerMode = 'grid' | 'alphabetical' | 'categories';
export type FolderStyle = 'glass' | 'solid' | 'outlined';
export type IslandMode = 'idle' | 'music' | 'charging' | 'timer' | 'call';
export type EdgeStyle = 'glow' | 'dual' | 'comet' | 'breath';
export type OemProfile = 'OPPO' | 'Realme' | 'Samsung' | 'Xiaomi' | 'Vivo' | 'Standard Android';
export type FontChoice = 'jakarta' | 'dm' | 'mono';
export type SoundProfile = 'chime' | 'glass' | 'crisp' | 'zen';
export type UserProfile = 'Personal' | 'Work' | 'Minimal';

export interface NotificationItem {
  id: string;
  app: string;
  title: string;
  body: string;
  time: string;
  category: 'message' | 'system' | 'media' | 'alert';
  privateContent: boolean;
  read: boolean;
}

export interface AutomationRule {
  id: string;
  name: string;
  trigger: string;
  action: string;
  enabled: boolean;
  runCount: number;
  lastRun?: string;
}

export interface ClipboardItem {
  id: string;
  text: string;
  pinned: boolean;
  timestamp: string;
  category: 'text' | 'link' | 'code';
}

export interface AppShortcutItem {
  id: string;
  name: string;
  pkg: string;
  category: 'Social' | 'Tools' | 'Media' | 'System';
  color: string;
  symbol: string;
  locked: boolean;
  usageMinutes: number;
  folder?: string;
}

export interface WidgetConfig {
  id: string;
  title: string;
  kind: 'weather' | 'clock' | 'music' | 'battery' | 'usage' | 'calendar';
  size: '2x1' | '2x2' | '4x1';
  enabled: boolean;
  tintOpacity: number;
}

export interface ThemePreset {
  id: string;
  name: string;
  subtitle: string;
  accent: string;
  darkMode: boolean;
  wallpaperId: string;
  iconShape: IconShape;
  clockStyle: ClockStyle;
  edgeColor: string;
  glassOpacity: number;
  author: string;
}

export interface WallpaperItem {
  id: string;
  name: string;
  category: 'Official' | 'Depth' | 'OLED' | 'Custom';
  url: string;
  depthReady: boolean;
  palette: string[];
  description: string;
}

export interface AccessLogItem {
  id: string;
  event: string;
  module: string;
  timestamp: string;
  result: 'Allowed' | 'Blocked' | 'Prompted';
}

export interface StudioState {
  // Appearance & Personalization
  darkMode: boolean;
  accentColor: string;
  fontChoice: FontChoice;
  fontScale: number;
  glassmorphism: boolean;
  blurIntensity: number;
  glassOpacity: number;
  springMotion: boolean;
  reducedMotion: boolean;
  lowEndMode: boolean;
  hapticsEnabled: boolean;
  hapticStrength: number;
  soundProfile: SoundProfile;
  soundVolume: number;

  // Device Preview & Compatibility
  deviceFormFactor: DeviceFormFactor;
  orientation: 'portrait' | 'landscape';
  oemProfile: OemProfile;
  activeProfile: UserProfile;
  activePreviewScreen: PreviewScreen;

  // Wallpaper & Lock Screen & AOD
  selectedWallpaperId: string;
  customWallpapers: WallpaperItem[];
  depthEffect: boolean;
  parallaxStrength: number;
  clockStyle: ClockStyle;
  clockSize: number;
  showDate: boolean;
  showBatteryOnLock: boolean;
  aodEnabled: boolean;
  aodBrightness: number;
  aodShowNotifications: boolean;
  fingerprintStyle: 'ripple' | 'halo' | 'grid';
  chargingAnimation: boolean;

  // Launcher, Drawer & Icons
  iconShape: IconShape;
  iconSize: number;
  showIconLabels: boolean;
  adaptiveIcons: boolean;
  gridColumns: number;
  gridRows: number;
  folderStyle: FolderStyle;
  drawerMode: DrawerMode;
  showAppSuggestions: boolean;
  appBadgeCount: boolean;

  // Control Center & Quick Settings
  wifiOn: boolean;
  bluetoothOn: boolean;
  mobileDataOn: boolean;
  airplaneOn: boolean;
  flashlightOn: boolean;
  dndOn: boolean;
  autoRotateOn: boolean;
  nfcOn: boolean;
  locationOn: boolean;
  hotspotOn: boolean;
  brightness: number;
  mediaVolume: number;
  qsTileShape: 'rounded' | 'circle' | 'pill';

  // Notifications
  notifications: NotificationItem[];
  notificationListenerAuthorized: boolean;
  hidePrivateOnLock: boolean;
  musicPlaying: boolean;
  musicTrack: string;
  musicArtist: string;

  // Dynamic Island & Edge Lighting & Sidebar
  dynamicIslandEnabled: boolean;
  islandMode: IslandMode;
  islandScale: number;
  edgeLightingEnabled: boolean;
  edgeStyle: EdgeStyle;
  edgeColor: string;
  edgeWidth: number;
  smartSidebarEnabled: boolean;
  sidebarSide: 'right' | 'left';
  sidebarOpacity: number;
  sidebarTools: string[];

  // Gestures
  gestureDoubleTapSleep: boolean;
  gestureSwipeDownSearch: boolean;
  gestureThreeFingerShot: boolean;
  gestureFlipMute: boolean;
  gestureCircleToLaunch: boolean;
  gestureBackSensitivity: number;

  // Widgets, Themes, Clipboard, Automation
  widgets: WidgetConfig[];
  activeThemeId: string;
  savedThemes: ThemePreset[];
  clipboardHistory: ClipboardItem[];
  automationRules: AutomationRule[];
  customActions: { id: string; label: string; command: string }[];

  // Security & Privacy
  appLockEnabled: boolean;
  appLockPin: string;
  privateFolderUnlocked: boolean;
  biometricReady: boolean;
  encryptedBackupEnabled: boolean;
  lockedApps: string[];
  privateNotes: string[];
  accessLogs: AccessLogItem[];
  permissions: {
    id: string;
    name: string;
    purpose: string;
    granted: boolean;
    androidApi: string;
  }[];

  // Performance
  ramLimitMb: number;
  batterySaverMode: boolean;
  stabilityGuard: boolean;
  frameRateCap: 60 | 90 | 120;
  apps: AppShortcutItem[];
}

export interface ModuleDefinition {
  id: ModuleId;
  number: string;
  title: string;
  shortTitle: string;
  group:
    | 'Core Experience'
    | 'Visual Studios'
    | 'Overlays & Input'
    | 'Utilities & Media'
    | 'Intelligence & System'
    | 'Source Project';
  alphaTag: string;
  description: string;
  previewTarget?: PreviewScreen;
}

export interface AlphaMilestone {
  alpha: string;
  title: string;
  status: 'Integrated' | 'Android API';
  moduleIds: ModuleId[];
  features: string;
}
