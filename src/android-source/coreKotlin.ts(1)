import { AndroidProjectFile } from './gradleAndManifest';

export const CORE_KOTLIN_FILES: AndroidProjectFile[] = [
  {
    path: 'app/src/main/java/com/coloros17/alpha24/ColorOSApp.kt',
    category: 'Core Kotlin',
    language: 'kotlin',
    content: `package com.coloros17.alpha24

import android.app.Application
import com.coloros17.alpha24.core.data.StudioPreferences
import com.coloros17.alpha24.core.database.ColorOSDatabase

class ColorOSApp : Application() {
    lateinit var database: ColorOSDatabase
        private set

    lateinit var preferences: StudioPreferences
        private set

    override fun onCreate() {
        super.onCreate()
        database = ColorOSDatabase.getInstance(this)
        preferences = StudioPreferences(this)
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/MainActivity.kt',
    category: 'Core Kotlin',
    language: 'kotlin',
    content: `package com.coloros17.alpha24

import android.os.Bundle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.fragment.app.FragmentActivity
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.ColorOSTheme
import com.coloros17.alpha24.core.navigation.ColorOSNavHost

class MainActivity : FragmentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        val app = application as ColorOSApp
        setContent {
            val prefs by app.preferences.state.collectAsState(initial = StudioConfig())
            ColorOSTheme(
                darkTheme = prefs.darkMode,
                accentHex = prefs.accentHex
            ) {
                ColorOSNavHost(app = app, config = prefs)
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/LauncherHomeActivity.kt',
    category: 'Core Kotlin',
    language: 'kotlin',
    content: `package com.coloros17.alpha24

import android.content.Intent
import android.os.Build
import android.os.Bundle
import android.view.WindowManager
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.fragment.app.FragmentActivity
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.ColorOSTheme
import com.coloros17.alpha24.feature.launcher.LauncherHomeScreen
import kotlinx.coroutines.flow.MutableStateFlow

class LauncherHomeActivity : FragmentActivity() {
    private val homePressSignal = MutableStateFlow(0)

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            window.setDecorFitsSystemWindows(false)
        } else {
            @Suppress("DEPRECATION")
            window.addFlags(WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS)
        }

        val app = application as ColorOSApp
        setContent {
            val prefs by app.preferences.state.collectAsState(initial = StudioConfig())
            val homeSignal by homePressSignal.collectAsState()
            ColorOSTheme(
                darkTheme = prefs.darkMode,
                accentHex = prefs.accentHex
            ) {
                LauncherHomeScreen(
                    app = app,
                    config = prefs,
                    homeSignal = homeSignal
                )
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        val isHome = intent.hasCategory(Intent.CATEGORY_HOME) || intent.action == Intent.ACTION_MAIN
        if (isHome) {
            homePressSignal.value += 1
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/core/common/SafeIntents.kt',
    category: 'Core Kotlin',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.core.common

import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.media.AudioManager
import android.net.Uri
import android.os.BatteryManager
import android.os.Build
import android.provider.Settings
import android.view.KeyEvent
import androidx.core.app.NotificationManagerCompat
import com.coloros17.alpha24.LauncherHomeActivity
import com.coloros17.alpha24.MainActivity

data class BatteryStatus(
    val levelPercent: Int,
    val isCharging: Boolean,
    val chargeSource: String
)

object SafeIntents {
    fun launchSafely(context: Context, intent: Intent): Boolean {
        return try {
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            if (intent.resolveActivity(context.packageManager) != null) {
                context.startActivity(intent)
                true
            } else {
                false
            }
        } catch (_: Exception) {
            false
        }
    }

    fun isNotificationAccessEnabled(context: Context): Boolean {
        return try {
            NotificationManagerCompat.getEnabledListenerPackages(context).contains(context.packageName)
        } catch (_: Exception) {
            false
        }
    }

    fun canWriteSystemSettings(context: Context): Boolean {
        return try {
            Settings.System.canWrite(context)
        } catch (_: Exception) {
            false
        }
    }

    fun canDrawOverlays(context: Context): Boolean {
        return try {
            Settings.canDrawOverlays(context)
        } catch (_: Exception) {
            false
        }
    }

    fun readBatteryStatus(context: Context): BatteryStatus {
        return try {
            val intent = context.registerReceiver(null, IntentFilter(Intent.ACTION_BATTERY_CHANGED))
            val level = intent?.getIntExtra(BatteryManager.EXTRA_LEVEL, -1) ?: -1
            val scale = intent?.getIntExtra(BatteryManager.EXTRA_SCALE, 100) ?: 100
            val pct = if (level >= 0 && scale > 0) ((level * 100f) / scale).toInt().coerceIn(0, 100) else 0
            val status = intent?.getIntExtra(BatteryManager.EXTRA_STATUS, -1) ?: -1
            val plugged = intent?.getIntExtra(BatteryManager.EXTRA_PLUGGED, 0) ?: 0
            val isCharging = status == BatteryManager.BATTERY_STATUS_CHARGING || status == BatteryManager.BATTERY_STATUS_FULL
            val source = when (plugged) {
                BatteryManager.BATTERY_PLUGGED_AC -> "Fast AC"
                BatteryManager.BATTERY_PLUGGED_USB -> "USB"
                BatteryManager.BATTERY_PLUGGED_WIRELESS -> "Wireless"
                else -> if (isCharging) "Charging" else "Battery"
            }
            BatteryStatus(pct, isCharging, source)
        } catch (_: Exception) {
            BatteryStatus(0, false, "Unknown")
        }
    }

    fun sendMediaKey(context: Context, keyCode: Int): Boolean {
        return try {
            val am = context.getSystemService(Context.AUDIO_SERVICE) as? AudioManager ?: return false
            am.dispatchMediaKeyEvent(KeyEvent(KeyEvent.ACTION_DOWN, keyCode))
            am.dispatchMediaKeyEvent(KeyEvent(KeyEvent.ACTION_UP, keyCode))
            true
        } catch (_: Exception) {
            false
        }
    }

    fun openStudioDashboard(context: Context): Boolean {
        return try {
            val intent = Intent(context, MainActivity::class.java).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
            }
            context.startActivity(intent)
            true
        } catch (_: Exception) {
            false
        }
    }

    fun openLauncherHome(context: Context): Boolean {
        return try {
            val intent = Intent(context, LauncherHomeActivity::class.java).apply {
                action = Intent.ACTION_MAIN
                addCategory(Intent.CATEGORY_HOME)
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
            }
            context.startActivity(intent)
            true
        } catch (_: Exception) {
            false
        }
    }

    fun openAppInfo(context: Context, packageName: String): Boolean {
        val intent = Intent(
            Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
            Uri.parse("package:\$packageName")
        )
        return launchSafely(context, intent)
    }

    fun requestUninstallApp(context: Context, packageName: String): Boolean {
        val intent = Intent(Intent.ACTION_DELETE, Uri.parse("package:\$packageName"))
        return launchSafely(context, intent)
    }

    fun openNotificationListenerSettings(context: Context): Boolean =
        launchSafely(context, Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS))

    fun openWriteSettings(context: Context): Boolean {
        val intent = Intent(
            Settings.ACTION_MANAGE_WRITE_SETTINGS,
            Uri.parse("package:\${context.packageName}")
        )
        return launchSafely(context, intent) || openAppInfo(context, context.packageName)
    }

    fun openOverlaySettings(context: Context): Boolean {
        val intent = Intent(
            Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
            Uri.parse("package:\${context.packageName}")
        )
        return launchSafely(context, intent) || openAppInfo(context, context.packageName)
    }

    fun openDisplaySettings(context: Context): Boolean =
        launchSafely(context, Intent(Settings.ACTION_DISPLAY_SETTINGS))

    fun openSoundSettings(context: Context): Boolean =
        launchSafely(context, Intent(Settings.ACTION_SOUND_SETTINGS))

    fun openBluetoothSettings(context: Context): Boolean =
        launchSafely(context, Intent(Settings.ACTION_BLUETOOTH_SETTINGS))

    fun openAirplaneModeSettings(context: Context): Boolean =
        launchSafely(context, Intent(Settings.ACTION_AIRPLANE_MODE_SETTINGS))

    fun openDndSettings(context: Context): Boolean =
        launchSafely(context, Intent(Settings.ACTION_NOTIFICATION_POLICY_ACCESS_SETTINGS)) ||
            launchSafely(context, Intent(Settings.ACTION_SOUND_SETTINGS))

    fun openInternetPanel(context: Context): Boolean {
        val action = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            Settings.Panel.ACTION_INTERNET_CONNECTIVITY
        } else {
            Settings.ACTION_WIRELESS_SETTINGS
        }
        return launchSafely(context, Intent(action))
    }

    fun openWifiPanel(context: Context): Boolean {
        val action = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            Settings.Panel.ACTION_WIFI
        } else {
            Settings.ACTION_WIFI_SETTINGS
        }
        return launchSafely(context, Intent(action))
    }

    fun openBatterySettings(context: Context): Boolean =
        launchSafely(context, Intent(Settings.ACTION_BATTERY_SAVER_SETTINGS))
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/core/compat/OemCompatibility.kt',
    category: 'Core Kotlin',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.core.compat

import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.os.Build
import com.coloros17.alpha24.core.common.SafeIntents

enum class OemFamily { OPPO, REALME, SAMSUNG, XIAOMI, VIVO, STANDARD }

object OemCompatibility {
    fun detectOem(): OemFamily {
        val mfg = Build.MANUFACTURER.orEmpty().lowercase()
        return when {
            "oppo" in mfg || "oneplus" in mfg -> OemFamily.OPPO
            "realme" in mfg -> OemFamily.REALME
            "samsung" in mfg -> OemFamily.SAMSUNG
            "xiaomi" in mfg || "redmi" in mfg || "poco" in mfg -> OemFamily.XIAOMI
            "vivo" in mfg || "iqoo" in mfg -> OemFamily.VIVO
            else -> OemFamily.STANDARD
        }
    }

    fun defaultLauncherGuide(oem: OemFamily = detectOem()): String {
        return when (oem) {
            OemFamily.OPPO -> "Settings > Apps > Default apps > Home app > Select ColorOS 17 Home."
            OemFamily.REALME -> "Settings > Apps > Default apps > Home app > Select ColorOS 17 Home. If prompted on Realme UI, confirm 'Always'."
            OemFamily.SAMSUNG -> "Settings > Apps > Choose default apps > Home app > Select ColorOS 17 Home."
            OemFamily.XIAOMI -> "Settings > Home screen > Default launcher > Select ColorOS 17 Home. On HyperOS/MIUI, disable 'System launcher lock' if shown."
            OemFamily.VIVO -> "Settings > Apps > Default apps > Home app > Select ColorOS 17 Home. (Some Vivo devices require enabling 'Change system home screen' in Security settings.)"
            OemFamily.STANDARD -> "Settings > Apps > Default apps > Home app > Select ColorOS 17 Home."
        }
    }

    fun openAutoStartSettings(context: Context): Boolean {
        val candidates = listOf(
            ComponentName("com.coloros.safecenter", "com.coloros.safecenter.permission.startup.StartupAppListActivity"),
            ComponentName("com.oplus.safecenter", "com.oplus.safecenter.permission.startup.StartupAppListActivity"),
            ComponentName("com.miui.securitycenter", "com.miui.permcenter.autostart.AutoStartManagementActivity"),
            ComponentName("com.vivo.permissionmanager", "com.vivo.permissionmanager.activity.BgStartUpManagerActivity"),
            ComponentName("com.samsung.android.lool", "com.samsung.android.sm.ui.battery.BatteryActivity")
        )
        for (cn in candidates) {
            val intent = Intent().apply { component = cn }
            if (SafeIntents.launchSafely(context, intent)) return true
        }
        return SafeIntents.openBatterySettings(context)
    }

    fun supportsDynamicBlur(): Boolean = Build.VERSION.SDK_INT >= Build.VERSION_CODES.S
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/core/data/StudioPreferences.kt',
    category: 'Core Kotlin',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.core.data

import android.content.Context
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.floatPreferencesKey
import androidx.datastore.preferences.core.intPreferencesKey
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map
import org.json.JSONObject

private val Context.studioDataStore by preferencesDataStore(name = "coloros17_studio_prefs")

data class StudioConfig(
    val darkMode: Boolean = false,
    val accentHex: String = "#0F9D78",
    val iconShape: String = "squircle",
    val iconMonochrome: Boolean = false,
    val clockStyle: String = "editorial",
    val lockClockColorHex: String = "#FFFFFF",
    val lockWallpaperMode: String = "gradient_emerald",
    val lockShowShortcuts: Boolean = true,
    val gridColumns: Int = 4,
    val iconSizeDp: Int = 54,
    val gridSpacingDp: Int = 12,
    val showAppLabels: Boolean = true,
    val wallpaperMode: String = "gradient_emerald",
    val wallpaperUri: String = "",
    val dockPackagesJson: String = "[]",
    val pinnedHomePackagesJson: String = "[]",
    val hiddenPackagesJson: String = "[]",
    val foldersJson: String = "[]",
    val customAppLabelsJson: String = "{}",
    val drawerSortMode: String = "az",
    val ccBlurLevel: Float = 0.72f,
    val ccTransparency: Float = 0.84f,
    val dynamicIslandEnabled: Boolean = true,
    val dynamicIslandStyle: String = "pill",
    val islandShowMusic: Boolean = true,
    val islandShowCharging: Boolean = true,
    val islandShowNotifs: Boolean = true,
    val edgeLightingEnabled: Boolean = true,
    val edgeLightingColorHex: String = "#0F9D78",
    val edgeLightingStyle: String = "wave",
    val edgeLightingThicknessDp: Float = 4f,
    val edgeLightingSpeed: Float = 1.0f,
    val smartSidebarEnabled: Boolean = true,
    val sidebarSide: String = "right",
    val sidebarAppsJson: String = "[]",
    val gestureSwipeDownAction: String = "control_center",
    val gestureDoubleTapAction: String = "aod",
    val animationSpeed: Float = 1.0f,
    val transitionStyle: String = "fluid",
    val reducedMotion: Boolean = false,
    val lowEndMode: Boolean = false,
    val hapticsEnabled: Boolean = true,
    val fingerprintStyle: String = "aurora",
    val privatePackagesJson: String = "[]",
    val lockedPackagesJson: String = "[]",
    val weatherCityLabel: String = "Local Preset",
    val weatherTempLabel: String = "26°C",
    val weatherCondLabel: String = "Partly Cloudy",
    val appLockEnabled: Boolean = true,
    val aodEnabled: Boolean = true
) {
    fun toBackupJson(): String {
        return JSONObject().apply {
            put("schema", 26)
            put("darkMode", darkMode)
            put("accentHex", accentHex)
            put("iconShape", iconShape)
            put("iconMonochrome", iconMonochrome)
            put("clockStyle", clockStyle)
            put("lockClockColorHex", lockClockColorHex)
            put("lockWallpaperMode", lockWallpaperMode)
            put("lockShowShortcuts", lockShowShortcuts)
            put("gridColumns", gridColumns)
            put("iconSizeDp", iconSizeDp)
            put("gridSpacingDp", gridSpacingDp)
            put("showAppLabels", showAppLabels)
            put("wallpaperMode", wallpaperMode)
            put("wallpaperUri", wallpaperUri)
            put("dockPackagesJson", dockPackagesJson)
            put("pinnedHomePackagesJson", pinnedHomePackagesJson)
            put("hiddenPackagesJson", hiddenPackagesJson)
            put("privatePackagesJson", privatePackagesJson)
            put("lockedPackagesJson", lockedPackagesJson)
            put("foldersJson", foldersJson)
            put("customAppLabelsJson", customAppLabelsJson)
            put("drawerSortMode", drawerSortMode)
            put("ccBlurLevel", ccBlurLevel.toDouble())
            put("ccTransparency", ccTransparency.toDouble())
            put("dynamicIslandEnabled", dynamicIslandEnabled)
            put("dynamicIslandStyle", dynamicIslandStyle)
            put("islandShowMusic", islandShowMusic)
            put("islandShowCharging", islandShowCharging)
            put("islandShowNotifs", islandShowNotifs)
            put("edgeLightingEnabled", edgeLightingEnabled)
            put("edgeLightingColorHex", edgeLightingColorHex)
            put("edgeLightingStyle", edgeLightingStyle)
            put("edgeLightingThicknessDp", edgeLightingThicknessDp.toDouble())
            put("edgeLightingSpeed", edgeLightingSpeed.toDouble())
            put("smartSidebarEnabled", smartSidebarEnabled)
            put("sidebarSide", sidebarSide)
            put("sidebarAppsJson", sidebarAppsJson)
            put("gestureSwipeDownAction", gestureSwipeDownAction)
            put("gestureDoubleTapAction", gestureDoubleTapAction)
            put("animationSpeed", animationSpeed.toDouble())
            put("transitionStyle", transitionStyle)
            put("reducedMotion", reducedMotion)
            put("lowEndMode", lowEndMode)
            put("hapticsEnabled", hapticsEnabled)
            put("fingerprintStyle", fingerprintStyle)
            put("weatherCityLabel", weatherCityLabel)
            put("weatherTempLabel", weatherTempLabel)
            put("weatherCondLabel", weatherCondLabel)
            put("appLockEnabled", appLockEnabled)
            put("aodEnabled", aodEnabled)
        }.toString(2)
    }
}

class StudioPreferences(private val context: Context) {
    private object Keys {
        val DARK_MODE = booleanPreferencesKey("dark_mode")
        val ACCENT_HEX = stringPreferencesKey("accent_hex")
        val ICON_SHAPE = stringPreferencesKey("icon_shape")
        val ICON_MONOCHROME = booleanPreferencesKey("icon_monochrome")
        val CLOCK_STYLE = stringPreferencesKey("clock_style")
        val LOCK_CLOCK_COLOR = stringPreferencesKey("lock_clock_color")
        val LOCK_WALLPAPER_MODE = stringPreferencesKey("lock_wallpaper_mode")
        val LOCK_SHOW_SHORTCUTS = booleanPreferencesKey("lock_show_shortcuts")
        val GRID_COLUMNS = intPreferencesKey("grid_columns")
        val ICON_SIZE_DP = intPreferencesKey("icon_size_dp")
        val GRID_SPACING_DP = intPreferencesKey("grid_spacing_dp")
        val SHOW_APP_LABELS = booleanPreferencesKey("show_app_labels")
        val WALLPAPER_MODE = stringPreferencesKey("wallpaper_mode")
        val WALLPAPER_URI = stringPreferencesKey("wallpaper_uri")
        val DOCK_PACKAGES_JSON = stringPreferencesKey("dock_packages_json")
        val PINNED_HOME_PACKAGES_JSON = stringPreferencesKey("pinned_home_packages_json")
        val HIDDEN_PACKAGES_JSON = stringPreferencesKey("hidden_packages_json")
        val FOLDERS_JSON = stringPreferencesKey("folders_json")
        val CUSTOM_APP_LABELS_JSON = stringPreferencesKey("custom_app_labels_json")
        val DRAWER_SORT_MODE = stringPreferencesKey("drawer_sort_mode")
        val CC_BLUR = floatPreferencesKey("cc_blur_level")
        val CC_TRANSPARENCY = floatPreferencesKey("cc_transparency")
        val DYNAMIC_ISLAND = booleanPreferencesKey("dynamic_island")
        val ISLAND_STYLE = stringPreferencesKey("island_style")
        val ISLAND_SHOW_MUSIC = booleanPreferencesKey("island_show_music")
        val ISLAND_SHOW_CHARGING = booleanPreferencesKey("island_show_charging")
        val ISLAND_SHOW_NOTIFS = booleanPreferencesKey("island_show_notifs")
        val EDGE_LIGHTING = booleanPreferencesKey("edge_lighting")
        val EDGE_COLOR = stringPreferencesKey("edge_color_hex")
        val EDGE_STYLE = stringPreferencesKey("edge_style")
        val EDGE_THICKNESS = floatPreferencesKey("edge_thickness_dp")
        val EDGE_SPEED = floatPreferencesKey("edge_speed")
        val SMART_SIDEBAR = booleanPreferencesKey("smart_sidebar")
        val SIDEBAR_SIDE = stringPreferencesKey("sidebar_side")
        val SIDEBAR_APPS_JSON = stringPreferencesKey("sidebar_apps_json")
        val GESTURE_SWIPE_DOWN = stringPreferencesKey("gesture_swipe_down")
        val GESTURE_DOUBLE_TAP = stringPreferencesKey("gesture_double_tap")
        val ANIMATION_SPEED = floatPreferencesKey("animation_speed")
        val TRANSITION_STYLE = stringPreferencesKey("transition_style")
        val REDUCED_MOTION = booleanPreferencesKey("reduced_motion")
        val LOW_END_MODE = booleanPreferencesKey("low_end_mode")
        val HAPTICS_ENABLED = booleanPreferencesKey("haptics_enabled")
        val FINGERPRINT_STYLE = stringPreferencesKey("fingerprint_style")
        val PRIVATE_PACKAGES_JSON = stringPreferencesKey("private_packages_json")
        val LOCKED_PACKAGES_JSON = stringPreferencesKey("locked_packages_json")
        val WEATHER_CITY = stringPreferencesKey("weather_city_label")
        val WEATHER_TEMP = stringPreferencesKey("weather_temp_label")
        val WEATHER_COND = stringPreferencesKey("weather_cond_label")
        val APP_LOCK = booleanPreferencesKey("app_lock")
        val AOD_ENABLED = booleanPreferencesKey("aod_enabled")
    }

    val state: Flow<StudioConfig> = context.studioDataStore.data.map { p ->
        StudioConfig(
            darkMode = p[Keys.DARK_MODE] ?: false,
            accentHex = p[Keys.ACCENT_HEX] ?: "#0F9D78",
            iconShape = p[Keys.ICON_SHAPE] ?: "squircle",
            iconMonochrome = p[Keys.ICON_MONOCHROME] ?: false,
            clockStyle = p[Keys.CLOCK_STYLE] ?: "editorial",
            lockClockColorHex = p[Keys.LOCK_CLOCK_COLOR] ?: "#FFFFFF",
            lockWallpaperMode = p[Keys.LOCK_WALLPAPER_MODE] ?: "gradient_emerald",
            lockShowShortcuts = p[Keys.LOCK_SHOW_SHORTCUTS] ?: true,
            gridColumns = (p[Keys.GRID_COLUMNS] ?: 4).coerceIn(3, 5),
            iconSizeDp = (p[Keys.ICON_SIZE_DP] ?: 54).coerceIn(40, 72),
            gridSpacingDp = (p[Keys.GRID_SPACING_DP] ?: 12).coerceIn(6, 24),
            showAppLabels = p[Keys.SHOW_APP_LABELS] ?: true,
            wallpaperMode = p[Keys.WALLPAPER_MODE] ?: "gradient_emerald",
            wallpaperUri = p[Keys.WALLPAPER_URI] ?: "",
            dockPackagesJson = p[Keys.DOCK_PACKAGES_JSON] ?: "[]",
            pinnedHomePackagesJson = p[Keys.PINNED_HOME_PACKAGES_JSON] ?: "[]",
            hiddenPackagesJson = p[Keys.HIDDEN_PACKAGES_JSON] ?: "[]",
            foldersJson = p[Keys.FOLDERS_JSON] ?: "[]",
            customAppLabelsJson = p[Keys.CUSTOM_APP_LABELS_JSON] ?: "{}",
            drawerSortMode = p[Keys.DRAWER_SORT_MODE] ?: "az",
            ccBlurLevel = (p[Keys.CC_BLUR] ?: 0.72f).coerceIn(0f, 1f),
            ccTransparency = (p[Keys.CC_TRANSPARENCY] ?: 0.84f).coerceIn(0.45f, 1f),
            dynamicIslandEnabled = p[Keys.DYNAMIC_ISLAND] ?: true,
            dynamicIslandStyle = p[Keys.ISLAND_STYLE] ?: "pill",
            islandShowMusic = p[Keys.ISLAND_SHOW_MUSIC] ?: true,
            islandShowCharging = p[Keys.ISLAND_SHOW_CHARGING] ?: true,
            islandShowNotifs = p[Keys.ISLAND_SHOW_NOTIFS] ?: true,
            edgeLightingEnabled = p[Keys.EDGE_LIGHTING] ?: true,
            edgeLightingColorHex = p[Keys.EDGE_COLOR] ?: "#0F9D78",
            edgeLightingStyle = p[Keys.EDGE_STYLE] ?: "wave",
            edgeLightingThicknessDp = (p[Keys.EDGE_THICKNESS] ?: 4f).coerceIn(2f, 10f),
            edgeLightingSpeed = (p[Keys.EDGE_SPEED] ?: 1.0f).coerceIn(0.5f, 2.0f),
            smartSidebarEnabled = p[Keys.SMART_SIDEBAR] ?: true,
            sidebarSide = p[Keys.SIDEBAR_SIDE] ?: "right",
            sidebarAppsJson = p[Keys.SIDEBAR_APPS_JSON] ?: "[]",
            gestureSwipeDownAction = p[Keys.GESTURE_SWIPE_DOWN] ?: "control_center",
            gestureDoubleTapAction = p[Keys.GESTURE_DOUBLE_TAP] ?: "aod",
            animationSpeed = (p[Keys.ANIMATION_SPEED] ?: 1.0f).coerceIn(0.5f, 2.0f),
            transitionStyle = p[Keys.TRANSITION_STYLE] ?: "fluid",
            reducedMotion = p[Keys.REDUCED_MOTION] ?: false,
            lowEndMode = p[Keys.LOW_END_MODE] ?: false,
            hapticsEnabled = p[Keys.HAPTICS_ENABLED] ?: true,
            fingerprintStyle = p[Keys.FINGERPRINT_STYLE] ?: "aurora",
            privatePackagesJson = p[Keys.PRIVATE_PACKAGES_JSON] ?: "[]",
            lockedPackagesJson = p[Keys.LOCKED_PACKAGES_JSON] ?: "[]",
            weatherCityLabel = p[Keys.WEATHER_CITY] ?: "Local Preset",
            weatherTempLabel = p[Keys.WEATHER_TEMP] ?: "26°C",
            weatherCondLabel = p[Keys.WEATHER_COND] ?: "Partly Cloudy",
            appLockEnabled = p[Keys.APP_LOCK] ?: true,
            aodEnabled = p[Keys.AOD_ENABLED] ?: true
        )
    }

    suspend fun setDarkMode(enabled: Boolean) { context.studioDataStore.edit { it[Keys.DARK_MODE] = enabled } }
    suspend fun setAccentHex(hex: String) { context.studioDataStore.edit { it[Keys.ACCENT_HEX] = hex } }
    suspend fun setIconShape(shape: String) { context.studioDataStore.edit { it[Keys.ICON_SHAPE] = shape } }
    suspend fun setIconMonochrome(enabled: Boolean) { context.studioDataStore.edit { it[Keys.ICON_MONOCHROME] = enabled } }
    suspend fun setClockStyle(style: String) { context.studioDataStore.edit { it[Keys.CLOCK_STYLE] = style } }
    suspend fun setLockClockColorHex(hex: String) { context.studioDataStore.edit { it[Keys.LOCK_CLOCK_COLOR] = hex } }
    suspend fun setLockWallpaperMode(mode: String) { context.studioDataStore.edit { it[Keys.LOCK_WALLPAPER_MODE] = mode } }
    suspend fun setLockShowShortcuts(show: Boolean) { context.studioDataStore.edit { it[Keys.LOCK_SHOW_SHORTCUTS] = show } }
    suspend fun setWallpaperUri(uri: String) {
        context.studioDataStore.edit {
            it[Keys.WALLPAPER_URI] = uri
            if (uri.isNotBlank()) it[Keys.WALLPAPER_MODE] = "custom"
        }
    }
    suspend fun setWallpaperMode(mode: String) { context.studioDataStore.edit { it[Keys.WALLPAPER_MODE] = mode } }
    suspend fun setLowEndMode(enabled: Boolean) { context.studioDataStore.edit { it[Keys.LOW_END_MODE] = enabled } }
    suspend fun setReducedMotion(enabled: Boolean) { context.studioDataStore.edit { it[Keys.REDUCED_MOTION] = enabled } }
    suspend fun setHapticsEnabled(enabled: Boolean) { context.studioDataStore.edit { it[Keys.HAPTICS_ENABLED] = enabled } }
    suspend fun setFingerprintStyle(style: String) { context.studioDataStore.edit { it[Keys.FINGERPRINT_STYLE] = style } }
    suspend fun setPrivatePackagesJson(json: String) { context.studioDataStore.edit { it[Keys.PRIVATE_PACKAGES_JSON] = json } }
    suspend fun setLockedPackagesJson(json: String) { context.studioDataStore.edit { it[Keys.LOCKED_PACKAGES_JSON] = json } }
    suspend fun setWeatherPreset(city: String, temp: String, condition: String) {
        context.studioDataStore.edit {
            it[Keys.WEATHER_CITY] = city
            it[Keys.WEATHER_TEMP] = temp
            it[Keys.WEATHER_COND] = condition
        }
    }
    suspend fun setGridColumns(columns: Int) { context.studioDataStore.edit { it[Keys.GRID_COLUMNS] = columns.coerceIn(3, 5) } }
    suspend fun setIconSizeDp(sizeDp: Int) { context.studioDataStore.edit { it[Keys.ICON_SIZE_DP] = sizeDp.coerceIn(40, 72) } }
    suspend fun setGridSpacingDp(spacingDp: Int) { context.studioDataStore.edit { it[Keys.GRID_SPACING_DP] = spacingDp.coerceIn(6, 24) } }
    suspend fun setShowAppLabels(show: Boolean) { context.studioDataStore.edit { it[Keys.SHOW_APP_LABELS] = show } }
    suspend fun setDockPackagesJson(json: String) { context.studioDataStore.edit { it[Keys.DOCK_PACKAGES_JSON] = json } }
    suspend fun setPinnedHomePackagesJson(json: String) { context.studioDataStore.edit { it[Keys.PINNED_HOME_PACKAGES_JSON] = json } }
    suspend fun setHiddenPackagesJson(json: String) { context.studioDataStore.edit { it[Keys.HIDDEN_PACKAGES_JSON] = json } }
    suspend fun setFoldersJson(json: String) { context.studioDataStore.edit { it[Keys.FOLDERS_JSON] = json } }
    suspend fun setCustomAppLabelsJson(json: String) { context.studioDataStore.edit { it[Keys.CUSTOM_APP_LABELS_JSON] = json } }
    suspend fun setDrawerSortMode(mode: String) { context.studioDataStore.edit { it[Keys.DRAWER_SORT_MODE] = mode } }
    suspend fun setCcBlurLevel(level: Float) { context.studioDataStore.edit { it[Keys.CC_BLUR] = level.coerceIn(0f, 1f) } }
    suspend fun setCcTransparency(value: Float) { context.studioDataStore.edit { it[Keys.CC_TRANSPARENCY] = value.coerceIn(0.45f, 1f) } }
    suspend fun setDynamicIslandEnabled(enabled: Boolean) { context.studioDataStore.edit { it[Keys.DYNAMIC_ISLAND] = enabled } }
    suspend fun setDynamicIslandStyle(style: String) { context.studioDataStore.edit { it[Keys.ISLAND_STYLE] = style } }
    suspend fun setIslandShowMusic(show: Boolean) { context.studioDataStore.edit { it[Keys.ISLAND_SHOW_MUSIC] = show } }
    suspend fun setIslandShowCharging(show: Boolean) { context.studioDataStore.edit { it[Keys.ISLAND_SHOW_CHARGING] = show } }
    suspend fun setIslandShowNotifs(show: Boolean) { context.studioDataStore.edit { it[Keys.ISLAND_SHOW_NOTIFS] = show } }
    suspend fun setEdgeLightingEnabled(enabled: Boolean) { context.studioDataStore.edit { it[Keys.EDGE_LIGHTING] = enabled } }
    suspend fun setEdgeLightingColorHex(hex: String) { context.studioDataStore.edit { it[Keys.EDGE_COLOR] = hex } }
    suspend fun setEdgeLightingStyle(style: String) { context.studioDataStore.edit { it[Keys.EDGE_STYLE] = style } }
    suspend fun setEdgeLightingThicknessDp(value: Float) { context.studioDataStore.edit { it[Keys.EDGE_THICKNESS] = value.coerceIn(2f, 10f) } }
    suspend fun setEdgeLightingSpeed(value: Float) { context.studioDataStore.edit { it[Keys.EDGE_SPEED] = value.coerceIn(0.5f, 2.0f) } }
    suspend fun setSmartSidebarEnabled(enabled: Boolean) { context.studioDataStore.edit { it[Keys.SMART_SIDEBAR] = enabled } }
    suspend fun setSidebarSide(side: String) { context.studioDataStore.edit { it[Keys.SIDEBAR_SIDE] = side } }
    suspend fun setSidebarAppsJson(json: String) { context.studioDataStore.edit { it[Keys.SIDEBAR_APPS_JSON] = json } }
    suspend fun setGestureSwipeDownAction(action: String) { context.studioDataStore.edit { it[Keys.GESTURE_SWIPE_DOWN] = action } }
    suspend fun setGestureDoubleTapAction(action: String) { context.studioDataStore.edit { it[Keys.GESTURE_DOUBLE_TAP] = action } }
    suspend fun setAnimationSpeed(speed: Float) { context.studioDataStore.edit { it[Keys.ANIMATION_SPEED] = speed.coerceIn(0.5f, 2.0f) } }
    suspend fun setTransitionStyle(style: String) { context.studioDataStore.edit { it[Keys.TRANSITION_STYLE] = style } }
    suspend fun setAppLockEnabled(enabled: Boolean) { context.studioDataStore.edit { it[Keys.APP_LOCK] = enabled } }

    suspend fun applyThemePreset(
        darkMode: Boolean,
        accentHex: String,
        iconShape: String,
        wallpaperMode: String,
        clockStyle: String
    ) {
        context.studioDataStore.edit {
            it[Keys.DARK_MODE] = darkMode
            it[Keys.ACCENT_HEX] = accentHex
            it[Keys.ICON_SHAPE] = iconShape
            it[Keys.WALLPAPER_MODE] = wallpaperMode
            it[Keys.LOCK_WALLPAPER_MODE] = wallpaperMode
            it[Keys.CLOCK_STYLE] = clockStyle
        }
    }

    suspend fun importBackupJson(json: String): Boolean {
        return try {
            val obj = JSONObject(json)
            context.studioDataStore.edit { p ->
                if (obj.has("darkMode")) p[Keys.DARK_MODE] = obj.optBoolean("darkMode")
                if (obj.has("accentHex")) p[Keys.ACCENT_HEX] = obj.optString("accentHex", "#0F9D78")
                if (obj.has("iconShape")) p[Keys.ICON_SHAPE] = obj.optString("iconShape", "squircle")
                if (obj.has("iconMonochrome")) p[Keys.ICON_MONOCHROME] = obj.optBoolean("iconMonochrome")
                if (obj.has("clockStyle")) p[Keys.CLOCK_STYLE] = obj.optString("clockStyle", "editorial")
                if (obj.has("lockClockColorHex")) p[Keys.LOCK_CLOCK_COLOR] = obj.optString("lockClockColorHex", "#FFFFFF")
                if (obj.has("lockWallpaperMode")) p[Keys.LOCK_WALLPAPER_MODE] = obj.optString("lockWallpaperMode", "gradient_emerald")
                if (obj.has("lockShowShortcuts")) p[Keys.LOCK_SHOW_SHORTCUTS] = obj.optBoolean("lockShowShortcuts", true)
                if (obj.has("gridColumns")) p[Keys.GRID_COLUMNS] = obj.optInt("gridColumns", 4).coerceIn(3, 5)
                if (obj.has("iconSizeDp")) p[Keys.ICON_SIZE_DP] = obj.optInt("iconSizeDp", 54).coerceIn(40, 72)
                if (obj.has("gridSpacingDp")) p[Keys.GRID_SPACING_DP] = obj.optInt("gridSpacingDp", 12).coerceIn(6, 24)
                if (obj.has("showAppLabels")) p[Keys.SHOW_APP_LABELS] = obj.optBoolean("showAppLabels", true)
                if (obj.has("wallpaperMode")) p[Keys.WALLPAPER_MODE] = obj.optString("wallpaperMode", "gradient_emerald")
                if (obj.has("dockPackagesJson")) p[Keys.DOCK_PACKAGES_JSON] = obj.optString("dockPackagesJson", "[]")
                if (obj.has("pinnedHomePackagesJson")) p[Keys.PINNED_HOME_PACKAGES_JSON] = obj.optString("pinnedHomePackagesJson", "[]")
                if (obj.has("hiddenPackagesJson")) p[Keys.HIDDEN_PACKAGES_JSON] = obj.optString("hiddenPackagesJson", "[]")
                if (obj.has("privatePackagesJson")) p[Keys.PRIVATE_PACKAGES_JSON] = obj.optString("privatePackagesJson", "[]")
                if (obj.has("lockedPackagesJson")) p[Keys.LOCKED_PACKAGES_JSON] = obj.optString("lockedPackagesJson", "[]")
                if (obj.has("foldersJson")) p[Keys.FOLDERS_JSON] = obj.optString("foldersJson", "[]")
                if (obj.has("customAppLabelsJson")) p[Keys.CUSTOM_APP_LABELS_JSON] = obj.optString("customAppLabelsJson", "{}")
                if (obj.has("drawerSortMode")) p[Keys.DRAWER_SORT_MODE] = obj.optString("drawerSortMode", "az")
                if (obj.has("ccBlurLevel")) p[Keys.CC_BLUR] = obj.optDouble("ccBlurLevel", 0.72).toFloat().coerceIn(0f, 1f)
                if (obj.has("ccTransparency")) p[Keys.CC_TRANSPARENCY] = obj.optDouble("ccTransparency", 0.84).toFloat().coerceIn(0.45f, 1f)
                if (obj.has("dynamicIslandEnabled")) p[Keys.DYNAMIC_ISLAND] = obj.optBoolean("dynamicIslandEnabled", true)
                if (obj.has("dynamicIslandStyle")) p[Keys.ISLAND_STYLE] = obj.optString("dynamicIslandStyle", "pill")
                if (obj.has("edgeLightingEnabled")) p[Keys.EDGE_LIGHTING] = obj.optBoolean("edgeLightingEnabled", true)
                if (obj.has("edgeLightingColorHex")) p[Keys.EDGE_COLOR] = obj.optString("edgeLightingColorHex", "#0F9D78")
                if (obj.has("edgeLightingStyle")) p[Keys.EDGE_STYLE] = obj.optString("edgeLightingStyle", "wave")
                if (obj.has("edgeLightingThicknessDp")) p[Keys.EDGE_THICKNESS] = obj.optDouble("edgeLightingThicknessDp", 4.0).toFloat().coerceIn(2f, 10f)
                if (obj.has("edgeLightingSpeed")) p[Keys.EDGE_SPEED] = obj.optDouble("edgeLightingSpeed", 1.0).toFloat().coerceIn(0.5f, 2.0f)
                if (obj.has("smartSidebarEnabled")) p[Keys.SMART_SIDEBAR] = obj.optBoolean("smartSidebarEnabled", true)
                if (obj.has("sidebarSide")) p[Keys.SIDEBAR_SIDE] = obj.optString("sidebarSide", "right")
                if (obj.has("sidebarAppsJson")) p[Keys.SIDEBAR_APPS_JSON] = obj.optString("sidebarAppsJson", "[]")
                if (obj.has("gestureSwipeDownAction")) p[Keys.GESTURE_SWIPE_DOWN] = obj.optString("gestureSwipeDownAction", "control_center")
                if (obj.has("gestureDoubleTapAction")) p[Keys.GESTURE_DOUBLE_TAP] = obj.optString("gestureDoubleTapAction", "aod")
                if (obj.has("animationSpeed")) p[Keys.ANIMATION_SPEED] = obj.optDouble("animationSpeed", 1.0).toFloat().coerceIn(0.5f, 2.0f)
                if (obj.has("transitionStyle")) p[Keys.TRANSITION_STYLE] = obj.optString("transitionStyle", "fluid")
                if (obj.has("reducedMotion")) p[Keys.REDUCED_MOTION] = obj.optBoolean("reducedMotion", false)
                if (obj.has("lowEndMode")) p[Keys.LOW_END_MODE] = obj.optBoolean("lowEndMode", false)
                if (obj.has("hapticsEnabled")) p[Keys.HAPTICS_ENABLED] = obj.optBoolean("hapticsEnabled", true)
                if (obj.has("fingerprintStyle")) p[Keys.FINGERPRINT_STYLE] = obj.optString("fingerprintStyle", "aurora")
                if (obj.has("weatherCityLabel")) p[Keys.WEATHER_CITY] = obj.optString("weatherCityLabel", "Local Preset")
                if (obj.has("weatherTempLabel")) p[Keys.WEATHER_TEMP] = obj.optString("weatherTempLabel", "26°C")
                if (obj.has("weatherCondLabel")) p[Keys.WEATHER_COND] = obj.optString("weatherCondLabel", "Partly Cloudy")
                if (obj.has("appLockEnabled")) p[Keys.APP_LOCK] = obj.optBoolean("appLockEnabled", true)
            }
            true
        } catch (_: Exception) {
            false
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/core/database/ColorOSDatabase.kt',
    category: 'Core Kotlin',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.core.database

import android.content.Context
import androidx.room.Dao
import androidx.room.Database
import androidx.room.Entity
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.PrimaryKey
import androidx.room.Query
import androidx.room.Room
import androidx.room.RoomDatabase
import kotlinx.coroutines.flow.Flow

@Entity(tableName = "notifications")
data class NotificationEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val packageName: String,
    val title: String,
    val body: String,
    val postedAt: Long
)

@Entity(tableName = "clipboard_items")
data class ClipboardEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val content: String,
    val pinned: Boolean = false,
    val createdAt: Long
)

@Entity(tableName = "automation_rules")
data class AutomationRuleEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val name: String,
    val triggerLabel: String,
    val actionLabel: String,
    val enabled: Boolean = true
)

@Dao
interface NotificationDao {
    @Query("SELECT * FROM notifications ORDER BY postedAt DESC LIMIT 100")
    fun observeAll(): Flow<List<NotificationEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insert(item: NotificationEntity)

    @Query("DELETE FROM notifications WHERE id = :id")
    suspend fun deleteById(id: Long)

    @Query("DELETE FROM notifications")
    suspend fun clearAll()
}

@Dao
interface ClipboardDao {
    @Query("SELECT * FROM clipboard_items ORDER BY pinned DESC, createdAt DESC LIMIT 50")
    fun observeAll(): Flow<List<ClipboardEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insert(item: ClipboardEntity)

    @Query("DELETE FROM clipboard_items WHERE id = :id")
    suspend fun deleteById(id: Long)
}

@Dao
interface AutomationDao {
    @Query("SELECT * FROM automation_rules ORDER BY id DESC")
    fun observeAll(): Flow<List<AutomationRuleEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insert(rule: AutomationRuleEntity)

    @Query("DELETE FROM automation_rules WHERE id = :id")
    suspend fun deleteById(id: Long)
}

@Database(
    entities = [NotificationEntity::class, ClipboardEntity::class, AutomationRuleEntity::class],
    version = 1,
    exportSchema = false
)
abstract class ColorOSDatabase : RoomDatabase() {
    abstract fun notificationDao(): NotificationDao
    abstract fun clipboardDao(): ClipboardDao
    abstract fun automationDao(): AutomationDao

    companion object {
        @Volatile private var INSTANCE: ColorOSDatabase? = null

        fun getInstance(context: Context): ColorOSDatabase {
            return INSTANCE ?: synchronized(this) {
                INSTANCE ?: Room.databaseBuilder(
                    context.applicationContext,
                    ColorOSDatabase::class.java,
                    "coloros17_alpha24.db"
                ).fallbackToDestructiveMigration().build().also { INSTANCE = it }
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/core/designsystem/Theme.kt',
    category: 'Core Kotlin',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.core.designsystem

import android.graphics.Color as AndroidColor
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import com.coloros17.alpha24.core.data.StudioConfig

fun parseAccentColor(hex: String): Color {
    return try {
        Color(AndroidColor.parseColor(hex))
    } catch (_: IllegalArgumentException) {
        Color(0xFF0F9D78)
    }
}

fun scaledDurationMillis(baseMs: Int, config: StudioConfig): Int {
    if (config.reducedMotion || config.lowEndMode) return 80
    val styleFactor = when (config.transitionStyle) {
        "snappy" -> 0.72f
        "minimal" -> 0.45f
        "spring" -> 1.05f
        else -> 1.0f
    }
    return (baseMs * config.animationSpeed * styleFactor).toInt().coerceIn(80, 900)
}

fun iconMaskShape(shapeName: String): Shape {
    return when (shapeName.lowercase()) {
        "circle" -> CircleShape
        "rounded" -> RoundedCornerShape(percent = 20)
        "teardrop" -> RoundedCornerShape(
            topStartPercent = 50,
            topEndPercent = 50,
            bottomStartPercent = 50,
            bottomEndPercent = 18
        )
        "pebble" -> RoundedCornerShape(
            topStartPercent = 42,
            topEndPercent = 28,
            bottomStartPercent = 28,
            bottomEndPercent = 42
        )
        else -> RoundedCornerShape(percent = 28) // squircle
    }
}

@Composable
fun ColorOSTheme(
    darkTheme: Boolean = false,
    accentHex: String = "#0F9D78",
    content: @Composable () -> Unit
) {
    val accent = parseAccentColor(accentHex)
    val colors = if (darkTheme) {
        darkColorScheme(
            primary = accent,
            secondary = accent.copy(alpha = 0.8f),
            background = Color(0xFF080C14),
            surface = Color(0xFF121826),
            surfaceVariant = Color(0xFF1B2436),
            onPrimary = Color.White,
            onBackground = Color(0xFFF1F5F9),
            onSurface = Color(0xFFF1F5F9),
            onSurfaceVariant = Color(0xFF94A3B8),
            outline = Color(0xFF28344B)
        )
    } else {
        lightColorScheme(
            primary = accent,
            secondary = accent.copy(alpha = 0.85f),
            background = Color(0xFFF3F6FA),
            surface = Color.White,
            surfaceVariant = Color(0xFFE9EFF6),
            onPrimary = Color.White,
            onBackground = Color(0xFF0F172A),
            onSurface = Color(0xFF0F172A),
            onSurfaceVariant = Color(0xFF64748B),
            outline = Color(0xFFDCE4EE)
        )
    }

    MaterialTheme(
        colorScheme = colors,
        content = content
    )
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/core/designsystem/ColorOSUi.kt',
    category: 'Core Kotlin',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.core.designsystem

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@Composable
fun StudioTopBar(
    title: String,
    subtitle: String? = null,
    badge: String? = null,
    onBack: () -> Unit
) {
    Row(
        modifier = Modifier.fillMaxWidth().padding(bottom = 8.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        IconButton(
            onClick = onBack,
            modifier = Modifier
                .size(40.dp)
                .clip(CircleShape)
                .background(MaterialTheme.colorScheme.surface)
        ) {
            Icon(
                imageVector = Icons.AutoMirrored.Rounded.ArrowBack,
                contentDescription = "Back",
                tint = MaterialTheme.colorScheme.onSurface
            )
        }
        Spacer(modifier = Modifier.width(12.dp))
        Column(modifier = Modifier.weight(1f)) {
            Text(
                text = title,
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.onBackground
            )
            if (!subtitle.isNullOrBlank()) {
                Text(
                    text = subtitle,
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }
        if (!badge.isNullOrBlank()) {
            CapabilityBadge(badge)
        }
    }
}

@Composable
fun CapabilityBadge(text: String) {
    val upper = text.uppercase()
    val (bg, fg) = when {
        "LIVE" in upper || "REAL" in upper -> Color(0xFFDCFCE7) to Color(0xFF15803D)
        "PERM" in upper -> Color(0xFFFEF3C7) to Color(0xFFB45309)
        else -> Color(0xFFE0E7FF) to Color(0xFF3730A3)
    }
    Box(
        modifier = Modifier
            .clip(RoundedCornerShape(10.dp))
            .background(bg)
            .padding(horizontal = 8.dp, vertical = 4.dp)
    ) {
        Text(text = upper, color = fg, fontSize = 10.sp, fontWeight = FontWeight.Bold, letterSpacing = 0.4.sp)
    }
}

@Composable
fun GlassCard(
    modifier: Modifier = Modifier,
    containerColor: Color = MaterialTheme.colorScheme.surface,
    content: @Composable ColumnScope.() -> Unit
) {
    Surface(
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(24.dp),
        color = containerColor,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.65f)),
        tonalElevation = 1.dp
    ) {
        Column(
            modifier = Modifier.padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp),
            content = content
        )
    }
}

@Composable
fun SectionHeading(text: String, modifier: Modifier = Modifier) {
    Text(
        text = text.uppercase(),
        style = MaterialTheme.typography.labelSmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
        fontWeight = FontWeight.Bold,
        letterSpacing = 0.9.sp,
        modifier = modifier.padding(top = 6.dp, bottom = 2.dp, start = 4.dp)
    )
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/core/navigation/ColorOSNavHost.kt',
    category: 'Core Kotlin',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.core.navigation

import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Scaffold
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.scaledDurationMillis
import com.coloros17.alpha24.feature.animations.AnimationCenterScreen
import com.coloros17.alpha24.feature.aod.AodScreen
import com.coloros17.alpha24.feature.appdrawer.AppDrawerScreen
import com.coloros17.alpha24.feature.assistant.AssistantScreen
import com.coloros17.alpha24.feature.automation.AutomationScreen
import com.coloros17.alpha24.feature.backup.BackupScreen
import com.coloros17.alpha24.feature.clipboard.ClipboardScreen
import com.coloros17.alpha24.feature.controlcenter.ControlCenterScreen
import com.coloros17.alpha24.feature.creator.CreatorStudioScreen
import com.coloros17.alpha24.feature.dynamicisland.DynamicIslandScreen
import com.coloros17.alpha24.feature.edgelighting.EdgeLightingScreen
import com.coloros17.alpha24.feature.fingerprint.FingerprintStudioScreen
import com.coloros17.alpha24.feature.fontsound.FontSoundScreen
import com.coloros17.alpha24.feature.gestures.GesturesScreen
import com.coloros17.alpha24.feature.home.HomeDashboardScreen
import com.coloros17.alpha24.feature.icons.IconStudioScreen
import com.coloros17.alpha24.feature.launcher.LauncherScreen
import com.coloros17.alpha24.feature.lockscreen.LockScreenStudio
import com.coloros17.alpha24.feature.notifications.NotificationCenterScreen
import com.coloros17.alpha24.feature.performance.PerformanceScreen
import com.coloros17.alpha24.feature.personalization.PersonalizationScreen
import com.coloros17.alpha24.feature.screenshot.ScreenshotStudioScreen
import com.coloros17.alpha24.feature.security.AppLockScreen
import com.coloros17.alpha24.feature.security.SecurityPrivacyScreen
import com.coloros17.alpha24.feature.settings.AdvancedSettingsScreen
import com.coloros17.alpha24.feature.sidebar.SmartSidebarScreen
import com.coloros17.alpha24.feature.themes.ThemeStudioScreen
import com.coloros17.alpha24.feature.wallpapers.WallpaperStudioScreen
import com.coloros17.alpha24.feature.widgets.WidgetStudioScreen

object Routes {
    const val HOME = "home"
    const val LAUNCHER = "launcher"
    const val APP_DRAWER = "appdrawer"
    const val CONTROL_CENTER = "controlcenter"
    const val NOTIFICATIONS = "notifications"
    const val LOCK_SCREEN = "lockscreen"
    const val AOD = "aod"
    const val FINGERPRINT = "fingerprint"
    const val PERSONALIZATION = "personalization"
    const val THEMES = "themes"
    const val ICONS = "icons"
    const val WIDGETS = "widgets"
    const val WALLPAPERS = "wallpapers"
    const val CREATOR = "creator"
    const val DYNAMIC_ISLAND = "dynamicisland"
    const val EDGE_LIGHTING = "edgelighting"
    const val SIDEBAR = "sidebar"
    const val GESTURES = "gestures"
    const val ANIMATIONS = "animations"
    const val SCREENSHOT = "screenshot"
    const val CLIPBOARD = "clipboard"
    const val FONT_SOUND = "fontsound"
    const val ASSISTANT = "assistant"
    const val AUTOMATION = "automation"
    const val SECURITY = "security"
    const val APP_LOCK = "applock"
    const val PERFORMANCE = "performance"
    const val BACKUP = "backup"
    const val SETTINGS = "settings"
}

@Composable
fun ColorOSNavHost(app: ColorOSApp, config: StudioConfig) {
    val navController = rememberNavController()
    val dur = scaledDurationMillis(260, config)
    Scaffold(modifier = Modifier.fillMaxSize()) { innerPadding ->
        NavHost(
            navController = navController,
            startDestination = Routes.HOME,
            modifier = Modifier.padding(innerPadding),
            enterTransition = { fadeIn(tween(dur)) + slideInHorizontally(tween(dur)) { it / 12 } },
            exitTransition = { fadeOut(tween(dur)) },
            popEnterTransition = { fadeIn(tween(dur)) },
            popExitTransition = { fadeOut(tween(dur)) + slideOutHorizontally(tween(dur)) { it / 12 } }
        ) {
            composable(Routes.HOME) { HomeDashboardScreen(config) { navController.navigate(it) } }
            composable(Routes.LAUNCHER) { LauncherScreen(app, config) { navController.popBackStack() } }
            composable(Routes.APP_DRAWER) { AppDrawerScreen(app, config) { navController.popBackStack() } }
            composable(Routes.CONTROL_CENTER) { ControlCenterScreen(app, config) { navController.popBackStack() } }
            composable(Routes.NOTIFICATIONS) { NotificationCenterScreen(app, config) { navController.popBackStack() } }
            composable(Routes.LOCK_SCREEN) { LockScreenStudio(app, config) { navController.popBackStack() } }
            composable(Routes.AOD) { AodScreen(config) { navController.popBackStack() } }
            composable(Routes.FINGERPRINT) { FingerprintStudioScreen(app, config) { navController.popBackStack() } }
            composable(Routes.PERSONALIZATION) { PersonalizationScreen(app, config) { navController.popBackStack() } }
            composable(Routes.THEMES) { ThemeStudioScreen(app, config) { navController.popBackStack() } }
            composable(Routes.ICONS) { IconStudioScreen(app, config) { navController.popBackStack() } }
            composable(Routes.WIDGETS) { WidgetStudioScreen(app, config) { navController.popBackStack() } }
            composable(Routes.WALLPAPERS) { WallpaperStudioScreen(app, config) { navController.popBackStack() } }
            composable(Routes.CREATOR) { CreatorStudioScreen(app, config) { navController.popBackStack() } }
            composable(Routes.DYNAMIC_ISLAND) { DynamicIslandScreen(app, config) { navController.popBackStack() } }
            composable(Routes.EDGE_LIGHTING) { EdgeLightingScreen(app, config) { navController.popBackStack() } }
            composable(Routes.SIDEBAR) { SmartSidebarScreen(app, config) { navController.popBackStack() } }
            composable(Routes.GESTURES) { GesturesScreen(app, config) { navController.popBackStack() } }
            composable(Routes.ANIMATIONS) { AnimationCenterScreen(app, config) { navController.popBackStack() } }
            composable(Routes.SCREENSHOT) { ScreenshotStudioScreen { navController.popBackStack() } }
            composable(Routes.CLIPBOARD) { ClipboardScreen(app) { navController.popBackStack() } }
            composable(Routes.FONT_SOUND) { FontSoundScreen { navController.popBackStack() } }
            composable(Routes.ASSISTANT) { AssistantScreen { navController.navigate(it) } }
            composable(Routes.AUTOMATION) { AutomationScreen(app) { navController.popBackStack() } }
            composable(Routes.SECURITY) {
                SecurityPrivacyScreen(
                    onOpenAppLock = { navController.navigate(Routes.APP_LOCK) },
                    onBack = { navController.popBackStack() }
                )
            }
            composable(Routes.APP_LOCK) { AppLockScreen(app, config) { navController.popBackStack() } }
            composable(Routes.PERFORMANCE) { PerformanceScreen(app, config) { navController.popBackStack() } }
            composable(Routes.BACKUP) { BackupScreen(app, config) { navController.popBackStack() } }
            composable(Routes.SETTINGS) { AdvancedSettingsScreen(app, config) { navController.popBackStack() } }
        }
    }
}
`,
  },
];
