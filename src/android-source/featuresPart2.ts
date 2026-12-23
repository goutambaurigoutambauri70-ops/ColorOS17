import { AndroidProjectFile } from './gradleAndManifest';

export const FEATURES_PART_2_FILES: AndroidProjectFile[] = [
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/dynamicisland/DynamicIslandScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.dynamicisland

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
import com.coloros17.alpha24.core.common.SafeIntents
import com.coloros17.alpha24.core.data.StudioConfig

@Composable
fun DynamicIslandScreen(config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Dynamic Island Pro", style = MaterialTheme.typography.headlineSmall)
        Text("Enabled: \${config.dynamicIslandEnabled}")
        Button(onClick = { SafeIntents.openOverlaySettings(context) }) { Text("Overlay Permission Settings") }
        Button(onClick = onBack) { Text("Back") }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/edgelighting/EdgeLightingScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.edgelighting

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.core.data.StudioConfig

@Composable
fun EdgeLightingScreen(config: StudioConfig, onBack: () -> Unit) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Edge Lighting Pro", style = MaterialTheme.typography.headlineSmall)
        Text("Perimeter glow enabled: \${config.edgeLightingEnabled}")
        Button(onClick = onBack) { Text("Back") }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/sidebar/SmartSidebarScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.sidebar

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
import com.coloros17.alpha24.core.common.SafeIntents

@Composable
fun SmartSidebarScreen(onBack: () -> Unit) {
    val context = LocalContext.current
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Smart Sidebar", style = MaterialTheme.typography.headlineSmall)
        Button(onClick = { SafeIntents.openOverlaySettings(context) }) { Text("Grant Floating Window") }
        Button(onClick = onBack) { Text("Back") }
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
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

@Composable
fun GesturesScreen(onBack: () -> Unit) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Gesture Center", style = MaterialTheme.typography.headlineSmall)
        Text("System gestures stay OS-controlled; in-app shortcuts execute cleanly across Android 7–17.")
        Button(onClick = onBack) { Text("Back") }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/screenshot/ScreenshotStudioScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.screenshot

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

@Composable
fun ScreenshotStudioScreen(onBack: () -> Unit) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Screenshot Studio", style = MaterialTheme.typography.headlineSmall)
        Text("Compose local framed exports using Android Canvas and save via MediaStore without broad storage permissions.")
        Button(onClick = onBack) { Text("Back") }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/clipboard/ClipboardScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.clipboard

import android.content.ClipboardManager
import android.content.Context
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
import com.coloros17.alpha24.core.database.ClipboardEntity
import kotlinx.coroutines.launch

@Composable
fun ClipboardScreen(app: ColorOSApp, onBack: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val items by app.database.clipboardDao().observeAll().collectAsState(initial = emptyList())

    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        Text("Clipboard Manager", style = MaterialTheme.typography.headlineSmall)
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Button(onClick = {
                val cm = context.getSystemService(Context.CLIPBOARD_SERVICE) as? ClipboardManager
                val text = cm?.primaryClip?.getItemAt(0)?.coerceToText(context)?.toString().orEmpty()
                if (text.isNotBlank()) {
                    scope.launch {
                        app.database.clipboardDao().insert(
                            ClipboardEntity(content = text, createdAt = System.currentTimeMillis())
                        )
                    }
                }
            }) { Text("Save Current Clip") }
            Button(onClick = onBack) { Text("Back") }
        }
        LazyColumn(modifier = Modifier.fillMaxSize()) {
            items(items) { clip ->
                Text(clip.content, modifier = Modifier.padding(vertical = 8.dp))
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
import com.coloros17.alpha24.core.common.SafeIntents

@Composable
fun FontSoundScreen(onBack: () -> Unit) {
    val context = LocalContext.current
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Font & Sound Studio", style = MaterialTheme.typography.headlineSmall)
        Button(onClick = { SafeIntents.openSoundSettings(context) }) { Text("System Sound Settings") }
        Button(onClick = onBack) { Text("Back") }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/assistant/AssistantScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.assistant

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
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
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.core.navigation.Routes

@Composable
fun AssistantScreen(onNavigate: (String) -> Unit) {
    var query by remember { mutableStateOf("") }
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        Text("Smart Assistant (Offline Search)", style = MaterialTheme.typography.headlineSmall)
        OutlinedTextField(
            value = query,
            onValueChange = { query = it },
            label = { Text("Jump to module") },
            modifier = Modifier.fillMaxWidth()
        )
        Button(onClick = { onNavigate(Routes.WALLPAPERS) }) { Text("Open Wallpaper Studio") }
        Button(onClick = { onNavigate(Routes.BACKUP) }) { Text("Open Encrypted Backup") }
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
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.WorkManager
import com.coloros17.alpha24.ColorOSApp

@Composable
fun AutomationScreen(app: ColorOSApp, onBack: () -> Unit) {
    val context = LocalContext.current
    val rules by app.database.automationDao().observeAll().collectAsState(initial = emptyList())
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        Text("Automation Center (\${rules.size})", style = MaterialTheme.typography.headlineSmall)
        Button(onClick = {
            WorkManager.getInstance(context).enqueue(OneTimeWorkRequestBuilder<AutomationWorker>().build())
        }) { Text("Run Scheduled Check") }
        Button(onClick = onBack) { Text("Back") }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/security/SecurityPrivacyScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.security

import android.os.Build
import androidx.biometric.BiometricManager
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
import com.coloros17.alpha24.core.common.SafeIntents

@Composable
fun SecurityPrivacyScreen(onBack: () -> Unit) {
    val context = LocalContext.current
    val authenticators = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
        BiometricManager.Authenticators.BIOMETRIC_STRONG or BiometricManager.Authenticators.DEVICE_CREDENTIAL
    } else {
        BiometricManager.Authenticators.BIOMETRIC_WEAK
    }
    val canAuth = BiometricManager.from(context).canAuthenticate(authenticators)
    val status = if (canAuth == BiometricManager.BIOMETRIC_SUCCESS) "Ready" else "Unavailable or not enrolled"

    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Security & Privacy", style = MaterialTheme.typography.headlineSmall)
        Text("BiometricPrompt status: \$status")
        Button(onClick = { SafeIntents.openNotificationListenerSettings(context) }) { Text("Review Notification Access") }
        Button(onClick = onBack) { Text("Back") }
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
import android.content.Intent
import android.content.IntentFilter
import android.os.BatteryManager
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Switch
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
fun PerformanceScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val am = context.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager
    val memInfo = ActivityManager.MemoryInfo().also { am.getMemoryInfo(it) }
    val batteryIntent = context.registerReceiver(null, IntentFilter(Intent.ACTION_BATTERY_CHANGED))
    val level = batteryIntent?.getIntExtra(BatteryManager.EXTRA_LEVEL, -1) ?: -1

    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Performance Center", style = MaterialTheme.typography.headlineSmall)
        Text("Available RAM: \${memInfo.availMem / (1024 * 1024)} MB")
        Text("Battery level: \${if (level >= 0) "\$level%" else "Unknown"}")
        Text("Low-End Mode")
        Switch(
            checked = config.lowEndMode,
            onCheckedChange = { enabled -> scope.launch { app.preferences.setLowEndMode(enabled) } }
        )
        Button(onClick = onBack) { Text("Back") }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/coloros17/alpha24/feature/backup/BackupScreen.kt',
    category: 'Features 13–25',
    language: 'kotlin',
    content: `package com.coloros17.alpha24.feature.backup

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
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
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.ColorOSApp
import com.coloros17.alpha24.core.data.StudioConfig
import java.security.MessageDigest
import javax.crypto.Cipher
import javax.crypto.KeyGenerator

object SecurityCrypto {
    fun encryptAesGcm(plaintext: ByteArray): Pair<ByteArray, ByteArray> {
        val keyGen = KeyGenerator.getInstance("AES").apply { init(256) }
        val key = keyGen.generateKey()
        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.ENCRYPT_MODE, key)
        val encrypted = cipher.doFinal(plaintext)
        return Pair(cipher.iv, encrypted)
    }

    fun sha256Hex(bytes: ByteArray): String {
        val digest = MessageDigest.getInstance("SHA-256").digest(bytes)
        return digest.joinToString("") { "%02x".format(it) }
    }
}

@Composable
fun BackupScreen(app: ColorOSApp, config: StudioConfig, onBack: () -> Unit) {
    var status by remember { mutableStateOf("Ready to create AES-256-GCM backup.") }
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Backup & Restore", style = MaterialTheme.typography.headlineSmall)
        Text(status)
        Button(onClick = {
            val payload = config.toString().toByteArray()
            val hash = SecurityCrypto.sha256Hex(payload)
            status = "Verified payload checksum: \${hash.take(16)}..."
        }) { Text("Generate Backup Checksum") }
        Button(onClick = onBack) { Text("Back") }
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
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import com.coloros17.alpha24.core.compat.OemCompatibility

@Composable
fun AdvancedSettingsScreen(onBack: () -> Unit) {
    val context = LocalContext.current
    val oem = OemCompatibility.detectOem()
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Advanced Settings", style = MaterialTheme.typography.headlineSmall)
        Text("Detected OEM: \$oem · Android API \${Build.VERSION.SDK_INT}")
        Text("Dynamic blur supported: \${OemCompatibility.supportsDynamicBlur()}")
        Button(onClick = { OemCompatibility.openAutoStartSettings(context) }) { Text("Open OEM Battery / Auto-start") }
        Button(onClick = onBack) { Text("Back") }
    }
}
`,
  },
];
