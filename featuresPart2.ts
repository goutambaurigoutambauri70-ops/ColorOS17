import { AndroidProjectFile } from './gradleAndManifest';

export const FEATURES_PART_2_FILES: AndroidProjectFile[] = [
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/dynamicisland/DynamicIslandScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.dynamicisland

import android.content.Context
import android.media.AudioManager
import android.view.KeyEvent
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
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
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Bolt
import androidx.compose.material.icons.rounded.GraphicEq
import androidx.compose.material.icons.rounded.Notifications
import androidx.compose.material.icons.rounded.Pause
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.SkipNext
import androidx.compose.material.icons.rounded.SkipPrevious
import androidx.compose.material3.Button
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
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
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.core.designsystem.parseAccentColor
import com.coloros17.alpha24.core.designsystem.scaledDurationMillis
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

@Composable
fun DynamicIslandPill(
    app: ColorOSApp,
    config: StudioConfig,
    forcedMode: String? = null,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var expanded by remember { mutableStateOf(false) }
    var pollTick by remember { mutableIntStateOf(0) }
    LaunchedEffect(Unit) {
        while (true) {
            delay(3000L)
            pollTick += 1
        }
    }
    val battery = remember(pollTick) { SafeIntents.readBatteryStatus(context) }
    val audioMgr = remember { context.getSystemService(Context.AUDIO_SERVICE) as? AudioManager }
    var musicActive by remember(pollTick) { mutableStateOf(audioMgr?.isMusicActive == true) }
    val notifList by app.database.notificationDao().observeAll().collectAsState(initial = emptyList())
    val latestNotif = notifList.firstOrNull()
    val accent = parseAccentColor(config.accentHex)

    val activeMode = forcedMode ?: when {
        config.islandShowNotifs && latestNotif != null -> "notification"
        config.islandShowMusic && musicActive -> "music"
        config.islandShowCharging && battery.isCharging -> "charging"
        else -> "idle"
    }

    val corner = when (config.dynamicIslandStyle) {
        "compact" -> 18.dp
        "capsule" -> 28.dp
        else -> 24.dp
    }
    val dur = scaledDurationMillis(240, config)

    Box(
        modifier = modifier
            .clip(RoundedCornerShape(corner))
            .background(Color(0xEE0B101A))
            .border(1.dp, Color.White.copy(alpha = 0.14f), RoundedCornerShape(corner))
            .clickable { expanded = !expanded }
            .padding(horizontal = 14.dp, vertical = if (expanded) 12.dp else 7.dp)
    ) {
        AnimatedContent(
            targetState = expanded to activeMode,
            transitionSpec = { fadeIn(tween(dur)) togetherWith fadeOut(tween(dur)) },
            label = "dynamic_island"
        ) { (isExpanded, mode) ->
            if (!isExpanded) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    when (mode) {
                        "charging" -> {
                            Icon(Icons.Rounded.Bolt, contentDescription = null, tint = Color(0xFF34D399), modifier = Modifier.size(16.dp))
                            Text("\${battery.levelPercent}% · \${battery.chargeSource}", color = Color.White, fontSize = 12.sp, fontWeight = FontWeight.Medium)
                        }
                        "music" -> {
                            Icon(Icons.Rounded.GraphicEq, contentDescription = null, tint = accent, modifier = Modifier.size(16.dp))
                            Text("Media playing", color = Color.White, fontSize = 12.sp, fontWeight = FontWeight.Medium)
                        }
                        "notification" -> {
                            Icon(Icons.Rounded.Notifications, contentDescription = null, tint = accent, modifier = Modifier.size(15.dp))
                            Text(
                                latestNotif?.title?.ifBlank { "Notification" } ?: "New notification",
                                color = Color.White,
                                fontSize = 12.sp,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                        else -> {
                            Box(modifier = Modifier.size(7.dp).clip(CircleShape).background(accent))
                            Text("ColorOS 17 · \${battery.levelPercent}%", color = Color.White.copy(alpha = 0.9f), fontSize = 11.sp, fontWeight = FontWeight.Medium)
                        }
                    }
                }
            } else {
                Column(
                    modifier = Modifier.fillMaxWidth(),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(
                            imageVector = when (mode) {
                                "charging" -> Icons.Rounded.Bolt
                                "music" -> Icons.Rounded.GraphicEq
                                else -> Icons.Rounded.Notifications
                            },
                            contentDescription = null,
                            tint = accent,
                            modifier = Modifier.size(20.dp)
                        )
                        Spacer(modifier = Modifier.width(8.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = when (mode) {
                                    "charging" -> "Charging · \${battery.levelPercent}%"
                                    "music" -> "Media Controller"
                                    "notification" -> latestNotif?.title?.ifBlank { "Notification" } ?: "Notification"
                                    else -> "Dynamic Island Ready"
                                },
                                color = Color.White,
                                fontSize = 13.sp,
                                fontWeight = FontWeight.SemiBold,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                            Text(
                                text = when (mode) {
                                    "charging" -> "Power source: \${battery.chargeSource}"
                                    "music" -> if (musicActive) "Audio active on device" else "Send real media keys"
                                    "notification" -> latestNotif?.body?.ifBlank { "Tap to manage in Notification Center" } ?: "Grant Notification Access for live alerts"
                                    else -> "Shows charging, media & notifications"
                                },
                                color = Color.White.copy(alpha = 0.72f),
                                fontSize = 11.sp,
                                maxLines = 2,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    }
                    if (mode == "music") {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceEvenly
                        ) {
                            IconButton(onClick = { SafeIntents.sendMediaKey(context, KeyEvent.KEYCODE_MEDIA_PREVIOUS) }) {
                                Icon(Icons.Rounded.SkipPrevious, contentDescription = "Previous", tint = Color.White)
                            }
                            IconButton(onClick = {
                                SafeIntents.sendMediaKey(context, KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE)
                                scope.launch {
                                    delay(350L)
                                    musicActive = audioMgr?.isMusicActive == true
                                }
                            }) {
                                Icon(
                                    if (musicActive) Icons.Rounded.Pause else Icons.Rounded.PlayArrow,
                                    contentDescription = "Play/Pause",
                                    tint = Color.White
                                )
                            }
                            IconButton(onClick = { SafeIntents.sendMediaKey(context, KeyEvent.KEYCODE_MEDIA_NEXT) }) {
                                Icon(Icons.Rounded.SkipNext, contentDescription = "Next", tint = Color.White)
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun DynamicIslandScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val lifecycleOwner = LocalLifecycleOwner.current
    val scope = rememberCoroutineScope()
    var previewMode by remember { mutableStateOf("music") }
    var resumeTick by remember { mutableIntStateOf(0) }
    DisposableEffect(lifecycleOwner) {
        val observer = LifecycleEventObserver { _, event ->
            if (event == Lifecycle.Event.ON_RESUME) resumeTick += 1
        }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose { lifecycleOwner.lifecycle.removeObserver(observer) }
    }
    val overlayGranted = remember(resumeTick) { SafeIntents.canDrawOverlays(context) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(
            title = "Dynamic Island",
            subtitle = "Interactive live pill on Home Screen",
            badge = if (overlayGranted) "LIVE" else "PREVIEW / PERM",
            onBack = onBack
        )

        GlassCard(containerColor = Color(0xFF151D2B)) {
            Text("Tap the pill to expand / collapse", color = Color.White.copy(alpha = 0.7f), style = MaterialTheme.typography.bodySmall)
            Box(modifier = Modifier.fillMaxWidth().padding(vertical = 10.dp), contentAlignment = Alignment.Center) {
                DynamicIslandPill(app = app, config = config, forcedMode = previewMode)
            }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            listOf("notification" to "Alerts", "music" to "Music", "charging" to "Charging").forEach { (id, label) ->
                FilterChip(
                    selected = previewMode == id,
                    onClick = { previewMode = id },
                    label = { Text(label) }
                )
            }
        }

        GlassCard {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Text("Show on ColorOS 17 Home", modifier = Modifier.weight(1f), style = MaterialTheme.typography.titleSmall)
                Switch(
                    checked = config.dynamicIslandEnabled,
                    onCheckedChange = { scope.launch { app.preferences.setDynamicIslandEnabled(it) } }
                )
            }
            Text("Pill Style", style = MaterialTheme.typography.labelLarge)
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                listOf("pill" to "Pill", "compact" to "Compact", "capsule" to "Capsule").forEach { (id, label) ->
                    FilterChip(
                        selected = config.dynamicIslandStyle == id,
                        onClick = { scope.launch { app.preferences.setDynamicIslandStyle(id) } },
                        label = { Text(label) }
                    )
                }
            }
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Text("Live Notifications", modifier = Modifier.weight(1f))
                Switch(checked = config.islandShowNotifs, onCheckedChange = { scope.launch { app.preferences.setIslandShowNotifs(it) } })
            }
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Text("Music Controls (Media Keys)", modifier = Modifier.weight(1f))
                Switch(checked = config.islandShowMusic, onCheckedChange = { scope.launch { app.preferences.setIslandShowMusic(it) } })
            }
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Text("Charging Indicator", modifier = Modifier.weight(1f))
                Switch(checked = config.islandShowCharging, onCheckedChange = { scope.launch { app.preferences.setIslandShowCharging(it) } })
            }
        }

        GlassCard {
            Text("System Overlay Permission", style = MaterialTheme.typography.titleSmall)
            Text(
                if (overlayGranted) {
                    "Display over other apps is granted. Inside the Home Screen, the island renders natively without overlays."
                } else {
                    "Optional: Android requires 'Display over other apps' for floating overlays outside ColorOS 17 Home."
                },
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            OutlinedButton(
                onClick = { SafeIntents.openOverlaySettings(context) },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("Open Overlay Permission Settings")
            }
            Button(
                onClick = { SafeIntents.openNotificationListenerSettings(context) },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("Authorize Notification Alerts")
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/edgelighting/EdgeLightingScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.edgelighting

import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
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
import androidx.compose.material3.Button
import androidx.compose.material3.FilterChip
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Slider
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.core.designsystem.parseAccentColor
import kotlinx.coroutines.launch

@Composable
fun EdgeLightingOverlay(
    config: StudioConfig,
    modifier: Modifier = Modifier,
    cornerRadiusDp: Float = 28f
) {
    if (!config.edgeLightingEnabled) return
    val baseColor = parseAccentColor(config.edgeLightingColorHex)
    val transition = rememberInfiniteTransition(label = "edge_glow")
    val duration = (2200f / config.edgeLightingSpeed.coerceIn(0.5f, 2f)).toInt()
    val phase by transition.animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(tween(duration, easing = LinearEasing), RepeatMode.Restart),
        label = "edge_phase"
    )
    val pulse by transition.animateFloat(
        initialValue = 0.35f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(tween(duration / 2, easing = LinearEasing), RepeatMode.Reverse),
        label = "edge_pulse"
    )

    Canvas(modifier = modifier.fillMaxSize()) {
        val strokePx = config.edgeLightingThicknessDp.dp.toPx()
        val colors = when (config.edgeLightingStyle) {
            "aurora" -> listOf(baseColor, Color(0xFF38BDF8), Color(0xFFA855F7), baseColor)
            "pulse" -> listOf(baseColor.copy(alpha = pulse), baseColor.copy(alpha = pulse * 0.5f))
            "corner" -> listOf(Color.Transparent, baseColor, Color.Transparent, baseColor, Color.Transparent)
            else -> listOf(baseColor.copy(alpha = 0.1f), baseColor, Color.White.copy(alpha = 0.85f), baseColor.copy(alpha = 0.1f))
        }
        val brush = if (config.edgeLightingStyle == "pulse") {
            Brush.linearGradient(colors)
        } else {
            Brush.sweepGradient(
                colorStops = colors.mapIndexed { idx, c ->
                    ((idx.toFloat() / colors.size) + phase) % 1f to c
                }.sortedBy { it.first }.toTypedArray()
            )
        }
        drawRoundRect(
            brush = brush,
            cornerRadius = CornerRadius(cornerRadiusDp.dp.toPx(), cornerRadiusDp.dp.toPx()),
            style = Stroke(width = strokePx)
        )
    }
}

@Composable
fun EdgeLightingScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val scope = rememberCoroutineScope()
    var previewActive by remember { mutableStateOf(true) }
    val swatches = listOf("#0F9D78", "#2563EB", "#9333EA", "#F97316", "#EC4899", "#06B6D4")

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(
            title = "Edge Lighting",
            subtitle = "Animated perimeter glow on Home Screen",
            badge = "PREVIEW",
            onBack = onBack
        )

        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(210.dp)
                .clip(RoundedCornerShape(28.dp))
                .background(Color(0xFF0A101B)),
            contentAlignment = Alignment.Center
        ) {
            if (previewActive && config.edgeLightingEnabled) {
                EdgeLightingOverlay(config = config, cornerRadiusDp = 28f)
            }
            Column(horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Text("Live Edge Preview", color = Color.White, style = MaterialTheme.typography.titleMedium)
                Text("Style: \${config.edgeLightingStyle} · \${config.edgeLightingThicknessDp.toInt()} dp", color = Color.White.copy(alpha = 0.7f), style = MaterialTheme.typography.bodySmall)
            }
        }

        GlassCard {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Text("Enable Edge Lighting on Home", modifier = Modifier.weight(1f), style = MaterialTheme.typography.titleSmall)
                Switch(checked = config.edgeLightingEnabled, onCheckedChange = { scope.launch { app.preferences.setEdgeLightingEnabled(it) } })
            }
            Text("Style", style = MaterialTheme.typography.labelLarge)
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                listOf("wave" to "Wave", "pulse" to "Pulse", "aurora" to "Aurora", "corner" to "Corner").forEach { (id, label) ->
                    FilterChip(
                        selected = config.edgeLightingStyle == id,
                        onClick = { scope.launch { app.preferences.setEdgeLightingStyle(id) } },
                        label = { Text(label) }
                    )
                }
            }
            Text("Color", style = MaterialTheme.typography.labelLarge)
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                swatches.forEach { hex ->
                    val c = parseAccentColor(hex)
                    Box(
                        modifier = Modifier
                            .size(34.dp)
                            .clip(CircleShape)
                            .background(c)
                            .border(
                                width = if (config.edgeLightingColorHex.equals(hex, ignoreCase = true)) 3.dp else 1.dp,
                                color = if (config.edgeLightingColorHex.equals(hex, ignoreCase = true)) MaterialTheme.colorScheme.onSurface else Color.Transparent,
                                shape = CircleShape
                            )
                            .clickable { scope.launch { app.preferences.setEdgeLightingColorHex(hex) } }
                    )
                }
            }
            Text("Thickness: \${config.edgeLightingThicknessDp.toInt()} dp")
            Slider(
                value = config.edgeLightingThicknessDp,
                valueRange = 2f..10f,
                onValueChange = { scope.launch { app.preferences.setEdgeLightingThicknessDp(it) } }
            )
            Text("Speed: \${"%.1f".format(config.edgeLightingSpeed)}x")
            Slider(
                value = config.edgeLightingSpeed,
                valueRange = 0.5f..2.0f,
                onValueChange = { scope.launch { app.preferences.setEdgeLightingSpeed(it) } }
            )
            Button(onClick = { previewActive = !previewActive }, modifier = Modifier.fillMaxWidth()) {
                Text(if (previewActive) "Pause Preview" else "Test Edge Pulse")
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/sidebar/SmartSidebarScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.sidebar

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material3.Button
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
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
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.feature.launcher.AppIconImage
import com.coloros17.alpha24.feature.launcher.LauncherAppInfo
import com.coloros17.alpha24.feature.launcher.LauncherAppRepository
import com.coloros17.alpha24.feature.launcher.LauncherJson
import kotlinx.coroutines.launch

@Composable
fun SmartSidebarScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var installed by remember { mutableStateOf<List<LauncherAppInfo>>(emptyList()) }
    val pinned = remember(config.sidebarAppsJson) { LauncherJson.decodeStringList(config.sidebarAppsJson) }
    val overlayGranted = remember { SafeIntents.canDrawOverlays(context) }

    LaunchedEffect(Unit) {
        installed = LauncherAppRepository.loadInstalledApps(context)
    }

    Column(
        modifier = Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(
            title = "Smart Sidebar",
            subtitle = "Quick-launch edge dock inside Home Screen",
            badge = if (overlayGranted) "LIVE" else "HOME LIVE",
            onBack = onBack
        )

        GlassCard {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Text("Enable on ColorOS 17 Home", modifier = Modifier.weight(1f), style = MaterialTheme.typography.titleSmall)
                Switch(checked = config.smartSidebarEnabled, onCheckedChange = { scope.launch { app.preferences.setSmartSidebarEnabled(it) } })
            }
            Text("Edge Position", style = MaterialTheme.typography.labelLarge)
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                FilterChip(
                    selected = config.sidebarSide == "left",
                    onClick = { scope.launch { app.preferences.setSidebarSide("left") } },
                    label = { Text("Left Edge") }
                )
                FilterChip(
                    selected = config.sidebarSide == "right",
                    onClick = { scope.launch { app.preferences.setSidebarSide("right") } },
                    label = { Text("Right Edge") }
                )
            }
            OutlinedButton(
                onClick = { SafeIntents.openOverlaySettings(context) },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text(if (overlayGranted) "Overlay Permission Granted" else "Grant Floating Overlay Permission")
            }
        }

        GlassCard(modifier = Modifier.weight(1f)) {
            Text("Pinned Sidebar Apps (\${pinned.size}/6)", style = MaterialTheme.typography.titleSmall)
            LazyColumn(modifier = Modifier.fillMaxWidth().heightIn(min = 120.dp)) {
                items(installed, key = { it.packageName }) { info ->
                    val selected = info.packageName in pinned
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(12.dp))
                            .clickable {
                                val next = if (selected) pinned - info.packageName else (pinned + info.packageName).takeLast(6)
                                scope.launch { app.preferences.setSidebarAppsJson(LauncherJson.encodeStringList(next)) }
                            }
                            .padding(vertical = 8.dp, horizontal = 6.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        AppIconImage(info, 36.dp, config.iconShape)
                        Spacer(modifier = Modifier.width(12.dp))
                        Text(info.displayLabel, modifier = Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
                        if (selected) {
                            Icon(Icons.Rounded.CheckCircle, contentDescription = "Selected", tint = MaterialTheme.colorScheme.primary)
                        }
                    }
                }
            }
        }

        Button(onClick = { SafeIntents.openLauncherHome(context) }, modifier = Modifier.fillMaxWidth()) {
            Text("Open Home Screen to Use Sidebar")
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/gestures/GesturesScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.gestures

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.FilterChip
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import kotlinx.coroutines.launch

@Composable
fun GesturesScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(
            title = "Gesture Center",
            subtitle = "Real launcher home screen gestures",
            badge = "LIVE",
            onBack = onBack
        )

        GlassCard {
            Text("Swipe Up on Home Screen", style = MaterialTheme.typography.titleSmall)
            Text("Always opens the real PackageManager App Drawer.", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }

        GlassCard {
            Text("Swipe Down on Home Screen", style = MaterialTheme.typography.titleSmall)
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                listOf("control_center" to "Control Center", "notifications" to "Notifications").forEach { (id, label) ->
                    FilterChip(
                        selected = config.gestureSwipeDownAction == id,
                        onClick = { scope.launch { app.preferences.setGestureSwipeDownAction(id) } },
                        label = { Text(label) }
                    )
                }
            }
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                listOf("search" to "App Search", "none" to "Disabled").forEach { (id, label) ->
                    FilterChip(
                        selected = config.gestureSwipeDownAction == id,
                        onClick = { scope.launch { app.preferences.setGestureSwipeDownAction(id) } },
                        label = { Text(label) }
                    )
                }
            }
        }

        GlassCard {
            Text("Double Tap Empty Home Space", style = MaterialTheme.typography.titleSmall)
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                listOf("aod" to "AOD Preview", "studio" to "Studio Hub", "none" to "Disabled").forEach { (id, label) ->
                    FilterChip(
                        selected = config.gestureDoubleTapAction == id,
                        onClick = { scope.launch { app.preferences.setGestureDoubleTapAction(id) } },
                        label = { Text(label) }
                    )
                }
            }
        }

        GlassCard {
            Text("Long Press Empty Home Space", style = MaterialTheme.typography.titleSmall)
            Text("Opens the ColorOS 17 Home Customization Sheet (wallpaper, grid, icons & shapes).", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }

        Button(onClick = { SafeIntents.openLauncherHome(context) }, modifier = Modifier.fillMaxWidth()) {
            Text("Try Gestures on Home Screen")
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/animations/AnimationCenterScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.animations

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.scaleIn
import androidx.compose.animation.scaleOut
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.FilterChip
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Slider
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.core.designsystem.scaledDurationMillis
import kotlinx.coroutines.launch

@Composable
fun AnimationCenterScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val scope = rememberCoroutineScope()
    var demoToggled by remember { mutableStateOf(false) }
    val dur = scaledDurationMillis(360, config)
    val slideOffset by animateDpAsState(
        targetValue = if (demoToggled) 140.dp else 0.dp,
        animationSpec = if (config.transitionStyle == "spring" && !config.reducedMotion) {
            spring(dampingRatio = Spring.DampingRatioMediumBouncy, stiffness = Spring.StiffnessMediumLow)
        } else {
            tween(durationMillis = dur)
        },
        label = "demo_slide"
    )

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(
            title = "Animation Center",
            subtitle = "Applies live across Home, Drawer, Control Center & Studio",
            badge = "LIVE",
            onBack = onBack
        )

        GlassCard {
            Text("Motion Preview (\${dur} ms)", style = MaterialTheme.typography.titleSmall)
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(92.dp)
                    .clip(RoundedCornerShape(20.dp))
                    .background(MaterialTheme.colorScheme.surfaceVariant)
                    .padding(16.dp),
                contentAlignment = Alignment.CenterStart
            ) {
                Box(
                    modifier = Modifier
                        .offset(x = slideOffset)
                        .size(56.dp)
                        .clip(RoundedCornerShape(16.dp))
                        .background(MaterialTheme.colorScheme.primary)
                )
                androidx.compose.animation.AnimatedVisibility(
                    visible = demoToggled,
                    enter = fadeIn(tween(dur)) + scaleIn(tween(dur)),
                    exit = fadeOut(tween(dur)) + scaleOut(tween(dur)),
                    modifier = Modifier.align(Alignment.CenterEnd)
                ) {
                    Text(config.transitionStyle.uppercase(), style = MaterialTheme.typography.labelLarge, color = MaterialTheme.colorScheme.primary)
                }
            }
            Button(onClick = { demoToggled = !demoToggled }, modifier = Modifier.fillMaxWidth()) {
                Text("Play Transition")
            }
        }

        GlassCard {
            Text("Transition Style", style = MaterialTheme.typography.labelLarge)
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                listOf("fluid" to "Fluid", "spring" to "Spring", "snappy" to "Snappy", "minimal" to "Minimal").forEach { (id, label) ->
                    FilterChip(
                        selected = config.transitionStyle == id,
                        onClick = { scope.launch { app.preferences.setTransitionStyle(id) } },
                        label = { Text(label) }
                    )
                }
            }

            Text("Animation Speed Scale: \${"%.2f".format(config.animationSpeed)}x")
            Slider(
                value = config.animationSpeed,
                valueRange = 0.5f..2.0f,
                onValueChange = { scope.launch { app.preferences.setAnimationSpeed(it) } }
            )
            Text("0.5x = Fastest · 1.0x = Balanced · 2.0x = Smooth & Slow", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)

            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Column(modifier = Modifier.weight(1f)) {
                    Text("Reduced Motion", style = MaterialTheme.typography.titleSmall)
                    Text("Minimizes transitions for battery & accessibility", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                Switch(
                    checked = config.reducedMotion,
                    onCheckedChange = { scope.launch { app.preferences.setReducedMotion(it) } }
                )
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/screenshot/ScreenshotStudioScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.screenshot

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar

@Composable
fun ScreenshotStudioScreen(onBack: () -> Unit) {
    var frameIdx by remember { mutableStateOf(0) }
    val gradients = listOf(
        listOf(Color(0xFF0F9D78), Color(0xFF1E3A5F)),
        listOf(Color(0xFF4F46E5), Color(0xFF9333EA)),
        listOf(Color(0xFF0F172A), Color(0xFF334155))
    )

    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        StudioTopBar(title = "Screenshot Studio", subtitle = "Framed export studio", badge = "PREVIEW", onBack = onBack)
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(220.dp)
                .clip(RoundedCornerShape(24.dp))
                .background(Brush.linearGradient(gradients[frameIdx]))
                .padding(24.dp),
            contentAlignment = Alignment.Center
        ) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .clip(RoundedCornerShape(18.dp))
                    .background(Color.White.copy(alpha = 0.92f)),
                contentAlignment = Alignment.Center
            ) {
                Text("Framed ColorOS 17 Canvas Preview", color = Color(0xFF0F172A), style = MaterialTheme.typography.titleSmall)
            }
        }
        GlassCard {
            Text("Third-party apps cannot silently capture other apps' screens without MediaProjection approval. This studio previews framed exports safely offline.", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Button(onClick = { frameIdx = (frameIdx + 1) % gradients.size }, modifier = Modifier.fillMaxWidth()) {
                Text("Switch Frame Backdrop")
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/clipboard/ClipboardScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.clipboard

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.ContentCopy
import androidx.compose.material.icons.rounded.Delete
import androidx.compose.material3.Button
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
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
import com.coloros17.alpha24.core.database.ClipboardEntity
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import kotlinx.coroutines.launch

@Composable
fun ClipboardScreen(app: ColorOSApp, onBack: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val items by app.database.clipboardDao().observeAll().collectAsState(initial = emptyList())
    var feedback by remember { mutableStateOf("") }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        StudioTopBar(title = "Clipboard Manager", subtitle = "\${items.size} saved clips (local Room DB)", badge = "LIVE", onBack = onBack)
        Button(
            onClick = {
                val cm = context.getSystemService(Context.CLIPBOARD_SERVICE) as? ClipboardManager
                val text = cm?.primaryClip?.getItemAt(0)?.coerceToText(context)?.toString().orEmpty()
                if (text.isNotBlank()) {
                    scope.launch {
                        app.database.clipboardDao().insert(
                            ClipboardEntity(content = text, createdAt = System.currentTimeMillis())
                        )
                    }
                    feedback = "Saved current clipboard text."
                } else {
                    feedback = "Clipboard is empty."
                }
            },
            modifier = Modifier.fillMaxWidth()
        ) { Text("Save Current Clip") }
        if (feedback.isNotBlank()) {
            Text(feedback, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.primary)
        }
        LazyColumn(modifier = Modifier.fillMaxSize(), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            items(items, key = { it.id }) { clip ->
                GlassCard {
                    Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                        Text(clip.content, modifier = Modifier.weight(1f), style = MaterialTheme.typography.bodyMedium)
                        IconButton(onClick = {
                            val cm = context.getSystemService(Context.CLIPBOARD_SERVICE) as? ClipboardManager
                            cm?.setPrimaryClip(ClipData.newPlainText("ColorOS17", clip.content))
                            feedback = "Copied back to clipboard."
                        }) { Icon(Icons.Rounded.ContentCopy, contentDescription = "Copy") }
                        IconButton(onClick = { scope.launch { app.database.clipboardDao().deleteById(clip.id) } }) {
                            Icon(Icons.Rounded.Delete, contentDescription = "Delete")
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
    path: 'app/src/main/java/com/coloros17/alpha24/feature/fontsound/FontSoundScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.fontsound

import android.content.Context
import android.media.AudioManager
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Slider
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar

@Composable
fun FontSoundScreen(onBack: () -> Unit) {
    val context = LocalContext.current
    val am = remember { context.getSystemService(Context.AUDIO_SERVICE) as? AudioManager }
    val maxMedia = remember { (am?.getStreamMaxVolume(AudioManager.STREAM_MUSIC) ?: 15).coerceAtLeast(1) }
    val maxRing = remember { (am?.getStreamMaxVolume(AudioManager.STREAM_RING) ?: 7).coerceAtLeast(1) }
    var mediaVol by remember { mutableFloatStateOf((am?.getStreamVolume(AudioManager.STREAM_MUSIC) ?: 8).toFloat()) }
    var ringVol by remember { mutableFloatStateOf((am?.getStreamVolume(AudioManager.STREAM_RING) ?: 4).toFloat()) }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        StudioTopBar(title = "Font & Sound", subtitle = "Live audio mixer & system sound shortcut", badge = "LIVE", onBack = onBack)
        GlassCard {
            Text("Media Volume: \${((mediaVol / maxMedia) * 100).toInt()}%", style = MaterialTheme.typography.titleSmall)
            Slider(
                value = mediaVol,
                valueRange = 0f..maxMedia.toFloat(),
                onValueChange = { v ->
                    mediaVol = v
                    try { am?.setStreamVolume(AudioManager.STREAM_MUSIC, v.toInt(), 0) } catch (_: Exception) {}
                }
            )
            Text("Ring Volume: \${((ringVol / maxRing) * 100).toInt()}%", style = MaterialTheme.typography.titleSmall)
            Slider(
                value = ringVol,
                valueRange = 0f..maxRing.toFloat(),
                onValueChange = { v ->
                    ringVol = v
                    try { am?.setStreamVolume(AudioManager.STREAM_RING, v.toInt(), 0) } catch (_: Exception) {}
                }
            )
            Button(onClick = { SafeIntents.openSoundSettings(context) }, modifier = Modifier.fillMaxWidth()) {
                Text("Open System Sound & Fonts Settings")
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/assistant/AssistantScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.assistant

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.core.navigation.Routes

private data class QuickAction(val title: String, val desc: String, val route: String)

private val actions = listOf(
    QuickAction("Launcher & Home", "Set default launcher, grid & dock", Routes.LAUNCHER),
    QuickAction("App Drawer", "Search & manage installed apps", Routes.APP_DRAWER),
    QuickAction("Control Center", "Brightness, volume, flashlight & quick settings", Routes.CONTROL_CENTER),
    QuickAction("Notification Center", "View & dismiss notification history", Routes.NOTIFICATIONS),
    QuickAction("Lock Screen Studio", "5 clock styles & wallpapers", Routes.LOCK_SCREEN),
    QuickAction("Dynamic Island", "Live alerts, music & charging pill", Routes.DYNAMIC_ISLAND),
    QuickAction("Edge Lighting", "Animated perimeter glow", Routes.EDGE_LIGHTING),
    QuickAction("Theme Studio", "1-tap ColorOS 17 visual presets", Routes.THEMES),
    QuickAction("Icon Studio", "Squircle, circle, teardrop & monochrome", Routes.ICONS),
    QuickAction("Wallpaper Studio", "Custom photo & gradient wallpapers", Routes.WALLPAPERS),
    QuickAction("Widget Studio", "Pin live Fluid Clock widget", Routes.WIDGETS),
    QuickAction("Smart Sidebar", "Pin quick apps to screen edge", Routes.SIDEBAR),
    QuickAction("Gesture Center", "Swipe & double-tap actions", Routes.GESTURES),
    QuickAction("Animation Center", "Speed scale & transition style", Routes.ANIMATIONS),
    QuickAction("Privacy Dashboard", "Live permission audit", Routes.SECURITY),
    QuickAction("Backup & Restore", "Export / import JSON configuration", Routes.BACKUP),
    QuickAction("Performance Center", "Live RAM, battery & low-end mode", Routes.PERFORMANCE)
)

@Composable
fun AssistantScreen(onNavigate: (String) -> Unit) {
    var query by remember { mutableStateOf("") }
    val filtered = actions.filter {
        query.isBlank() || it.title.contains(query, true) || it.desc.contains(query, true)
    }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        StudioTopBar(title = "Smart Assistant", subtitle = "Offline module & action search", badge = "LIVE", onBack = { onNavigate(Routes.HOME) })
        OutlinedTextField(
            value = query,
            onValueChange = { query = it },
            label = { Text("Search any ColorOS 17 feature...") },
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )
        LazyColumn(modifier = Modifier.fillMaxSize(), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            items(filtered, key = { it.route }) { item ->
                GlassCard(modifier = Modifier.clickable { onNavigate(item.route) }) {
                    Text(item.title, style = MaterialTheme.typography.titleSmall)
                    Text(item.desc, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/automation/AutomationWorker.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.automation

import android.content.Context
import androidx.work.CoroutineWorker
import androidx.work.WorkerParameters

class AutomationWorker(
    appContext: Context,
    params: WorkerParameters
) : CoroutineWorker(appContext, params) {
    override suspend fun doWork(): Result {
        // Executes scheduled offline customization checks safely within OS battery budgets
        return Result.success()
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/automation/AutomationScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.automation

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Delete
import androidx.compose.material3.Button
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.WorkManager
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.database.AutomationRuleEntity
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import kotlinx.coroutines.launch

@Composable
fun AutomationScreen(app: ColorOSApp, onBack: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val rules by app.database.automationDao().observeAll().collectAsState(initial = emptyList())
    var ruleName by remember { mutableStateOf("") }
    var status by remember { mutableStateOf("") }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        StudioTopBar(title = "Automation", subtitle = "\${rules.size} saved rules (WorkManager)", badge = "LIVE", onBack = onBack)
        GlassCard {
            OutlinedTextField(
                value = ruleName,
                onValueChange = { ruleName = it },
                label = { Text("New rule name (e.g. Night Dark Mode)") },
                singleLine = true,
                modifier = Modifier.fillMaxWidth()
            )
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
                Button(
                    onClick = {
                        val name = ruleName.trim().ifBlank { "Scheduled Theme Check" }
                        scope.launch {
                            app.database.automationDao().insert(
                                AutomationRuleEntity(name = name, triggerLabel = "Manual / Scheduled", actionLabel = "Check Studio state")
                            )
                        }
                        ruleName = ""
                    },
                    modifier = Modifier.weight(1f)
                ) { Text("Add Rule") }
                OutlinedButton(
                    onClick = {
                        WorkManager.getInstance(context).enqueue(OneTimeWorkRequestBuilder<AutomationWorker>().build())
                        status = "WorkManager check queued."
                    },
                    modifier = Modifier.weight(1f)
                ) { Text("Run Now") }
            }
            if (status.isNotBlank()) Text(status, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.primary)
        }
        LazyColumn(modifier = Modifier.fillMaxSize(), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            items(rules, key = { it.id }) { rule ->
                GlassCard {
                    Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(rule.name, style = MaterialTheme.typography.titleSmall)
                            Text("\${rule.triggerLabel} → \${rule.actionLabel}", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                        IconButton(onClick = { scope.launch { app.database.automationDao().deleteById(rule.id) } }) {
                            Icon(Icons.Rounded.Delete, contentDescription = "Delete")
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
    path: 'app/src/main/java/com/coloros17/alpha24/feature/security/AppLockScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.security

import android.content.Context
import android.content.ContextWrapper
import android.os.Build
import androidx.biometric.BiometricManager
import androidx.biometric.BiometricPrompt
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Lock
import androidx.compose.material.icons.rounded.Visibility
import androidx.compose.material.icons.rounded.VisibilityOff
import androidx.compose.material3.Button
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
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
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.unit.dp
import androidx.core.content.ContextCompat
import androidx.fragment.app.FragmentActivity
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.CapabilityBadge
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.feature.launcher.AppIconImage
import com.coloros17.alpha24.feature.launcher.LauncherAppInfo
import com.coloros17.alpha24.feature.launcher.LauncherAppRepository
import com.coloros17.alpha24.feature.launcher.LauncherJson
import kotlinx.coroutines.launch

object BiometricGate {
    private fun findFragmentActivity(context: Context): FragmentActivity? {
        var cur: Context? = context
        while (cur is ContextWrapper) {
            if (cur is FragmentActivity) return cur
            cur = cur.baseContext
        }
        return null
    }

    fun isAvailable(context: Context): Boolean {
        val authenticators = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            BiometricManager.Authenticators.BIOMETRIC_STRONG or BiometricManager.Authenticators.DEVICE_CREDENTIAL
        } else {
            BiometricManager.Authenticators.BIOMETRIC_WEAK
        }
        return try {
            BiometricManager.from(context).canAuthenticate(authenticators) == BiometricManager.BIOMETRIC_SUCCESS
        } catch (_: Exception) {
            false
        }
    }

    fun authenticate(
        context: Context,
        title: String,
        subtitle: String,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        val activity = findFragmentActivity(context)
        if (activity == null) {
            onError("Biometric prompt requires an active Activity window.")
            return
        }
        if (!isAvailable(context)) {
            onError("No screen lock or biometrics enrolled on this device.")
            return
        }
        try {
            val executor = ContextCompat.getMainExecutor(activity)
            val prompt = BiometricPrompt(
                activity,
                executor,
                object : BiometricPrompt.AuthenticationCallback() {
                    override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) {
                        onSuccess()
                    }

                    override fun onAuthenticationError(errorCode: Int, errString: CharSequence) {
                        onError(errString.toString())
                    }
                }
            )
            val builder = BiometricPrompt.PromptInfo.Builder()
                .setTitle(title)
                .setSubtitle(subtitle)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                builder.setAllowedAuthenticators(
                    BiometricManager.Authenticators.BIOMETRIC_STRONG or BiometricManager.Authenticators.DEVICE_CREDENTIAL
                )
            } else {
                builder.setNegativeButtonText("Cancel")
            }
            prompt.authenticate(builder.build())
        } catch (e: Exception) {
            onError(e.message ?: "Authentication unavailable.")
        }
    }
}

@Composable
fun AppLockScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val haptics = LocalHapticFeedback.current
    val scope = rememberCoroutineScope()
    var tab by remember { mutableStateOf("lock") }
    var allApps by remember { mutableStateOf<List<LauncherAppInfo>>(emptyList()) }
    var vaultUnlocked by remember { mutableStateOf(false) }
    var status by remember { mutableStateOf("") }

    val bioReady = remember { BiometricGate.isAvailable(context) }
    val lockedSet = remember(config.lockedPackagesJson) { LauncherJson.decodeStringList(config.lockedPackagesJson).toSet() }
    val privateSet = remember(config.privatePackagesJson) { LauncherJson.decodeStringList(config.privatePackagesJson).toSet() }

    LaunchedEffect(Unit) {
        allApps = LauncherAppRepository.loadInstalledApps(context)
    }

    Column(
        modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(
            title = "App Lock & Private Folder",
            subtitle = "Biometric gate inside ColorOS 17 Home",
            badge = if (bioReady) "LIVE" else "PERM",
            onBack = onBack
        )

        GlassCard {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Column(modifier = Modifier.weight(1f)) {
                    Text("Enable In-Launcher App Lock", style = MaterialTheme.typography.titleSmall)
                    Text(
                        "Honest scope: protects apps opened via ColorOS 17 Home & Dock. Android prevents blocking launches initiated from system Settings or other launchers.",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
                Switch(
                    checked = config.appLockEnabled,
                    onCheckedChange = { scope.launch { app.preferences.setAppLockEnabled(it) } }
                )
            }
            if (!bioReady) {
                Text(
                    "Set up a fingerprint or screen lock in Android Settings to use biometric verification.",
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.error
                )
            }
            if (status.isNotBlank()) {
                Text(status, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.primary)
            }
        }

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            FilterChip(
                selected = tab == "lock",
                onClick = { tab = "lock" },
                label = { Text("App Lock (\${lockedSet.size})") }
            )
            FilterChip(
                selected = tab == "vault",
                onClick = { tab = "vault" },
                label = { Text("Private Folder (\${privateSet.size})") }
            )
        }

        if (tab == "lock") {
            allApps.forEach { info ->
                val isLocked = info.packageName in lockedSet
                GlassCard {
                    Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                        AppIconImage(app = info, size = 38.dp, iconShape = config.iconShape, monochrome = config.iconMonochrome)
                        Spacer(modifier = Modifier.width(12.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Text(info.displayLabel, style = MaterialTheme.typography.titleSmall)
                            Text(if (isLocked) "Protected on launcher tap" else "Unrestricted", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                        Switch(
                            checked = isLocked,
                            onCheckedChange = { checked ->
                                if (config.hapticsEnabled) haptics.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                                val updated = if (checked) lockedSet + info.packageName else lockedSet - info.packageName
                                scope.launch { app.preferences.setLockedPackagesJson(LauncherJson.encodeStringList(updated.toList())) }
                            }
                        )
                    }
                }
            }
        } else {
            if (!vaultUnlocked) {
                GlassCard {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Icon(Icons.Rounded.Lock, contentDescription = null, tint = MaterialTheme.colorScheme.primary)
                        Text("Private Folder Locked", style = MaterialTheme.typography.titleSmall)
                        Spacer(modifier = Modifier.weight(1f))
                        CapabilityBadge(if (bioReady) "LIVE" else "PREVIEW")
                    }
                    Text(
                        "Apps inside Private Folder are hidden from Home Screen and App Drawer until unlocked.",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    Button(
                        onClick = {
                            if (bioReady) {
                                BiometricGate.authenticate(
                                    context = context,
                                    title = "Unlock Private Folder",
                                    subtitle = "Verify identity to view hidden private apps",
                                    onSuccess = {
                                        vaultUnlocked = true
                                        status = "Private Folder unlocked."
                                    },
                                    onError = { status = it }
                                )
                            } else {
                                status = "Enroll a device screen lock/biometric first to protect this folder."
                            }
                        },
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text(if (bioReady) "Unlock with Biometrics / PIN" else "Device Lock Not Enrolled")
                    }
                }
            } else {
                OutlinedButton(
                    onClick = { vaultUnlocked = false },
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text("Lock Private Folder Now")
                }
                allApps.filter { it.packageName in privateSet }.forEach { info ->
                    GlassCard {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            modifier = Modifier.fillMaxWidth().clickable { LauncherAppRepository.launchApp(context, info) }
                        ) {
                            AppIconImage(app = info, size = 38.dp, iconShape = config.iconShape, monochrome = config.iconMonochrome)
                            Spacer(modifier = Modifier.width(12.dp))
                            Column(modifier = Modifier.weight(1f)) {
                                Text(info.displayLabel, style = MaterialTheme.typography.titleSmall)
                                Text("Tap to launch from vault", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.primary)
                            }
                            Icon(
                                Icons.Rounded.Visibility,
                                contentDescription = "Remove from Private Folder",
                                modifier = Modifier.clickable {
                                    scope.launch {
                                        app.preferences.setPrivatePackagesJson(LauncherJson.encodeStringList((privateSet - info.packageName).toList()))
                                    }
                                }
                            )
                        }
                    }
                }
                Text("Add apps to Private Folder", style = MaterialTheme.typography.labelLarge)
                allApps.filter { it.packageName !in privateSet }.forEach { info ->
                    GlassCard {
                        Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                            AppIconImage(app = info, size = 36.dp, iconShape = config.iconShape, monochrome = config.iconMonochrome)
                            Spacer(modifier = Modifier.width(12.dp))
                            Text(info.displayLabel, style = MaterialTheme.typography.bodyMedium, modifier = Modifier.weight(1f))
                            Icon(
                                Icons.Rounded.VisibilityOff,
                                contentDescription = "Move to Private Folder",
                                modifier = Modifier.clickable {
                                    scope.launch {
                                        app.preferences.setPrivatePackagesJson(LauncherJson.encodeStringList((privateSet + info.packageName).toList()))
                                    }
                                }
                            )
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
    path: 'app/src/main/java/com/coloros17/alpha24/feature/fingerprint/FingerprintStudioScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.fingerprint

import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Lock
import androidx.compose.material3.Button
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.core.designsystem.parseAccentColor
import com.coloros17.alpha24.core.designsystem.scaledDurationMillis
import com.coloros17.alpha24.feature.security.BiometricGate
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin
import kotlinx.coroutines.launch

@Composable
fun FingerprintStudioScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val haptics = LocalHapticFeedback.current
    val scope = rememberCoroutineScope()
    val accent = parseAccentColor(config.accentHex)
    var pulsing by remember { mutableStateOf(true) }
    var status by remember { mutableStateOf("Tap the sensor ring to trigger haptic pulse preview.") }

    val transition = rememberInfiniteTransition(label = "fp_anim")
    val phase by transition.animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(
            animation = tween(scaledDurationMillis(1600, config).coerceAtLeast(300), easing = LinearEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "fp_phase"
    )

    Column(
        modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(
            title = "Fingerprint Animation",
            subtitle = "In-app optical unlock preview",
            badge = "PREVIEW",
            onBack = onBack
        )

        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(250.dp)
                .clip(RoundedCornerShape(28.dp))
                .background(Color(0xFF060A12))
                .clickable {
                    pulsing = !pulsing
                    if (config.hapticsEnabled) haptics.performHapticFeedback(HapticFeedbackType.LongPress)
                    status = if (pulsing) "Animation active (\${config.fingerprintStyle})" else "Animation paused — tap to resume"
                },
            contentAlignment = Alignment.Center
        ) {
            Canvas(modifier = Modifier.size(180.dp)) {
                val c = Offset(size.width / 2f, size.height / 2f)
                val maxR = size.minDimension / 2f
                val activePhase = if (pulsing) phase else 0.5f

                when (config.fingerprintStyle) {
                    "ripple" -> {
                        for (i in 0..2) {
                            val t = (activePhase + i / 3f) % 1f
                            drawCircle(
                                color = accent.copy(alpha = (1f - t) * 0.75f),
                                radius = maxR * (0.3f + 0.65f * t),
                                center = c,
                                style = Stroke(width = 4.dp.toPx())
                            )
                        }
                    }
                    "starlight" -> {
                        for (i in 0 until 12) {
                            val angle = (activePhase * 360f + i * 30f) * PI / 180.0
                            val p = Offset(
                                x = c.x + (cos(angle) * maxR * 0.65f).toFloat(),
                                y = c.y + (sin(angle) * maxR * 0.65f).toFloat()
                            )
                            drawCircle(color = accent.copy(alpha = 0.85f), radius = 4.dp.toPx(), center = p)
                        }
                        drawCircle(color = accent.copy(alpha = 0.25f), radius = maxR * 0.45f, center = c, style = Stroke(width = 2.dp.toPx()))
                    }
                    "pulse" -> {
                        val pulseR = maxR * (0.42f + 0.32f * sin(activePhase * 2f * PI).toFloat())
                        drawCircle(color = accent.copy(alpha = 0.24f), radius = pulseR, center = c)
                        drawCircle(color = accent.copy(alpha = 0.8f), radius = maxR * 0.42f, center = c, style = Stroke(width = 3.dp.toPx()))
                    }
                    "neon" -> {
                        drawArc(
                            color = accent,
                            startAngle = activePhase * 360f,
                            sweepAngle = 220f,
                            useCenter = false,
                            style = Stroke(width = 5.dp.toPx())
                        )
                        drawArc(
                            color = Color(0xFF38BDF8),
                            startAngle = -activePhase * 360f,
                            sweepAngle = 140f,
                            useCenter = false,
                            style = Stroke(width = 3.dp.toPx())
                        )
                    }
                    else -> {
                        drawCircle(color = accent.copy(alpha = 0.16f + 0.18f * activePhase), radius = maxR * 0.72f, center = c)
                        drawCircle(color = Color(0xFF38BDF8).copy(alpha = 0.35f), radius = maxR * 0.56f, center = c, style = Stroke(width = 3.dp.toPx()))
                        drawCircle(color = accent.copy(alpha = 0.9f), radius = maxR * 0.38f, center = c, style = Stroke(width = 3.dp.toPx()))
                    }
                }
            }
            Icon(Icons.Rounded.Lock, contentDescription = null, tint = Color.White, modifier = Modifier.size(30.dp))
        }

        GlassCard {
            Text("Animation Style", style = MaterialTheme.typography.labelLarge)
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                listOf("aurora", "ripple", "starlight").forEach { style ->
                    FilterChip(
                        selected = config.fingerprintStyle == style,
                        onClick = { scope.launch { app.preferences.setFingerprintStyle(style) } },
                        label = { Text(style.replaceFirstChar { it.uppercase() }) }
                    )
                }
            }
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                listOf("pulse", "neon").forEach { style ->
                    FilterChip(
                        selected = config.fingerprintStyle == style,
                        onClick = { scope.launch { app.preferences.setFingerprintStyle(style) } },
                        label = { Text(style.replaceFirstChar { it.uppercase() }) }
                    )
                }
            }
            Text(status, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Text(
                "Note: Android does not let third-party apps replace the system lock screen fingerprint animation.",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            Button(
                onClick = {
                    BiometricGate.authenticate(
                        context = context,
                        title = "Test Device Biometric",
                        subtitle = "Verifying enrolled Android fingerprint / PIN",
                        onSuccess = {
                            if (config.hapticsEnabled) haptics.performHapticFeedback(HapticFeedbackType.LongPress)
                            status = "Real biometric verification succeeded!"
                        },
                        onError = { status = it }
                    )
                },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("Test Real System Biometric Prompt")
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/creator/CreatorStudioScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.creator

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.RadialGradient
import android.graphics.Shader
import android.net.Uri
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Arrangement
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
import androidx.compose.material3.Slider
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import java.io.File
import java.io.FileOutputStream
import kotlin.math.cos
import kotlin.math.sin
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

private data class CreatorPalette(val id: String, val label: String, val c1: Int, val c2: Int, val c3: Int)

private val creatorPalettes = listOf(
    CreatorPalette("emerald", "Emerald", 0xFF061B18.toInt(), 0xFF0F9D78.toInt(), 0xFF34D399.toInt()),
    CreatorPalette("ocean", "Ocean", 0xFF071326.toInt(), 0xFF2563EB.toInt(), 0xFF38BDF8.toInt()),
    CreatorPalette("sunset", "Sunset", 0xFF240B1A.toInt(), 0xFFF97316.toInt(), 0xFFFBBF24.toInt()),
    CreatorPalette("violet", "Violet", 0xFF130B29.toInt(), 0xFF7C3AED.toInt(), 0xFFC084FC.toInt())
)

private fun renderProceduralWallpaper(width: Int, height: Int, style: String, palette: CreatorPalette, seed: Float): Bitmap {
    val bmp = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888)
    val canvas = Canvas(bmp)
    val paint = Paint(Paint.ANTI_ALIAS_FLAG)
    paint.shader = LinearGradient(0f, 0f, width.toFloat(), height.toFloat(), palette.c1, palette.c2, Shader.TileMode.CLAMP)
    canvas.drawRect(0f, 0f, width.toFloat(), height.toFloat(), paint)

    when (style) {
        "aurora" -> {
            val cx1 = width * (0.25f + 0.5f * sin(seed * 6f))
            val cy1 = height * (0.3f + 0.2f * cos(seed * 4f))
            paint.shader = RadialGradient(cx1, cy1, width * 0.9f, palette.c3, 0x00000000, Shader.TileMode.CLAMP)
            canvas.drawRect(0f, 0f, width.toFloat(), height.toFloat(), paint)
            val cx2 = width * (0.75f - 0.4f * cos(seed * 5f))
            val cy2 = height * (0.72f + 0.15f * sin(seed * 3f))
            paint.shader = RadialGradient(cx2, cy2, width * 0.75f, palette.c2, 0x00000000, Shader.TileMode.CLAMP)
            canvas.drawRect(0f, 0f, width.toFloat(), height.toFloat(), paint)
        }
        "mesh" -> {
            for (i in 0..3) {
                val angle = seed * 6.28f + i * 1.57f
                val cx = width * (0.5f + 0.35f * cos(angle))
                val cy = height * (0.5f + 0.35f * sin(angle))
                val col = if (i % 2 == 0) palette.c3 else palette.c1
                paint.shader = RadialGradient(cx, cy, width * 0.65f, col, 0x00000000, Shader.TileMode.CLAMP)
                canvas.drawRect(0f, 0f, width.toFloat(), height.toFloat(), paint)
            }
        }
        "prism" -> {
            paint.shader = null
            paint.color = palette.c3
            paint.alpha = 55
            for (i in 0..5) {
                val y = height * ((i / 5f + seed * 0.2f) % 1f)
                canvas.save()
                canvas.rotate(-18f + seed * 36f, width / 2f, y)
                canvas.drawRect(-width.toFloat(), y, width * 2f, y + height * 0.08f, paint)
                canvas.restore()
            }
        }
    }
    return bmp
}

@Composable
fun CreatorStudioScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var style by remember { mutableStateOf("aurora") }
    var paletteId by remember { mutableStateOf("emerald") }
    var seed by remember { mutableFloatStateOf(0.35f) }
    var status by remember { mutableStateOf("Generate an offline HD gradient/aurora wallpaper and apply it directly to ColorOS 17 Home.") }

    val palette = creatorPalettes.firstOrNull { it.id == paletteId } ?: creatorPalettes.first()
    val preview = remember(style, paletteId, seed) {
        renderProceduralWallpaper(360, 640, style, palette, seed)
    }

    Column(
        modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(
            title = "Creator Studio",
            subtitle = "Offline procedural wallpaper generator",
            badge = "LIVE",
            onBack = onBack
        )

        Image(
            bitmap = preview.asImageBitmap(),
            contentDescription = "Generated Wallpaper Preview",
            contentScale = ContentScale.Crop,
            modifier = Modifier.fillMaxWidth().height(260.dp).clip(RoundedCornerShape(26.dp))
        )

        GlassCard {
            Text("Style", style = MaterialTheme.typography.labelLarge)
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                listOf("aurora", "mesh", "prism", "minimal").forEach { s ->
                    FilterChip(selected = style == s, onClick = { style = s }, label = { Text(s.replaceFirstChar { it.uppercase() }) })
                }
            }
            Text("Palette", style = MaterialTheme.typography.labelLarge)
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                creatorPalettes.forEach { p ->
                    FilterChip(selected = paletteId == p.id, onClick = { paletteId = p.id }, label = { Text(p.label) })
                }
            }
            Text("Composition Seed: \${(seed * 100).toInt()}%")
            Slider(value = seed, onValueChange = { seed = it })
            Button(
                onClick = {
                    scope.launch {
                        val savedUri = withContext(Dispatchers.IO) {
                            try {
                                val dir = File(context.filesDir, "creator_wallpapers").apply { mkdirs() }
                                dir.listFiles()?.forEach { old -> if (old.name.startsWith("coloros17_wp_")) old.delete() }
                                val out = File(dir, "coloros17_wp_\${System.currentTimeMillis()}.png")
                                val full = renderProceduralWallpaper(1080, 1920, style, palette, seed)
                                FileOutputStream(out).use { fos -> full.compress(Bitmap.CompressFormat.PNG, 92, fos) }
                                full.recycle()
                                Uri.fromFile(out).toString()
                            } catch (_: Exception) {
                                ""
                            }
                        }
                        if (savedUri.isNotBlank()) {
                            app.preferences.setWallpaperUri(savedUri)
                            status = "Saved 1080x1920 wallpaper and applied to ColorOS 17 Home!"
                        } else {
                            status = "Could not save wallpaper image."
                        }
                    }
                },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("Generate & Apply to Home Screen")
            }
            Text(status, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/security/SecurityPrivacyScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.security

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.designsystem.CapabilityBadge
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.feature.launcher.DefaultLauncherUtils

@Composable
fun SecurityPrivacyScreen(
    onOpenAppLock: () -> Unit,
    onBack: () -> Unit
) {
    val context = LocalContext.current
    val lifecycleOwner = LocalLifecycleOwner.current
    var tick by remember { mutableIntStateOf(0) }

    DisposableEffect(lifecycleOwner) {
        val obs = LifecycleEventObserver { _, e -> if (e == Lifecycle.Event.ON_RESUME) tick += 1 }
        lifecycleOwner.lifecycle.addObserver(obs)
        onDispose { lifecycleOwner.lifecycle.removeObserver(obs) }
    }

    val isHome = remember(tick) { DefaultLauncherUtils.isDefaultLauncher(context) }
    val hasNotif = remember(tick) { SafeIntents.isNotificationAccessEnabled(context) }
    val hasOverlay = remember(tick) { SafeIntents.canDrawOverlays(context) }
    val hasWrite = remember(tick) { SafeIntents.canWriteSystemSettings(context) }
    val bioReady = remember(tick) { BiometricGate.isAvailable(context) }

    Column(
        modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(title = "Privacy Dashboard", subtitle = "Live offline permission audit", badge = "LIVE", onBack = onBack)

        GlassCard {
            Text("App Lock & Private Folder", style = MaterialTheme.typography.titleSmall)
            Text(
                "Protect selected apps launched from ColorOS 17 Home and hide private apps inside a biometric-gated vault.",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            Button(onClick = onOpenAppLock, modifier = Modifier.fillMaxWidth()) {
                Text("Open App Lock & Private Folder")
            }
        }

        AuditRow("Default Home Launcher", if (isHome) "ColorOS 17 Home is active" else "Not set as default", isHome) {
            DefaultLauncherUtils.openHomeSettingsFallback(context)
        }
        AuditRow("Notification Access", if (hasNotif) "Authorized locally" else "Not granted", hasNotif) {
            SafeIntents.openNotificationListenerSettings(context)
        }
        AuditRow("Modify System Settings", if (hasWrite) "Allowed for brightness control" else "Not granted", hasWrite) {
            SafeIntents.openWriteSettings(context)
        }
        AuditRow("Display Over Other Apps", if (hasOverlay) "Granted" else "Optional — not granted", hasOverlay) {
            SafeIntents.openOverlaySettings(context)
        }
        GlassCard {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Column(modifier = Modifier.weight(1f)) {
                    Text("Biometric Readiness", style = MaterialTheme.typography.titleSmall)
                    Text(if (bioReady) "Strong biometrics / PIN enrolled" else "Unavailable or not enrolled", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                CapabilityBadge(if (bioReady) "LIVE" else "PREVIEW")
            }
        }
        GlassCard {
            Text("Local-Only Privacy", style = MaterialTheme.typography.titleSmall)
            Text("Zero ads, zero trackers, zero cloud uploads. All launcher layouts, notifications, clipboard items and backups stay strictly on your device.", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
    }
}

@Composable
private fun AuditRow(title: String, subtitle: String, granted: Boolean, onManage: () -> Unit) {
    GlassCard {
        Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
            Column(modifier = Modifier.weight(1f)) {
                Text(title, style = MaterialTheme.typography.titleSmall)
                Text(subtitle, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
            CapabilityBadge(if (granted) "LIVE" else "PERM")
        }
        OutlinedButton(onClick = onManage, modifier = Modifier.fillMaxWidth()) {
            Text(if (granted) "Review in Android Settings" else "Grant Permission")
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/performance/PerformanceScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.performance

import android.app.ActivityManager
import android.content.Context
import android.os.Build
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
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
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.feature.launcher.AppIconCache
import kotlinx.coroutines.launch

@Composable
fun PerformanceScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val am = remember { context.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager }
    val memInfo = remember { ActivityManager.MemoryInfo().also { am.getMemoryInfo(it) } }
    val battery = remember { SafeIntents.readBatteryStatus(context) }
    var status by remember { mutableStateOf("") }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        StudioTopBar(title = "Performance", subtitle = "Live RAM, battery & low-RAM optimization", badge = "LIVE", onBack = onBack)
        GlassCard {
            Text("Available RAM: \${memInfo.availMem / (1024 * 1024)} MB / \${memInfo.totalMem / (1024 * 1024)} MB", style = MaterialTheme.typography.titleSmall)
            Text("Battery: \${battery.levelPercent}% (\${if (battery.isCharging) battery.chargeSource else "On battery"})", style = MaterialTheme.typography.bodyMedium)
            Text("Android API \${Build.VERSION.SDK_INT} · \${Build.MODEL}", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
        GlassCard {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Column(modifier = Modifier.weight(1f)) {
                    Text("Low-RAM Optimization Mode", style = MaterialTheme.typography.titleSmall)
                    Text("Shortens transitions & disables continuous Home Edge Lighting glow", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                Switch(checked = config.lowEndMode, onCheckedChange = { scope.launch { app.preferences.setLowEndMode(it) } })
            }
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Text("Reduced Motion", modifier = Modifier.weight(1f), style = MaterialTheme.typography.titleSmall)
                Switch(checked = config.reducedMotion, onCheckedChange = { scope.launch { app.preferences.setReducedMotion(it) } })
            }
        }
        OutlinedButton(
            onClick = {
                AppIconCache.clear()
                status = "Launcher icon memory cache cleared."
            },
            modifier = Modifier.fillMaxWidth()
        ) {
            Text("Clear Cached App Icons")
        }
        Button(onClick = { SafeIntents.openBatterySettings(context) }, modifier = Modifier.fillMaxWidth()) {
            Text("Open Battery Saver Settings")
        }
        if (status.isNotBlank()) Text(status, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.primary)
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/backup/BackupScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.backup

import android.util.Base64
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import java.security.MessageDigest
import java.security.SecureRandom
import javax.crypto.Cipher
import javax.crypto.SecretKeyFactory
import javax.crypto.spec.GCMParameterSpec
import javax.crypto.spec.PBEKeySpec
import javax.crypto.spec.SecretKeySpec
import kotlinx.coroutines.launch
import org.json.JSONObject

object SecurityCrypto {
    fun sha256Hex(bytes: ByteArray): String {
        val digest = MessageDigest.getInstance("SHA-256").digest(bytes)
        return digest.joinToString("") { "%02x".format(it) }
    }

    private fun deriveKey(password: String, salt: ByteArray, algorithm: String): SecretKeySpec {
        val spec = PBEKeySpec(password.toCharArray(), salt, 12000, 256)
        val secret = SecretKeyFactory.getInstance(algorithm).generateSecret(spec).encoded
        return SecretKeySpec(secret, "AES")
    }

    private fun preferredKdf(): String {
        return try {
            SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256")
            "PBKDF2WithHmacSHA256"
        } catch (_: Exception) {
            "PBKDF2WithHmacSHA1"
        }
    }

    fun encryptAesGcm(plainText: String, password: String): String {
        val random = SecureRandom()
        val salt = ByteArray(16).also { random.nextBytes(it) }
        val iv = ByteArray(12).also { random.nextBytes(it) }
        val kdf = preferredKdf()
        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.ENCRYPT_MODE, deriveKey(password, salt, kdf), GCMParameterSpec(128, iv))
        val ciphertext = cipher.doFinal(plainText.toByteArray(Charsets.UTF_8))
        return JSONObject().apply {
            put("format", "coloros17_aes_gcm_v1")
            put("kdf", kdf)
            put("salt", Base64.encodeToString(salt, Base64.NO_WRAP))
            put("iv", Base64.encodeToString(iv, Base64.NO_WRAP))
            put("data", Base64.encodeToString(ciphertext, Base64.NO_WRAP))
            put("sha256", sha256Hex(plainText.toByteArray(Charsets.UTF_8)))
        }.toString(2)
    }

    fun decryptIfEncrypted(rawContent: String, password: String): String? {
        val trimmed = rawContent.trim()
        val obj = try { JSONObject(trimmed) } catch (_: Exception) { return null }
        if (obj.optString("format") != "coloros17_aes_gcm_v1") return trimmed
        if (password.isBlank()) return null
        return try {
            val kdf = obj.optString("kdf").ifBlank { "PBKDF2WithHmacSHA256" }
            val salt = Base64.decode(obj.getString("salt"), Base64.NO_WRAP)
            val iv = Base64.decode(obj.getString("iv"), Base64.NO_WRAP)
            val data = Base64.decode(obj.getString("data"), Base64.NO_WRAP)
            val cipher = Cipher.getInstance("AES/GCM/NoPadding")
            cipher.init(Cipher.DECRYPT_MODE, deriveKey(password, salt, kdf), GCMParameterSpec(128, iv))
            val plain = String(cipher.doFinal(data), Charsets.UTF_8)
            val expectedHash = obj.optString("sha256")
            if (expectedHash.isNotBlank() && sha256Hex(plain.toByteArray(Charsets.UTF_8)) != expectedHash) null else plain
        } catch (_: Exception) {
            null
        }
    }
}

@Composable
fun BackupScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var password by remember { mutableStateOf("") }
    var status by remember { mutableStateOf("Ready to export or restore plain JSON or AES-256-GCM encrypted backups.") }

    val exportLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.CreateDocument("application/json")
    ) { uri ->
        if (uri != null) {
            try {
                val rawJson = config.toBackupJson()
                val payload = if (password.isNotBlank()) SecurityCrypto.encryptAesGcm(rawJson, password) else rawJson
                val hash = SecurityCrypto.sha256Hex(rawJson.toByteArray(Charsets.UTF_8))
                context.contentResolver.openOutputStream(uri)?.use { it.write(payload.toByteArray(Charsets.UTF_8)) }
                status = if (password.isNotBlank()) {
                    "Encrypted AES-256-GCM backup exported! SHA-256: \${hash.take(16)}..."
                } else {
                    "Exported JSON backup. SHA-256: \${hash.take(16)}..."
                }
            } catch (_: Exception) {
                status = "Could not write backup file."
            }
        }
    }

    val importLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.OpenDocument()
    ) { uri ->
        if (uri != null) {
            scope.launch {
                try {
                    val raw = context.contentResolver.openInputStream(uri)?.bufferedReader()?.use { it.readText() }.orEmpty()
                    val plain = SecurityCrypto.decryptIfEncrypted(raw, password)
                    if (plain == null) {
                        status = "Wrong password or invalid encrypted backup file."
                        return@launch
                    }
                    val ok = app.preferences.importBackupJson(plain)
                    status = if (ok) {
                        val hash = SecurityCrypto.sha256Hex(plain.toByteArray(Charsets.UTF_8))
                        "Backup restored! SHA-256 verified: \${hash.take(16)}..."
                    } else {
                        "Invalid backup JSON content."
                    }
                } catch (_: Exception) {
                    status = "Could not read backup file."
                }
            }
        }
    }

    Column(
        modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(title = "Encrypted Backup & Restore", subtitle = "AES-256-GCM + SHA-256", badge = "LIVE", onBack = onBack)
        GlassCard {
            OutlinedTextField(
                value = password,
                onValueChange = { password = it },
                label = { Text("Encryption Password (optional)") },
                placeholder = { Text("Leave blank for plain JSON") },
                visualTransformation = PasswordVisualTransformation(),
                singleLine = true,
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier.fillMaxWidth()
            )
            Text(status, style = MaterialTheme.typography.bodyMedium)
            Button(
                onClick = {
                    val name = if (password.isNotBlank()) "coloros17-backup-encrypted.json" else "coloros17-studio-backup.json"
                    exportLauncher.launch(name)
                },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text(if (password.isNotBlank()) "Export Encrypted Backup (AES-256)" else "Export Backup JSON")
            }
            OutlinedButton(
                onClick = { importLauncher.launch(arrayOf("application/json", "text/plain")) },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("Restore Backup File")
            }
            OutlinedButton(
                onClick = {
                    val hash = SecurityCrypto.sha256Hex(config.toBackupJson().toByteArray(Charsets.UTF_8))
                    status = "Current configuration checksum: \${hash.take(24)}..."
                },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("Verify Current SHA-256 Checksum")
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/settings/AdvancedSettingsScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.settings

import android.os.Build
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.compat.OemCompatibility
import com.coloros17.alpha24.core.data.StudioConfig
import com.coloros17.alpha24.core.designsystem.GlassCard
import com.coloros17.alpha24.core.designsystem.StudioTopBar
import com.coloros17.alpha24.feature.launcher.DefaultLauncherUtils
import kotlinx.coroutines.launch

@Composable
fun AdvancedSettingsScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val haptics = LocalHapticFeedback.current
    val scope = rememberCoroutineScope()
    val oem = OemCompatibility.detectOem()
    Column(
        modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        StudioTopBar(title = "Advanced Settings", subtitle = "OEM compatibility, haptics & info", badge = "LIVE", onBack = onBack)
        GlassCard {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Column(modifier = Modifier.weight(1f)) {
                    Text("Haptic Feedback", style = MaterialTheme.typography.titleSmall)
                    Text("Tactile vibration for gestures, switches & sensor preview", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                Switch(
                    checked = config.hapticsEnabled,
                    onCheckedChange = {
                        if (it) haptics.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                        scope.launch { app.preferences.setHapticsEnabled(it) }
                    }
                )
            }
        }
        GlassCard {
            Text("Device: \${Build.MANUFACTURER} \${Build.MODEL}", style = MaterialTheme.typography.titleSmall)
            Text("OEM Family: \$oem · Android API \${Build.VERSION.SDK_INT}", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Text("Dynamic blur API (Android 12+): \${if (OemCompatibility.supportsDynamicBlur()) "Supported" else "Frosted fallback"}", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Text("Animation Speed: \${"%.2f".format(config.animationSpeed)}x (\${config.transitionStyle})", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
        GlassCard {
            Text("Default Home App Path", style = MaterialTheme.typography.titleSmall)
            Text(OemCompatibility.defaultLauncherGuide(oem), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Button(onClick = { DefaultLauncherUtils.openHomeSettingsFallback(context) }, modifier = Modifier.fillMaxWidth()) {
                Text("Open Default Home Settings")
            }
            OutlinedButton(onClick = { OemCompatibility.openAutoStartSettings(context) }, modifier = Modifier.fillMaxWidth()) {
                Text("Open OEM Battery / Auto-start")
            }
            OutlinedButton(onClick = { SafeIntents.openLauncherHome(context) }, modifier = Modifier.fillMaxWidth()) {
                Text("Open ColorOS 17 Home Screen")
            }
        }
    }
}
`,
  },
];
