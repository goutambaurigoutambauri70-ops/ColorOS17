import { AndroidProjectFile } from './gradleAndManifest';

export const FEATURES_PART_1_FILES: AndroidProjectFile[] = [
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/home/HomeDashboardScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.home

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.GridItemSpan
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Home
import androidx.compose.material.icons.rounded.Tune
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.CapabilityBadge
import com.coloros17.alpha24.core.designsystem.SectionHeading
import com.coloros17.alpha24.core.designsystem.parseAccentColor
import com.coloros17.alpha24.core.navigation.Routes
import com.coloros17.alpha24.feature.launcher.DefaultLauncherUtils

private data class ModuleCard(
    val title: String,
    val route: String,
    val alpha: String,
    val badge: String
)

private val homeAndSystem = listOf(
    ModuleCard("Launcher & Home", Routes.LAUNCHER, "Alpha 09, 17", "LIVE"),
    ModuleCard("App Drawer", Routes.APP_DRAWER, "Alpha 09, 19", "LIVE"),
    ModuleCard("Control Center", Routes.CONTROL_CENTER, "Alpha 03, 11", "LIVE"),
    ModuleCard("Notifications", Routes.NOTIFICATIONS, "Alpha 04–05", "PERM")
)

private val lookAndVisuals = listOf(
    ModuleCard("Lock Screen", Routes.LOCK_SCREEN, "Alpha 06, 18", "PREVIEW"),
    ModuleCard("AOD Preview", Routes.AOD, "Alpha 08", "PREVIEW"),
    ModuleCard("Fingerprint Studio", Routes.FINGERPRINT, "Alpha 26", "PREVIEW"),
    ModuleCard("Theme Studio", Routes.THEMES, "Alpha 10, 15", "LIVE"),
    ModuleCard("Icon Studio", Routes.ICONS, "Alpha 07, 15", "LIVE"),
    ModuleCard("Widget Studio", Routes.WIDGETS, "Alpha 09–10", "LIVE"),
    ModuleCard("Wallpapers", Routes.WALLPAPERS, "Alpha 08–09", "LIVE"),
    ModuleCard("Creator Studio", Routes.CREATOR, "Alpha 26", "LIVE"),
    ModuleCard("Personalization", Routes.PERSONALIZATION, "Alpha 10, 13", "LIVE"),
    ModuleCard("Font & Sound", Routes.FONT_SOUND, "Alpha 13, 19", "LIVE")
)

private val motionAndExtras = listOf(
    ModuleCard("Dynamic Island", Routes.DYNAMIC_ISLAND, "Alpha 11, 18", "LIVE"),
    ModuleCard("Edge Lighting", Routes.EDGE_LIGHTING, "Alpha 11, 18", "PREVIEW"),
    ModuleCard("Smart Sidebar", Routes.SIDEBAR, "Alpha 19", "LIVE"),
    ModuleCard("Gestures", Routes.GESTURES, "Alpha 11, 18", "LIVE"),
    ModuleCard("Animation Center", Routes.ANIMATIONS, "Alpha 26", "LIVE"),
    ModuleCard("Screenshot Studio", Routes.SCREENSHOT, "Alpha 19", "PREVIEW")
)

private val privacyAndTools = listOf(
    ModuleCard("Privacy Dashboard", Routes.SECURITY, "Alpha 14, 22", "LIVE"),
    ModuleCard("App Lock & Vault", Routes.APP_LOCK, "Alpha 26", "LIVE"),
    ModuleCard("Backup & Restore", Routes.BACKUP, "Alpha 10, 14", "LIVE"),
    ModuleCard("Clipboard", Routes.CLIPBOARD, "Alpha 19", "LIVE"),
    ModuleCard("Smart Assistant", Routes.ASSISTANT, "Alpha 12", "LIVE"),
    ModuleCard("Automation", Routes.AUTOMATION, "Alpha 12", "LIVE"),
    ModuleCard("Performance", Routes.PERFORMANCE, "Alpha 12, 20", "LIVE"),
    ModuleCard("Advanced Settings", Routes.SETTINGS, "Alpha 16–26", "LIVE")
)

@Composable
fun HomeDashboardScreen(config: StudioConfig, onNavigate: (String) -> Unit) {
    val context = LocalContext.current
    val lifecycleOwner = LocalLifecycleOwner.current
    var tick by remember { mutableIntStateOf(0) }
    DisposableEffect(lifecycleOwner) {
        val obs = LifecycleEventObserver { _, e -> if (e == Lifecycle.Event.ON_RESUME) tick += 1 }
        lifecycleOwner.lifecycle.addObserver(obs)
        onDispose { lifecycleOwner.lifecycle.removeObserver(obs) }
    }
    val isDefault = remember(tick) { DefaultLauncherUtils.isDefaultLauncher(context) }
    val accent = parseAccentColor(config.accentHex)

    LazyVerticalGrid(
        columns = GridCells.Fixed(2),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp),
        horizontalArrangement = Arrangement.spacedBy(10.dp),
        modifier = Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background)
    ) {
        item(span = { GridItemSpan(2) }) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(28.dp))
                    .background(
                        Brush.linearGradient(
                            listOf(Color(0xFF0A1F1D), accent.copy(alpha = 0.85f))
                        )
                    )
                    .padding(20.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text("COLOROS 17 STUDIO", color = Color.White.copy(alpha = 0.72f), fontSize = 11.sp, fontWeight = FontWeight.Bold, letterSpacing = 1.sp)
                        Text("Alpha 26 Experience", color = Color.White, fontSize = 24.sp, fontWeight = FontWeight.Bold)
                    }
                    CapabilityBadge(if (isDefault) "LIVE HOME" else "PERM NEEDED")
                }
                Text(
                    "Clock: \${config.clockStyle} · Shape: \${config.iconShape} · Motion: \${"%.1f".format(config.animationSpeed)}x",
                    color = Color.White.copy(alpha = 0.85f),
                    fontSize = 12.sp
                )
                Spacer(modifier = Modifier.height(2.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
                    Button(
                        onClick = { SafeIntents.openLauncherHome(context) },
                        colors = ButtonDefaults.buttonColors(containerColor = Color.White, contentColor = Color(0xFF0B1F1C)),
                        modifier = Modifier.weight(1f)
                    ) {
                        Icon(Icons.Rounded.Home, contentDescription = null, modifier = Modifier.size(16.dp))
                        Spacer(modifier = Modifier.width(6.dp))
                        Text("Open Home", fontSize = 13.sp)
                    }
                    OutlinedButton(
                        onClick = { onNavigate(Routes.CONTROL_CENTER) },
                        border = BorderStroke(1.dp, Color.White.copy(alpha = 0.5f)),
                        colors = ButtonDefaults.outlinedButtonColors(contentColor = Color.White),
                        modifier = Modifier.weight(1f)
                    ) {
                        Icon(Icons.Rounded.Tune, contentDescription = null, modifier = Modifier.size(16.dp))
                        Spacer(modifier = Modifier.width(6.dp))
                        Text("Controls", fontSize = 13.sp)
                    }
                }
            }
        }

        item(span = { GridItemSpan(2) }) { SectionHeading("Home & System") }
        items(homeAndSystem, key = { it.route }) { item -> DashboardCard(item) { onNavigate(item.route) } }

        item(span = { GridItemSpan(2) }) { SectionHeading("Look & Visuals") }
        items(lookAndVisuals, key = { it.route }) { item -> DashboardCard(item) { onNavigate(item.route) } }

        item(span = { GridItemSpan(2) }) { SectionHeading("Motion & Overlays") }
        items(motionAndExtras, key = { it.route }) { item -> DashboardCard(item) { onNavigate(item.route) } }

        item(span = { GridItemSpan(2) }) { SectionHeading("Privacy & Tools") }
        items(privacyAndTools, key = { it.route }) { item -> DashboardCard(item) { onNavigate(item.route) } }
    }
}

