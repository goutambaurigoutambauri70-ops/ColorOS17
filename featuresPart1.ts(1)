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
        val pm = context.packageManager
        val mainIntent = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
        val activities: List<ResolveInfo> = try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                pm.queryIntentActivities(
                    mainIntent,
                    PackageManager.ResolveInfoFlags.of(0L)
                )
            } else {
                @Suppress("DEPRECATION")
                pm.queryIntentActivities(mainIntent, 0)
            }
        } catch (_: Exception) {
            emptyList()
        }

        val seenPackages = hashSetOf<String>()
        buildList {
            for (ri in activities) {
                val ai = ri.activityInfo ?: continue
                val pkg = ai.packageName ?: continue
                val actName = ai.name ?: continue
                if (actName.endsWith("LauncherHomeActivity")) continue
                if (!seenPackages.add(pkg)) continue

                val label = try {
                    ri.loadLabel(pm).toString().ifBlank { pkg }
                } catch (_: Exception) {
                    pkg
                }
                val appFlags = ai.applicationInfo?.flags ?: 0
                val isSystem = (appFlags and ApplicationInfo.FLAG_SYSTEM) != 0
                val category = classifyCategory(ai.applicationInfo, pkg, label)
                add(
                    LauncherAppInfo(
                        packageName = pkg,
                        activityName = actName,
                        label = label,
                        customLabel = customLabels[pkg].orEmpty(),
                        category = category,
                        isSystemApp = isSystem
                    )
                )
            }
        }.sortedBy { it.displayLabel.lowercase() }
    }

    private fun classifyCategory(
        appInfo: ApplicationInfo?,
        packageName: String,
        label: String
    ): String {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && appInfo != null) {
            when (appInfo.category) {
                ApplicationInfo.CATEGORY_GAME -> return "Games"
                ApplicationInfo.CATEGORY_SOCIAL -> return "Social"
                ApplicationInfo.CATEGORY_AUDIO,
                ApplicationInfo.CATEGORY_VIDEO,
                ApplicationInfo.CATEGORY_IMAGE -> return "Media"
                ApplicationInfo.CATEGORY_PRODUCTIVITY -> return "Productivity"
                ApplicationInfo.CATEGORY_MAPS -> return "Travel & Maps"
                ApplicationInfo.CATEGORY_NEWS -> return "News & Reading"
                ApplicationInfo.CATEGORY_ACCESSIBILITY -> return "System & Tools"
            }
        }
        val key = (packageName + " " + label).lowercase()
        return when {
            listOf("dialer", "phone", "contacts", "messaging", "mms", "whatsapp", "telegram", "signal", "sms", "call").any { it in key } -> "Communication"
            listOf("chrome", "browser", "firefox", "opera", "brave", "edge").any { it in key } -> "Browser"
            listOf("camera", "photo", "gallery", "video", "music", "spotify", "youtube", "netflix", "audio").any { it in key } -> "Media"
            listOf("instagram", "facebook", "twitter", "reddit", "snapchat", "threads", "tiktok").any { it in key } -> "Social"
            listOf("maps", "uber", "ola", "navigation", "travel", "earth").any { it in key } -> "Travel & Maps"
            listOf("game", "playgames", "clash", "pubg", "bgmi", "minecraft", "chess").any { it in key } -> "Games"
            listOf("docs", "sheets", "slides", "drive", "note", "calendar", "mail", "gmail", "office", "pdf", "keep").any { it in key } -> "Productivity"
            listOf("settings", "calc", "clock", "files", "filemanager", "zarchiver", "store", "vending", "security", "coloros17").any { it in key } -> "System & Tools"
            else -> "Other"
        }
    }

    fun launchApp(context: Context, app: LauncherAppInfo): Boolean {
        return try {
            val explicit = Intent(Intent.ACTION_MAIN).apply {
                addCategory(Intent.CATEGORY_LAUNCHER)
                component = ComponentName(app.packageName, app.activityName)
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED)
            }
            context.startActivity(explicit)
            true
        } catch (_: Exception) {
            try {
                val fallback = context.packageManager.getLaunchIntentForPackage(app.packageName) ?: return false
                fallback.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED)
                context.startActivity(fallback)
                true
            } catch (_: Exception) {
                false
            }
        }
    }

    fun defaultStarterPackages(allApps: List<LauncherAppInfo>): List<String> {
        val preferredKeywords = listOf(
            "dialer", "phone", "messaging", "mms", "whatsapp", "chrome", "browser",
            "camera", "gallery", "photos", "youtube", "settings", "vending", "calendar", "clock", "coloros17"
        )
        val picked = linkedSetOf<String>()
        for (kw in preferredKeywords) {
            val match = allApps.firstOrNull {
                it.packageName.lowercase().contains(kw) || it.label.lowercase().contains(kw)
            }
            if (match != null) picked.add(match.packageName)
            if (picked.size >= 12) break
        }
        if (picked.size < 12) {
            for (app in allApps) {
                picked.add(app.packageName)
                if (picked.size >= 12) break
            }
        }
        return picked.toList()
    }

    fun defaultDockPackages(allApps: List<LauncherAppInfo>, myPackageName: String): List<String> {
        val slots = listOf(
            listOf("dialer", "phone", "telecom"),
            listOf("messaging", "mms", "sms"),
            listOf("chrome", "browser", "firefox"),
            listOf("camera")
        )
        val picked = linkedSetOf<String>()
        for (group in slots) {
            val match = allApps.firstOrNull { app ->
                group.any { kw -> app.packageName.lowercase().contains(kw) }
            }
            if (match != null) picked.add(match.packageName)
        }
        allApps.firstOrNull { it.packageName == myPackageName }?.let { picked.add(it.packageName) }
        if (picked.size < 4) {
            for (app in allApps) {
                picked.add(app.packageName)
                if (picked.size >= 4) break
            }
        }
        return picked.take(5)
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/launcher/LauncherComponents.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.launcher

import android.graphics.BitmapFactory
import android.net.Uri
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Add
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.CreateNewFolder
import androidx.compose.material.icons.rounded.Delete
import androidx.compose.material.icons.rounded.Edit
import androidx.compose.material.icons.rounded.Info
import androidx.compose.material.icons.rounded.OpenInNew
import androidx.compose.material.icons.rounded.PushPin
import androidx.compose.material.icons.rounded.Visibility
import androidx.compose.material.icons.rounded.VisibilityOff
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.graphics.ColorMatrix
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.iconMaskShape
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.withContext

@Composable
fun WallpaperLayer(
    config: StudioConfig,
    modifier: Modifier = Modifier,
    overrideMode: String? = null
) {
    val context = LocalContext.current
    val mode = overrideMode ?: config.wallpaperMode
    val customBitmap by produceState<ImageBitmap?>(
        initialValue = null,
        key1 = mode,
        key2 = config.wallpaperUri
    ) {
        if (mode == "custom" && config.wallpaperUri.isNotBlank()) {
            value = withContext(Dispatchers.IO) {
                try {
                    val uri = Uri.parse(config.wallpaperUri)
                    val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
                    context.contentResolver.openInputStream(uri)?.use { stream ->
                        BitmapFactory.decodeStream(stream, null, bounds)
                    }
                    var sample = 1
                    val maxDim = 1600
                    while (bounds.outWidth / sample > maxDim || bounds.outHeight / sample > maxDim) {
                        sample *= 2
                    }
                    val opts = BitmapFactory.Options().apply { inSampleSize = sample }
                    context.contentResolver.openInputStream(uri)?.use { stream ->
                        BitmapFactory.decodeStream(stream, null, opts)?.asImageBitmap()
                    }
                } catch (_: Exception) {
                    null
                }
            }
        } else {
            value = null
        }
    }

    when {
        mode == "system" -> {
            Box(
                modifier = modifier.background(
                    Brush.verticalGradient(
                        listOf(
                            Color.Black.copy(alpha = 0.25f),
                            Color.Black.copy(alpha = 0.08f),
                            Color.Black.copy(alpha = 0.36f)
                        )
                    )
                )
            )
        }
        customBitmap != null -> {
            Box(modifier = modifier) {
                Image(
                    bitmap = customBitmap!!,
                    contentDescription = null,
                    contentScale = ContentScale.Crop,
                    modifier = Modifier.fillMaxSize()
                )
                Box(modifier = Modifier.fillMaxSize().background(Color.Black.copy(alpha = 0.16f)))
            }
        }
        mode == "gradient_obsidian" -> {
            Box(
                modifier = modifier.background(
                    Brush.linearGradient(listOf(Color(0xFF070A10), Color(0xFF132033), Color(0xFF0B2E2B)))
                )
            )
        }
        mode == "gradient_sunset" -> {
            Box(
                modifier = modifier.background(
                    Brush.linearGradient(listOf(Color(0xFF3E1C4A), Color(0xFF9C3D54), Color(0xFFE07A5F)))
                )
            )
        }
        mode == "gradient_alpine" -> {
            Box(
                modifier = modifier.background(
                    Brush.linearGradient(listOf(Color(0xFF0F2027), Color(0xFF203A43), Color(0xFF4B79A1)))
                )
            )
        }
        mode == "gradient_cobalt" -> {
            Box(
                modifier = modifier.background(
                    Brush.linearGradient(listOf(Color(0xFF0B1120), Color(0xFF1D4ED8), Color(0xFF0EA5E9)))
                )
            )
        }
        else -> {
            Box(
                modifier = modifier.background(
                    Brush.linearGradient(listOf(Color(0xFF0A2422), Color(0xFF0F5E4E), Color(0xFF1B3A4B)))
                )
            )
        }
    }
}

@Composable
fun AppIconImage(
    app: LauncherAppInfo,
    size: Dp,
    iconShape: String,
    monochrome: Boolean = false,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val bitmap by produceState<ImageBitmap?>(
        initialValue = AppIconCache.get(app.packageName),
        key1 = app.packageName,
        key2 = app.activityName
    ) {
        value = AppIconCache.load(context, app.packageName, app.activityName)
    }

    val shape = remember(iconShape) { iconMaskShape(iconShape) }
    val colorFilter = remember(monochrome) {
        if (monochrome) {
            ColorFilter.colorMatrix(ColorMatrix().apply { setToSaturation(0f) })
        } else {
            null
        }
    }

    Box(
        modifier = modifier
            .size(size)
            .clip(shape)
            .background(Color.White.copy(alpha = 0.16f)),
        contentAlignment = Alignment.Center
    ) {
        if (bitmap != null) {
            Image(
                bitmap = bitmap!!,
                contentDescription = app.displayLabel,
                contentScale = ContentScale.Crop,
                colorFilter = colorFilter,
                modifier = Modifier.fillMaxSize()
            )
        } else {
            Text(
                text = app.displayLabel.take(2).uppercase(),
                color = Color.White,
                fontWeight = FontWeight.Bold,
                fontSize = (size.value * 0.34f).sp
            )
        }
    }
}

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun HomeAppTile(
    app: LauncherAppInfo,
    iconSize: Dp,
    iconShape: String,
    showLabel: Boolean,
    monochrome: Boolean = false,
    labelColor: Color = Color.White,
    onClick: () -> Unit,
    onLongClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier
            .clip(RoundedCornerShape(16.dp))
            .combinedClickable(onClick = onClick, onLongClick = onLongClick)
            .padding(vertical = 4.dp, horizontal = 2.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        AppIconImage(app = app, size = iconSize, iconShape = iconShape, monochrome = monochrome)
        if (showLabel) {
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = app.displayLabel,
                color = labelColor,
                fontSize = 11.sp,
                fontWeight = FontWeight.Medium,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
                textAlign = TextAlign.Center
            )
        }
    }
}

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun HomeFolderTile(
    folder: LauncherFolder,
    apps: List<LauncherAppInfo>,
    iconSize: Dp,
    iconShape: String,
    showLabel: Boolean,
    monochrome: Boolean = false,
    onClick: () -> Unit,
    onLongClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val shape = remember(iconShape) { iconMaskShape(iconShape) }
    val miniSize = (iconSize.value * 0.34f).dp
    Column(
        modifier = modifier
            .clip(RoundedCornerShape(16.dp))
            .combinedClickable(onClick = onClick, onLongClick = onLongClick)
            .padding(vertical = 4.dp, horizontal = 2.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Box(
            modifier = Modifier
                .size(iconSize)
                .clip(shape)
                .background(Color.White.copy(alpha = 0.22f))
                .border(1.dp, Color.White.copy(alpha = 0.28f), shape)
                .padding(6.dp),
            contentAlignment = Alignment.Center
        ) {
            val preview = apps.take(4)
            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                    preview.getOrNull(0)?.let { AppIconImage(it, miniSize, iconShape, monochrome) }
                    preview.getOrNull(1)?.let { AppIconImage(it, miniSize, iconShape, monochrome) }
                }
                if (preview.size > 2) {
                    Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                        preview.getOrNull(2)?.let { AppIconImage(it, miniSize, iconShape, monochrome) }
                        preview.getOrNull(3)?.let { AppIconImage(it, miniSize, iconShape, monochrome) }
                    }
                }
            }
        }
        if (showLabel) {
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = folder.name,
                color = Color.White,
                fontSize = 11.sp,
                fontWeight = FontWeight.Medium,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
                textAlign = TextAlign.Center
            )
        }
    }
}

