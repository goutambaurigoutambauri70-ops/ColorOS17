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
    content: `# ColorOS 17 Inspired — Alpha 24 Final Edition

Complete native Android Studio project built with **Kotlin**, **Jetpack Compose**, **Material 3**, **DataStore**, **Room**, **WorkManager**, **BiometricPrompt**, and **Gradle Version Catalogs**.

## Specifications
- **Minimum SDK**: Android 7.0 (API 24)
- **Target / Compile SDK**: Android 15 (API 35) — ready for Android 16/17 API guards
- **Package Name**: \`com.coloros17.alpha24\`
- **Network**: Offline-first, zero ads, zero telemetry

## Quick Start in Android Studio
1. Extract this ZIP archive to a local folder.
2. Open the folder in **Android Studio Ladybug (2024.2+) or newer**.
3. Wait for Gradle Sync to resolve \`gradle/libs.versions.toml\`.
4. Connect an Android device or start an emulator (API 24+).
5. Click **Run** (\`app\`).

## Important Real-World Android Limitations
- \`Always-On Display\`, \`Edge Lighting\`, and \`Dynamic Island\` operate as authorized in-app previews or optional \`SYSTEM_ALERT_WINDOW\` overlays because Android does not permit third-party apps to replace firmware SystemUI.
- \`NotificationListenerService\` requires explicit user authorization inside **Settings > Notification Access**.
- \`Wi-Fi / Bluetooth / DND\` toggles launch official Android Settings Panels on Android 10+.
`,
  },
  {
    path: 'BUILD_AND_SIGNING.md',
    category: 'Docs',
    language: 'markdown',
    content: `# Build & Release Signing Guide (APK + AAB)

## 1. Debug APK
\`\`\`bash
./gradlew assembleDebug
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

## 4. Build Signed Release APK
\`\`\`bash
./gradlew assembleRelease
\`\`\`
Output: \`app/build/outputs/apk/release/app-release.apk\`

## 5. Build Google Play App Bundle (AAB)
\`\`\`bash
./gradlew bundleRelease
\`\`\`
Output: \`app/build/outputs/bundle/release/app-release.aab\`
`,
  },
  {
    path: 'TESTING_CHECKLIST.md',
    category: 'Docs',
    language: 'markdown',
    content: `# Alpha 24 Device & Compilation Testing Checklist

- [ ] Gradle sync succeeds cleanly with JDK 17
- [ ] Debug APK builds (\`./gradlew assembleDebug\`)
- [ ] Release APK builds with R8 enabled (\`./gradlew assembleRelease\`)
- [ ] Release AAB builds (\`./gradlew bundleRelease\`)
- [ ] App installs and launches on API 24 (Android 7.0) and latest Android
- [ ] Navigation across all 25 routes works without crashes
- [ ] DataStore persists dark mode, accent color, icon shape, clock style, and grid size
- [ ] NotificationListenerService authorization prompt opens and captures records when granted
- [ ] Document Picker imports wallpaper without broad storage permission
- [ ] BiometricPrompt reports enrolled/unavailable status gracefully
- [ ] OEM battery/auto-start shortcuts tested on OPPO, Realme, Samsung, Xiaomi, Vivo, and Pixel
- [ ] Foldable/tablet resize preserves layout legibility
`,
  },
  {
    path: 'ALPHA_MATRIX.md',
    category: 'Docs',
    language: 'markdown',
    content: `# Alpha 01–24 Coverage Matrix

| Alpha | Module Mapping |
| --- | --- |
| Alpha 01–02 | \`feature/home\`, \`core/designsystem\`, \`core/navigation\` |
| Alpha 03 | \`feature/controlcenter\` |
| Alpha 04–05 | \`feature/notifications\` + \`ColorOSNotificationListener\` |
| Alpha 06 | \`feature/lockscreen\`, \`feature/widgets\` |
| Alpha 07 | \`feature/icons\` |
| Alpha 08 | \`feature/wallpapers\`, \`feature/aod\`, \`feature/lockscreen\` |
| Alpha 09 | \`feature/wallpapers\`, \`feature/appdrawer\`, \`feature/launcher\`, \`feature/widgets\` |
| Alpha 10 | \`feature/themes\`, \`feature/backup\` |
| Alpha 11 | \`feature/dynamicisland\`, \`feature/edgelighting\`, \`feature/gestures\`, \`feature/security\` |
| Alpha 12 | \`feature/assistant\`, \`feature/automation\`, \`feature/performance\` |
| Alpha 13 | \`feature/personalization\`, \`feature/fontsound\` |
| Alpha 14 | \`feature/security\`, \`feature/backup\` |
| Alpha 15 | \`feature/themes\`, \`feature/icons\`, \`feature/widgets\`, \`feature/launcher\` |
| Alpha 16 | \`core/compat/OemCompatibility.kt\`, \`feature/settings\` |
| Alpha 17 | \`feature/launcher\`, \`feature/home\` |
| Alpha 18 | \`feature/lockscreen\`, \`feature/dynamicisland\`, \`feature/edgelighting\` |
| Alpha 19 | \`feature/sidebar\`, \`feature/screenshot\`, \`feature/clipboard\`, \`feature/fontsound\` |
| Alpha 20 | \`feature/performance\` |
| Alpha 21 | \`core/navigation/ColorOSNavHost.kt\` |
| Alpha 22 | \`feature/security\`, \`feature/backup\`, \`core/common/SafeIntents.kt\` |
| Alpha 23 | \`core/designsystem/Theme.kt\`, responsive Compose grids |
| Alpha 24 | Complete Gradle + Kotlin source, ProGuard rules, APK/AAB build docs |
`,
  },
  {
    path: '.github/workflows/build-android.yml',
    category: 'Docs',
    language: 'markdown',
    content: `name: Build Android APK & AAB

on:
  workflow_dispatch:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: '17'
      - uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: '8.10.2'
      - name: Build Debug APK
        run: gradle --no-daemon assembleDebug
      - name: Build Release AAB
        run: gradle --no-daemon bundleRelease
      - uses: actions/upload-artifact@v4
        with:
          name: ColorOS17-Alpha24-Debug-APK
          path: app/build/outputs/apk/debug/app-debug.apk
      - uses: actions/upload-artifact@v4
        with:
          name: ColorOS17-Alpha24-Release-AAB
          path: app/build/outputs/bundle/release/app-release.aab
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
  anchor.download = 'ColorOS17-Inspired-Alpha24-AndroidProject.zip';
  anchor.click();
  URL.revokeObjectURL(url);
}
