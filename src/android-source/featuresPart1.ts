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
            "Alpha 24 · Active clock: \${config.clockStyle} · Shape: \${config.iconShape}",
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
    path: 'app/src/main/java/com/coloros17/alpha24/feature/launcher/LauncherScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.launcher

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Slider
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import kotlinx.coroutines.launch

@Composable
fun LauncherScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val scope = rememberCoroutineScope()
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Launcher & Home Screen", style = MaterialTheme.typography.headlineSmall)
        Text("Grid columns: \${config.gridColumns}", modifier = Modifier.padding(top = 16.dp))
        Slider(
            value = config.gridColumns.toFloat(),
            valueRange = 3f..5f,
            steps = 1,
            onValueChange = { v -> scope.launch { app.preferences.setGridColumns(v.toInt()) } }
        )
        Button(onClick = onBack, modifier = Modifier.padding(top = 16.dp)) { Text("Back") }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/appdrawer/AppDrawerScreen.kt',
    category: 'Features 1–12',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.appdrawer

import android.content.Intent
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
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

data class InstalledApp(val label: String, val packageName: String)

@Composable
fun AppDrawerScreen(onBack: () -> Unit) {
    val context = LocalContext.current
    val pm = context.packageManager
    val allApps = remember {
        val intent = Intent(Intent.ACTION_MAIN).apply { addCategory(Intent.CATEGORY_LAUNCHER) }
        pm.queryIntentActivities(intent, 0)
            .map { InstalledApp(it.loadLabel(pm).toString(), it.activityInfo.packageName) }
            .sortedBy { it.label.lowercase() }
    }
    var query by remember { mutableStateOf("") }
    val filtered = allApps.filter { it.label.contains(query, ignoreCase = true) }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("App Drawer (\${filtered.size})", style = MaterialTheme.typography.headlineSmall)
        OutlinedTextField(
            value = query,
            onValueChange = { query = it },
            label = { Text("Search installed apps") },
            modifier = Modifier.fillMaxWidth().padding(vertical = 8.dp)
        )
        Button(onClick = onBack) { Text("Back") }
        LazyColumn(modifier = Modifier.fillMaxSize().padding(top = 8.dp)) {
            items(filtered) { app ->
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable {
                            pm.getLaunchIntentForPackage(app.packageName)?.let {
                                SafeIntents.launchSafely(context, it)
                            }
                        }
                        .padding(vertical = 10.dp)
                ) {
                    Text(app.label, style = MaterialTheme.typography.bodyLarge)
                    Text(app.packageName, style = MaterialTheme.typography.bodySmall)
                }
            }
        }
    }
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
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import kotlinx.coroutines.launch

@Composable
fun WallpaperStudioScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val scope = rememberCoroutineScope()
    val picker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) {
            scope.launch { app.preferences.setWallpaperUri(uri.toString()) }
        }
    }
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Wallpaper Studio", style = MaterialTheme.typography.headlineSmall)
        Text("Selected URI: \${config.wallpaperUri.ifBlank { "Built-in default" }}")
        Button(onClick = { picker.launch(arrayOf("image/*")) }) { Text("Import Wallpaper via Document Picker") }
        Button(onClick = onBack) { Text("Back") }
    }
}
`,
  },
];