@Composable
fun LauncherClockHeader(
    clockStyle: String,
    tint: Color = Color.White,
    centered: Boolean = false,
    modifier: Modifier = Modifier
) {
    var now by remember { mutableStateOf(System.currentTimeMillis()) }
    LaunchedEffect(Unit) {
        while (true) {
            now = System.currentTimeMillis()
            delay(15_000L)
        }
    }
    val date = remember(now) { Date(now) }
    val timeText = remember(now) { SimpleDateFormat("HH:mm", Locale.getDefault()).format(date) }
    val hourText = remember(now) { SimpleDateFormat("HH", Locale.getDefault()).format(date) }
    val minText = remember(now) { SimpleDateFormat("mm", Locale.getDefault()).format(date) }
    val dateText = remember(now) { SimpleDateFormat("EEEE, d MMM", Locale.getDefault()).format(date) }
    val align = if (centered) Alignment.CenterHorizontally else Alignment.Start

    Column(modifier = modifier.fillMaxWidth(), horizontalAlignment = align) {
        when (clockStyle.lowercase()) {
            "stacked" -> {
                Text(hourText, color = tint, fontSize = 54.sp, fontWeight = FontWeight.Light, lineHeight = 52.sp)
                Text(minText, color = tint.copy(alpha = 0.88f), fontSize = 54.sp, fontWeight = FontWeight.Bold, lineHeight = 52.sp)
                Text(dateText, color = tint.copy(alpha = 0.84f), fontSize = 14.sp)
            }
            "split" -> {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    Text(timeText, color = tint, fontSize = 48.sp, fontWeight = FontWeight.SemiBold)
                    Column {
                        Text(SimpleDateFormat("EEEE", Locale.getDefault()).format(date), color = tint, fontSize = 14.sp, fontWeight = FontWeight.SemiBold)
                        Text(SimpleDateFormat("d MMMM", Locale.getDefault()).format(date), color = tint.copy(alpha = 0.82f), fontSize = 13.sp)
                    }
                }
            }
            "minimal" -> {
                Text(timeText, color = tint, fontSize = 40.sp, fontWeight = FontWeight.Medium)
                Text(dateText, color = tint.copy(alpha = 0.82f), fontSize = 13.sp)
            }
            "analog" -> {
                val cal = remember(now) { Calendar.getInstance().apply { timeInMillis = now } }
                val hr = cal.get(Calendar.HOUR)
                val mn = cal.get(Calendar.MINUTE)
                Canvas(modifier = Modifier.size(104.dp)) {
                    val r = size.minDimension / 2f
                    val center = Offset(r, r)
                    drawCircle(color = tint.copy(alpha = 0.2f), radius = r - 4f, style = Stroke(width = 3f))
                    for (i in 0 until 12) {
                        val ang = (i * 30.0 - 90.0) * PI / 180.0
                        drawLine(
                            color = tint.copy(alpha = 0.7f),
                            start = Offset(center.x + cos(ang).toFloat() * (r - 12f), center.y + sin(ang).toFloat() * (r - 12f)),
                            end = Offset(center.x + cos(ang).toFloat() * (r - 5f), center.y + sin(ang).toFloat() * (r - 5f)),
                            strokeWidth = 2.5f,
                            cap = StrokeCap.Round
                        )
                    }
                    val hrAng = ((hr + mn / 60.0) * 30.0 - 90.0) * PI / 180.0
                    val mnAng = (mn * 6.0 - 90.0) * PI / 180.0
                    drawLine(
                        color = tint,
                        start = center,
                        end = Offset(center.x + cos(hrAng).toFloat() * (r * 0.52f), center.y + sin(hrAng).toFloat() * (r * 0.52f)),
                        strokeWidth = 5f,
                        cap = StrokeCap.Round
                    )
                    drawLine(
                        color = tint.copy(alpha = 0.9f),
                        start = center,
                        end = Offset(center.x + cos(mnAng).toFloat() * (r * 0.74f), center.y + sin(mnAng).toFloat() * (r * 0.74f)),
                        strokeWidth = 3f,
                        cap = StrokeCap.Round
                    )
                    drawCircle(color = tint, radius = 4f, center = center)
                }
                Spacer(modifier = Modifier.height(6.dp))
                Text(dateText, color = tint.copy(alpha = 0.84f), fontSize = 13.sp)
            }
            else -> {
                Text(timeText, color = tint, fontSize = 56.sp, fontWeight = FontWeight.Light, letterSpacing = (-1).sp)
                Text(dateText, color = tint.copy(alpha = 0.88f), fontSize = 14.sp, fontWeight = FontWeight.Medium)
            }
        }
    }
}

@Composable
fun AppOptionsDialog(
    app: LauncherAppInfo,
    iconShape: String,
    isPinnedOnHome: Boolean,
    isPinnedOnDock: Boolean,
    isHidden: Boolean,
    folders: List<LauncherFolder>,
    onDismiss: () -> Unit,
    onLaunch: () -> Unit,
    onRename: (String) -> Unit,
    onToggleHomePin: () -> Unit,
    onToggleDockPin: () -> Unit,
    onToggleHidden: () -> Unit,
    onAddToFolder: (String) -> Unit,
    onCreateFolderWithApp: (String) -> Unit,
    onAppInfo: () -> Unit,
    onUninstall: () -> Unit
) {
    var showRename by remember { mutableStateOf(false) }
    var renameText by remember(app.packageName) { mutableStateOf(app.displayLabel) }
    var showFolderPicker by remember { mutableStateOf(false) }
    var newFolderName by remember { mutableStateOf("") }

    if (showRename) {
        AlertDialog(
            onDismissRequest = { showRename = false },
            title = { Text("Rename app") },
            text = {
                OutlinedTextField(
                    value = renameText,
                    onValueChange = { renameText = it },
                    label = { Text("Custom label") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth()
                )
            },
            confirmButton = {
                Button(onClick = { onRename(renameText.trim()); showRename = false; onDismiss() }) { Text("Save") }
            },
            dismissButton = {
                TextButton(onClick = { onRename(""); showRename = false; onDismiss() }) { Text("Reset") }
            }
        )
        return
    }

    if (showFolderPicker) {
        AlertDialog(
            onDismissRequest = { showFolderPicker = false },
            title = { Text("Add to folder") },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    folders.forEach { folder ->
                        OutlinedButton(
                            onClick = { onAddToFolder(folder.id); showFolderPicker = false; onDismiss() },
                            modifier = Modifier.fillMaxWidth()
                        ) { Text("\${folder.name} (\${folder.packages.size})") }
                    }
                    HorizontalDivider()
                    OutlinedTextField(
                        value = newFolderName,
                        onValueChange = { newFolderName = it },
                        label = { Text("New folder name") },
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth()
                    )
                }
            },
            confirmButton = {
                Button(onClick = {
                    onCreateFolderWithApp(newFolderName.trim().ifBlank { "Folder" })
                    showFolderPicker = false
                    onDismiss()
                }) { Text("Create folder") }
            },
            dismissButton = {
                TextButton(onClick = { showFolderPicker = false }) { Text("Cancel") }
            }
        )
        return
    }

    Dialog(onDismissRequest = onDismiss) {
        Surface(
            shape = RoundedCornerShape(24.dp),
            color = MaterialTheme.colorScheme.surface,
            tonalElevation = 6.dp,
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(modifier = Modifier.padding(16.dp)) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(12.dp),
                    modifier = Modifier.fillMaxWidth().padding(bottom = 12.dp)
                ) {
                    AppIconImage(app = app, size = 44.dp, iconShape = iconShape)
                    Column(modifier = Modifier.weight(1f)) {
                        Text(app.displayLabel, style = MaterialTheme.typography.titleMedium, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Text(app.category, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                    IconButton(onClick = onDismiss) { Icon(Icons.Rounded.Close, contentDescription = "Close") }
                }
                HorizontalDivider()
                Spacer(modifier = Modifier.height(6.dp))
                OptionRow(Icons.Rounded.OpenInNew, "Open app") { onLaunch(); onDismiss() }
                OptionRow(Icons.Rounded.Edit, "Rename icon label") { showRename = true }
                OptionRow(Icons.Rounded.PushPin, if (isPinnedOnHome) "Remove from Home screen" else "Add to Home screen") { onToggleHomePin(); onDismiss() }
                OptionRow(Icons.Rounded.PushPin, if (isPinnedOnDock) "Remove from Dock" else "Pin to Dock") { onToggleDockPin(); onDismiss() }
                OptionRow(Icons.Rounded.CreateNewFolder, "Add to folder / New folder") { showFolderPicker = true }
                OptionRow(
                    if (isHidden) Icons.Rounded.Visibility else Icons.Rounded.VisibilityOff,
                    if (isHidden) "Unhide in App Drawer" else "Hide from App Drawer"
                ) { onToggleHidden(); onDismiss() }
                OptionRow(Icons.Rounded.Info, "App info") { onAppInfo(); onDismiss() }
                if (!app.isSystemApp) {
                    OptionRow(Icons.Rounded.Delete, "Uninstall app", tint = Color(0xFFDC2626)) { onUninstall(); onDismiss() }
                }
            }
        }
    }
}

@Composable
private fun OptionRow(
    icon: ImageVector,
    label: String,
    tint: Color = MaterialTheme.colorScheme.onSurface,
    onClick: () -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(12.dp))
            .clickable(onClick = onClick)
            .padding(horizontal = 10.dp, vertical = 11.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Icon(icon, contentDescription = null, tint = tint, modifier = Modifier.size(20.dp))
        Spacer(modifier = Modifier.width(12.dp))
        Text(label, color = tint, style = MaterialTheme.typography.bodyMedium)
    }
}

