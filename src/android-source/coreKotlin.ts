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
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.ColorOSTheme
import com.coloros17.alpha24.core.navigation.ColorOSNavHost

class MainActivity : ComponentActivity() {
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
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.ColorOSTheme
import com.coloros17.alpha24.feature.launcher.LauncherHomeScreen
import kotlinx.coroutines.flow.MutableStateFlow

class LauncherHomeActivity : ComponentActivity() {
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
import android.net.Uri
import android.os.Build
import android.provider.Settings
import com.coloros17.alpha24.LauncherHomeActivity
import com.coloros17.alpha24.MainActivity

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

    fun openOverlaySettings(context: Context): Boolean {
        val intent = Intent(
            Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
            Uri.parse("package:\${context.packageName}")
        )
        return launchSafely(context, intent) ||
            openAppInfo(context, context.packageName)
    }

    fun openDisplaySettings(context: Context): Boolean =
        launchSafely(context, Intent(Settings.ACTION_DISPLAY_SETTINGS))

    fun openSoundSettings(context: Context): Boolean =
        launchSafely(context, Intent(Settings.ACTION_SOUND_SETTINGS))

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
            OemFamily.OPPO -> "Settings > Apps > Default apps > Home app > Select ColorOS 17 Studio (Home)."
            OemFamily.REALME -> "Settings > Apps > Default apps > Home app > Select ColorOS 17 Studio (Home). If prompted on Realme UI, confirm 'Always'."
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
import androidx.datastore.preferences.core.intPreferencesKey
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.studioDataStore by preferencesDataStore(name = "coloros17_studio_prefs")

data class StudioConfig(
    val darkMode: Boolean = false,
    val accentHex: String = "#0F9D78",
    val iconShape: String = "squircle",
    val clockStyle: String = "editorial",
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
    val dynamicIslandEnabled: Boolean = true,
    val edgeLightingEnabled: Boolean = true,
    val smartSidebarEnabled: Boolean = true,
    val reducedMotion: Boolean = false,
    val lowEndMode: Boolean = false,
    val appLockEnabled: Boolean = true,
    val aodEnabled: Boolean = true
)

class StudioPreferences(private val context: Context) {
    private object Keys {
        val DARK_MODE = booleanPreferencesKey("dark_mode")
        val ACCENT_HEX = stringPreferencesKey("accent_hex")
        val ICON_SHAPE = stringPreferencesKey("icon_shape")
        val CLOCK_STYLE = stringPreferencesKey("clock_style")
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
        val DYNAMIC_ISLAND = booleanPreferencesKey("dynamic_island")
        val EDGE_LIGHTING = booleanPreferencesKey("edge_lighting")
        val SMART_SIDEBAR = booleanPreferencesKey("smart_sidebar")
        val REDUCED_MOTION = booleanPreferencesKey("reduced_motion")
        val LOW_END_MODE = booleanPreferencesKey("low_end_mode")
        val APP_LOCK = booleanPreferencesKey("app_lock")
        val AOD_ENABLED = booleanPreferencesKey("aod_enabled")
    }

    val state: Flow<StudioConfig> = context.studioDataStore.data.map { p ->
        StudioConfig(
            darkMode = p[Keys.DARK_MODE] ?: false,
            accentHex = p[Keys.ACCENT_HEX] ?: "#0F9D78",
            iconShape = p[Keys.ICON_SHAPE] ?: "squircle",
            clockStyle = p[Keys.CLOCK_STYLE] ?: "editorial",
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
            dynamicIslandEnabled = p[Keys.DYNAMIC_ISLAND] ?: true,
            edgeLightingEnabled = p[Keys.EDGE_LIGHTING] ?: true,
            smartSidebarEnabled = p[Keys.SMART_SIDEBAR] ?: true,
            reducedMotion = p[Keys.REDUCED_MOTION] ?: false,
            lowEndMode = p[Keys.LOW_END_MODE] ?: false,
            appLockEnabled = p[Keys.APP_LOCK] ?: true,
            aodEnabled = p[Keys.AOD_ENABLED] ?: true
        )
    }

