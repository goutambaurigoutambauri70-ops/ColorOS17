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
        val CLOCK_