@Composable
fun FolderExpandedDialog(
    folder: LauncherFolder,
    folderApps: List<LauncherAppInfo>,
    allApps: List<LauncherAppInfo>,
    iconShape: String,
    onDismiss: () -> Unit,
    onLaunchApp: (LauncherAppInfo) -> Unit,
    onRenameFolder: (String) -> Unit,
    onAddApp: (String) -> Unit,
    onRemoveApp: (String) -> Unit,
    onDeleteFolder: () -> Unit
) {
    var editingName by remember { mutableStateOf(false) }
    var nameInput by remember(folder.id, folder.name) { mutableStateOf(folder.name) }
    var showAddApps by remember { mutableStateOf(false) }

    Dialog(onDismissRequest = onDismiss, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Surface(
            shape = RoundedCornerShape(28.dp),
            color = Color(0xE6141C2B),
            modifier = Modifier.fillMaxWidth().padding(horizontal = 20.dp)
        ) {
            Column(modifier = Modifier.padding(20.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                    if (editingName) {
                        OutlinedTextField(value = nameInput, onValueChange = { nameInput = it }, singleLine = true, modifier = Modifier.weight(1f))
                        TextButton(onClick = { onRenameFolder(nameInput.trim().ifBlank { "Folder" }); editingName = false }) { Text("Save", color = Color.White) }
                    } else {
                        Text(folder.name, color = Color.White, fontSize = 20.sp, fontWeight = FontWeight.SemiBold, modifier = Modifier.weight(1f).clickable { editingName = true })
                        IconButton(onClick = { editingName = true }) { Icon(Icons.Rounded.Edit, contentDescription = "Rename", tint = Color.White) }
                        IconButton(onClick = { showAddApps = !showAddApps }) { Icon(Icons.Rounded.Add, contentDescription = "Add app", tint = Color.White) }
                        IconButton(onClick = onDeleteFolder) { Icon(Icons.Rounded.Delete, contentDescription = "Delete", tint = Color(0xFFFCA5A5)) }
                    }
                }
                Spacer(modifier = Modifier.height(12.dp))
                if (showAddApps) {
                    val candidates = allApps.filter { it.packageName !in folder.packages }
                    Text("Tap to add apps", color = Color.White.copy(alpha = 0.72f), fontSize = 12.sp)
                    Spacer(modifier = Modifier.height(8.dp))
                    LazyColumn(modifier = Modifier.heightIn(max = 260.dp)) {
                        items(candidates, key = { it.packageName }) { app ->
                            Row(
                                modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(12.dp)).clickable { onAddApp(app.packageName) }.padding(vertical = 8.dp, horizontal = 6.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                AppIconImage(app, 36.dp, iconShape)
                                Spacer(modifier = Modifier.width(12.dp))
                                Text(app.displayLabel, color = Color.White, modifier = Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
                                Icon(Icons.Rounded.Add, contentDescription = null, tint = Color.White)
                            }
                        }
                    }
                } else if (folderApps.isEmpty()) {
                    Text("Empty folder. Tap + to add apps.", color = Color.White.copy(alpha = 0.7f))
                } else {
                    Column(verticalArrangement = Arrangement.spacedBy(14.dp)) {
                        folderApps.chunked(3).forEach { rowApps ->
                            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceEvenly) {
                                rowApps.forEach { app ->
                                    Box(modifier = Modifier.weight(1f), contentAlignment = Alignment.Center) {
                                        HomeAppTile(
                                            app = app,
                                            iconSize = 52.dp,
                                            iconShape = iconShape,
                                            showLabel = true,
                                            labelColor = Color.White,
                                            onClick = { onLaunchApp(app); onDismiss() },
                                            onLongClick = { onRemoveApp(app.packageName) }
                                        )
                                    }
                                }
                                repeat(3 - rowApps.size) { Spacer(modifier = Modifier.weight(1f)) }
                            }
                        }
                    }
                    Spacer(modifier = Modifier.height(8.dp))
                    Text("Long-press an icon to remove it from this folder.", color = Color.White.copy(alpha = 0.55f), fontSize = 11.sp)
                }
                Spacer(modifier = Modifier.height(12.dp))
                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
                    TextButton(onClick = onDismiss) { Text("Close", color = Color.White) }
                }
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/launcher/LauncherAppDrawer.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.launcher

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
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.GridItemSpan
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Category
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material.icons.rounded.SortByAlpha
import androidx.compose.material.icons.rounded.Visibility
import androidx.compose.material.icons.rounded.VisibilityOff
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.feature.security.BiometricGate
import kotlinx.coroutines.launch

@Composable
fun LauncherAppDrawerContent(
    app: ColorOSApp,
    config: StudioConfig,
    allApps: List<LauncherAppInfo>,
    darkOverlay: Boolean = true,
    onClose: (() -> Unit)? = null,
    onAppLaunched: (() -> Unit)? = null
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()

    var query by remember { mutableStateOf("") }
    var showHiddenManager by remember { mutableStateOf(false) }
    var selectedApp by remember { mutableStateOf<LauncherAppInfo?>(null) }

    val hiddenSet = remember(config.hiddenPackagesJson) { LauncherJson.decodeStringList(config.hiddenPackagesJson).toSet() }
    val privateSet = remember(config.privatePackagesJson) { LauncherJson.decodeStringList(config.privatePackagesJson).toSet() }
    val lockedSet = remember(config.lockedPackagesJson) { LauncherJson.decodeStringList(config.lockedPackagesJson).toSet() }
    val pinnedHome = remember(config.pinnedHomePackagesJson) { LauncherJson.decodeStringList(config.pinnedHomePackagesJson) }
    val pinnedDock = remember(config.dockPackagesJson) { LauncherJson.decodeStringList(config.dockPackagesJson) }
    val folders = remember(config.foldersJson) { LauncherJson.decodeFolders(config.foldersJson) }
    val customLabels = remember(config.customAppLabelsJson) { LauncherJson.decodeStringMap(config.customAppLabelsJson) }

    fun launchWithLockCheck(info: LauncherAppInfo) {
        if (config.appLockEnabled && info.packageName in lockedSet && BiometricGate.isAvailable(context)) {
            BiometricGate.authenticate(
                context = context,
                title = "Unlock \${info.displayLabel}",
                subtitle = "Protected by ColorOS 17 App Lock",
                onSuccess = {
                    LauncherAppRepository.launchApp(context, info)
                    onAppLaunched?.invoke()
                },
                onError = {}
            )
        } else {
            LauncherAppRepository.launchApp(context, info)
            onAppLaunched?.invoke()
        }
    }

    val visibleApps = remember(allApps, hiddenSet, privateSet, query, config.drawerSortMode) {
        val base = allApps.filter { info ->
            info.packageName !in hiddenSet && info.packageName !in privateSet && (
                query.isBlank() ||
                    info.displayLabel.contains(query, ignoreCase = true) ||
                    info.label.contains(query, ignoreCase = true) ||
                    info.packageName.contains(query, ignoreCase = true) ||
                    info.category.contains(query, ignoreCase = true)
                )
        }
        when (config.drawerSortMode) {
            "za" -> base.sortedByDescending { it.displayLabel.lowercase() }
            else -> base.sortedBy { it.displayLabel.lowercase() }
        }
    }

    val groupedByCategory = remember(visibleApps) { visibleApps.groupBy { it.category }.toSortedMap() }

    val bgColor = if (darkOverlay) Color(0xEE0B111C).copy(alpha = config.ccTransparency.coerceIn(0.8f, 0.96f)) else MaterialTheme.colorScheme.background
    val fgColor = if (darkOverlay) Color.White else MaterialTheme.colorScheme.onBackground
    val mutedColor = fgColor.copy(alpha = 0.65f)

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(bgColor)
            .statusBarsPadding()
            .navigationBarsPadding()
            .padding(horizontal = 16.dp)
    ) {
        Spacer(modifier = Modifier.height(8.dp))
        Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
            Text(
                text = "App Drawer (\${visibleApps.size})",
                color = fgColor,
                fontSize = 20.sp,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.weight(1f)
            )
            IconButton(onClick = { showHiddenManager = true }) {
                Icon(Icons.Rounded.VisibilityOff, contentDescription = "Hidden apps", tint = fgColor)
            }
            if (onClose != null) {
                IconButton(onClick = onClose) {
                    Icon(Icons.Rounded.Close, contentDescription = "Close drawer", tint = fgColor)
                }
            }
        }

        OutlinedTextField(
            value = query,
            onValueChange = { query = it },
            placeholder = { Text("Search apps or categories...", color = mutedColor) },
            leadingIcon = { Icon(Icons.Rounded.Search, contentDescription = null, tint = mutedColor) },
            trailingIcon = {
                if (query.isNotEmpty()) {
                    IconButton(onClick = { query = "" }) {
                        Icon(Icons.Rounded.Close, contentDescription = "Clear", tint = mutedColor)
                    }
                }
            },
            singleLine = true,
            shape = RoundedCornerShape(22.dp),
            colors = OutlinedTextFieldDefaults.colors(
                focusedTextColor = fgColor,
                unfocusedTextColor = fgColor,
                focusedBorderColor = MaterialTheme.colorScheme.primary,
                unfocusedBorderColor = fgColor.copy(alpha = 0.25f)
            ),
            modifier = Modifier.fillMaxWidth().padding(vertical = 8.dp)
        )

        Row(
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.fillMaxWidth().padding(bottom = 8.dp)
        ) {
            FilterChip(
                selected = config.drawerSortMode == "az",
                onClick = { scope.launch { app.preferences.setDrawerSortMode("az") } },
                label = { Text("A–Z") },
                leadingIcon = { Icon(Icons.Rounded.SortByAlpha, contentDescription = null, modifier = Modifier.size(16.dp)) }
            )
            FilterChip(
                selected = config.drawerSortMode == "za",
                onClick = { scope.launch { app.preferences.setDrawerSortMode("za") } },
                label = { Text("Z–A") }
            )
            FilterChip(
                selected = config.drawerSortMode == "category",
                onClick = { scope.launch { app.preferences.setDrawerSortMode("category") } },
                label = { Text("Categories") },
                leadingIcon = { Icon(Icons.Rounded.Category, contentDescription = null, modifier = Modifier.size(16.dp)) }
            )
        }

        if (visibleApps.isEmpty()) {
            Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                Text(if (query.isNotBlank()) "No apps match '\$query'" else "No visible apps found.", color = mutedColor)
            }
        } else {
            val cols = config.gridColumns.coerceIn(3, 5)
            LazyVerticalGrid(
                columns = GridCells.Fixed(cols),
                contentPadding = PaddingValues(top = 8.dp, bottom = 28.dp),
                verticalArrangement = Arrangement.spacedBy(config.gridSpacingDp.dp),
                horizontalArrangement = Arrangement.spacedBy(config.gridSpacingDp.dp),
                modifier = Modifier.fillMaxSize()
            ) {
                if (config.drawerSortMode == "category") {
                    groupedByCategory.forEach { (catName, appsInCat) ->
                        item(span = { GridItemSpan(cols) }, key = "cat_\$catName") {
                            Text(
                                text = "\$catName (\${appsInCat.size})",
                                color = fgColor.copy(alpha = 0.78f),
                                fontSize = 13.sp,
                                fontWeight = FontWeight.SemiBold,
                                modifier = Modifier.padding(top = 8.dp, bottom = 2.dp)
                            )
                        }
                        items(appsInCat, key = { "cat_\${catName}_\${it.packageName}" }) { info ->
                            HomeAppTile(
                                app = info,
                                iconSize = config.iconSizeDp.dp,
                                iconShape = config.iconShape,
                                showLabel = config.showAppLabels,
                                monochrome = config.iconMonochrome,
                                labelColor = fgColor,
                                onClick = { launchWithLockCheck(info) },
                                onLongClick = { selectedApp = info }
                            )
                        }
                    }
                } else {
                    items(visibleApps, key = { it.packageName }) { info ->
                        HomeAppTile(
                            app = info,
                            iconSize = config.iconSizeDp.dp,
                            iconShape = config.iconShape,
                            showLabel = config.showAppLabels,
                            monochrome = config.iconMonochrome,
                            labelColor = fgColor,
                            onClick = { launchWithLockCheck(info) },
                            onLongClick = { selectedApp = info }
                        )
                    }
                }
            }
        }
    }

    selectedApp?.let { target ->
        AppOptionsDialog(
            app = target,
            iconShape = config.iconShape,
            isPinnedOnHome = target.packageName in pinnedHome,
            isPinnedOnDock = target.packageName in pinnedDock,
            isHidden = target.packageName in hiddenSet,
            folders = folders,
            onDismiss = { selectedApp = null },
            onLaunch = { launchWithLockCheck(target) },
            onRename = { newName ->
                val updated = customLabels.toMutableMap()
                if (newName.isBlank()) updated.remove(target.packageName) else updated[target.packageName] = newName
                scope.launch { app.preferences.setCustomAppLabelsJson(LauncherJson.encodeStringMap(updated)) }
            },
            onToggleHomePin = {
                val updated = if (target.packageName in pinnedHome) pinnedHome - target.packageName else pinnedHome + target.packageName
                scope.launch { app.preferences.setPinnedHomePackagesJson(LauncherJson.encodeStringList(updated)) }
            },
            onToggleDockPin = {
                val updated = if (target.packageName in pinnedDock) pinnedDock - target.packageName else (pinnedDock + target.packageName).takeLast(5)
                scope.launch { app.preferences.setDockPackagesJson(LauncherJson.encodeStringList(updated)) }
            },
            onToggleHidden = {
                val updated = if (target.packageName in hiddenSet) hiddenSet - target.packageName else hiddenSet + target.packageName
                scope.launch { app.preferences.setHiddenPackagesJson(LauncherJson.encodeStringList(updated.toList())) }
            },
            onAddToFolder = { folderId ->
                val updated = folders.map { f ->
                    if (f.id == folderId) f.copy(packages = (f.packages + target.packageName).distinct()) else f
                }
                scope.launch { app.preferences.setFoldersJson(LauncherJson.encodeFolders(updated)) }
            },
            onCreateFolderWithApp = { folderName ->
                val newFolder = LauncherFolder("fld_\${System.currentTimeMillis()}", folderName, listOf(target.packageName))
                scope.launch { app.preferences.setFoldersJson(LauncherJson.encodeFolders(folders + newFolder)) }
            },
            onAppInfo = { SafeIntents.openAppInfo(context, target.packageName) },
            onUninstall = { SafeIntents.requestUninstallApp(context, target.packageName) }
        )
    }

    if (showHiddenManager) {
        val hiddenApps = allApps.filter { it.packageName in hiddenSet }
        AlertDialog(
            onDismissRequest = { showHiddenManager = false },
            title = { Text("Hidden Apps (\${hiddenApps.size})") },
            text = {
                if (hiddenApps.isEmpty()) {
                    Text("No hidden apps. Long-press any app icon and tap 'Hide from App Drawer'.")
                } else {
                    LazyColumn(modifier = Modifier.heightIn(max = 280.dp)) {
                        items(hiddenApps, key = { it.packageName }) { info ->
                            Row(
                                modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(10.dp)).clickable {
                                    val updated = hiddenSet - info.packageName
                                    scope.launch { app.preferences.setHiddenPackagesJson(LauncherJson.encodeStringList(updated.toList())) }
                                }.padding(vertical = 8.dp, horizontal = 4.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                AppIconImage(info, 36.dp, config.iconShape, config.iconMonochrome)
                                Spacer(modifier = Modifier.width(12.dp))
                                Text(info.displayLabel, modifier = Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
                                Icon(Icons.Rounded.Visibility, contentDescription = "Unhide")
                            }
                        }
                    }
                }
            },
            confirmButton = { TextButton(onClick = { showHiddenManager = false }) { Text("Done") } }
        )
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/launcher/LauncherHomeScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.launcher

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.slideOutVertically
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.gestures.detectVerticalDragGestures
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Apps
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.KeyboardArrowUp
import androidx.compose.material.icons.rounded.Notifications
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material.icons.rounded.Settings
import androidx.compose.material.icons.rounded.Tune
import androidx.compose.material.icons.rounded.Wallpaper
import androidx.compose.material3.Button
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Slider
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import androidx.core.content.ContextCompat
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.scaledDurationMillis
import com.coloros17.alpha24.feature.aod.AodScreen
import com.coloros17.alpha24.feature.controlcenter.ControlCenterPanel
import com.coloros17.alpha24.feature.dynamicisland.DynamicIslandPill
import com.coloros17.alpha24.feature.edgelighting.EdgeLightingOverlay
import com.coloros17.alpha24.feature.notifications.NotificationCenterPanel
import com.coloros17.alpha24.feature.security.BiometricGate
import kotlinx.coroutines.launch

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun LauncherHomeScreen(
    app: ColorOSApp,
    config: StudioConfig,
    homeSignal: Int
) {
    val context = LocalContext.current
    val haptics = LocalHapticFeedback.current
    val scope = rememberCoroutineScope()

    var drawerOpen by remember { mutableStateOf(false) }
    var controlCenterOpen by remember { mutableStateOf(false) }
    var notifCenterOpen by remember { mutableStateOf(false) }
    var sidebarOpen by remember { mutableStateOf(false) }
    var aodOpen by remember { mutableStateOf(false) }
    var customizeOpen by remember { mutableStateOf(false) }
    var selectedApp by remember { mutableStateOf<LauncherAppInfo?>(null) }
    var activeFolderId by remember { mutableStateOf<String?>(null) }
    var refreshTick by remember { mutableIntStateOf(0) }
    var allApps by remember { mutableStateOf<List<LauncherAppInfo>>(emptyList()) }

    val customLabels = remember(config.customAppLabelsJson) { LauncherJson.decodeStringMap(config.customAppLabelsJson) }
    val hiddenSet = remember(config.hiddenPackagesJson) { LauncherJson.decodeStringList(config.hiddenPackagesJson).toSet() }
    val privateSet = remember(config.privatePackagesJson) { LauncherJson.decodeStringList(config.privatePackagesJson).toSet() }
    val lockedSet = remember(config.lockedPackagesJson) { LauncherJson.decodeStringList(config.lockedPackagesJson).toSet() }
    val pinnedHome = remember(config.pinnedHomePackagesJson) { LauncherJson.decodeStringList(config.pinnedHomePackagesJson) }
    val pinnedDock = remember(config.dockPackagesJson) { LauncherJson.decodeStringList(config.dockPackagesJson) }
    val sidebarPkgs = remember(config.sidebarAppsJson) { LauncherJson.decodeStringList(config.sidebarAppsJson) }
    val folders = remember(config.foldersJson) { LauncherJson.decodeFolders(config.foldersJson) }
    val dur = scaledDurationMillis(260, config)

    fun launchGuarded(info: LauncherAppInfo) {
        if (config.hapticsEnabled) haptics.performHapticFeedback(HapticFeedbackType.TextHandleMove)
        if (config.appLockEnabled && info.packageName in lockedSet && BiometricGate.isAvailable(context)) {
            BiometricGate.authenticate(
                context = context,
                title = "Unlock \${info.displayLabel}",
                subtitle = "Protected by ColorOS 17 App Lock",
                onSuccess = { LauncherAppRepository.launchApp(context, info) },
                onError = {}
            )
        } else {
            LauncherAppRepository.launchApp(context, info)
        }
    }

    DisposableEffect(context) {
        val receiver = object : BroadcastReceiver() {
            override fun onReceive(ctx: Context?, intent: Intent?) {
                AppIconCache.clear()
                refreshTick += 1
            }
        }
        val filter = IntentFilter().apply {
            addAction(Intent.ACTION_PACKAGE_ADDED)
            addAction(Intent.ACTION_PACKAGE_REMOVED)
            addAction(Intent.ACTION_PACKAGE_CHANGED)
            addDataScheme("package")
        }
        ContextCompat.registerReceiver(context, receiver, filter, ContextCompat.RECEIVER_EXPORTED)
        onDispose { try { context.unregisterReceiver(receiver) } catch (_: Exception) {} }
    }

    LaunchedEffect(refreshTick, customLabels) {
        val loaded = LauncherAppRepository.loadInstalledApps(context, customLabels)
        allApps = loaded
        if (loaded.isNotEmpty() && pinnedHome.isEmpty() && config.pinnedHomePackagesJson == "[]") {
            app.preferences.setPinnedHomePackagesJson(LauncherJson.encodeStringList(LauncherAppRepository.defaultStarterPackages(loaded)))
        }
        if (loaded.isNotEmpty() && pinnedDock.isEmpty() && config.dockPackagesJson == "[]") {
            app.preferences.setDockPackagesJson(LauncherJson.encodeStringList(LauncherAppRepository.defaultDockPackages(loaded, context.packageName)))
        }
    }

    LaunchedEffect(homeSignal) {
        if (homeSignal > 0) {
            drawerOpen = false
            controlCenterOpen = false
            notifCenterOpen = false
            sidebarOpen = false
            aodOpen = false
            customizeOpen = false
            selectedApp = null
            activeFolderId = null
        }
    }

    BackHandler(enabled = true) {
        when {
            selectedApp != null -> selectedApp = null
            activeFolderId != null -> activeFolderId = null
            customizeOpen -> customizeOpen = false
            aodOpen -> aodOpen = false
            sidebarOpen -> sidebarOpen = false
            controlCenterOpen -> controlCenterOpen = false
            notifCenterOpen -> notifCenterOpen = false
            drawerOpen -> drawerOpen = false
            else -> { /* Stay on Home screen */ }
        }
    }

    val appMap = remember(allApps) { allApps.associateBy { it.packageName } }

    val homeGridItems = remember(folders, pinnedHome, appMap, hiddenSet, privateSet) {
        val inFolders = folders.flatMap { it.packages }.toSet()
        val folderItems = folders.map { folder ->
            val appsInFolder = folder.packages.mapNotNull { appMap[it] }.filter { it.packageName !in hiddenSet && it.packageName !in privateSet }
            HomeGridItem.FolderItem(folder, appsInFolder)
        }
        val appItems = pinnedHome.filter { it !in inFolders && it !in hiddenSet && it !in privateSet }
            .mapNotNull { appMap[it] }
            .map { HomeGridItem.AppItem(it) }
        folderItems + appItems
    }

    val dockApps = remember(pinnedDock, appMap, privateSet) { pinnedDock.filter { it !in privateSet }.mapNotNull { appMap[it] }.take(5) }
    val sidebarApps = remember(sidebarPkgs, dockApps, appMap, privateSet) {
        val list = sidebarPkgs.filter { it !in privateSet }.mapNotNull { appMap[it] }
        if (list.isNotEmpty()) list.take(6) else dockApps.take(5)
    }

    val wallpaperPicker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) {
            try { context.contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION) } catch (_: SecurityException) {}
            scope.launch { app.preferences.setWallpaperUri(uri.toString()) }
        }
    }

    var dragDelta by remember { mutableFloatStateOf(0f) }

    Box(modifier = Modifier.fillMaxSize()) {
        WallpaperLayer(config = config, modifier = Modifier.fillMaxSize())

        if (config.edgeLightingEnabled && !config.lowEndMode) {
            EdgeLightingOverlay(config = config, cornerRadiusDp = 0f, modifier = Modifier.fillMaxSize())
        }

        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
                .navigationBarsPadding()
                .combinedClickable(
                    interactionSource = remember { MutableInteractionSource() },
                    indication = null,
                    onClick = {},
                    onLongClick = { customizeOpen = true },
                    onDoubleClick = {
                        when (config.gestureDoubleTapAction) {
                            "studio" -> SafeIntents.openStudioDashboard(context)
                            "aod" -> aodOpen = true
                        }
                    }
                )
                .pointerInput(config.gestureSwipeDownAction) {
                    detectVerticalDragGestures(
                        onDragStart = { dragDelta = 0f },
                        onVerticalDrag = { _, amount ->
                            dragDelta += amount
                            if (dragDelta < -90f && !drawerOpen && !controlCenterOpen && !notifCenterOpen) {
                                drawerOpen = true
                                dragDelta = 0f
                            } else if (dragDelta > 90f && !drawerOpen && !controlCenterOpen && !notifCenterOpen) {
                                when (config.gestureSwipeDownAction) {
                                    "control_center" -> controlCenterOpen = true
                                    "notifications" -> notifCenterOpen = true
                                    "search" -> drawerOpen = true
                                }
                                dragDelta = 0f
                            }
                        }
                    )
                }
                .padding(horizontal = 16.dp)
        ) {
            // Top bar: Dynamic Island pill + ColorOS Quick Actions
            Row(
                modifier = Modifier.fillMaxWidth().padding(top = 8.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                if (config.dynamicIslandEnabled) {
                    DynamicIslandPill(
                        app = app,
                        config = config,
                        modifier = Modifier.weight(1f, fill = false)
                    )
                } else {
                    Spacer(modifier = Modifier.width(8.dp))
                }
                Row(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) {
                    TopGlassButton(Icons.Rounded.Notifications, "Notifications") { notifCenterOpen = true }
                    TopGlassButton(Icons.Rounded.Tune, "Control Center") { controlCenterOpen = true }
                    TopGlassButton(Icons.Rounded.Settings, "ColorOS 17 Studio") { SafeIntents.openStudioDashboard(context) }
                }
            }

            LauncherClockHeader(clockStyle = config.clockStyle, modifier = Modifier.padding(top = 12.dp, bottom = 12.dp))

            // Frosted Search Bar Pill
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(24.dp))
                    .background(Color.White.copy(alpha = 0.20f))
                    .border(1.dp, Color.White.copy(alpha = 0.26f), RoundedCornerShape(24.dp))
                    .clickable { drawerOpen = true }
                    .padding(horizontal = 16.dp, vertical = 11.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Icon(Icons.Rounded.Search, contentDescription = null, tint = Color.White.copy(alpha = 0.9f), modifier = Modifier.size(19.dp))
                Spacer(modifier = Modifier.width(10.dp))
                Text("Search apps or swipe down for controls...", color = Color.White.copy(alpha = 0.85f), fontSize = 13.sp, modifier = Modifier.weight(1f))
                Icon(Icons.Rounded.Apps, contentDescription = "Open App Drawer", tint = Color.White.copy(alpha = 0.9f), modifier = Modifier.size(19.dp))
            }

            Spacer(modifier = Modifier.height(14.dp))

            // Real Home Screen Grid (Pinned Apps + Folders)
            LazyVerticalGrid(
                columns = GridCells.Fixed(config.gridColumns.coerceIn(3, 5)),
                contentPadding = PaddingValues(vertical = 8.dp),
                verticalArrangement = Arrangement.spacedBy(config.gridSpacingDp.dp),
                horizontalArrangement = Arrangement.spacedBy(config.gridSpacingDp.dp),
                modifier = Modifier.weight(1f).fillMaxWidth()
            ) {
                items(homeGridItems, key = { it.key }) { item ->
                    when (item) {
                        is HomeGridItem.FolderItem -> {
                            HomeFolderTile(
                                folder = item.folder,
                                apps = item.apps,
                                iconSize = config.iconSizeDp.dp,
                                iconShape = config.iconShape,
                                showLabel = config.showAppLabels,
                                monochrome = config.iconMonochrome,
                                onClick = { activeFolderId = item.folder.id },
                                onLongClick = { activeFolderId = item.folder.id }
                            )
                        }
                        is HomeGridItem.AppItem -> {
                            HomeAppTile(
                                app = item.app,
                                iconSize = config.iconSizeDp.dp,
                                iconShape = config.iconShape,
                                showLabel = config.showAppLabels,
                                monochrome = config.iconMonochrome,
                                labelColor = Color.White,
                                onClick = { launchGuarded(item.app) },
                                onLongClick = { selectedApp = item.app }
                            )
                        }
                    }
                }
            }

            Column(
                modifier = Modifier.fillMaxWidth().clickable { drawerOpen = true }.padding(vertical = 4.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Icon(Icons.Rounded.KeyboardArrowUp, contentDescription = "Swipe up for App Drawer", tint = Color.White.copy(alpha = 0.78f), modifier = Modifier.size(20.dp))
            }

            // Frosted Glass Dock Bar
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(bottom = 12.dp)
                    .clip(RoundedCornerShape(28.dp))
                    .background(Color.White.copy(alpha = 0.22f))
                    .border(1.dp, Color.White.copy(alpha = 0.28f), RoundedCornerShape(28.dp))
                    .padding(horizontal = 10.dp, vertical = 10.dp),
                horizontalArrangement = Arrangement.SpaceEvenly,
                verticalAlignment = Alignment.CenterVertically
            ) {
                dockApps.forEach { dockApp ->
                    HomeAppTile(
                        app = dockApp,
                        iconSize = config.iconSizeDp.coerceAtMost(56).dp,
                        iconShape = config.iconShape,
                        showLabel = false,
                        monochrome = config.iconMonochrome,
                        onClick = { launchGuarded(dockApp) },
                        onLongClick = { selectedApp = dockApp }
                    )
                }
            }
        }

        // Smart Sidebar Edge Handle
        if (config.smartSidebarEnabled && !drawerOpen && !controlCenterOpen && !notifCenterOpen && !aodOpen) {
            val align = if (config.sidebarSide == "left") Alignment.CenterStart else Alignment.CenterEnd
            Box(
                modifier = Modifier
                    .align(align)
                    .padding(vertical = 8.dp)
                    .width(6.dp)
                    .height(78.dp)
                    .clip(RoundedCornerShape(4.dp))
                    .background(Color.White.copy(alpha = 0.52f))
                    .clickable { sidebarOpen = true }
            )
        }

        // Smart Sidebar Drawer
        AnimatedVisibility(
            visible = sidebarOpen,
            enter = fadeIn(tween(dur)) + slideInHorizontally(tween(dur)) { if (config.sidebarSide == "left") -it else it },
            exit = fadeOut(tween(dur)) + slideOutHorizontally(tween(dur)) { if (config.sidebarSide == "left") -it else it }
        ) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(Color.Black.copy(alpha = 0.3f))
                    .clickable { sidebarOpen = false },
                contentAlignment = if (config.sidebarSide == "left") Alignment.CenterStart else Alignment.CenterEnd
            ) {
                Column(
                    modifier = Modifier
                        .padding(12.dp)
                        .clip(RoundedCornerShape(26.dp))
                        .background(Color(0xE8101826))
                        .border(1.dp, Color.White.copy(alpha = 0.18f), RoundedCornerShape(26.dp))
                        .padding(12.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Text("Sidebar", color = Color.White, fontSize = 11.sp)
                    sidebarApps.forEach { sApp ->
                        AppIconImage(
                            app = sApp,
                            size = 42.dp,
                            iconShape = config.iconShape,
                            monochrome = config.iconMonochrome,
                            modifier = Modifier.clickable {
                                sidebarOpen = false
                                launchGuarded(sApp)
                            }
                        )
                    }
                    IconButton(onClick = { sidebarOpen = false; controlCenterOpen = true }) {
                        Icon(Icons.Rounded.Tune, contentDescription = "Control Center", tint = Color.White)
                    }
                    IconButton(onClick = { sidebarOpen = false; SafeIntents.openStudioDashboard(context) }) {
                        Icon(Icons.Rounded.Settings, contentDescription = "Studio", tint = Color.White)
                    }
                }
            }
        }

        // Swipe-Up App Drawer Overlay
        AnimatedVisibility(
            visible = drawerOpen,
            enter = slideInVertically(tween(dur)) { it },
            exit = slideOutVertically(tween(dur)) { it }
        ) {
            LauncherAppDrawerContent(
                app = app,
                config = config,
                allApps = allApps,
                darkOverlay = true,
                onClose = { drawerOpen = false },
                onAppLaunched = { drawerOpen = false }
            )
        }

        // Swipe-Down ColorOS 17 Control Center Overlay
        AnimatedVisibility(
            visible = controlCenterOpen,
            enter = fadeIn(tween(dur)) + slideInVertically(tween(dur)) { -it },
            exit = fadeOut(tween(dur)) + slideOutVertically(tween(dur)) { -it }
        ) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(Color(0xFF070C15).copy(alpha = config.ccTransparency))
                    .statusBarsPadding()
                    .navigationBarsPadding()
            ) {
                ControlCenterPanel(
                    app = app,
                    config = config,
                    darkGlass = true,
                    onClose = { controlCenterOpen = false }
                )
            }
        }

        // Swipe-Down ColorOS 17 Notification Center Overlay
        AnimatedVisibility(
            visible = notifCenterOpen,
            enter = fadeIn(tween(dur)) + slideInVertically(tween(dur)) { -it },
            exit = fadeOut(tween(dur)) + slideOutVertically(tween(dur)) { -it }
        ) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(Color(0xFF070C15).copy(alpha = config.ccTransparency))
                    .statusBarsPadding()
                    .navigationBarsPadding()
            ) {
                NotificationCenterPanel(
                    app = app,
                    darkGlass = true,
                    onClose = { notifCenterOpen = false }
                )
            }
        }

        // In-Launcher Always-On Display Preview Overlay (Double-Tap Gesture)
        AnimatedVisibility(
            visible = aodOpen,
            enter = fadeIn(tween(dur)),
            exit = fadeOut(tween(dur))
        ) {
            AodScreen(config = config, onBack = { aodOpen = false })
        }
    }

    selectedApp?.let { target ->
        AppOptionsDialog(
            app = target,
            iconShape = config.iconShape,
            isPinnedOnHome = target.packageName in pinnedHome,
            isPinnedOnDock = target.packageName in pinnedDock,
            isHidden = target.packageName in hiddenSet,
            folders = folders,
            onDismiss = { selectedApp = null },
            onLaunch = { launchGuarded(target) },
            onRename = { newName ->
                val updated = customLabels.toMutableMap()
                if (newName.isBlank()) updated.remove(target.packageName) else updated[target.packageName] = newName
                scope.launch { app.preferences.setCustomAppLabelsJson(LauncherJson.encodeStringMap(updated)) }
            },
            onToggleHomePin = {
                val updated = if (target.packageName in pinnedHome) pinnedHome - target.packageName else pinnedHome + target.packageName
                scope.launch { app.preferences.setPinnedHomePackagesJson(LauncherJson.encodeStringList(updated)) }
            },
            onToggleDockPin = {
                val updated = if (target.packageName in pinnedDock) pinnedDock - target.packageName else (pinnedDock + target.packageName).takeLast(5)
                scope.launch { app.preferences.setDockPackagesJson(LauncherJson.encodeStringList(updated)) }
            },
            onToggleHidden = {
                val updated = if (target.packageName in hiddenSet) hiddenSet - target.packageName else hiddenSet + target.packageName
                scope.launch { app.preferences.setHiddenPackagesJson(LauncherJson.encodeStringList(updated.toList())) }
            },
            onAddToFolder = { folderId ->
                val updated = folders.map { f ->
                    if (f.id == folderId) f.copy(packages = (f.packages + target.packageName).distinct()) else f
                }
                scope.launch { app.preferences.setFoldersJson(LauncherJson.encodeFolders(updated)) }
            },
            onCreateFolderWithApp = { name ->
                val newFolder = LauncherFolder("fld_\${System.currentTimeMillis()}", name, listOf(target.packageName))
                scope.launch { app.preferences.setFoldersJson(LauncherJson.encodeFolders(folders + newFolder)) }
            },
            onAppInfo = { SafeIntents.openAppInfo(context, target.packageName) },
            onUninstall = { SafeIntents.requestUninstallApp(context, target.packageName) }
        )
    }

    activeFolderId?.let { fId ->
        val folder = folders.firstOrNull { it.id == fId }
        if (folder != null) {
            FolderExpandedDialog(
                folder = folder,
                folderApps = folder.packages.mapNotNull { appMap[it] },
                allApps = allApps,
                iconShape = config.iconShape,
                onDismiss = { activeFolderId = null },
                onLaunchApp = { launchGuarded(it) },
                onRenameFolder = { newName ->
                    val updated = folders.map { if (it.id == fId) it.copy(name = newName) else it }
                    scope.launch { app.preferences.setFoldersJson(LauncherJson.encodeFolders(updated)) }
                },
                onAddApp = { pkg ->
                    val updated = folders.map { if (it.id == fId) it.copy(packages = (it.packages + pkg).distinct()) else it }
                    scope.launch { app.preferences.setFoldersJson(LauncherJson.encodeFolders(updated)) }
                },
                onRemoveApp = { pkg ->
                    val updated = folders.map { if (it.id == fId) it.copy(packages = it.packages - pkg) else it }
                    scope.launch { app.preferences.setFoldersJson(LauncherJson.encodeFolders(updated)) }
                },
                onDeleteFolder = {
                    val updated = folders.filterNot { it.id == fId }
                    scope.launch { app.preferences.setFoldersJson(LauncherJson.encodeFolders(updated)) }
                    activeFolderId = null
                }
            )
        }
    }

    if (customizeOpen) {
        Dialog(onDismissRequest = { customizeOpen = false }, properties = DialogProperties(usePlatformDefaultWidth = false)) {
            Surface(shape = RoundedCornerShape(28.dp), color = MaterialTheme.colorScheme.surface, modifier = Modifier.fillMaxWidth().padding(16.dp)) {
                Column(modifier = Modifier.verticalScroll(rememberScrollState()).padding(20.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                        Text("Customize Home Screen", style = MaterialTheme.typography.titleLarge, modifier = Modifier.weight(1f))
                        IconButton(onClick = { customizeOpen = false }) { Icon(Icons.Rounded.Close, contentDescription = "Close") }
                    }
                    Text("Wallpaper", style = MaterialTheme.typography.labelLarge)
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        listOf("system" to "System", "gradient_emerald" to "Emerald", "gradient_obsidian" to "Obsidian").forEach { (id, label) ->
                            FilterChip(selected = config.wallpaperMode == id, onClick = { scope.launch { app.preferences.setWallpaperMode(id) } }, label = { Text(label) })
                        }
                    }
                    OutlinedButton(onClick = { wallpaperPicker.launch(arrayOf("image/*")) }, modifier = Modifier.fillMaxWidth()) {
                        Icon(Icons.Rounded.Wallpaper, contentDescription = null, modifier = Modifier.size(18.dp))
                        Spacer(modifier = Modifier.width(8.dp))
                        Text("Choose Custom Photo Wallpaper")
                    }
                    Text("Grid Columns: \${config.gridColumns}")
                    Slider(value = config.gridColumns.toFloat(), valueRange = 3f..5f, steps = 1, onValueChange = { scope.launch { app.preferences.setGridColumns(it.toInt()) } })
                    Text("Icon Size: \${config.iconSizeDp} dp")
                    Slider(value = config.iconSizeDp.toFloat(), valueRange = 40f..72f, onValueChange = { scope.launch { app.preferences.setIconSizeDp(it.toInt()) } })
                    Text("Icon Spacing: \${config.gridSpacingDp} dp")
                    Slider(value = config.gridSpacingDp.toFloat(), valueRange = 6f..24f, onValueChange = { scope.launch { app.preferences.setGridSpacingDp(it.toInt()) } })
                    Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                        Text("Show App Labels", modifier = Modifier.weight(1f))
                        Switch(checked = config.showAppLabels, onCheckedChange = { scope.launch { app.preferences.setShowAppLabels(it) } })
                    }
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth().padding(top = 4.dp)) {
                        OutlinedButton(onClick = { customizeOpen = false; SafeIntents.openStudioDashboard(context) }, modifier = Modifier.weight(1f)) { Text("Studio Hub") }
                        Button(onClick = { customizeOpen = false }, modifier = Modifier.weight(1f)) { Text("Done") }
                    }
                }
            }
        }
    }
}