    suspend fun setDarkMode(enabled: Boolean) {
        context.studioDataStore.edit { it[Keys.DARK_MODE] = enabled }
    }

    suspend fun setAccentHex(hex: String) {
        context.studioDataStore.edit { it[Keys.ACCENT_HEX] = hex }
    }

    suspend fun setIconShape(shape: String) {
        context.studioDataStore.edit { it[Keys.ICON_SHAPE] = shape }
    }

    suspend fun setClockStyle(style: String) {
        context.studioDataStore.edit { it[Keys.CLOCK_STYLE] = style }
    }

    suspend fun setWallpaperUri(uri: String) {
        context.studioDataStore.edit {
            it[Keys.WALLPAPER_URI] = uri
            if (uri.isNotBlank()) it[Keys.WALLPAPER_MODE] = "custom"
        }
    }

    suspend fun setWallpaperMode(mode: String) {
        context.studioDataStore.edit { it[Keys.WALLPAPER_MODE] = mode }
    }

    suspend fun setLowEndMode(enabled: Boolean) {
        context.studioDataStore.edit { it[Keys.LOW_END_MODE] = enabled }
    }

    suspend fun setGridColumns(columns: Int) {
        context.studioDataStore.edit { it[Keys.GRID_COLUMNS] = columns.coerceIn(3, 5) }
    }

    suspend fun setIconSizeDp(sizeDp: Int) {
        context.studioDataStore.edit { it[Keys.ICON_SIZE_DP] = sizeDp.coerceIn(40, 72) }
    }

    suspend fun setGridSpacingDp(spacingDp: Int) {
        context.studioDataStore.edit { it[Keys.GRID_SPACING_DP] = spacingDp.coerceIn(6, 24) }
    }

    suspend fun setShowAppLabels(show: Boolean) {
        context.studioDataStore.edit { it[Keys.SHOW_APP_LABELS] = show }
    }

    suspend fun setDockPackagesJson(json: String) {
        context.studioDataStore.edit { it[Keys.DOCK_PACKAGES_JSON] = json }
    }

    suspend fun setPinnedHomePackagesJson(json: String) {
        context.studioDataStore.edit { it[Keys.PINNED_HOME_PACKAGES_JSON] = json }
    }

    suspend fun setHiddenPackagesJson(json: String) {
        context.studioDataStore.edit { it[Keys.HIDDEN_PACKAGES_JSON] = json }
    }

    suspend fun setFoldersJson(json: String) {
        context.studioDataStore.edit { it[Keys.FOLDERS_JSON] = json }
    }

    suspend fun setCustomAppLabelsJson(json: String) {
        context.studioDataStore.edit { it[Keys.CUSTOM_APP_LABELS_JSON] = json }
    }

