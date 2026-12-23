import { AndroidProjectFile } from './gradleAndManifest';

export const FEATURES_PART_1_FILES: AndroidProjectFile[] = [
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/home/HomeDashboardScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.home

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.material3.Card
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.navigation.Routes

private data class ModuleCard(val title: String, val route: String, val alpha: String)

private val modules = listOf(
    ModuleCard("Launcher & Home", Routes.LAUNCHER, "Alpha 09, 17"),
    ModuleCard("App Drawer", Routes.APP_DRAWER, "Alpha 09, 19"),
    ModuleCard("Control Center", Routes.CONTROL_CENTER, "Alpha 03, 11"),
    ModuleCard("Notifications", Routes.NOTIFICATIONS, "Alpha 04–05"),
    ModuleCard("Lock Screen", Routes.LOCK_SCREEN, "Alpha 06, 18"),
    ModuleCard("AOD Preview", Routes.AOD, "Alpha 08"),
    ModuleCard("Personalization", Routes.PERSONALIZATION, "Alpha 10, 13"),
    ModuleCard("Theme Studio", Routes.THEMES, "Alpha 10, 15"),
    ModuleCard("Icon Studio", Routes.ICONS, "Alpha 07, 15"),
    ModuleCard("Widget Studio", Routes.WIDGETS, "Alpha 09–10"),
    ModuleCard("Wallpapers", Routes.WALLPAPERS, "Alpha 08–09"),
    ModuleCard("Dynamic Island", Routes.DYNAMIC_ISLAND, "Alpha 11, 18"),
    ModuleCard("Edge Lighting", Routes.EDGE_LIGHTING, "Alpha 11, 18"),
    ModuleCard("Smart Sidebar", Routes.SIDEBAR, "Alpha 19"),
    ModuleCard("Gestures", Routes.GESTURES, "Alpha 11, 18"),
    ModuleCard("Screenshot Studio", Routes.SCREENSHOT, "Alpha 19"),
    ModuleCard("Clipboard", Routes.CLIPBOARD, "Alpha 19"),
    ModuleCard("Font & Sound", Routes.FONT_SOUND, "Alpha 13, 19"),
    ModuleCard("Smart Assistant", Routes.ASSISTANT, "Alpha 12"),
    ModuleCard("Automation", Routes.AUTOMATION, "Alpha 12"),
    ModuleCard("Security & Privacy", Routes.SECURITY, "Alpha 14, 22"),
    ModuleCard("Performance", Routes.PERFORMANCE, "Alpha 12, 20"),
    ModuleCard("Backup & Restore", Routes.BACKUP, "Alpha 10, 14"),
    ModuleCard("Advanced Settings", Routes.SETTINGS, "Alpha 16–24")
)

@Composable
fun HomeDashboardScreen(config: StudioConfig, onNavigate: (String) -> Unit) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("ColorOS 17 Studio", style = MaterialTheme.typography.headlineMedium)
        Text(
            "Alpha 25 · Active clock: \${config.clockStyle} · Shape: \${config.iconShape}",
            style = MaterialTheme.typography.bodySmall
        )
        LazyVerticalGrid(
            columns = GridCells.Adaptive(minSize = 152.dp),
            contentPadding = PaddingValues(top = 16.dp, bottom = 24.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            items(modules) { item ->
                Card(
                    modifier = Modifier.fillMaxWidth().clickable { onNavigate(item.route) }
                ) {
                    Column(modifier = Modifier.padding(14.dp)) {
                        Text(item.alpha, style = MaterialTheme.typography.labelSmall)
                        Text(item.title, style = MaterialTheme.typography.titleSmall)
                    }
                }
            }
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
import androidx.compose.foundation.shape.CircleShape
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
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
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
import java.util.Date
import java.util.Locale
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.withContext

@Composable
fun WallpaperLayer(config: StudioConfig, modifier: Modifier = Modifier) {
    val context = LocalContext.current
    val customBitmap by produceState<ImageBitmap?>(
        initialValue = null,
        key1 = config.wallpaperMode,
        key2 = config.wallpaperUri
    ) {
        if (config.wallpaperMode == "custom" && config.wallpaperUri.isNotBlank()) {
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
        config.wallpaperMode == "system" -> {
            Box(
                modifier = modifier.background(
                    Brush.verticalGradient(
                        listOf(
                            Color.Black.copy(alpha = 0.22f),
                            Color.Black.copy(alpha = 0.08f),
                            Color.Black.copy(alpha = 0.34f)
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
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(Color.Black.copy(alpha = 0.16f))
                )
            }
        }
        config.wallpaperMode == "gradient_obsidian" -> {
            Box(
                modifier = modifier.background(
                    Brush.linearGradient(
                        listOf(Color(0xFF070A10), Color(0xFF132033), Color(0xFF0B2E2B))
                    )
                )
            )
        }
        config.wallpaperMode == "gradient_sunset" -> {
            Box(
                modifier = modifier.background(
                    Brush.linearGradient(
                        listOf(Color(0xFF3E1C4A), Color(0xFF9C3D54), Color(0xFFE07A5F))
                    )
                )
            )
        }
        config.wallpaperMode == "gradient_alpine" -> {
            Box(
                modifier = modifier.background(
                    Brush.linearGradient(
                        listOf(Color(0xFF0F2027), Color(0xFF203A43), Color(0xFF4B79A1))
                    )
                )
            )
        }
        else -> {
            Box(
                modifier = modifier.background(
                    Brush.linearGradient(
                        listOf(Color(0xFF0A2422), Color(0xFF0F5E4E), Color(0xFF1B3A4B))
                    )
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
    labelColor: Color = Color.White,
    onClick: () -> Unit,
    onLongClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier
            .clip(RoundedCornerShape(16.dp))
            .combinedClickable(
                onClick = onClick,
                onLongClick = onLongClick
            )
            .padding(vertical = 4.dp, horizontal = 2.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        AppIconImage(app = app, size = iconSize, iconShape = iconShape)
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
                    preview.getOrNull(0)?.let { AppIconImage(it, miniSize, iconShape) }
                    preview.getOrNull(1)?.let { AppIconImage(it, miniSize, iconShape) }
                }
                if (preview.size > 2) {
                    Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                        preview.getOrNull(2)?.let { AppIconImage(it, miniSize, iconShape) }
                        preview.getOrNull(3)?.let { AppIconImage(it, miniSize, iconShape) }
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
fun LauncherClockHeader(clockStyle: String, modifier: Modifier = Modifier) {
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

    Column(modifier = modifier.fillMaxWidth()) {
        when (clockStyle.lowercase()) {
            "stacked" -> {
                Text(hourText, color = Color.White, fontSize = 52.sp, fontWeight = FontWeight.Light, lineHeight = 50.sp)
                Text(minText, color = Color.White.copy(alpha = 0.88f), fontSize = 52.sp, fontWeight = FontWeight.Bold, lineHeight = 50.sp)
                Text(dateText, color = Color.White.copy(alpha = 0.85f), fontSize = 14.sp)
            }
            "split" -> {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    Text(timeText, color = Color.White, fontSize = 48.sp, fontWeight = FontWeight.SemiBold)
                    Column {
                        Text(SimpleDateFormat("EEEE", Locale.getDefault()).format(date), color = Color.White, fontSize = 14.sp, fontWeight = FontWeight.SemiBold)
                        Text(SimpleDateFormat("d MMMM", Locale.getDefault()).format(date), color = Color.White.copy(alpha = 0.8f), fontSize = 13.sp)
                    }
                }
            }
            "minimal" -> {
                Text(timeText, color = Color.White, fontSize = 38.sp, fontWeight = FontWeight.Medium)
                Text(dateText, color = Color.White.copy(alpha = 0.82f), fontSize = 13.sp)
            }
            else -> {
                Text(timeText, color = Color.White, fontSize = 56.sp, fontWeight = FontWeight.Light, letterSpacing = (-1).sp)
                Text(dateText, color = Color.White.copy(alpha = 0.88f), fontSize = 14.sp, fontWeight = FontWeight.Medium)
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
                Button(onClick = {
                    onRename(renameText.trim())
                    showRename = false
                    onDismiss()
                }) { Text("Save") }
            },
            dismissButton = {
                TextButton(onClick = {
                    onRename("")
                    showRename = false
                    onDismiss()
                }) { Text("Reset") }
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
                            onClick = {
                                onAddToFolder(folder.id)
                                showFolderPicker = false
                                onDismiss()
                            },
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text("\${folder.name} (\${folder.packages.size})")
                        }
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
                    val clean = newFolderName.trim().ifBlank { "Folder" }
                    onCreateFolderWithApp(clean)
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
                        Text(app.category, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.65f))
                    }
                    IconButton(onClick = onDismiss) {
                        Icon(Icons.Rounded.Close, contentDescription = "Close")
                    }
                }
                HorizontalDivider()
                Spacer(modifier = Modifier.height(6.dp))
                OptionRow(Icons.Rounded.OpenInNew, "Open app") { onLaunch(); onDismiss() }
                OptionRow(Icons.Rounded.Edit, "Rename icon label") { showRename = true }
                OptionRow(Icons.Rounded.PushPin, if (isPinnedOnHome) "Remove from Home screen" else "Add to Home screen") {
                    onToggleHomePin(); onDismiss()
                }
                OptionRow(Icons.Rounded.PushPin, if (isPinnedOnDock) "Remove from Dock" else "Pin to Dock") {
                    onToggleDockPin(); onDismiss()
                }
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

    Dialog(
        onDismissRequest = onDismiss,
        properties = DialogProperties(usePlatformDefaultWidth = false)
    ) {
        Surface(
            shape = RoundedCornerShape(28.dp),
            color = Color(0xE6141C2B),
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp)
        ) {
            Column(modifier = Modifier.padding(20.dp)) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    if (editingName) {
                        OutlinedTextField(
                            value = nameInput,
                            onValueChange = { nameInput = it },
                            singleLine = true,
                            modifier = Modifier.weight(1f)
                        )
                        TextButton(onClick = {
                            onRenameFolder(nameInput.trim().ifBlank { "Folder" })
                            editingName = false
                        }) { Text("Save", color = Color.White) }
                    } else {
                        Text(
                            text = folder.name,
                            color = Color.White,
                            fontSize = 20.sp,
                            fontWeight = FontWeight.SemiBold,
                            modifier = Modifier.weight(1f).clickable { editingName = true }
                        )
                        IconButton(onClick = { editingName = true }) {
                            Icon(Icons.Rounded.Edit, contentDescription = "Rename folder", tint = Color.White)
                        }
                        IconButton(onClick = { showAddApps = !showAddApps }) {
                            Icon(Icons.Rounded.Add, contentDescription = "Add app", tint = Color.White)
                        }
                        IconButton(onClick = onDeleteFolder) {
                            Icon(Icons.Rounded.Delete, contentDescription = "Delete folder", tint = Color(0xFFFCA5A5))
                        }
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
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clip(RoundedCornerShape(12.dp))
                                    .clickable { onAddApp(app.packageName) }
                                    .padding(vertical = 8.dp, horizontal = 6.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                AppIconImage(app, 36.dp, iconShape)
                                Spacer(modifier = Modifier.width(12.dp))
                                Text(app.displayLabel, color = Color.White, modifier = Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
                                Icon(Icons.Rounded.Add, contentDescription = null, tint = Color.White)
                            }
                        }
                    }
                } else {
                    if (folderApps.isEmpty()) {
                        Text("Empty folder. Tap + to add apps.", color = Color.White.copy(alpha = 0.7f))
                    } else {
                        val rows = folderApps.chunked(3)
                        Column(verticalArrangement = Arrangement.spacedBy(14.dp)) {
                            rows.forEach { rowApps ->
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceEvenly
                                ) {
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
                        Text(
                            "Tip: Long-press an icon to remove it from this folder.",
                            color = Color.White.copy(alpha = 0.55f),
                            fontSize = 11.sp
                        )
                    }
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
    val pinnedHome = remember(config.pinnedHomePackagesJson) { LauncherJson.decodeStringList(config.pinnedHomePackagesJson) }
    val pinnedDock = remember(config.dockPackagesJson) { LauncherJson.decodeStringList(config.dockPackagesJson) }
    val folders = remember(config.foldersJson) { LauncherJson.decodeFolders(config.foldersJson) }
    val customLabels = remember(config.customAppLabelsJson) { LauncherJson.decodeStringMap(config.customAppLabelsJson) }

    val visibleApps = remember(allApps, hiddenSet, query, config.drawerSortMode) {
        val base = allApps.filter { info ->
            info.packageName !in hiddenSet && (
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

    val groupedByCategory = remember(visibleApps) {
        visibleApps.groupBy { it.category }.toSortedMap()
    }

    val bgColor = if (darkOverlay) Color(0xEC0C121D) else MaterialTheme.colorScheme.background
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
        Row(
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.fillMaxWidth()
        ) {
            Text(
                text = "All Apps (\${visibleApps.size})",
                color = fgColor,
                fontSize = 20.sp,
                fontWeight = FontWeight.SemiBold,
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
            shape = RoundedCornerShape(20.dp),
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
                Text(
                    text = if (query.isNotBlank()) "No apps match '\$query'" else "No visible apps found.",
                    color = mutedColor
                )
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
                                labelColor = fgColor,
                                onClick = {
                                    LauncherAppRepository.launchApp(context, info)
                                    onAppLaunched?.invoke()
                                },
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
                            labelColor = fgColor,
                            onClick = {
                                LauncherAppRepository.launchApp(context, info)
                                onAppLaunched?.invoke()
                            },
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
            onLaunch = {
                LauncherAppRepository.launchApp(context, target)
                onAppLaunched?.invoke()
            },
            onRename = { newName ->
                val updated = customLabels.toMutableMap()
                if (newName.isBlank()) updated.remove(target.packageName) else updated[target.packageName] = newName
                scope.launch { app.preferences.setCustomAppLabelsJson(LauncherJson.encodeStringMap(updated)) }
            },
            onToggleHomePin = {
                val updated = if (target.packageName in pinnedHome) {
                    pinnedHome - target.packageName
                } else {
                    pinnedHome + target.packageName
                }
                scope.launch { app.preferences.setPinnedHomePackagesJson(LauncherJson.encodeStringList(updated)) }
            },
            onToggleDockPin = {
                val updated = if (target.packageName in pinnedDock) {
                    pinnedDock - target.packageName
                } else {
                    (pinnedDock + target.packageName).takeLast(5)
                }
                scope.launch { app.preferences.setDockPackagesJson(LauncherJson.encodeStringList(updated)) }
            },
            onToggleHidden = {
                val updated = if (target.packageName in hiddenSet) {
                    hiddenSet - target.packageName
                } else {
                    hiddenSet + target.packageName
                }
                scope.launch { app.preferences.setHiddenPackagesJson(LauncherJson.encodeStringList(updated.toList())) }
            },
            onAddToFolder = { folderId ->
                val updated = folders.map { f ->
                    if (f.id == folderId) f.copy(packages = (f.packages + target.packageName).distinct()) else f
                }
                scope.launch { app.preferences.setFoldersJson(LauncherJson.encodeFolders(updated)) }
            },
            onCreateFolderWithApp = { folderName ->
                val newFolder = LauncherFolder(
                    id = "fld_\${System.currentTimeMillis()}",
                    name = folderName,
                    packages = listOf(target.packageName)
                )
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
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clip(RoundedCornerShape(10.dp))
                                    .clickable {
                                        val updated = hiddenSet - info.packageName
                                        scope.launch {
                                            app.preferences.setHiddenPackagesJson(
                                                LauncherJson.encodeStringList(updated.toList())
                                            )
                                        }
                                    }
                                    .padding(vertical = 8.dp, horizontal = 4.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                AppIconImage(info, 36.dp, config.iconShape)
                                Spacer(modifier = Modifier.width(12.dp))
                                Text(info.displayLabel, modifier = Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
                                Icon(Icons.Rounded.Visibility, contentDescription = "Unhide")
                            }
                        }
                    }
                }
            },
            confirmButton = {
                TextButton(onClick = { showHiddenManager = false }) { Text("Done") }
            }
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
import androidx.compose.animation.slideInVertically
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
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import androidx.core.content.ContextCompat
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.data.StudioConfig
import kotlinx.coroutines.launch

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun LauncherHomeScreen(
    app: ColorOSApp,
    config: StudioConfig,
    homeSignal: Int
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()

    var drawerOpen by remember { mutableStateOf(false) }
    var customizeOpen by remember { mutableStateOf(false) }
    var selectedApp by remember { mutableStateOf<LauncherAppInfo?>(null) }
    var activeFolderId by remember { mutableStateOf<String?>(null) }
    var refreshTick by remember { mutableIntStateOf(0) }
    var allApps by remember { mutableStateOf<List<LauncherAppInfo>>(emptyList()) }

    val customLabels = remember(config.customAppLabelsJson) {
        LauncherJson.decodeStringMap(config.customAppLabelsJson)
    }
    val hiddenSet = remember(config.hiddenPackagesJson) {
        LauncherJson.decodeStringList(config.hiddenPackagesJson).toSet()
    }
    val pinnedHome = remember(config.pinnedHomePackagesJson) {
        LauncherJson.decodeStringList(config.pinnedHomePackagesJson)
    }
    val pinnedDock = remember(config.dockPackagesJson) {
        LauncherJson.decodeStringList(config.dockPackagesJson)
    }
    val folders = remember(config.foldersJson) {
        LauncherJson.decodeFolders(config.foldersJson)
    }

    // Listen for live app install / uninstall / update events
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
        onDispose {
            try { context.unregisterReceiver(receiver) } catch (_: Exception) {}
        }
    }

    LaunchedEffect(refreshTick, customLabels) {
        val loaded = LauncherAppRepository.loadInstalledApps(context, customLabels)
        allApps = loaded

        if (loaded.isNotEmpty() && pinnedHome.isEmpty() && config.pinnedHomePackagesJson == "[]") {
            val starters = LauncherAppRepository.defaultStarterPackages(loaded)
            app.preferences.setPinnedHomePackagesJson(LauncherJson.encodeStringList(starters))
        }
        if (loaded.isNotEmpty() && pinnedDock.isEmpty() && config.dockPackagesJson == "[]") {
            val dock = LauncherAppRepository.defaultDockPackages(loaded, context.packageName)
            app.preferences.setDockPackagesJson(LauncherJson.encodeStringList(dock))
        }
    }

    // Pressing the phone's Home button resets overlays and shows Home cleanly
    LaunchedEffect(homeSignal) {
        if (homeSignal > 0) {
            drawerOpen = false
            customizeOpen = false
            selectedApp = null
            activeFolderId = null
        }
    }

    // Standard Android Launcher Back button behavior
    BackHandler(enabled = true) {
        when {
            selectedApp != null -> selectedApp = null
            activeFolderId != null -> activeFolderId = null
            customizeOpen -> customizeOpen = false
            drawerOpen -> drawerOpen = false
            else -> { /* Stay on Home screen */ }
        }
    }

    val appMap = remember(allApps) { allApps.associateBy { it.packageName } }

    val homeGridItems = remember(folders, pinnedHome, appMap, hiddenSet) {
        val inFolders = folders.flatMap { it.packages }.toSet()
        val folderItems = folders.map { folder ->
            val appsInFolder = folder.packages.mapNotNull { appMap[it] }.filter { it.packageName !in hiddenSet }
            HomeGridItem.FolderItem(folder, appsInFolder)
        }
        val appItems = pinnedHome
            .filter { it !in inFolders && it !in hiddenSet }
            .mapNotNull { appMap[it] }
            .map { HomeGridItem.AppItem(it) }
        folderItems + appItems
    }

    val dockApps = remember(pinnedDock, appMap) {
        pinnedDock.mapNotNull { appMap[it] }.take(5)
    }

    val wallpaperPicker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) {
            try {
                context.contentResolver.takePersistableUriPermission(
                    uri,
                    Intent.FLAG_GRANT_READ_URI_PERMISSION
                )
            } catch (_: SecurityException) {
                // Temporary read grant still works during session
            }
            scope.launch { app.preferences.setWallpaperUri(uri.toString()) }
        }
    }

    var dragDelta by remember { mutableFloatStateOf(0f) }

    Box(modifier = Modifier.fillMaxSize()) {
        WallpaperLayer(config = config, modifier = Modifier.fillMaxSize())

        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
                .navigationBarsPadding()
                .combinedClickable(
                    interactionSource = remember { MutableInteractionSource() },
                    indication = null,
                    onClick = {},
                    onLongClick = { customizeOpen = true }
                )
                .pointerInput(Unit) {
                    detectVerticalDragGestures(
                        onDragStart = { dragDelta = 0f },
                        onVerticalDrag = { _, amount ->
                            dragDelta += amount
                            if (dragDelta < -90f && !drawerOpen) {
                                drawerOpen = true
                                dragDelta = 0f
                            }
                        }
                    )
                }
                .padding(horizontal = 16.dp)
        ) {
            // Top controls + ColorOS 17 Clock
            Row(
                modifier = Modifier.fillMaxWidth().padding(top = 10.dp),
                horizontalArrangement = Arrangement.End,
                verticalAlignment = Alignment.CenterVertically
            ) {
                IconButton(
                    onClick = { customizeOpen = true },
                    modifier = Modifier.size(36.dp).clip(CircleShape).background(Color.White.copy(alpha = 0.16f))
                ) {
                    Icon(Icons.Rounded.Tune, contentDescription = "Customize Home", tint = Color.White, modifier = Modifier.size(18.dp))
                }
                Spacer(modifier = Modifier.width(8.dp))
                IconButton(
                    onClick = { SafeIntents.openStudioDashboard(context) },
                    modifier = Modifier.size(36.dp).clip(CircleShape).background(Color.White.copy(alpha = 0.16f))
                ) {
                    Icon(Icons.Rounded.Settings, contentDescription = "ColorOS 17 Studio", tint = Color.White, modifier = Modifier.size(18.dp))
                }
            }

            LauncherClockHeader(
                clockStyle = config.clockStyle,
                modifier = Modifier.padding(top = 4.dp, bottom = 14.dp)
            )

            // Search bar pill -> opens App Drawer ready to search
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(24.dp))
                    .background(Color.White.copy(alpha = 0.20f))
                    .border(1.dp, Color.White.copy(alpha = 0.24f), RoundedCornerShape(24.dp))
                    .clickable { drawerOpen = true }
                    .padding(horizontal = 16.dp, vertical = 11.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Icon(Icons.Rounded.Search, contentDescription = null, tint = Color.White.copy(alpha = 0.9f), modifier = Modifier.size(19.dp))
                Spacer(modifier = Modifier.width(10.dp))
                Text(
                    "Search installed apps...",
                    color = Color.White.copy(alpha = 0.85f),
                    fontSize = 14.sp,
                    modifier = Modifier.weight(1f)
                )
                Icon(Icons.Rounded.Apps, contentDescription = "Open App Drawer", tint = Color.White.copy(alpha = 0.9f), modifier = Modifier.size(19.dp))
            }

            Spacer(modifier = Modifier.height(14.dp))

            // Home Screen Grid (Pinned Apps + Folders)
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
                                labelColor = Color.White,
                                onClick = { LauncherAppRepository.launchApp(context, item.app) },
                                onLongClick = { selectedApp = item.app }
                            )
                        }
                    }
                }
            }

            // Swipe-up handle indicator
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { drawerOpen = true }
                    .padding(vertical = 4.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Icon(
                    Icons.Rounded.KeyboardArrowUp,
                    contentDescription = "Swipe up for App Drawer",
                    tint = Color.White.copy(alpha = 0.78f),
                    modifier = Modifier.size(20.dp)
                )
            }

            // Frosted Glass Dock Bar
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(bottom = 12.dp)
                    .clip(RoundedCornerShape(28.dp))
                    .background(Color.White.copy(alpha = 0.22f))
                    .border(1.dp, Color.White.copy(alpha = 0.26f), RoundedCornerShape(28.dp))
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
                        onClick = { LauncherAppRepository.launchApp(context, dockApp) },
                        onLongClick = { selectedApp = dockApp }
                    )
                }
            }
        }

        // Swipe-up App Drawer Overlay
        AnimatedVisibility(
            visible = drawerOpen,
            enter = slideInVertically(initialOffsetY = { it }),
            exit = slideOutVertically(targetOffsetY = { it })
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
    }

    // Long-press App Options Dialog
    selectedApp?.let { target ->
        AppOptionsDialog(
            app = target,
            iconShape = config.iconShape,
            isPinnedOnHome = target.packageName in pinnedHome,
            isPinnedOnDock = target.packageName in pinnedDock,
            isHidden = target.packageName in hiddenSet,
            folders = folders,
            onDismiss = { selectedApp = null },
            onLaunch = { LauncherAppRepository.launchApp(context, target) },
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

    // Expanded Folder Dialog
    activeFolderId?.let { fId ->
        val folder = folders.firstOrNull { it.id == fId }
        if (folder != null) {
            val fApps = folder.packages.mapNotNull { appMap[it] }
            FolderExpandedDialog(
                folder = folder,
                folderApps = fApps,
                allApps = allApps,
                iconShape = config.iconShape,
                onDismiss = { activeFolderId = null },
                onLaunchApp = { LauncherAppRepository.launchApp(context, it) },
                onRenameFolder = { newName ->
                    val updated = folders.map { if (it.id == fId) it.copy(name = newName) else it }
                    scope.launch { app.preferences.setFoldersJson(LauncherJson.encodeFolders(updated)) }
                },
                onAddApp = { pkg ->
                    val updated = folders.map {
                        if (it.id == fId) it.copy(packages = (it.packages + pkg).distinct()) else it
                    }
                    scope.launch { app.preferences.setFoldersJson(LauncherJson.encodeFolders(updated)) }
                },
                onRemoveApp = { pkg ->
                    val updated = folders.map {
                        if (it.id == fId) it.copy(packages = it.packages - pkg) else it
                    }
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

    // Home Customization Sheet
    if (customizeOpen) {
        Dialog(
            onDismissRequest = { customizeOpen = false },
            properties = DialogProperties(usePlatformDefaultWidth = false)
        ) {
            Surface(
                shape = RoundedCornerShape(28.dp),
                color = MaterialTheme.colorScheme.surface,
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(16.dp)
            ) {
                Column(
                    modifier = Modifier
                        .verticalScroll(rememberScrollState())
                        .padding(20.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                        Text("Customize Home Screen", style = MaterialTheme.typography.titleLarge, modifier = Modifier.weight(1f))
                        IconButton(onClick = { customizeOpen = false }) {
                            Icon(Icons.Rounded.Close, contentDescription = "Close")
                        }
                    }

                    Text("Wallpaper", style = MaterialTheme.typography.labelLarge)
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp), modifier = Modifier.fillMaxWidth()) {
                        listOf(
                            "system" to "System",
                            "gradient_emerald" to "Emerald",
                            "gradient_obsidian" to "Obsidian"
                        ).forEach { (id, label) ->
                            FilterChip(
                                selected = config.wallpaperMode == id,
                                onClick = { scope.launch { app.preferences.setWallpaperMode(id) } },
                                label = { Text(label) }
                            )
                        }
                    }
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp), modifier = Modifier.fillMaxWidth()) {
                        listOf(
                            "gradient_sunset" to "Sunset",
                            "gradient_alpine" to "Alpine"
                        ).forEach { (id, label) ->
                            FilterChip(
                                selected = config.wallpaperMode == id,
                                onClick = { scope.launch { app.preferences.setWallpaperMode(id) } },
                                label = { Text(label) }
                            )
                        }
                    }
                    OutlinedButton(
                        onClick = { wallpaperPicker.launch(arrayOf("image/*")) },
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Icon(Icons.Rounded.Wallpaper, contentDescription = null, modifier = Modifier.size(18.dp))
                        Spacer(modifier = Modifier.width(8.dp))
                        Text("Choose Custom Photo Wallpaper")
                    }

                    Text("Grid Columns: \${config.gridColumns}")
                    Slider(
                        value = config.gridColumns.toFloat(),
                        valueRange = 3f..5f,
                        steps = 1,
                        onValueChange = { scope.launch { app.preferences.setGridColumns(it.toInt()) } }
                    )

                    Text("Icon Size: \${config.iconSizeDp} dp")
                    Slider(
                        value = config.iconSizeDp.toFloat(),
                        valueRange = 40f..72f,
                        onValueChange = { scope.launch { app.preferences.setIconSizeDp(it.toInt()) } }
                    )

                    Text("Icon Spacing: \${config.gridSpacingDp} dp")
                    Slider(
                        value = config.gridSpacingDp.toFloat(),
                        valueRange = 6f..24f,
                        onValueChange = { scope.launch { app.preferences.setGridSpacingDp(it.toInt()) } }
                    )

                    Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                        Text("Show App Labels", modifier = Modifier.weight(1f))
                        Switch(
                            checked = config.showAppLabels,
                            onCheckedChange = { scope.launch { app.preferences.setShowAppLabels(it) } }
                        )
                    }

                    Text("Icon Shape", style = MaterialTheme.typography.labelLarge)
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        listOf("squircle", "circle", "rounded").forEach { shape ->
                            FilterChip(
                                selected = config.iconShape == shape,
                                onClick = { scope.launch { app.preferences.setIconShape(shape) } },
                                label = { Text(shape.replaceFirstChar { it.uppercase() }) }
                            )
                        }
                    }

                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth().padding(top = 6.dp)) {
                        OutlinedButton(
                            onClick = {
                                customizeOpen = false
                                SafeIntents.openStudioDashboard(context)
                            },
                            modifier = Modifier.weight(1f)
                        ) { Text("Studio Dashboard") }
                        Button(onClick = { customizeOpen = false }, modifier = Modifier.weight(1f)) {
                            Text("Done")
                        }
                    }
                }
            }
        }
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
import androidx.compose.foundation.layout.height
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
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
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
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.compat.OemCompatibility
import com.coloros17.alpha24.core.data.StudioConfig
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
        val observer = LifecycleEventObserver { _, event ->
            if (event == Lifecycle.Event.ON_RESUME) {
                refreshDefaultStatus()
            }
        }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose { lifecycleOwner.lifecycle.removeObserver(observer) }
    }

    val roleLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.StartActivityForResult()
    ) {
        refreshDefaultStatus()
        statusMessage = if (isDefault) {
            "Confirmed by Android: ColorOS 17 Home is now your default launcher."
        } else {
            "Not confirmed yet. Current default launcher: \$currentDefaultLabel. You can also select it in Home App settings below."
        }
    }

    val wallpaperPicker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) {
            try {
                context.contentResolver.takePersistableUriPermission(
                    uri,
                    Intent.FLAG_GRANT_READ_URI_PERMISSION
                )
            } catch (_: SecurityException) {
                // ignore if provider rejects persistable grant
            }
            scope.launch { app.preferences.setWallpaperUri(uri.toString()) }
        }
    }

    val oem = remember { OemCompatibility.detectOem() }
    val oemGuide = remember(oem) { OemCompatibility.defaultLauncherGuide(oem) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Text("Launcher & Home", style = MaterialTheme.typography.headlineSmall, fontWeight = FontWeight.SemiBold)

        // Real Default Launcher Status Card
        Card(
            colors = CardDefaults.cardColors(
                containerColor = if (isDefault) Color(0xFFDCFCE7) else MaterialTheme.colorScheme.surfaceVariant
            ),
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(
                        imageVector = if (isDefault) Icons.Rounded.CheckCircle else Icons.Rounded.Warning,
                        contentDescription = null,
                        tint = if (isDefault) Color(0xFF15803D) else Color(0xFFD97706),
                        modifier = Modifier.size(22.dp)
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(
                        text = if (isDefault) "Active Default Launcher" else "Not Set as Default Launcher",
                        style = MaterialTheme.typography.titleMedium,
                        color = if (isDefault) Color(0xFF14532D) else MaterialTheme.colorScheme.onSurface
                    )
                }
                Text(
                    text = "Current system default: \$currentDefaultLabel",
                    style = MaterialTheme.typography.bodySmall,
                    color = if (isDefault) Color(0xFF166534) else MaterialTheme.colorScheme.onSurfaceVariant
                )
                if (statusMessage.isNotBlank()) {
                    Text(
                        text = statusMessage,
                        style = MaterialTheme.typography.bodySmall,
                        color = if (isDefault) Color(0xFF166534) else MaterialTheme.colorScheme.primary
                    )
                }

                Button(
                    onClick = {
                        val roleIntent = DefaultLauncherUtils.createRoleHomeIntentOrNull(context)
                        if (roleIntent != null) {
                            roleLauncher.launch(roleIntent)
                        } else {
                            val opened = DefaultLauncherUtils.openHomeSettingsFallback(context)
                            statusMessage = if (opened) {
                                "Select 'ColorOS 17 Home' in Android settings, then return here to verify."
                            } else {
                                "Could not open Home settings automatically. Follow the manual path below."
                            }
                        }
                    },
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Icon(Icons.Rounded.Home, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(if (isDefault) "Change Default Launcher" else "Set as Default Launcher")
                }

                OutlinedButton(
                    onClick = { SafeIntents.openLauncherHome(context) },
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Icon(Icons.Rounded.OpenInNew, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(modifier = Modifier.width(8.dp))
                    Text("Open ColorOS 17 Home Screen")
                }

                OutlinedButton(
                    onClick = { DefaultLauncherUtils.openHomeSettingsFallback(context) },
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text("Open Android Default Home Settings")
                }
            }
        }

        // OEM Manufacturer Instructions
        Card(modifier = Modifier.fillMaxWidth()) {
            Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Text("Device guide (\$oem)", style = MaterialTheme.typography.titleSmall)
                Text(oemGuide, style = MaterialTheme.typography.bodySmall)
            }
        }

        // Home Grid & Icon Customization (saved locally in DataStore)
        Card(modifier = Modifier.fillMaxWidth()) {
            Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Text("Home Screen Layout", style = MaterialTheme.typography.titleMedium)

                Text("Grid columns: \${config.gridColumns}")
                Slider(
                    value = config.gridColumns.toFloat(),
                    valueRange = 3f..5f,
                    steps = 1,
                    onValueChange = { v -> scope.launch { app.preferences.setGridColumns(v.toInt()) } }
                )

                Text("Icon size: \${config.iconSizeDp} dp")
                Slider(
                    value = config.iconSizeDp.toFloat(),
                    valueRange = 40f..72f,
                    onValueChange = { v -> scope.launch { app.preferences.setIconSizeDp(v.toInt()) } }
                )

                Text("Icon spacing: \${config.gridSpacingDp} dp")
                Slider(
                    value = config.gridSpacingDp.toFloat(),
                    valueRange = 6f..24f,
                    onValueChange = { v -> scope.launch { app.preferences.setGridSpacingDp(v.toInt()) } }
                )

                Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                    Text("Show app labels", modifier = Modifier.weight(1f))
                    Switch(
                        checked = config.showAppLabels,
                        onCheckedChange = { scope.launch { app.preferences.setShowAppLabels(it) } }
                    )
                }

                Text("Icon shape", style = MaterialTheme.typography.labelLarge)
                Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    listOf("squircle", "circle", "rounded").forEach { shape ->
                        FilterChip(
                            selected = config.iconShape == shape,
                            onClick = { scope.launch { app.preferences.setIconShape(shape) } },
                            label = { Text(shape.replaceFirstChar { it.uppercase() }) }
                        )
                    }
                }

                Text("Home wallpaper mode", style = MaterialTheme.typography.labelLarge)
                Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    listOf("system" to "System", "gradient_emerald" to "Emerald", "gradient_obsidian" to "Obsidian").forEach { (id, label) ->
                        FilterChip(
                            selected = config.wallpaperMode == id,
                            onClick = { scope.launch { app.preferences.setWallpaperMode(id) } },
                            label = { Text(label) }
                        )
                    }
                }
                OutlinedButton(
                    onClick = { wallpaperPicker.launch(arrayOf("image/*")) },
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text("Pick Custom Home Wallpaper")
                }
            }
        }

        Spacer(modifier = Modifier.height(4.dp))
        Button(onClick = onBack, modifier = Modifier.fillMaxWidth()) { Text("Back to Studio") }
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
    val customLabels = remember(config.customAppLabelsJson) {
        LauncherJson.decodeStringMap(config.customAppLabelsJson)
    }
    var allApps by remember { mutableStateOf<List<LauncherAppInfo>>(emptyList()) }

    LaunchedEffect(customLabels) {
        allApps = LauncherAppRepository.loadInstalledApps(context, customLabels)
    }

    LauncherAppDrawerContent(
        app = app,
        config = config,
        allApps = allApps,
        darkOverlay = false,
        onClose = onBack
    )
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/controlcenter/ControlCenterScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.controlcenter