@Composable
private fun TopGlassButton(
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    description: String,
    onClick: () -> Unit
) {
    IconButton(
        onClick = onClick,
        modifier = Modifier.size(34.dp).clip(CircleShape).background(Color.White.copy(alpha = 0.18f))
    ) {
        Icon(icon, contentDescription = description, tint = Color.White, modifier = Modifier.size(18.dp))
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/launcher/LauncherScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.launcher

import android.content.Intent
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Home
import androidx.compose.material.icons.rounded.OpenInNew
import androidx.compose.material.icons.rounded.Warning
import androidx.compose.material3.Button
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Slider
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.compat.OemCompatibility
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import kotlinx.coroutines.launch

@Composable
fun LauncherScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val lifecycleOwner = LocalLifecycleOwner.current
    val scope = rememberCoroutineScope()

    var isDefault by remember { mutableStateOf(DefaultLauncherUtils.isDefaultLauncher(context)) }
    var currentDefaultLabel by remember { mutableStateOf(DefaultLauncherUtils.currentDefaultLauncherLabel(context)) }
    var statusMessage by remember { mutableStateOf("") }

    fun refreshDefaultStatus() {
        isDefault = DefaultLauncherUtils.isDefaultLauncher(context)
        currentDefaultLabel = DefaultLauncherUtils.currentDefaultLauncherLabel(context)
    }

    DisposableEffect(lifecycleOwner) {
        val observer = LifecycleEventObserver { _, event -> if (event == Lifecycle.Event.ON_RESUME) refreshDefaultStatus() }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose { lifecycleOwner.lifecycle.removeObserver(observer) }
    }

    val roleLauncher = rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) {
        refreshDefaultStatus()
        statusMessage = if (isDefault) {
            "Confirmed by Android: ColorOS 17 Home is now your default launcher."
        } else {
            "Not confirmed yet. Current default launcher: \$currentDefaultLabel."
        }
    }

    val wallpaperPicker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) {
            try { context.contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION) } catch (_: SecurityException) {}
            scope.launch { app.preferences.setWallpaperUri(uri.toString()) }
        }
    }

    val oem = remember { OemCompatibility.detectOem() }

    Column(
        modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(title = "Launcher & Home", subtitle = "Real Default Home App settings", badge = if (isDefault) "LIVE" else "PERM", onBack = onBack)

        GlassCard(containerColor = if (isDefault) Color(0xFFDCFCE7) else MaterialTheme.colorScheme.surface) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(
                    imageVector = if (isDefault) Icons.Rounded.CheckCircle else Icons.Rounded.Warning,
                    contentDescription = null,
                    tint = if (isDefault) Color(0xFF15803D) else Color(0xFFD97706),
                    modifier = Modifier.size(22.dp)
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    if (isDefault) "Active Default Launcher" else "Not Set as Default Launcher",
                    style = MaterialTheme.typography.titleMedium,
                    color = if (isDefault) Color(0xFF14532D) else MaterialTheme.colorScheme.onSurface
                )
            }
            Text("Current system default: \$currentDefaultLabel", style = MaterialTheme.typography.bodySmall, color = if (isDefault) Color(0xFF166534) else MaterialTheme.colorScheme.onSurfaceVariant)
            if (statusMessage.isNotBlank()) Text(statusMessage, style = MaterialTheme.typography.bodySmall, color = if (isDefault) Color(0xFF166534) else MaterialTheme.colorScheme.primary)
            Button(
                onClick = {
                    val roleIntent = DefaultLauncherUtils.createRoleHomeIntentOrNull(context)
                    if (roleIntent != null) roleLauncher.launch(roleIntent)
                    else {
                        val opened = DefaultLauncherUtils.openHomeSettingsFallback(context)
                        statusMessage = if (opened) "Select 'ColorOS 17 Home' in Android settings, then return here." else "Follow the device guide below."
                    }
                },
                modifier = Modifier.fillMaxWidth()
            ) {
                Icon(Icons.Rounded.Home, contentDescription = null, modifier = Modifier.size(18.dp))
                Spacer(modifier = Modifier.width(8.dp))
                Text(if (isDefault) "Change Default Launcher" else "Set as Default Launcher")
            }
            OutlinedButton(onClick = { SafeIntents.openLauncherHome(context) }, modifier = Modifier.fillMaxWidth()) {
                Icon(Icons.Rounded.OpenInNew, contentDescription = null, modifier = Modifier.size(18.dp))
                Spacer(modifier = Modifier.width(8.dp))
                Text("Open ColorOS 17 Home Screen")
            }
            OutlinedButton(onClick = { DefaultLauncherUtils.openHomeSettingsFallback(context) }, modifier = Modifier.fillMaxWidth()) {
                Text("Open Android Default Home Settings")
            }
        }

        GlassCard {
            Text("Device guide (\$oem)", style = MaterialTheme.typography.titleSmall)
            Text(OemCompatibility.defaultLauncherGuide(oem), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }

        GlassCard {
            Text("Home Screen Layout", style = MaterialTheme.typography.titleMedium)
            Text("Grid columns: \${config.gridColumns}")
            Slider(value = config.gridColumns.toFloat(), valueRange = 3f..5f, steps = 1, onValueChange = { v -> scope.launch { app.preferences.setGridColumns(v.toInt()) } })
            Text("Icon size: \${config.iconSizeDp} dp")
            Slider(value = config.iconSizeDp.toFloat(), valueRange = 40f..72f, onValueChange = { v -> scope.launch { app.preferences.setIconSizeDp(v.toInt()) } })
            Text("Icon spacing: \${config.gridSpacingDp} dp")
            Slider(value = config.gridSpacingDp.toFloat(), valueRange = 6f..24f, onValueChange = { v -> scope.launch { app.preferences.setGridSpacingDp(v.toInt()) } })
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Text("Show app labels", modifier = Modifier.weight(1f))
                Switch(checked = config.showAppLabels, onCheckedChange = { scope.launch { app.preferences.setShowAppLabels(it) } })
            }
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                listOf("squircle", "circle", "rounded").forEach { shape ->
                    FilterChip(selected = config.iconShape == shape, onClick = { scope.launch { app.preferences.setIconShape(shape) } }, label = { Text(shape.replaceFirstChar { it.uppercase() }) })
                }
            }
            OutlinedButton(onClick = { wallpaperPicker.launch(arrayOf("image/*")) }, modifier = Modifier.fillMaxWidth()) {
                Text("Pick Custom Home Wallpaper")
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/appdrawer/AppDrawerScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.appdrawer

import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.platform.LocalContext
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.feature.launcher.LauncherAppDrawerContent
import com.coloros17.alpha24.feature.launcher.LauncherAppInfo
import com.coloros17.alpha24.feature.launcher.LauncherAppRepository
import com.coloros17.alpha24.feature.launcher.LauncherJson

@Composable
fun AppDrawerScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val customLabels = remember(config.customAppLabelsJson) { LauncherJson.decodeStringMap(config.customAppLabelsJson) }
    var allApps by remember { mutableStateOf<List<LauncherAppInfo>>(emptyList()) }
    LaunchedEffect(customLabels) { allApps = LauncherAppRepository.loadInstalledApps(context, customLabels) }
    LauncherAppDrawerContent(app = app, config = config, allApps = allApps, darkOverlay = false, onClose = onBack)
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/controlcenter/ControlCenterScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.controlcenter

import android.content.Context
import android.hardware.camera2.CameraCharacteristics
import android.hardware.camera2.CameraManager
import android.media.AudioManager
import android.provider.Settings
import android.view.KeyEvent
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.AirplanemodeActive
import androidx.compose.material.icons.rounded.BatteryChargingFull
import androidx.compose.material.icons.rounded.Bluetooth
import androidx.compose.material.icons.rounded.Brightness6
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.DarkMode
import androidx.compose.material.icons.rounded.DoNotDisturbOn
import androidx.compose.material.icons.rounded.FlashlightOn
import androidx.compose.material.icons.rounded.GraphicEq
import androidx.compose.material.icons.rounded.Pause
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.Public
import androidx.compose.material.icons.rounded.SkipNext
import androidx.compose.material.icons.rounded.SkipPrevious
import androidx.compose.material.icons.rounded.Wifi
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Slider
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.core.designsystem.parseAccentColor
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

@Composable
fun ControlCenterPanel(
    app: ColorOSApp,
    config: StudioConfig,
    darkGlass: Boolean,
    onClose: (() -> Unit)? = null
) {
    val context = LocalContext.current
    val lifecycleOwner = LocalLifecycleOwner.current
    val scope = rememberCoroutineScope()
    val accent = parseAccentColor(config.accentHex)
    val am = remember { context.getSystemService(Context.AUDIO_SERVICE) as? AudioManager }
    val maxVol = remember { (am?.getStreamMaxVolume(AudioManager.STREAM_MUSIC) ?: 15).coerceAtLeast(1) }

    var resumeTick by remember { mutableIntStateOf(0) }
    var pollTick by remember { mutableIntStateOf(0) }
    DisposableEffect(lifecycleOwner) {
        val observer = LifecycleEventObserver { _, event ->
            if (event == Lifecycle.Event.ON_RESUME) resumeTick += 1
        }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose { lifecycleOwner.lifecycle.removeObserver(observer) }
    }
    LaunchedEffect(Unit) {
        while (true) {
            delay(2500L)
            pollTick += 1
        }
    }

    var volume by remember { mutableFloatStateOf((am?.getStreamVolume(AudioManager.STREAM_MUSIC) ?: 8).toFloat()) }
    var torchOn by remember { mutableStateOf(false) }
    val canWrite = remember(resumeTick) { SafeIntents.canWriteSystemSettings(context) }
    var brightness by remember {
        mutableFloatStateOf(
            try {
                Settings.System.getInt(context.contentResolver, Settings.System.SCREEN_BRIGHTNESS, 140).toFloat()
            } catch (_: Exception) {
                140f
            }
        )
    }
    LaunchedEffect(resumeTick) {
        volume = (am?.getStreamVolume(AudioManager.STREAM_MUSIC) ?: 8).toFloat()
        brightness = try {
            Settings.System.getInt(context.contentResolver, Settings.System.SCREEN_BRIGHTNESS, 140).toFloat()
        } catch (_: Exception) {
            brightness
        }
    }
    val battery = remember(resumeTick, pollTick) { SafeIntents.readBatteryStatus(context) }
    var musicActive by remember(resumeTick, pollTick) { mutableStateOf(am?.isMusicActive == true) }

    val fg = if (darkGlass) Color.White else MaterialTheme.colorScheme.onBackground
    val cardBg = if (darkGlass) Color.White.copy(alpha = 0.14f) else MaterialTheme.colorScheme.surface
    val muted = fg.copy(alpha = 0.72f)

    fun toggleTorch() {
        val cm = context.getSystemService(Context.CAMERA_SERVICE) as? CameraManager ?: return
        try {
            val id = cm.cameraIdList.firstOrNull { camId ->
                val chars = cm.getCameraCharacteristics(camId)
                chars.get(CameraCharacteristics.FLASH_INFO_AVAILABLE) == true
            } ?: return
            torchOn = !torchOn
            cm.setTorchMode(id, torchOn)
        } catch (_: Exception) {
            torchOn = false
        }
    }

    Column(
        modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        if (onClose != null) {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Column(modifier = Modifier.weight(1f)) {
                    Text("Control Center", color = fg, fontSize = 22.sp, fontWeight = FontWeight.Bold)
                    Text("Battery \${battery.levelPercent}% · \${if (battery.isCharging) battery.chargeSource else "On battery"}", color = muted, fontSize = 12.sp)
                }
                IconButton(onClick = onClose) { Icon(Icons.Rounded.Close, contentDescription = "Close", tint = fg) }
            }
        }

        // Primary Quick Tiles Grid (2x2)
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
            QuickTile(Icons.Rounded.Wifi, "Wi-Fi", "Settings panel", false, accent, cardBg, fg, Modifier.weight(1f)) {
                SafeIntents.openWifiPanel(context)
            }
            QuickTile(Icons.Rounded.Bluetooth, "Bluetooth", "System settings", false, accent, cardBg, fg, Modifier.weight(1f)) {
                SafeIntents.openBluetoothSettings(context)
            }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
            QuickTile(Icons.Rounded.FlashlightOn, "Flashlight", if (torchOn) "ON" else "OFF", torchOn, accent, cardBg, fg, Modifier.weight(1f)) {
                toggleTorch()
            }
            QuickTile(Icons.Rounded.DarkMode, "Dark Mode", if (config.darkMode) "ON" else "OFF", config.darkMode, accent, cardBg, fg, Modifier.weight(1f)) {
                scope.launch { app.preferences.setDarkMode(!config.darkMode) }
            }
        }

        // Live Media Controls Card
        Surface(shape = RoundedCornerShape(24.dp), color = cardBg, modifier = Modifier.fillMaxWidth()) {
            Row(modifier = Modifier.padding(14.dp), verticalAlignment = Alignment.CenterVertically) {
                Icon(Icons.Rounded.GraphicEq, contentDescription = null, tint = accent, modifier = Modifier.size(28.dp))
                Spacer(modifier = Modifier.width(12.dp))
                Column(modifier = Modifier.weight(1f)) {
                    Text(if (musicActive) "Media Playing" else "Media Controller", color = fg, fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
                    Text("Controls active player via Android keys", color = muted, fontSize = 11.sp)
                }
                IconButton(onClick = { SafeIntents.sendMediaKey(context, KeyEvent.KEYCODE_MEDIA_PREVIOUS); pollTick += 1 }) {
                    Icon(Icons.Rounded.SkipPrevious, contentDescription = "Prev", tint = fg)
                }
                IconButton(onClick = {
                    SafeIntents.sendMediaKey(context, KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE)
                    scope.launch {
                        delay(350L)
                        musicActive = am?.isMusicActive == true
                    }
                }) {
                    Icon(if (musicActive) Icons.Rounded.Pause else Icons.Rounded.PlayArrow, contentDescription = "Play/Pause", tint = fg)
                }
                IconButton(onClick = { SafeIntents.sendMediaKey(context, KeyEvent.KEYCODE_MEDIA_NEXT); pollTick += 1 }) {
                    Icon(Icons.Rounded.SkipNext, contentDescription = "Next", tint = fg)
                }
            }
        }

        // Live Brightness & Volume Sliders
        Surface(shape = RoundedCornerShape(24.dp), color = cardBg, modifier = Modifier.fillMaxWidth()) {
            Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Rounded.Brightness6, contentDescription = null, tint = fg, modifier = Modifier.size(18.dp))
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(
                        "Brightness: \${((brightness / 255f) * 100).toInt()}%\${if (!canWrite) " (Preview — grant permission)" else ""}",
                        color = fg,
                        fontSize = 13.sp
                    )
                }
                Slider(
                    value = brightness,
                    valueRange = 10f..255f,
                    onValueChange = { v ->
                        brightness = v
                        if (canWrite) {
                            try {
                                Settings.System.putInt(context.contentResolver, Settings.System.SCREEN_BRIGHTNESS, v.toInt())
                            } catch (_: Exception) {}
                        }
                    }
                )
                if (!canWrite) {
                    OutlinedButton(onClick = { SafeIntents.openWriteSettings(context) }, modifier = Modifier.fillMaxWidth()) {
                        Text("Grant Modify System Settings", color = fg)
                    }
                }

                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Rounded.GraphicEq, contentDescription = null, tint = fg, modifier = Modifier.size(18.dp))
                    Spacer(modifier = Modifier.width(8.dp))
                    Text("Media Volume: \${((volume / maxVol) * 100).toInt()}%", color = fg, fontSize = 13.sp)
                }
                Slider(
                    value = volume,
                    valueRange = 0f..maxVol.toFloat(),
                    onValueChange = { v ->
                        volume = v
                        try { am?.setStreamVolume(AudioManager.STREAM_MUSIC, v.toInt(), 0) } catch (_: Exception) {}
                    }
                )
            }
        }

        // Secondary System Tiles
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
            QuickTile(Icons.Rounded.Public, "Internet", "Data / Wi-Fi", false, accent, cardBg, fg, Modifier.weight(1f)) { SafeIntents.openInternetPanel(context) }
            QuickTile(Icons.Rounded.AirplanemodeActive, "Airplane", "Settings", false, accent, cardBg, fg, Modifier.weight(1f)) { SafeIntents.openAirplaneModeSettings(context) }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
            QuickTile(Icons.Rounded.DoNotDisturbOn, "DND", "Focus access", false, accent, cardBg, fg, Modifier.weight(1f)) { SafeIntents.openDndSettings(context) }
            QuickTile(Icons.Rounded.BatteryChargingFull, "Battery", "\${battery.levelPercent}%", battery.isCharging, accent, cardBg, fg, Modifier.weight(1f)) { SafeIntents.openBatterySettings(context) }
        }

        // Glass Transparency Tuning
        Surface(shape = RoundedCornerShape(24.dp), color = cardBg, modifier = Modifier.fillMaxWidth()) {
            Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text("Glass Panel Opacity: \${(config.ccTransparency * 100).toInt()}%", color = fg, fontSize = 13.sp)
                Slider(value = config.ccTransparency, valueRange = 0.55f..0.98f, onValueChange = { scope.launch { app.preferences.setCcTransparency(it) } })
                Text("Blur Intensity Preset: \${(config.ccBlurLevel * 100).toInt()}%", color = fg, fontSize = 13.sp)
                Slider(value = config.ccBlurLevel, valueRange = 0f..1f, onValueChange = { scope.launch { app.preferences.setCcBlurLevel(it) } })
            }
        }
    }
}