    suspend fun setDrawerSortMode(mode: String) {
        context.studioDataStore.edit { it[Keys.DRAWER_SORT_MODE] = mode }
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

fun parseAccentColor(hex: String): Color {
    return try {
        Color(AndroidColor.parseColor(hex))
    } catch (_: IllegalArgumentException) {
        Color(0xFF0F9D78)
    }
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
            background = Color(0xFF0B0F17),
            surface = Color(0xFF131A26),
            onPrimary = Color.White,
            onBackground = Color(0xFFF1F5F9),
            onSurface = Color(0xFFF1F5F9)
        )
    } else {
        lightColorScheme(
            primary = accent,
            background = Color(0xFFF8FAFC),
            surface = Color.White,
            onPrimary = Color.White,
            onBackground = Color(0xFF0F172A),
            onSurface = Color(0xFF0F172A)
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
    path: 'app/src/main/java/com/coloros17/alpha24/core/navigation/ColorOSNavHost.kt',
    category: 'Core Kotlin',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.core.navigation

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
import com.coloros17.alpha24.feature.aod.AodScreen
import com.coloros17.alpha24.feature.appdrawer.AppDrawerScreen
import com.coloros17.alpha24.feature.assistant.AssistantScreen
import com.coloros17.alpha24.feature.automation.AutomationScreen
import com.coloros17.alpha24.feature.backup.BackupScreen
import com.coloros17.alpha24.feature.clipboard.ClipboardScreen
import com.coloros17.alpha24.feature.controlcenter.ControlCenterScreen
import com.coloros17.alpha24.feature.dynamicisland.DynamicIslandScreen
import com.coloros17.alpha24.feature.edgelighting.EdgeLightingScreen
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
    const val PERSONALIZATION = "personalization"
    const val THEMES = "themes"
    const val ICONS = "icons"
    const val WIDGETS = "widgets"
    const val WALLPAPERS = "wallpapers"
    const val DYNAMIC_ISLAND = "dynamicisland"
    const val EDGE_LIGHTING = "edgelighting"
    const val SIDEBAR = "sidebar"
    const val GESTURES = "gestures"
    const val SCREENSHOT = "screenshot"
    const val CLIPBOARD = "clipboard"
    const val FONT_SOUND = "fontsound"
    const val ASSISTANT = "assistant"
    const val AUTOMATION = "automation"
    const val SECURITY = "security"
    const val PERFORMANCE = "performance"
    const val BACKUP = "backup"
    const val SETTINGS = "settings"
}

@Composable
fun ColorOSNavHost(app: ColorOSApp, config: StudioConfig) {
    val navController = rememberNavController()
    Scaffold(modifier = Modifier.fillMaxSize()) { innerPadding ->
        NavHost(
            navController = navController,
            startDestination = Routes.HOME,
            modifier = Modifier.padding(innerPadding)
        ) {
            composable(Routes.HOME) { HomeDashboardScreen(config) { navController.navigate(it) } }
            composable(Routes.LAUNCHER) { LauncherScreen(app, config) { navController.popBackStack() } }
            composable(Routes.APP_DRAWER) { AppDrawerScreen(app, config) { navController.popBackStack() } }
            composable(Routes.CONTROL_CENTER) { ControlCenterScreen { navController.popBackStack() } }
            composable(Routes.NOTIFICATIONS) { NotificationCenterScreen(app) { navController.popBackStack() } }
            composable(Routes.LOCK_SCREEN) { LockScreenStudio(app, config) { navController.popBackStack() } }
            composable(Routes.AOD) { AodScreen(config) { navController.popBackStack() } }
            composable(Routes.PERSONALIZATION) { PersonalizationScreen(app, config) { navController.popBackStack() } }
            composable(Routes.THEMES) { ThemeStudioScreen(app, config) { navController.popBackStack() } }
            composable(Routes.ICONS) { IconStudioScreen(app, config) { navController.popBackStack() } }
            composable(Routes.WIDGETS) { WidgetStudioScreen { navController.popBackStack() } }
            composable(Routes.WALLPAPERS) { WallpaperStudioScreen(app, config) { navController.popBackStack() } }
            composable(Routes.DYNAMIC_ISLAND) { DynamicIslandScreen(config) { navController.popBackStack() } }
            composable(Routes.EDGE_LIGHTING) { EdgeLightingScreen(config) { navController.popBackStack() } }
            composable(Routes.SIDEBAR) { SmartSidebarScreen { navController.popBackStack() } }
            composable(Routes.GESTURES) { GesturesScreen { navController.popBackStack() } }
            composable(Routes.SCREENSHOT) { ScreenshotStudioScreen { navController.popBackStack() } }
            composable(Routes.CLIPBOARD) { ClipboardScreen(app) { navController.popBackStack() } }
            composable(Routes.FONT_SOUND) { FontSoundScreen { navController.popBackStack() } }
            composable(Routes.ASSISTANT) { AssistantScreen { navController.navigate(it) } }
            composable(Routes.AUTOMATION) { AutomationScreen(app) { navController.popBackStack() } }
            composable(Routes.SECURITY) { SecurityPrivacyScreen { navController.popBackStack() } }
            composable(Routes.PERFORMANCE) { PerformanceScreen(app, config) { navController.popBackStack() } }
            composable(Routes.BACKUP) { BackupScreen(app, config) { navController.popBackStack() } }
            composable(Routes.SETTINGS) { AdvancedSettingsScreen { navController.popBackStack() } }
        }
    }
}
`,
  },
];