@Composable
private fun DashboardCard(item: ModuleCard, onClick: () -> Unit) {
    Surface(
        modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(22.dp)).clickable(onClick = onClick),
        shape = RoundedCornerShape(22.dp),
        color = MaterialTheme.colorScheme.surface,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.6f))
    ) {
        Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                Text(item.alpha, style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                CapabilityBadge(item.badge)
            }
            Text(item.title, style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.SemiBold, color = MaterialTheme.colorScheme.onSurface)
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/launcher/LauncherData.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.launcher

import android.app.role.RoleManager
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.pm.ApplicationInfo
import android.content.pm.PackageManager
import android.content.pm.ResolveInfo
import android.os.Build
import android.provider.Settings
import android.util.LruCache
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.core.graphics.drawable.toBitmap
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject

data class LauncherAppInfo(
    val packageName: String,
    val activityName: String,
    val label: String,
    val customLabel: String = "",
    val category: String = "Other",
    val isSystemApp: Boolean = false
) {
    val displayLabel: String
        get() = customLabel.ifBlank { label }
}

data class LauncherFolder(
    val id: String,
    val name: String,
    val packages: List<String>
)

sealed class HomeGridItem {
    abstract val key: String

    data class AppItem(val app: LauncherAppInfo) : HomeGridItem() {
        override val key: String = "app_\${app.packageName}"
    }

    data class FolderItem(
        val folder: LauncherFolder,
        val apps: List<LauncherAppInfo>
    ) : HomeGridItem() {
        override val key: String = "folder_\${folder.id}"
    }
}

object LauncherJson {
    fun encodeStringList(items: List<String>): String {
        val arr = JSONArray()
        items.distinct().forEach { arr.put(it) }
        return arr.toString()
    }

    fun decodeStringList(json: String): List<String> {
        if (json.isBlank()) return emptyList()
        return try {
            val arr = JSONArray(json)
            buildList(arr.length()) {
                for (i in 0 until arr.length()) {
                    val value = arr.optString(i)
                    if (value.isNotBlank()) add(value)
                }
            }
        } catch (_: Exception) {
            emptyList()
        }
    }

    fun encodeStringMap(map: Map<String, String>): String {
        val obj = JSONObject()
        map.forEach { (k, v) -> if (k.isNotBlank() && v.isNotBlank()) obj.put(k, v) }
        return obj.toString()
    }

    fun decodeStringMap(json: String): Map<String, String> {
        if (json.isBlank()) return emptyMap()
        return try {
            val obj = JSONObject(json)
            val result = linkedMapOf<String, String>()
            val keys = obj.keys()
            while (keys.hasNext()) {
                val key = keys.next()
                val value = obj.optString(key)
                if (key.isNotBlank() && value.isNotBlank()) result[key] = value
            }
            result
        } catch (_: Exception) {
            emptyMap()
        }
    }

    fun encodeFolders(folders: List<LauncherFolder>): String {
        val arr = JSONArray()
        folders.forEach { folder ->
            val obj = JSONObject()
            obj.put("id", folder.id)
            obj.put("name", folder.name)
            val pkgs = JSONArray()
            folder.packages.distinct().forEach { pkgs.put(it) }
            obj.put("packages", pkgs)
            arr.put(obj)
        }
        return arr.toString()
    }

    fun decodeFolders(json: String): List<LauncherFolder> {
        if (json.isBlank()) return emptyList()
        return try {
            val arr = JSONArray(json)
            buildList(arr.length()) {
                for (i in 0 until arr.length()) {
                    val obj = arr.optJSONObject(i) ?: continue
                    val id = obj.optString("id")
                    val name = obj.optString("name").ifBlank { "Folder" }
                    val pkgArr = obj.optJSONArray("packages") ?: JSONArray()
                    val pkgs = buildList(pkgArr.length()) {
                        for (j in 0 until pkgArr.length()) {
                            val p = pkgArr.optString(j)
                            if (p.isNotBlank()) add(p)
                        }
                    }
                    if (id.isNotBlank()) add(LauncherFolder(id, name, pkgs))
                }
            }
        } catch (_: Exception) {
            emptyList()
        }
    }
}

object AppIconCache {
    private val cache = LruCache<String, ImageBitmap>(140)

    fun get(packageName: String): ImageBitmap? = cache.get(packageName)

    suspend fun load(context: Context, packageName: String, activityName: String): ImageBitmap? {
        cache.get(packageName)?.let { return it }
        return withContext(Dispatchers.IO) {
            try {
                val pm = context.packageManager
                val drawable = try {
                    pm.getActivityIcon(ComponentName(packageName, activityName))
                } catch (_: Exception) {
                    pm.getApplicationIcon(packageName)
                }
                val bitmap = drawable.toBitmap(width = 128, height = 128).asImageBitmap()
                cache.put(packageName, bitmap)
                bitmap
            } catch (_: Exception) {
                null
            }
        }
    }

    fun clear() {
        cache.evictAll()
    }
}

object DefaultLauncherUtils {
    fun isDefaultLauncher(context: Context): Boolean {
        val roleHeld = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            try {
                val rm = context.getSystemService(RoleManager::class.java)
                rm != null && rm.isRoleAvailable(RoleManager.ROLE_HOME) && rm.isRoleHeld(RoleManager.ROLE_HOME)
            } catch (_: Exception) {
                false
            }
        } else {
            false
        }
        if (roleHeld) return true

        return try {
            val homeIntent = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME)
            val resolved = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                context.packageManager.resolveActivity(
                    homeIntent,
                    PackageManager.ResolveInfoFlags.of(PackageManager.MATCH_DEFAULT_ONLY.toLong())
                )
            } else {
                @Suppress("DEPRECATION")
                context.packageManager.resolveActivity(homeIntent, PackageManager.MATCH_DEFAULT_ONLY)
            }
            resolved?.activityInfo?.packageName == context.packageName
        } catch (_: Exception) {
            false
        }
    }

    fun currentDefaultLauncherLabel(context: Context): String {
        return try {
            val pm = context.packageManager
            val homeIntent = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME)
            val resolved = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                pm.resolveActivity(
                    homeIntent,
                    PackageManager.ResolveInfoFlags.of(PackageManager.MATCH_DEFAULT_ONLY.toLong())
                )
            } else {
                @Suppress("DEPRECATION")
                pm.resolveActivity(homeIntent, PackageManager.MATCH_DEFAULT_ONLY)
            }
            val pkg = resolved?.activityInfo?.packageName
            when {
                pkg.isNullOrBlank() || pkg == "android" -> "Not selected (Android chooser)"
                pkg == context.packageName -> "ColorOS 17 Home"
                else -> resolved?.loadLabel(pm)?.toString().orEmpty().ifBlank { pkg }
            }
        } catch (_: Exception) {
            "Unknown"
        }
    }

    fun createRoleHomeIntentOrNull(context: Context): Intent? {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) return null
        return try {
            val rm = context.getSystemService(RoleManager::class.java) ?: return null
            if (rm.isRoleAvailable(RoleManager.ROLE_HOME) && !rm.isRoleHeld(RoleManager.ROLE_HOME)) {
                rm.createRequestRoleIntent(RoleManager.ROLE_HOME)
            } else {
                null
            }
        } catch (_: Exception) {
            null
        }
    }

    fun openHomeSettingsFallback(context: Context): Boolean {
        val candidates = listOf(
            Intent(Settings.ACTION_HOME_SETTINGS),
            Intent(Settings.ACTION_MANAGE_DEFAULT_APPS_SETTINGS),
            Intent(Settings.ACTION_SETTINGS)
        )
        for (intent in candidates) {
            try {
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                if (intent.resolveActivity(context.packageManager) != null) {
                    context.startActivity(intent)
                    return true
                }
            } catch (_: Exception) {
                // try next
            }
        }
        return false
    }
}

object LauncherAppRepository {
    suspend fun loadInstalledApps(
        context: Context,
        customLabels: Map<String, String> = emptyMap()
    ): List<LauncherAppInfo> = withContext(Dispatchers.IO) {
    