import android.content.Context
import android.hardware.camera2.CameraManager
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.core.common.SafeIntents

@Composable
fun ControlCenterScreen(onBack: () -> Unit) {
    val context = LocalContext.current
    var torchOn by remember { mutableStateOf(false) }

    fun toggleTorch() {
        val cm = context.getSystemService(Context.CAMERA_SERVICE) as? CameraManager ?: return
        try {
            val id = cm.cameraIdList.firstOrNull() ?: return
            torchOn = !torchOn
            cm.setTorchMode(id, torchOn)
        } catch (_: Exception) {
            torchOn = false
        }
    }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Control Center", style = MaterialTheme.typography.headlineSmall)
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Button(onClick = { toggleTorch() }) { Text(if (torchOn) "Flashlight Off" else "Flashlight On") }
            Button(onClick = { SafeIntents.openWifiPanel(context) }) { Text("Wi-Fi Panel") }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Button(onClick = { SafeIntents.openDisplaySettings(context) }) { Text("Display") }
            Button(onClick = { SafeIntents.openSoundSettings(context) }) { Text("Sound") }
        }
        Button(onClick = onBack) { Text("Back") }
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

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.common.SafeIntents
import kotlinx.coroutines.launch

@Composable
fun NotificationCenterScreen(app: ColorOSApp, onBack: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val items by app.database.notificationDao().observeAll().collectAsState(initial = emptyList())

    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        Text("Notification Center (\${items.size})", style = MaterialTheme.typography.headlineSmall)
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Button(onClick = { SafeIntents.openNotificationListenerSettings(context) }) { Text("Authorize Access") }
            Button(onClick = { scope.launch { app.database.notificationDao().clearAll() } }) { Text("Clear") }
            Button(onClick = onBack) { Text("Back") }
        }
        LazyColumn(modifier = Modifier.fillMaxSize()) {
            items(items) { n ->
                Column(modifier = Modifier.padding(vertical = 8.dp)) {
                    Text(n.title, style = MaterialTheme.typography.titleSmall)
                    Text(n.body, style = MaterialTheme.typography.bodySmall)
                }
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/lockscreen/LockScreenStudio.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.lockscreen

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import kotlinx.coroutines.launch

@Composable
fun LockScreenStudio(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val scope = rememberCoroutineScope()
    val styles = listOf("editorial", "stacked", "split", "minimal", "analog")
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Lock Screen Studio", style = MaterialTheme.typography.headlineSmall)
        Text("Active clock style: \${config.clockStyle}")
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            styles.take(3).forEach { style ->
                Button(onClick = { scope.launch { app.preferences.setClockStyle(style) } }) { Text(style) }
            }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            styles.drop(3).forEach { style ->
                Button(onClick = { scope.launch { app.preferences.setClockStyle(style) } }) { Text(style) }
            }
        }
        Button(onClick = onBack) { Text("Back") }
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
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.coloros17.alpha24.core.data.StudioConfig
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

@Composable
fun AodScreen(config: StudioConfig, onBack: () -> Unit) {
    val time = SimpleDateFormat("HH:mm", Locale.getDefault()).format(Date())
    Column(
        modifier = Modifier.fillMaxSize().background(Color.Black).padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.SpaceBetween
    ) {
        Text("AOD Preview (\${config.clockStyle})", color = Color.Gray)
        Text(time, color = Color.White, fontSize = 64.sp)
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

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import kotlinx.coroutines.launch

@Composable
fun PersonalizationScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val scope = rememberCoroutineScope()
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Personalization Studio", style = MaterialTheme.typography.headlineSmall)
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            Text("Dark Mode")
            Switch(
                checked = config.darkMode,
                onCheckedChange = { enabled -> scope.launch { app.preferences.setDarkMode(enabled) } }
            )
        }
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            listOf("#0F9D78", "#2563EB", "#D97706").forEach { hex ->
                Button(onClick = { scope.launch { app.preferences.setAccentHex(hex) } }) { Text(hex) }
            }
        }
        Button(onClick = onBack) { Text("Back") }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/themes/ThemeStudioScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.themes

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import kotlinx.coroutines.launch

@Composable
fun ThemeStudioScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val scope = rememberCoroutineScope()
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        Text("Theme Studio", style = MaterialTheme.typography.headlineSmall)
        Text("Current accent: \${config.accentHex}")
        Button(onClick = {
            scope.launch {
                app.preferences.setDarkMode(false)
                app.preferences.setAccentHex("#0F9D78")
                app.preferences.setIconShape("squircle")
            }
        }) { Text("Apply Emerald Fluid") }
        Button(onClick = {
            scope.launch {
                app.preferences.setDarkMode(true)
                app.preferences.setAccentHex("#10B981")
                app.preferences.setIconShape("circle")
            }
        }) { Text("Apply Obsidian OLED") }
        Button(onClick = onBack) { Text("Back") }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/icons/IconStudioScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.icons

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import kotlinx.coroutines.launch

@Composable
fun IconStudioScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val scope = rememberCoroutineScope()
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Icon Studio", style = MaterialTheme.typography.headlineSmall)
        Text("Active mask: \${config.iconShape}")
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            listOf("circle", "squircle", "rounded").forEach { shape ->
                Button(onClick = { scope.launch { app.preferences.setIconShape(shape) } }) { Text(shape) }
            }
        }
        Button(onClick = onBack) { Text("Back") }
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
import android.os.Build
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp

@Composable
fun WidgetStudioScreen(onBack: () -> Unit) {
    val context = LocalContext.current
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Widget Studio", style = MaterialTheme.typography.headlineSmall)
        Text("Pin the real ColorOS Fluid Clock widget directly to your device home screen.")
        Button(onClick = {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                val mgr = AppWidgetManager.getInstance(context)
                val provider = ComponentName(context, ColorOSClockWidgetProvider::class.java)
                if (mgr.isRequestPinAppWidgetSupported) {
                    mgr.requestPinAppWidget(provider, null, null)
                }
            }
        }) { Text("Pin Clock Widget") }
        Button(onClick = onBack) { Text("Back") }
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
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import kotlinx.coroutines.launch

@Composable
fun WallpaperStudioScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val picker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) {
            try {
                context.contentResolver.takePersistableUriPermission(
                    uri,
                    Intent.FLAG_GRANT_READ_URI_PERMISSION
                )
            } catch (_: SecurityException) {
                // ignore if provider rejects persistable grant
            }
            scope.launch { app.preferences.setWallpaperUri(uri.toString()) }
        }
    }
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Wallpaper Studio", style = MaterialTheme.typography.headlineSmall)
        Text("Mode: \${config.wallpaperMode}")
        Text("Selected URI: \${config.wallpaperUri.ifBlank { "Built-in default" }}")
        Button(onClick = { picker.launch(arrayOf("image/*")) }) { Text("Import Wallpaper via Document Picker") }
        Button(onClick = onBack) { Text("Back") }
    }
}
`,
  },
];
