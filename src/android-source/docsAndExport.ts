import JSZip from 'jszip';
import { CORE_KOTLIN_FILES } from './coreKotlin';
import { FEATURES_PART_1_FILES } from './featuresPart1';
import { FEATURES_PART_2_FILES } from './featuresPart2';
import { AndroidProjectFile, GRADLE_AND_MANIFEST_FILES } from './gradleAndManifest';

const DOC_FILES: AndroidProjectFile[] = [
  {
    path: 'README.md',
    category: 'Docs',
    language: 'markdown',
    content: `# ColorOS 17 Studio — Alpha 26 (Complete Experience + Real Android Launcher)

Complete native Android Studio project built with **Kotlin**, **Jetpack Compose**, **Material 3**, **DataStore**, **Room**, **WorkManager**, **BiometricPrompt**, and **Gradle Version Catalogs**.

## What Changed in Alpha 26
All working Alpha 25 **Real Android Launcher** features (\`LauncherHomeActivity\`, \`MAIN\`+\`HOME\`+\`DEFAULT\`, \`PackageManager\` App Drawer, Folders, Dock, Search, Long-Press options, \`RoleManager\` Default Launcher verification) are preserved and upgraded with the complete ColorOS 17-inspired Studio experience:

- **Control Center (\`LIVE\` / \`PERM\`)**: Blur & transparency presets, live media volume slider, live brightness slider (requires \`WRITE_SETTINGS\`), flashlight, Wi-Fi/Bluetooth/Internet/Airplane/DND/Battery tiles, and real media key controls.
- **Notification Center (\`PERM\`)**: Separate screen + swipe-down shade with live Notification Access verification, search, dismiss/clear, and tap-to-open source app.
- **Lock Screen Studio (\`PREVIEW\` + custom wallpaper)**: 5 clock styles (including Canvas Analog), clock color palette, shortcuts toggle, and custom photo wallpaper.
- **Fingerprint Studio (\`PREVIEW\` + real \`BiometricPrompt\`)**: 5 optical Canvas animations (Aurora, Ripple, Starlight, Pulse, Neon), haptic feedback, and live device biometric test prompt.
- **Creator Studio (\`LIVE\`)**: Offline procedural 1080×1920 PNG wallpaper generator (Aurora, Mesh, Prism, Minimal × 4 palettes + seed slider) saved locally and applied straight to Home Screen.
- **Dynamic Island (\`LIVE\` + \`PERM\`)**: Live battery charging indicator, real \`AudioManager.isMusicActive\` music controls, notification listener preview, and expandable pill inside both Studio and Home Screen.
- **Edge Lighting (\`PREVIEW\` + Home overlay)**: Animated Canvas sweep/pulse/aurora/corner glow with customizable color, thickness, and speed (automatically paused in Low-RAM Optimization Mode).
- **Theme, Icon, Widget & Wallpaper Studios**: 5 one-tap Theme presets, live icon shape/size/monochrome filter + real third-party Icon Pack intent detection (ADW/Nova/Lawnchair), Clock/Calendar/Battery/Music/offline-Weather widgets, and custom photo/gradient wallpapers.
- **Smart Sidebar & Gesture Center (\`LIVE\`)**: Real pinned-app edge handle on Home Screen (left/right side), swipe-down (Control Center / Notifications / Search), and double-tap (Studio / AOD Preview).
- **Animation Center & Haptics (\`LIVE\`)**: Global speed scale (\`0.5x–2.0x\`), transition style presets, reduced motion toggle, haptic feedback toggle, and Low-RAM Optimization Mode.
- **App Lock, Private Folder & Privacy Dashboard (\`LIVE\`)**: Biometric-gated App Lock for launches from ColorOS 17 Home/Drawer, Private Folder vault hiding selected apps from Home/Drawer/Dock/Sidebar, and live permission audit.
- **Encrypted Backup & Restore (\`LIVE\`)**: Real \`CreateDocument\`/\`OpenDocument\` JSON export/import with optional **AES-256-GCM** password encryption (PBKDF2 + random salt/IV, Android 7–17 KDF fallback) and SHA-256 verification.

## Build Instructions
1. Debug APK: \`gradle --no-daemon assembleDebug\` → \`app/build/outputs/apk/debug/app-debug.apk\`
2. Release AAB: \`gradle --no-daemon bundleRelease\` → \`app/build/outputs/bundle/release/app-release.aab\`
`,
  },
  {
    path: 'BUILD_AND_SIGNING.md',
    category: 'Docs',
    language: 'markdown',
    content: `# Build & Release Signing Guide (APK + AAB)

## 1. Debug APK
\`\`\`bash
gradle --no-daemon assembleDebug
\`\`\`
Output: \`app/build/outputs/apk/debug/app-debug.apk\`

## 2. Generate a Release Keystore (one-time)
\`\`\`bash
keytool -genkeypair -v -keystore coloros17-release.jks \\
  -keyalg RSA -keysize 2048 -validity 10000 -alias coloros17_release
\`\`\`

## 3. Configure Signing Environment Variables
\`\`\`bash
export COLOROS_KEYSTORE_PATH="/path/to/coloros17-release.jks"
export COLOROS_STORE_PASSWORD="YOUR_PASSWORD"
export COLOROS_KEY_ALIAS="coloros17_release"
export COLOROS_KEY_PASSWORD="YOUR_KEY_PASSWORD"
\`\`\`

## 4. Build Google Play App Bundle (AAB)
\`\`\`bash
gradle --no-daemon bundleRelease
\`\`\`
Output: \`app/build/outputs/bundle/release/app-release.aab\`
`,
  },
  {
    path: 'TESTING_CHECKLIST.md',
    category: 'Docs',
    language: 'markdown',
    content: `# Alpha 26 ColorOS 17 Studio & Real Launcher Checklist

## Build & Install
- [ ] Gradle build succeeds with JDK 17 & Gradle 8.10.2 (\`assembleDebug\`)
- [ ] Release AAB builds cleanly with R8 enabled (\`bundleRelease\`)
- [ ] APK installs cleanly over Alpha 25 and opens Studio Dashboard

## Real Launcher (LIVE)
- [ ] ColorOS 17 Home remains selectable as Android Default Home App
- [ ] Home button opens \`LauncherHomeActivity\` with icons, folders, dock & search
- [ ] Swipe-up opens App Drawer with cached real app icons, categories & hidden apps
- [ ] Swipe-down triggers configured action (Control Center / Notifications / Search)
- [ ] Double-tap triggers configured action (Studio Dashboard / AOD Preview)
- [ ] Smart Sidebar edge handle opens pinned apps from left or right edge

## Studios & Overlays
- [ ] Control Center live volume slider, flashlight & system quick settings tiles work
- [ ] Brightness slider requests \`WRITE_SETTINGS\` when not granted, updates brightness once granted
- [ ] Notification Center detects Notification Access honestly and shows/dismisses captured cards
- [ ] Dynamic Island displays real battery charging %, music active controls & latest notification
- [ ] Edge Lighting animates smoothly with chosen style, color, thickness & speed (pauses in Low-RAM Mode)
- [ ] Fingerprint Studio animates 5 Canvas optical effects and triggers real BiometricPrompt test
- [ ] Creator Studio generates a 1080×1920 PNG wallpaper offline and applies it immediately to Home
- [ ] Theme presets, Icon shapes/monochrome & installed Icon Pack detection work truthfully
- [ ] Widget Studio shows live Calendar, Battery, Music controls, Clock pin & editable offline Weather preset
- [ ] Animation Center speed scale (\`0.5x–2.0x\`) and Haptic Feedback toggle work immediately
- [ ] App Lock prompts biometrics when launching locked apps from ColorOS 17 Home or App Drawer
- [ ] Private Folder hides selected apps from Home/Folders/Dock/Sidebar/Drawer behind BiometricPrompt
- [ ] Privacy Dashboard reflects live permission statuses
- [ ] Backup & Restore exports/imports plain JSON and AES-256-GCM password-encrypted backup with SHA-256 check
`,
  },
  {
    path: 'DEVELOPMENT_REPORT.md',
    category: 'Docs',
    language: 'markdown',
    content: `# ColorOS 17 Studio (Alpha 26) — Honest Development & Audit Report

## Verification Scope & Environment Status
- **Static source audit completed in this workspace** across all **65 exported Android project files** (plus 5 docs/CI files = **70 total files in ZIP**).
- Checked: Kotlin brace/string/comment balance, local/framework imports, \`ColorOSNavHost\` route coverage (29/29 routes wired), \`StudioPreferences\` method calls, \`FragmentActivity\` migration for \`BiometricPrompt\`, \`AndroidManifest.xml\` intent filters & permissions, resource references, ProGuard release rules, and Android 7–17 (\`minSdk = 24\` / \`targetSdk = 35\`) API guards.
- **Not executed inside this web container:** Gradle APK/AAB compilation (\`assembleDebug\` / \`bundleRelease\`) and live Android device testing — this container has no Android SDK, Gradle binary, or emulator. Run the GitHub Actions workflow (\`.github/workflows/build-android-apk.yml\`) or Android Studio locally to compile and test the APK/AAB on a real phone.

## Bugs Found & Fixed During Final Audit
1. **ControlCenterScreen.kt**: \`canWriteSystemSettings\`, brightness, volume, battery, and music state refresh automatically on \`ON_RESUME\` plus lightweight polling; torch selection verifies \`CameraCharacteristics.FLASH_INFO_AVAILABLE\`.
2. **DynamicIslandScreen.kt**: Battery charging & \`AudioManager.isMusicActive\` poll live every 3 seconds; \`canDrawOverlays\` refreshes on \`ON_RESUME\`; preview mode chips moved outside the dark card for crisp Light/Dark mode legibility.
3. **LauncherHomeScreen.kt**: Double-tap \`"aod"\` gesture opens the in-launcher AOD overlay; Notification Center search field contrast fixed on dark glass; Private Folder apps excluded from Home/Folders/Dock/Sidebar; continuous Edge Lighting pauses when Low-RAM Mode is active.
4. **MainActivity.kt & LauncherHomeActivity.kt**: Upgraded from \`ComponentActivity\` to \`FragmentActivity\` so \`androidx.biometric.BiometricPrompt\` works reliably across App Lock, Private Folder, and Fingerprint Studio.
5. **CreatorStudioScreen.kt**: Saves procedural 1080×1920 PNG wallpapers using timestamped filenames (removing old generated files) so Home Screen \`WallpaperLayer\` immediately reloads the newly created image.
6. **BackupScreen.kt**: Added Android 7 (API 24–25) KDF fallback alongside \`PBKDF2WithHmacSHA256\` and stores the \`kdf\` identifier in the AES-256-GCM JSON envelope.
7. **app/proguard-rules.pro**: Explicit keep rule for \`AutomationWorker\` in Release AAB builds.

## Feature Capability Breakdown (35-Item Alpha 26 Spec)

### 1. Fully Completed / Real Android API Features (\`LIVE\`)
- **Real Default Launcher (\`LauncherHomeActivity\`)**: Separate \`MAIN\` + \`HOME\` + \`DEFAULT\` activity (\`exported="true"\`, \`singleTask\`, \`stateNotNeeded="true"\`). Preserved from working Alpha 25 baseline.
- **Default Launcher Selection**: \`RoleManager.ROLE_HOME\` (API 29+) with \`ACTION_HOME_SETTINGS\` fallback, honest \`ON_RESUME\` verification, and OEM guides.
- **App Drawer, Search & Categories**: Real \`PackageManager\` discovery, cached app icons (\`LruCache\`), search, A–Z / Z–A / Category grouping, Hidden Apps manager, and real app launching.
- **Home Screen Layout**: Custom photo/gradient/generated/system wallpapers, clock styles (incl. Canvas analog), grid columns/spacing/icon size/labels, frosted Dock Bar, 2×2 App Folders, long-press options.
- **Control Center (core controls)**: Real Flashlight (\`CameraManager\`), real Media Volume slider (\`AudioManager\`), real media key buttons, Dark Mode toggle, and official Wi-Fi/Bluetooth/Internet/Airplane/DND/Battery system panels.
- **Smart Sidebar & Gestures**: Real left/right pinned-app edge handle on Home Screen, swipe-up App Drawer, swipe-down (Control Center / Notifications / Search), double-tap (Studio / AOD Preview).
- **Animation Center & Haptics**: Global speed scale (\`0.5x–2.0x\`), transition style presets, reduced motion toggle, and tactile haptic feedback preference.
- **App Lock & Private Folder**: Real \`BiometricPrompt\` gate on launching locked apps from ColorOS 17 Home/Drawer; Private Folder hides chosen apps from Home/Folders/Dock/Sidebar/Drawer. *(Scope note: launcher-level lock protects launches inside ColorOS 17 Studio/Home, not system Settings or Recents.)*
- **Creator Studio**: Offline procedural 1080×1920 PNG wallpaper generator (Aurora, Mesh, Prism, Minimal × 4 palettes + seed slider) applied straight to Home Screen.
- **Encrypted Backup & Restore**: Real SAF \`CreateDocument\` / \`OpenDocument\` JSON export & import with optional **AES-256-GCM** password encryption + SHA-256 checksum verification.
- **Widgets (Home Clock, Calendar, Battery, Music)**: Real pinned AppWidget clock, live current-month Calendar grid, polled Battery card, and real media-key Music controller.
- **Icon Pack Detection**: Real \`PackageManager\` intent discovery for installed ADW / Nova / Lawnchair icon packs. *(Full XML \`appfilter.xml\` icon remapping is not yet implemented.)*
- **Clipboard History, Automation, Performance, Font & Sound, Privacy Dashboard, Assistant, Advanced Settings**: All active with Room DB / WorkManager / live memory & permission audits / Low-RAM mode / icon cache clear / OEM guides.

### 2. Partially Completed / Special Android Permission Required (\`PERM\`)
- **Notification Center & Dynamic Island Alerts**: Real \`NotificationListenerService\` stored locally in Room; requires manual **Notification Access** grant in Android Settings.
- **System Brightness Slider**: Reads/writes \`Settings.System.SCREEN_BRIGHTNESS\`; requires **Modify System Settings** (\`WRITE_SETTINGS\`).
- **Floating Overlays Outside Launcher**: Requires **Display over other apps** (\`SYSTEM_ALERT_WINDOW\`). Inside ColorOS 17 Home, Dynamic Island & Edge Lighting render natively without overlays.
- **Wi-Fi / Bluetooth / Airplane / DND Quick Tiles**: Android 10+ prohibits silent third-party radio toggles, so these open official Android Settings Panels.
- **Biometric App Lock & Vault**: Requires enrolled screen lock/fingerprint/biometrics on the device.

### 3. In-App Visual Previews & Customization Studios (\`PREVIEW\`)
- **Lock Screen Studio**: Interactive custom preview with 5 clock styles, colors, wallpaper, and shortcut toggles (Android blocks replacing the secure system keyguard).
- **Always-On Display (AOD)**: Interactive black-screen preview with live clock & battery % (also accessible via Home double-tap).
- **Fingerprint Animation Studio**: 5 optical Canvas unlock animations with haptics and real \`BiometricPrompt\` test trigger (system unlock animation is controlled by the OEM firmware).
- **Edge Lighting**: Smooth Canvas glow inside Studio & Home Screen (not a system-wide window over other apps).
- **Weather Widget**: Offline editable city/temperature/condition preset (zero network/tracking permissions requested).
- **Screenshot Studio**: Launches system accessibility/settings guidance for screenshots.
- **Third-party Icon Pack XML Mapping**: Detection is \`LIVE\`; applying individual external pack drawables via \`appfilter.xml\` is deferred to a future build.
`,
  },
  {
    path: '.github/workflows/build-android-apk.yml',
    category: 'Docs',
    language: 'markdown',
    content: `name: Build Android APK & AAB

on:
  workflow_dispatch:
  push:
    branches:
      - main
    paths:
      - 'src/android-source/**'
      - 'scripts/export-android-project.ts'
      - 'package.json'
      - '.github/workflows/build-android-apk.yml'

jobs:
  build-android:
    name: Build Debug APK & Release AAB
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Install dependencies (for tsx generator)
        run: npm install --no-audit --no-fund --legacy-peer-deps tsx

      - name: Generate native Android Studio project
        run: npx tsx scripts/export-android-project.ts android-build

      - name: Setup JDK 17
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: '17'

      - name: Setup Gradle 8.10.2
        uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: '8.10.2'

      - name: Build Debug APK
        working-directory: android-build
        run: gradle --no-daemon assembleDebug

      - name: Build Release AAB
        working-directory: android-build
        run: gradle --no-daemon bundleRelease

      - name: Upload Debug APK artifact
        uses: actions/upload-artifact@v4
        with:
          name: ColorOS17-Alpha26-Debug-APK
          path: android-build/app/build/outputs/apk/debug/app-debug.apk
          if-no-files-found: error

      - name: Upload Release AAB artifact
        uses: actions/upload-artifact@v4
        with:
          name: ColorOS17-Alpha26-Release-AAB
          path: android-build/app/build/outputs/bundle/release/app-release.aab
          if-no-files-found: error
`,
  },
];

export const ALL_ANDROID_PROJECT_FILES: AndroidProjectFile[] = [
  ...GRADLE_AND_MANIFEST_FILES,
  ...CORE_KOTLIN_FILES,
  ...FEATURES_PART_1_FILES,
  ...FEATURES_PART_2_FILES,
  ...DOC_FILES,
];

export async function downloadAndroidProjectZip(): Promise<void> {
  const zip = new JSZip();
  for (const file of ALL_ANDROID_PROJECT_FILES) {
    zip.file(file.path, file.content);
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'ColorOS17-Alpha26-ColorOS17-Experience-AndroidProject.zip';
  anchor.click();
  URL.revokeObjectURL(url);
}