@Composable
private fun QuickTile(
    icon: ImageVector,
    title: String,
    subtitle: String,
    active: Boolean,
    accent: Color,
    cardBg: Color,
    fg: Color,
    modifier: Modifier = Modifier,
    onClick: () -> Unit
) {
    val bg = if (active) accent else cardBg
    val tint = if (active) Color.White else fg
    Row(
        modifier = modifier
            .clip(RoundedCornerShape(22.dp))
            .background(bg)
            .clickable(onClick = onClick)
            .padding(horizontal = 14.dp, vertical = 14.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Icon(icon, contentDescription = null, tint = tint, modifier = Modifier.size(22.dp))
        Spacer(modifier = Modifier.width(10.dp))
        Column {
            Text(title, color = tint, fontWeight = FontWeight.SemiBold, fontSize = 13.sp)
            Text(subtitle, color = tint.copy(alpha = 0.75f), fontSize = 11.sp)
        }
    }
}

@Composable
fun ControlCenterScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    Column(modifier = Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background).padding(top = 12.dp, start = 12.dp, end = 12.dp)) {
        StudioTopBar(title = "Control Center", subtitle = "Brightness, volume, flashlight & quick panels", badge = "LIVE", onBack = onBack)
        ControlCenterPanel(app = app, config = config, darkGlass = false, onClose = null)
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/notifications/ColorOSNotificationListener.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.notifications

import android.app.Notification
import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.database.NotificationEntity
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch

class ColorOSNotificationListener : NotificationListenerService() {
    private val serviceScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)

    override fun onNotificationPosted(sbn: StatusBarNotification?) {
        sbn ?: return
        val extras = sbn.notification?.extras ?: return
        val title = extras.getString(Notification.EXTRA_TITLE).orEmpty()
        val text = extras.getCharSequence(Notification.EXTRA_TEXT)?.toString().orEmpty()
        if (title.isBlank() && text.isBlank()) return

        val app = application as? ColorOSApp ?: return
        serviceScope.launch {
            app.database.notificationDao().insert(
                NotificationEntity(
                    packageName = sbn.packageName.orEmpty(),
                    title = title,
                    body = text,
                    postedAt = sbn.postTime
                )
            )
        }
    }

    override fun onDestroy() {
        serviceScope.cancel()
        super.onDestroy()
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/notifications/NotificationCenterScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.notifications

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.Delete
import androidx.compose.material.icons.rounded.Notifications
import androidx.compose.material3.Button
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import kotlinx.coroutines.launch

@Composable
fun NotificationCenterPanel(
    app: ColorOSApp,
    darkGlass: Boolean,
    onClose: (() -> Unit)? = null
) {
    val context = LocalContext.current
    val lifecycleOwner = LocalLifecycleOwner.current
    val scope = rememberCoroutineScope()
    var resumeTick by remember { mutableIntStateOf(0) }

    DisposableEffect(lifecycleOwner) {
        val obs = LifecycleEventObserver { _, e -> if (e == Lifecycle.Event.ON_RESUME) resumeTick += 1 }
        lifecycleOwner.lifecycle.addObserver(obs)
        onDispose { lifecycleOwner.lifecycle.removeObserver(obs) }
    }

    val accessGranted = remember(resumeTick) { SafeIntents.isNotificationAccessEnabled(context) }
    val allItems by app.database.notificationDao().observeAll().collectAsState(initial = emptyList())
    var query by remember { mutableStateOf("") }
    val filtered = remember(allItems, query) {
        allItems.filter {
            query.isBlank() || it.title.contains(query, true) || it.body.contains(query, true) || it.packageName.contains(query, true)
        }
    }

    val fg = if (darkGlass) Color.White else MaterialTheme.colorScheme.onBackground
    val cardBg = if (darkGlass) Color.White.copy(alpha = 0.14f) else MaterialTheme.colorScheme.surface
    val muted = fg.copy(alpha = 0.68f)

    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        if (onClose != null) {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Text("Notifications (\${filtered.size})", color = fg, fontSize = 22.sp, fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f))
                IconButton(onClick = onClose) { Icon(Icons.Rounded.Close, contentDescription = "Close", tint = fg) }
            }
        }

        if (!accessGranted) {
            Surface(shape = RoundedCornerShape(22.dp), color = Color(0xFFFEF3C7), modifier = Modifier.fillMaxWidth()) {
                Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text("Notification Access Required", color = Color(0xFF92400E), fontWeight = FontWeight.SemiBold)
                    Text("Enable ColorOS Notification History in Android Settings to capture and manage live notifications locally.", color = Color(0xFF78350F), fontSize = 12.sp)
                    Button(onClick = { SafeIntents.openNotificationListenerSettings(context) }, modifier = Modifier.fillMaxWidth()) {
                        Text("Enable Notification Access")
                    }
                }
            }
        }

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
            OutlinedTextField(
                value = query,
                onValueChange = { query = it },
                placeholder = { Text("Filter notifications...", color = muted) },
                singleLine = true,
                shape = RoundedCornerShape(18.dp),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedTextColor = fg,
                    unfocusedTextColor = fg,
                    cursorColor = MaterialTheme.colorScheme.primary,
                    focusedBorderColor = MaterialTheme.colorScheme.primary,
                    unfocusedBorderColor = fg.copy(alpha = 0.28f),
                    focusedContainerColor = if (darkGlass) Color.White.copy(alpha = 0.10f) else Color.Transparent,
                    unfocusedContainerColor = if (darkGlass) Color.White.copy(alpha = 0.08f) else Color.Transparent
                ),
                modifier = Modifier.weight(1f)
            )
            OutlinedButton(onClick = { scope.launch { app.database.notificationDao().clearAll() } }) {
                Text("Clear", color = fg)
            }
        }

        if (filtered.isEmpty()) {
            Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                Column(horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Icon(Icons.Rounded.Notifications, contentDescription = null, tint = muted, modifier = Modifier.size(40.dp))
                    Text("No saved notifications yet.", color = muted)
                }
            }
        } else {
            LazyColumn(modifier = Modifier.fillMaxSize(), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                items(filtered, key = { it.id }) { n ->
                    val timeLabel = remember(n.postedAt) {
                        SimpleDateFormat("HH:mm", Locale.getDefault()).format(Date(n.postedAt))
                    }
                    Surface(
                        shape = RoundedCornerShape(20.dp),
                        color = cardBg,
                        modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).clickable {
                            context.packageManager.getLaunchIntentForPackage(n.packageName)?.let {
                                SafeIntents.launchSafely(context, it)
                            }
                        }
                    ) {
                        Row(modifier = Modifier.padding(14.dp), verticalAlignment = Alignment.Top) {
                            Box(
                                modifier = Modifier.size(36.dp).clip(CircleShape).background(MaterialTheme.colorScheme.primary.copy(alpha = 0.22f)),
                                contentAlignment = Alignment.Center
                            ) {
                                Text(n.packageName.substringAfterLast(".").take(1).uppercase(), color = MaterialTheme.colorScheme.primary, fontWeight = FontWeight.Bold)
                            }
                            Spacer(modifier = Modifier.width(12.dp))
                            Column(modifier = Modifier.weight(1f)) {
                                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                                    Text(n.title.ifBlank { n.packageName }, color = fg, fontWeight = FontWeight.SemiBold, fontSize = 14.sp, maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.weight(1f))
                                    Text(timeLabel, color = muted, fontSize = 11.sp)
                                }
                                if (n.body.isNotBlank()) {
                                    Text(n.body, color = muted, fontSize = 12.sp, maxLines = 3, overflow = TextOverflow.Ellipsis)
                                }
                                Text(n.packageName, color = muted.copy(alpha = 0.6f), fontSize = 10.sp)
                            }
                            IconButton(onClick = { scope.launch { app.database.notificationDao().deleteById(n.id) } }) {
                                Icon(Icons.Rounded.Delete, contentDescription = "Dismiss", tint = muted, modifier = Modifier.size(18.dp))
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun NotificationCenterScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    Column(modifier = Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background).padding(top = 12.dp, start = 12.dp, end = 12.dp)) {
        StudioTopBar(title = "Notification Center", subtitle = "Local history & management", badge = "PERM", onBack = onBack)
        NotificationCenterPanel(app = app, darkGlass = false, onClose = null)
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/lockscreen/LockScreenStudio.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.lockscreen

import android.content.Intent
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CameraAlt
import androidx.compose.material.icons.rounded.FlashlightOn
import androidx.compose.material.icons.rounded.Lock
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.core.designsystem.parseAccentColor
import com.coloros17.alpha24.feature.launcher.LauncherClockHeader
import com.coloros17.alpha24.feature.launcher.WallpaperLayer
import kotlinx.coroutines.launch

@Composable
fun LockScreenStudio(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val clockColor = parseAccentColor(config.lockClockColorHex)
    val styles = listOf("editorial", "stacked", "split", "minimal", "analog")
    val colorSwatches = listOf("#FFFFFF", "#A7F3D0", "#BFDBFE", "#FDE68A", "#FBCFE8")

    val picker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) {
            try { context.contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION) } catch (_: SecurityException) {}
            scope.launch {
                app.preferences.setWallpaperUri(uri.toString())
                app.preferences.setLockWallpaperMode("custom")
            }
        }
    }

    Column(
        modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(title = "Lock Screen Studio", subtitle = "5 clocks & wallpaper preview", badge = "PREVIEW", onBack = onBack)

        Box(
            modifier = Modifier.fillMaxWidth().height(340.dp).clip(RoundedCornerShape(28.dp))
        ) {
            WallpaperLayer(config = config, overrideMode = config.lockWallpaperMode, modifier = Modifier.fillMaxSize())
            Column(
                modifier = Modifier.fillMaxSize().padding(22.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.SpaceBetween
            ) {
                Icon(Icons.Rounded.Lock, contentDescription = null, tint = Color.White.copy(alpha = 0.85f), modifier = Modifier.size(20.dp))
                LauncherClockHeader(clockStyle = config.clockStyle, tint = clockColor, centered = true)
                if (config.lockShowShortcuts) {
                    Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Box(modifier = Modifier.size(42.dp).clip(CircleShape).background(Color.White.copy(alpha = 0.22f)), contentAlignment = Alignment.Center) {
                            Icon(Icons.Rounded.FlashlightOn, contentDescription = null, tint = Color.White, modifier = Modifier.size(20.dp))
                        }
                        Box(modifier = Modifier.size(42.dp).clip(CircleShape).background(Color.White.copy(alpha = 0.22f)), contentAlignment = Alignment.Center) {
                            Icon(Icons.Rounded.CameraAlt, contentDescription = null, tint = Color.White, modifier = Modifier.size(20.dp))
                        }
                    }
                } else {
                    Box(modifier = Modifier.height(12.dp))
                }
            }
        }

        GlassCard {
            Text("Clock Style", style = MaterialTheme.typography.labelLarge)
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                styles.take(3).forEach { style ->
                    FilterChip(selected = config.clockStyle == style, onClick = { scope.launch { app.preferences.setClockStyle(style) } }, label = { Text(style.replaceFirstChar { it.uppercase() }) })
                }
            }
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                styles.drop(3).forEach { style ->
                    FilterChip(selected = config.clockStyle == style, onClick = { scope.launch { app.preferences.setClockStyle(style) } }, label = { Text(style.replaceFirstChar { it.uppercase() }) })
                }
            }
            Text("Clock Color", style = MaterialTheme.typography.labelLarge)
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                colorSwatches.forEach { hex ->
                    Box(
                        modifier = Modifier.size(32.dp).clip(CircleShape).background(parseAccentColor(hex))
                            .border(if (config.lockClockColorHex.equals(hex, true)) 3.dp else 1.dp, if (config.lockClockColorHex.equals(hex, true)) MaterialTheme.colorScheme.primary else Color.Gray, CircleShape)
                            .clickable { scope.launch { app.preferences.setLockClockColorHex(hex) } }
                    )
                }
            }
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Text("Show bottom shortcuts", modifier = Modifier.weight(1f))
                Switch(checked = config.lockShowShortcuts, onCheckedChange = { scope.launch { app.preferences.setLockShowShortcuts(it) } })
            }
            Text("Wallpaper", style = MaterialTheme.typography.labelLarge)
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                listOf("gradient_emerald" to "Emerald", "gradient_obsidian" to "Obsidian", "gradient_sunset" to "Sunset").forEach { (id, label) ->
                    FilterChip(selected = config.lockWallpaperMode == id, onClick = { scope.launch { app.preferences.setLockWallpaperMode(id) } }, label = { Text(label) })
                }
            }
            OutlinedButton(onClick = { picker.launch(arrayOf("image/*")) }, modifier = Modifier.fillMaxWidth()) {
                Text("Choose Custom Lock Wallpaper")
            }
            Text("Note: Android does not allow third-party apps to replace the firmware system lock screen keyguard. Clock styles also apply to your live ColorOS 17 Home Screen.", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/aod/AodScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.aod

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Bolt
import androidx.compose.material3.Button
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.feature.launcher.LauncherClockHeader

@Composable
fun AodScreen(config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val battery = remember { SafeIntents.readBatteryStatus(context) }
    Column(
        modifier = Modifier.fillMaxSize().background(Color.Black).clickable { onBack() }.padding(28.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.SpaceBetween
    ) {
        Text("Always-On Display Preview (\${config.clockStyle})", color = Color.Gray, fontSize = 12.sp)
        Column(horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(12.dp)) {
            LauncherClockHeader(clockStyle = config.clockStyle, tint = Color.White.copy(alpha = 0.9f), centered = true)
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                if (battery.isCharging) Icon(Icons.Rounded.Bolt, contentDescription = null, tint = Color(0xFF34D399), modifier = Modifier.size(16.dp))
                Text("\${battery.levelPercent}%", color = Color.LightGray, fontSize = 13.sp)
            }
        }
        Button(onClick = onBack) { Text("Exit Preview") }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/personalization/PersonalizationScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.personalization

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.core.designsystem.parseAccentColor
import kotlinx.coroutines.launch

@Composable
fun PersonalizationScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val scope = rememberCoroutineScope()
    val accents = listOf("#0F9D78", "#2563EB", "#9333EA", "#D97706", "#E11D48", "#0891B2")
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        StudioTopBar(title = "Personalization", subtitle = "Global theme, accent & dark mode", badge = "LIVE", onBack = onBack)
        GlassCard {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Column(modifier = Modifier.weight(1f)) {
                    Text("Dark Mode", style = MaterialTheme.typography.titleSmall)
                    Text("Applies across Studio & App Drawer", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                Switch(checked = config.darkMode, onCheckedChange = { scope.launch { app.preferences.setDarkMode(it) } })
            }
            Text("Accent Color", style = MaterialTheme.typography.labelLarge)
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                accents.forEach { hex ->
                    Box(
                        modifier = Modifier.size(36.dp).clip(CircleShape).background(parseAccentColor(hex))
                            .border(if (config.accentHex.equals(hex, true)) 3.dp else 1.dp, if (config.accentHex.equals(hex, true)) MaterialTheme.colorScheme.onSurface else Color.Transparent, CircleShape)
                            .clickable { scope.launch { app.preferences.setAccentHex(hex) } }
                    )
                }
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/themes/ThemeStudioScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.themes

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.core.designsystem.parseAccentColor
import kotlinx.coroutines.launch

private data class ThemePreset(
    val name: String,
    val desc: String,
    val dark: Boolean,
    val accent: String,
    val shape: String,
    val wallpaper: String,
    val clock: String
)

private val presets = listOf(
    ThemePreset("Emerald Fluid", "Signature light theme, squircle icons & editorial clock", false, "#0F9D78", "squircle", "gradient_emerald", "editorial"),
    ThemePreset("Obsidian OLED", "Deep dark surfaces, crisp emerald accent & circle icons", true, "#10B981", "circle", "gradient_obsidian", "stacked"),
    ThemePreset("Cobalt Glass", "Cool sapphire accent, rounded icons & split clock", true, "#2563EB", "rounded", "gradient_cobalt", "split"),
    ThemePreset("Amber Silk", "Warm editorial palette, teardrop icons & minimal clock", false, "#D97706", "teardrop", "gradient_sunset", "minimal"),
    ThemePreset("Alpine Mist", "Nordic blue-slate aesthetic, pebble icons & analog clock", false, "#0284C7", "pebble", "gradient_alpine", "analog")
)

@Composable
fun ThemeStudioScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val scope = rememberCoroutineScope()
    Column(
        modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(title = "Theme Studio", subtitle = "1-tap ColorOS 17 visual presets", badge = "LIVE", onBack = onBack)
        presets.forEach { p ->
            GlassCard {
                Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                    Box(modifier = Modifier.size(44.dp).clip(RoundedCornerShape(14.dp)).background(parseAccentColor(p.accent)))
                    Spacer(modifier = Modifier.width(12.dp))
                    Column(modifier = Modifier.weight(1f)) {
                        Text(p.name, style = MaterialTheme.typography.titleMedium)
                        Text(p.desc, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
                Button(
                    onClick = { scope.launch { app.preferences.applyThemePreset(p.dark, p.accent, p.shape, p.wallpaper, p.clock) } },
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text(if (config.accentHex.equals(p.accent, true) && config.darkMode == p.dark) "Applied" else "Apply \${p.name}")
                }
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/icons/IconStudioScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.icons

import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.FilterChip
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Slider
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.feature.launcher.AppIconImage
import com.coloros17.alpha24.feature.launcher.LauncherAppInfo
import com.coloros17.alpha24.feature.launcher.LauncherAppRepository
import kotlinx.coroutines.launch

@Composable
fun IconStudioScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var samples by remember { mutableStateOf<List<LauncherAppInfo>>(emptyList()) }
    var iconPacks by remember { mutableStateOf<List<String>>(emptyList()) }

    LaunchedEffect(Unit) {
        samples = LauncherAppRepository.loadInstalledApps(context).take(5)
        val pm = context.packageManager
        val actions = listOf("org.adw.launcher.THEMES", "com.novalauncher.THEME", "com.teslacoilsw.launcher.THEME")
        val found = linkedSetOf<String>()
        for (action in actions) {
            val intent = Intent(action)
            val resolved = try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                    pm.queryIntentActivities(intent, PackageManager.ResolveInfoFlags.of(0L))
                } else {
                    @Suppress("DEPRECATION")
                    pm.queryIntentActivities(intent, 0)
                }
            } catch (_: Exception) {
                emptyList()
            }
            resolved.forEach { found.add(it.loadLabel(pm).toString()) }
        }
        iconPacks = found.toList()
    }

    Column(
        modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(title = "Icon Studio", subtitle = "Applies live to Home, Folders & Drawer", badge = "LIVE", onBack = onBack)

        GlassCard {
            Text("Live Icon Preview", style = MaterialTheme.typography.labelLarge)
            Row(modifier = Modifier.fillMaxWidth().padding(vertical = 8.dp), horizontalArrangement = Arrangement.SpaceEvenly) {
                samples.forEach { info ->
                    AppIconImage(app = info, size = config.iconSizeDp.dp, iconShape = config.iconShape, monochrome = config.iconMonochrome)
                }
            }
        }

        GlassCard {
            Text("Icon Mask Shape", style = MaterialTheme.typography.labelLarge)
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                listOf("squircle", "circle", "rounded").forEach { shape ->
                    FilterChip(selected = config.iconShape == shape, onClick = { scope.launch { app.preferences.setIconShape(shape) } }, label = { Text(shape.replaceFirstChar { it.uppercase() }) })
                }
            }
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                listOf("teardrop", "pebble").forEach { shape ->
                    FilterChip(selected = config.iconShape == shape, onClick = { scope.launch { app.preferences.setIconShape(shape) } }, label = { Text(shape.replaceFirstChar { it.uppercase() }) })
                }
            }
            Text("Icon Size: \${config.iconSizeDp} dp")
            Slider(value = config.iconSizeDp.toFloat(), valueRange = 40f..72f, onValueChange = { scope.launch { app.preferences.setIconSizeDp(it.toInt()) } })
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Text("Monochrome Grayscale Icons", modifier = Modifier.weight(1f))
                Switch(checked = config.iconMonochrome, onCheckedChange = { scope.launch { app.preferences.setIconMonochrome(it) } })
            }
        }

        GlassCard {
            Text("Installed Third-Party Icon Packs", style = MaterialTheme.typography.titleSmall)
            if (iconPacks.isEmpty()) {
                Text("No ADW/Nova-compatible icon packs detected on this device.", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            } else {
                iconPacks.forEach { pack -> Text("• \$pack", style = MaterialTheme.typography.bodySmall) }
            }
            Text(
                "Honest note: Shape masks, size scaling, and monochrome filters apply immediately to all app icons. Full third-party icon-pack XML appfilter mapping is planned for a future update.",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/widgets/ColorOSClockWidgetProvider.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.widgets

import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.Context
import android.widget.RemoteViews
import com.coloros17.alpha24.R

class ColorOSClockWidgetProvider : AppWidgetProvider() {
    override fun onUpdate(context: Context, manager: AppWidgetManager, appWidgetIds: IntArray) {
        for (id in appWidgetIds) {
            val views = RemoteViews(context.packageName, R.layout.widget_clock)
            manager.updateAppWidget(id, views)
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/widgets/WidgetStudioScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.widgets

import android.appwidget.AppWidgetManager
import android.content.ComponentName
import android.content.Context
import android.media.AudioManager
import android.os.Build
import android.view.KeyEvent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.BatteryChargingFull
import androidx.compose.material.icons.rounded.GraphicEq
import androidx.compose.material.icons.rounded.Pause
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.SkipNext
import androidx.compose.material.icons.rounded.SkipPrevious
import androidx.compose.material3.Button
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.CapabilityBadge
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.feature.launcher.LauncherClockHeader
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Locale
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

@Composable
fun WidgetStudioScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var status by remember { mutableStateOf("") }
    var pollTick by remember { mutableIntStateOf(0) }
    val audioMgr = remember { context.getSystemService(Context.AUDIO_SERVICE) as? AudioManager }
    LaunchedEffect(Unit) {
        while (true) {
            delay(3000L)
            pollTick += 1
        }
    }
    val battery = remember(pollTick) { SafeIntents.readBatteryStatus(context) }
    var musicActive by remember(pollTick) { mutableStateOf(audioMgr?.isMusicActive == true) }
    val cal = remember { Calendar.getInstance() }
    val monthTitle = remember { SimpleDateFormat("MMMM yyyy", Locale.getDefault()).format(cal.time) }
    val today = remember { cal.get(Calendar.DAY_OF_MONTH) }
    val daysInMonth = remember { cal.getActualMaximum(Calendar.DAY_OF_MONTH) }

    var cityInput by remember(config.weatherCityLabel) { mutableStateOf(config.weatherCityLabel) }
    var tempInput by remember(config.weatherTempLabel) { mutableStateOf(config.weatherTempLabel) }
    var condInput by remember(config.weatherCondLabel) { mutableStateOf(config.weatherCondLabel) }

    Column(
        modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(title = "Widget Studio", subtitle = "Clock, Calendar, Battery, Music & Weather", badge = "LIVE", onBack = onBack)

        // 1. Real Pinnable Clock Widget
        Box(
            modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(24.dp)).background(Color(0xFF0F172A)).padding(20.dp)
        ) {
            LauncherClockHeader(clockStyle = config.clockStyle, tint = Color.White)
        }
        GlassCard {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Text("Clock AppWidget", style = MaterialTheme.typography.titleSmall, modifier = Modifier.weight(1f))
                CapabilityBadge("LIVE")
            }
            Button(
                onClick = {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                        val mgr = AppWidgetManager.getInstance(context)
                        val provider = ComponentName(context, ColorOSClockWidgetProvider::class.java)
                        status = if (mgr.isRequestPinAppWidgetSupported) {
                            mgr.requestPinAppWidget(provider, null, null)
                            "Pin request sent to Android."
                        } else {
                            "Current default launcher does not support pinned widgets."
                        }
                    } else {
                        status = "Widget pinning requires Android 8.0+ (API 26)."
                    }
                },
                modifier = Modifier.fillMaxWidth()
            ) { Text("Pin Clock Widget to Home") }
            if (status.isNotBlank()) Text(status, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.primary)
        }

        // 2. Live Calendar Widget
        GlassCard {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Text("Calendar · \$monthTitle", style = MaterialTheme.typography.titleSmall, modifier = Modifier.weight(1f))
                CapabilityBadge("LIVE")
            }
            val weeks = (1..daysInMonth).chunked(7)
            weeks.forEach { week ->
                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                    week.forEach { day ->
                        val isToday = day == today
                        Box(
                            modifier = Modifier
                                .size(30.dp)
                                .clip(RoundedCornerShape(10.dp))
                                .background(if (isToday) MaterialTheme.colorScheme.primary else Color.Transparent),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = "\$day",
                                style = MaterialTheme.typography.labelSmall,
                                fontWeight = if (isToday) FontWeight.Bold else FontWeight.Normal,
                                color = if (isToday) Color.White else MaterialTheme.colorScheme.onSurface
                            )
                        }
                    }
                    repeat(7 - week.size) { Spacer(modifier = Modifier.size(30.dp)) }
                }
            }
        }

        // 3. Live Battery Widget
        GlassCard {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Icon(Icons.Rounded.BatteryChargingFull, contentDescription = null, tint = MaterialTheme.colorScheme.primary)
                Spacer(modifier = Modifier.width(8.dp))
                Column(modifier = Modifier.weight(1f)) {
                    Text("Battery · \${battery.levelPercent}%", style = MaterialTheme.typography.titleSmall)
                    Text(if (battery.isCharging) "Charging via \${battery.chargeSource}" else "On battery", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                CapabilityBadge("LIVE")
            }
            LinearProgressIndicator(
                progress = { (battery.levelPercent / 100f).coerceIn(0f, 1f) },
                modifier = Modifier.fillMaxWidth()
            )
        }

        // 4. Live Music Widget
        GlassCard {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Icon(Icons.Rounded.GraphicEq, contentDescription = null, tint = MaterialTheme.colorScheme.primary)
                Spacer(modifier = Modifier.width(8.dp))
                Column(modifier = Modifier.weight(1f)) {
                    Text(if (musicActive) "Music Playing" else "Music Controller", style = MaterialTheme.typography.titleSmall)
                    Text("Dispatches real Android media keys", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                CapabilityBadge("LIVE")
            }
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceEvenly) {
                IconButton(onClick = { SafeIntents.sendMediaKey(context, KeyEvent.KEYCODE_MEDIA_PREVIOUS) }) {
                    Icon(Icons.Rounded.SkipPrevious, contentDescription = "Previous")
                }
                IconButton(onClick = {
                    SafeIntents.sendMediaKey(context, KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE)
                    scope.launch {
                        delay(350L)
                        musicActive = audioMgr?.isMusicActive == true
                    }
                }) {
                    Icon(if (musicActive) Icons.Rounded.Pause else Icons.Rounded.PlayArrow, contentDescription = "Play/Pause")
                }
                IconButton(onClick = { SafeIntents.sendMediaKey(context, KeyEvent.KEYCODE_MEDIA_NEXT) }) {
                    Icon(Icons.Rounded.SkipNext, contentDescription = "Next")
                }
            }
        }

        // 5. Offline Weather Preset Card (Honest — No fake live GPS weather!)
        GlassCard {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Column(modifier = Modifier.weight(1f)) {
                    Text("\${config.weatherCityLabel} · \${config.weatherTempLabel}", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                    Text("\${config.weatherCondLabel} (Offline manual preset — no network API)", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                CapabilityBadge("PREVIEW")
            }
            OutlinedTextField(value = cityInput, onValueChange = { cityInput = it }, label = { Text("Label") }, singleLine = true, modifier = Modifier.fillMaxWidth())
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                OutlinedTextField(value = tempInput, onValueChange = { tempInput = it }, label = { Text("Temp") }, singleLine = true, modifier = Modifier.weight(1f))
                OutlinedTextField(value = condInput, onValueChange = { condInput = it }, label = { Text("Condition") }, singleLine = true, modifier = Modifier.weight(1f))
            }
            Button(
                onClick = { scope.launch { app.preferences.setWeatherPreset(cityInput.ifBlank { "Local Preset" }, tempInput.ifBlank { "--" }, condInput.ifBlank { "Clear" }) } },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("Save Offline Weather Preset")
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/wallpapers/WallpaperStudioScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.wallpapers

import android.content.Intent
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.FilterChip
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.feature.launcher.WallpaperLayer
import kotlinx.coroutines.launch

@Composable
fun WallpaperStudioScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val picker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) {
            try { context.contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION) } catch (_: SecurityException) {}
            scope.launch { app.preferences.setWallpaperUri(uri.toString()) }
        }
    }
    Column(
        modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(title = "Wallpaper Studio", subtitle = "Custom photos & fluid gradients", badge = "LIVE", onBack = onBack)
        Box(modifier = Modifier.fillMaxWidth().height(200.dp).clip(RoundedCornerShape(24.dp))) {
            WallpaperLayer(config = config, modifier = Modifier.fillMaxSize())
        }
        GlassCard {
            Text("Built-in Palettes", style = MaterialTheme.typography.labelLarge)
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                listOf("system" to "System", "gradient_emerald" to "Emerald", "gradient_obsidian" to "Obsidian").forEach { (id, label) ->
                    FilterChip(selected = config.wallpaperMode == id, onClick = { scope.launch { app.preferences.setWallpaperMode(id) } }, label = { Text(label) })
                }
            }
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                listOf("gradient_sunset" to "Sunset", "gradient_alpine" to "Alpine", "gradient_cobalt" to "Cobalt").forEach { (id, label) ->
                    FilterChip(selected = config.wallpaperMode == id, onClick = { scope.launch { app.preferences.setWallpaperMode(id) } }, label = { Text(label) })
                }
            }
            Button(onClick = { picker.launch(arrayOf("image/*")) }, modifier = Modifier.fillMaxWidth()) {
                Text("Import Custom Photo Wallpaper")
            }
            if (config.wallpaperUri.isNotBlank()) {
                Text("Saved custom URI active.", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        }
    }
}
`,
  },
];
