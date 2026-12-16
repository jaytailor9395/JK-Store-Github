package com.jkstore.app

import android.Manifest
import android.annotation.SuppressLint
import android.app.Dialog
import android.app.DownloadManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.Color
import android.net.ConnectivityManager
import android.net.Network
import android.net.NetworkCapabilities
import android.net.NetworkRequest
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.os.Message
import android.provider.Settings
import android.view.HapticFeedbackConstants
import android.view.View
import android.view.ViewGroup
import android.view.WindowManager
import android.net.http.SslError
import android.webkit.CookieManager
import android.webkit.DownloadListener
import android.webkit.JavascriptInterface
import android.webkit.SslErrorHandler
import android.webkit.URLUtil
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Button
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ProgressBar
import android.widget.TextView
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.browser.customtabs.CustomTabsIntent
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.credentials.ClearCredentialStateRequest
import androidx.credentials.CredentialManager
import androidx.credentials.CustomCredential
import androidx.credentials.GetCredentialRequest
import androidx.credentials.exceptions.GetCredentialCancellationException
import androidx.credentials.exceptions.GetCredentialException
import androidx.lifecycle.lifecycleScope
import android.app.ActivityManager
import android.content.ContentValues
import android.os.BatteryManager
import android.os.PowerManager
import android.os.StatFs
import android.provider.MediaStore
import androidx.biometric.BiometricManager
import androidx.biometric.BiometricPrompt
import androidx.webkit.WebViewAssetLoader
import com.google.android.gms.auth.api.signin.GoogleSignIn
import com.google.android.gms.auth.api.signin.GoogleSignInOptions
import com.google.android.gms.common.api.ApiException
import com.google.android.libraries.identity.googleid.GetGoogleIdOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.io.FileInputStream
import java.io.FileOutputStream
import java.net.NetworkInterface
import java.security.MessageDigest

class MainActivity : AppCompatActivity() {

    companion object {
        private const val LOCAL_APP_HOST = "appassets.androidplatform.net"
        private const val LOCAL_APP_URL = "https://appassets.androidplatform.net/index.html?app=manager"
        private const val IS_MANAGER_FLAVOR = true
        private const val EXPECTED_SIGNING_SHA1 = "7578393fef03a61e20e3f11011b7367cdbb27c85"
        const val CHANNEL_ALERTS = "jk_store_alerts"
        const val CHANNEL_UPDATES = "jk_store_updates"
        const val EXTRA_DEEP_ROUTE = "jk_deep_route"
    }

    private lateinit var rootContainer: FrameLayout
    private lateinit var webView: WebView
    private lateinit var progressBar: ProgressBar
    private lateinit var splashOverlay: LinearLayout
    private lateinit var offlineContainer: LinearLayout
    private lateinit var retryButton: Button
    private lateinit var assetLoader: WebViewAssetLoader
    private var connectivityManager: ConnectivityManager? = null
    private var networkCallbackRegistered: Boolean = false
    private var vpnCallbackRegistered: Boolean = false
    private var googleSignInBusy: Boolean = false

    private var authDialog: Dialog? = null
    private var authPopupWebView: WebView? = null
    private var filePathCallback: ValueCallback<Array<Uri>>? = null
    private var pendingApkDownloadId: Long = -1L
    private var pendingApkFileName: String? = null
    private var pendingInstallApkPath: String? = null
    private var activeDownloadKey: String? = null
    private var installerLaunchedForKey: String? = null
    private var downloadProgressJob: Job? = null
    private var openInstallSettingsAfterRuntimePerm: Boolean = false
    private var pendingDeepRoute: String? = null
    private var notificationSeq: Int = 2000
    private var lastBackPressMs: Long = 0L
    private var screenProtectionExempt: Boolean = false
    private var safeTopDp: Int = 0
    private var safeBottomDp: Int = 0
    private var safeLeftDp: Int = 0
    private var safeRightDp: Int = 0

    private val networkCallback = object : ConnectivityManager.NetworkCallback() {
        override fun onAvailable(network: Network) {
            dispatchNetworkState(true)
            dispatchDeviceSecurityState()
        }

        override fun onLost(network: Network) {
            dispatchNetworkState(isNetworkConnected())
            dispatchDeviceSecurityState()
        }

        override fun onCapabilitiesChanged(network: Network, caps: NetworkCapabilities) {
            val connected = caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET) &&
                (Build.VERSION.SDK_INT < Build.VERSION_CODES.M ||
                    caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED))
            dispatchNetworkState(connected)
            dispatchDeviceSecurityState()
        }
    }

    private val vpnCallback = object : ConnectivityManager.NetworkCallback() {
        override fun onAvailable(network: Network) {
            dispatchDeviceSecurityState()
        }

        override fun onLost(network: Network) {
            dispatchDeviceSecurityState()
        }

        override fun onCapabilitiesChanged(network: Network, caps: NetworkCapabilities) {
            dispatchDeviceSecurityState()
        }
    }

    private val runtimePermissionsLauncher =
        registerForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) {
            if (::webView.isInitialized) {
                webView.evaluateJavascript(
                    "window.__jkOnPermissionsUpdated && window.__jkOnPermissionsUpdated();",
                    null
                )
            }
            if (openInstallSettingsAfterRuntimePerm) {
                openInstallSettingsAfterRuntimePerm = false
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !packageManager.canRequestPackageInstalls()) {
                    try {
                        val intent = Intent(
                            Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                            Uri.parse("package:$packageName")
                        )
                        startActivity(intent)
                    } catch (_: Exception) {
                    }
                }
            }
        }

    private val fileChooserLauncher =
        registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
            val callback = filePathCallback
            filePathCallback = null
            if (callback == null) return@registerForActivityResult

            if (result.resultCode != RESULT_OK || result.data == null) {
                callback.onReceiveValue(null)
                return@registerForActivityResult
            }

            val data = result.data
            val uris = mutableListOf<Uri>()
            val clipData = data?.clipData
            if (clipData != null) {
                for (i in 0 until clipData.itemCount) {
                    clipData.getItemAt(i)?.uri?.let { uris.add(it) }
                }
            } else {
                data?.data?.let { uris.add(it) }
            }

            if (uris.isNotEmpty()) {
                callback.onReceiveValue(uris.toTypedArray())
            } else {
                callback.onReceiveValue(null)
            }
        }

    @Suppress("DEPRECATION")
    private val legacyGoogleSignInLauncher =
        registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
            try {
                val task = GoogleSignIn.getSignedInAccountFromIntent(result.data)
                val account = task.getResult(ApiException::class.java)
                val token = account?.idToken
                if (!token.isNullOrBlank()) {
                    dispatchNativeAuthResult(true, token, null, null)
                } else {
                    dispatchNativeAuthResult(
                        false,
                        null,
                        "NO_TOKEN",
                        "Could not retrieve Google ID token."
                    )
                }
            } catch (e: ApiException) {
                val code = when (e.statusCode) {
                    12501 -> "CANCELLED"
                    10 -> "DEVELOPER_ERROR"
                    7 -> "NETWORK_ERROR"
                    else -> "GMS_${e.statusCode}"
                }
                dispatchNativeAuthResult(false, null, code, e.message ?: "Google Sign-In failed.")
            } catch (e: Exception) {
                dispatchNativeAuthResult(false, null, "FAILED", e.message ?: "Google Sign-In failed.")
            }
        }

    private val downloadCompleteReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            val completedId = intent?.getLongExtra(DownloadManager.EXTRA_DOWNLOAD_ID, -1L) ?: -1L
            if (completedId != -1L && completedId == pendingApkDownloadId) {
                val fallbackFileName = pendingApkFileName
                val itemKey = activeDownloadKey ?: "apk"
                pendingApkDownloadId = -1L
                pendingApkFileName = null
                downloadProgressJob?.cancel()
                downloadProgressJob = null

                var resolvedFile: File? = null
                try {
                    val dm = getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager
                    val query = DownloadManager.Query().setFilterById(completedId)
                    dm.query(query)?.use { cursor ->
                        if (cursor.moveToFirst()) {
                            val statusIdx = cursor.getColumnIndex(DownloadManager.COLUMN_STATUS)
                            val localUriIdx = cursor.getColumnIndex(DownloadManager.COLUMN_LOCAL_URI)
                            val status = if (statusIdx >= 0) cursor.getInt(statusIdx) else -1
                            if (status != DownloadManager.STATUS_SUCCESSFUL) {
                                activeDownloadKey = null
                                dispatchApkDownloadState(
                                    itemKey,
                                    "failed",
                                    0,
                                    0L,
                                    0L,
                                    "Download did not complete. Please check your internet and try again."
                                )
                                return
                            }
                            if (localUriIdx >= 0) {
                                val uriStr = cursor.getString(localUriIdx)
                                if (!uriStr.isNullOrBlank()) {
                                    val path = Uri.parse(uriStr).path
                                    if (!path.isNullOrBlank()) {
                                        val candidate = File(path)
                                        if (candidate.exists()) {
                                            resolvedFile = candidate
                                        }
                                    }
                                }
                            }
                        }
                    }
                } catch (_: Exception) {
                }

                dispatchApkDownloadState(itemKey, "installing", 100, 0L, 0L, null)
                installerLaunchedForKey = itemKey
                activeDownloadKey = null
                if (resolvedFile != null) {
                    installDownloadedApkFile(resolvedFile!!)
                } else if (!fallbackFileName.isNullOrBlank()) {
                    installDownloadedApk(fallbackFileName)
                }
            }
        }
    }

    private fun resolveWebClientId(): String {
        val configured = getString(R.string.jk_web_client_id).trim()
        if (configured.isNotEmpty()) return configured
        val defaultResId = resources.getIdentifier("default_web_client_id", "string", packageName)
        if (defaultResId != 0) {
            return getString(defaultResId).trim()
        }
        return ""
    }

    private fun isNetworkConnected(): Boolean {
        return try {
            val cm = getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager
                ?: return true
            val network = cm.activeNetwork ?: return false
            val caps = cm.getNetworkCapabilities(network) ?: return false
            caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET) &&
                caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED)
        } catch (_: Exception) {
            true
        }
    }

    private fun dispatchNetworkState(online: Boolean) {
        if (!::webView.isInitialized) return
        runOnUiThread {
            webView.evaluateJavascript(
                "window.__jkOnNetworkChange && window.__jkOnNetworkChange($online);",
                null
            )
        }
    }

    private fun isVpnActive(): Boolean {
        try {
            val cm = getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager
            if (cm != null) {
                val activeCaps = cm.activeNetwork?.let { cm.getNetworkCapabilities(it) }
                if (activeCaps?.hasTransport(NetworkCapabilities.TRANSPORT_VPN) == true) {
                    return true
                }
                @Suppress("DEPRECATION")
                val networks = cm.allNetworks
                for (net in networks) {
                    val caps = cm.getNetworkCapabilities(net)
                    if (caps?.hasTransport(NetworkCapabilities.TRANSPORT_VPN) == true) {
                        return true
                    }
                }
            }
        } catch (_: Exception) {
        }
        try {
            val interfaces = NetworkInterface.getNetworkInterfaces()
            if (interfaces != null) {
                while (interfaces.hasMoreElements()) {
                    val iface = interfaces.nextElement()
                    if (!iface.isUp || iface.isLoopback || iface.interfaceAddresses.isEmpty()) continue
                    val name = iface.name?.lowercase() ?: continue
                    if (
                        name.startsWith("tun") ||
                        name.startsWith("ppp") ||
                        name.startsWith("pptp") ||
                        name.startsWith("tap") ||
                        name.startsWith("wg")
                    ) {
                        return true
                    }
                }
            }
        } catch (_: Exception) {
        }
        return false
    }

    private fun isDeveloperModeEnabled(): Boolean {
        return try {
            val devSettings = Settings.Global.getInt(
                contentResolver,
                Settings.Global.DEVELOPMENT_SETTINGS_ENABLED,
                0
            ) != 0
            val adbEnabled = Settings.Global.getInt(
                contentResolver,
                Settings.Global.ADB_ENABLED,
                0
            ) != 0
            devSettings || adbEnabled
        } catch (_: Exception) {
            false
        }
    }

    private fun isDeviceRooted(): Boolean {
        val buildTags = Build.TAGS
        return buildTags != null && buildTags.contains("test-keys")
    }

    private fun getDeviceSecurityStateJson(): String {
        val vpn = isVpnActive()
        val dev = isDeveloperModeEnabled()
        val rooted = isDeviceRooted()
        val blocked = if (IS_MANAGER_FLAVOR) false else (vpn || dev || rooted)
        return JSONObject().apply {
            put("vpnActive", vpn)
            put("developerMode", dev)
            put("rooted", rooted)
            put("blocked", blocked)
        }.toString()
    }

    private fun isDeviceSecurityBlocked(): Boolean {
        if (IS_MANAGER_FLAVOR) return false
        return isVpnActive() || isDeveloperModeEnabled() || isDeviceRooted()
    }

    private fun dispatchDeviceSecurityState() {
        if (!::webView.isInitialized) return
        val payload = getDeviceSecurityStateJson()
        runOnUiThread {
            webView.evaluateJavascript(
                "window.__jkOnSecurityStateChange && window.__jkOnSecurityStateChange($payload);",
                null
            )
        }
    }

    private fun registerLiveNetworkMonitor() {
        try {
            val cm = getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager ?: return
            connectivityManager = cm
            val req = NetworkRequest.Builder()
                .addCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
                .build()
            cm.registerNetworkCallback(req, networkCallback)
            networkCallbackRegistered = true

            try {
                val vpnReq = NetworkRequest.Builder()
                    .addTransportType(NetworkCapabilities.TRANSPORT_VPN)
                    .removeCapability(NetworkCapabilities.NET_CAPABILITY_NOT_VPN)
                    .build()
                cm.registerNetworkCallback(vpnReq, vpnCallback)
                vpnCallbackRegistered = true
            } catch (_: Exception) {
                vpnCallbackRegistered = false
            }
        } catch (_: Exception) {
            networkCallbackRegistered = false
        }
    }

    private fun dispatchNativeAuthResult(
        ok: Boolean,
        idToken: String?,
        code: String?,
        message: String?
    ) {
        googleSignInBusy = false
        val payload = JSONObject().apply {
            put("ok", ok)
            if (idToken != null) put("idToken", idToken)
            if (code != null) put("code", code)
            if (message != null) put("message", message)
        }.toString()
        runOnUiThread {
            webView.evaluateJavascript(
                "window.__jkNativeGoogleAuthResult && window.__jkNativeGoogleAuthResult($payload);",
                null
            )
        }
    }

    private fun startNativeGoogleSignIn() {
        if (googleSignInBusy) return
        if (isDeviceSecurityBlocked()) {
            dispatchDeviceSecurityState()
            dispatchNativeAuthResult(
                false,
                null,
                "SECURITY_BLOCKED",
                "Turn off VPN & Developer Mode on a non-rooted device to continue."
            )
            return
        }
        if (!isNetworkConnected()) {
            dispatchNativeAuthResult(false, null, "NETWORK_ERROR", "No internet connection.")
            return
        }
        val clientId = resolveWebClientId()
        if (clientId.isEmpty()) {
            dispatchNativeAuthResult(
                false,
                null,
                "MISSING_CONFIG",
                "Android Google Sign-In needs google-services.json or Web Client ID."
            )
            return
        }

        googleSignInBusy = true
        lifecycleScope.launch {
            try {
                val credentialManager = CredentialManager.create(this@MainActivity)
                val googleIdOption = GetGoogleIdOption.Builder()
                    .setFilterByAuthorizedAccounts(false)
                    .setServerClientId(clientId)
                    .setAutoSelectEnabled(false)
                    .build()
                val request = GetCredentialRequest.Builder()
                    .addCredentialOption(googleIdOption)
                    .build()
                val result = credentialManager.getCredential(
                    request = request,
                    context = this@MainActivity
                )
                val credential = result.credential
                if (credential is CustomCredential &&
                    credential.type == GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL
                ) {
                    val googleCred = GoogleIdTokenCredential.createFrom(credential.data)
                    dispatchNativeAuthResult(true, googleCred.idToken, null, null)
                } else {
                    launchLegacyGoogleSignIn(clientId)
                }
            } catch (_: GetCredentialCancellationException) {
                dispatchNativeAuthResult(false, null, "CANCELLED", "Sign-in cancelled.")
            } catch (_: GetCredentialException) {
                launchLegacyGoogleSignIn(clientId)
            } catch (_: Exception) {
                launchLegacyGoogleSignIn(clientId)
            }
        }
    }

    @Suppress("DEPRECATION")
    private fun launchLegacyGoogleSignIn(clientId: String) {
        try {
            val gso = GoogleSignInOptions.Builder(GoogleSignInOptions.DEFAULT_SIGN_IN)
                .requestIdToken(clientId)
                .requestEmail()
                .build()
            val client = GoogleSignIn.getClient(this, gso)
            val existingAccount = GoogleSignIn.getLastSignedInAccount(this)
            if (existingAccount != null) {
                client.signOut().addOnCompleteListener {
                    try {
                        legacyGoogleSignInLauncher.launch(client.signInIntent)
                    } catch (e: Exception) {
                        dispatchNativeAuthResult(
                            false,
                            null,
                            "UNAVAILABLE",
                            e.message ?: "Google Sign-In unavailable."
                        )
                    }
                }
            } else {
                legacyGoogleSignInLauncher.launch(client.signInIntent)
            }
        } catch (e: Exception) {
            dispatchNativeAuthResult(
                false,
                null,
                "UNAVAILABLE",
                e.message ?: "Google Sign-In unavailable."
            )
        }
    }

    private inner class NativeAppBridge {
        @JavascriptInterface
        fun isAndroidApp(): Boolean = true

        @JavascriptInterface
        fun getApiBaseUrl(): String {
            return try {
                getString(R.string.jk_api_base_url).trim().trimEnd('/')
            } catch (_: Exception) {
                ""
            }
        }

        @JavascriptInterface
        fun shareText(title: String?, text: String?): Boolean {
            val safeText = text?.trim().orEmpty()
            if (safeText.isEmpty()) return false
            val safeTitle = title?.trim().orEmpty().ifEmpty { getString(R.string.app_name) }
            runOnUiThread {
                try {
                    val sendIntent = Intent(Intent.ACTION_SEND).apply {
                        type = "text/plain"
                        putExtra(Intent.EXTRA_SUBJECT, safeTitle)
                        putExtra(Intent.EXTRA_TEXT, safeText)
                    }
                    val chooser = Intent.createChooser(sendIntent, safeTitle).apply {
                        addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    }
                    startActivity(chooser)
                } catch (_: Exception) {
                }
            }
            return true
        }

        @JavascriptInterface
        fun isNetworkAvailable(): Boolean = isNetworkConnected()

        @JavascriptInterface
        fun openNetworkSettings() {
            runOnUiThread {
                try {
                    val intent = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                        Intent(Settings.Panel.ACTION_INTERNET_CONNECTIVITY)
                    } else {
                        Intent(Settings.ACTION_WIRELESS_SETTINGS)
                    }
                    startActivity(intent)
                } catch (_: Exception) {
                    try {
                        startActivity(Intent(Settings.ACTION_SETTINGS))
                    } catch (_: Exception) {
                    }
                }
            }
        }

        @JavascriptInterface
        fun hasNativeGoogleSignIn(): Boolean = resolveWebClientId().isNotEmpty()

        @JavascriptInterface
        fun startGoogleSignIn() {
            runOnUiThread {
                startNativeGoogleSignIn()
            }
        }

        @Suppress("DEPRECATION")
        @JavascriptInterface
        fun nativeSignOut() {
            runOnUiThread {
                googleSignInBusy = false
                try {
                    CookieManager.getInstance().flush()
                } catch (_: Exception) {
                }
                lifecycleScope.launch {
                    try {
                        CredentialManager.create(this@MainActivity)
                            .clearCredentialState(ClearCredentialStateRequest())
                    } catch (_: Exception) {
                    }
                }
                try {
                    val clientId = resolveWebClientId()
                    if (clientId.isNotEmpty()) {
                        val gso = GoogleSignInOptions.Builder(GoogleSignInOptions.DEFAULT_SIGN_IN)
                            .requestIdToken(clientId)
                            .requestEmail()
                            .build()
                        GoogleSignIn.getClient(this@MainActivity, gso).signOut()
                    }
                } catch (_: Exception) {
                }
            }
        }

        @JavascriptInterface
        fun hapticTap() {
            runOnUiThread {
                webView.performHapticFeedback(HapticFeedbackConstants.KEYBOARD_TAP)
            }
        }

        @JavascriptInterface
        fun isPackageInstalled(pkg: String?): Boolean {
            if (pkg.isNullOrBlank() || !pkg.matches(Regex("^[a-zA-Z0-9._-]{3,120}$"))) return false
            return try {
                packageManager.getPackageInfo(pkg, 0)
                true
            } catch (_: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun getInstalledVersionCode(pkg: String?): Long {
            if (pkg.isNullOrBlank() || !pkg.matches(Regex("^[a-zA-Z0-9._-]{3,120}$"))) return -1L
            return try {
                val info = packageManager.getPackageInfo(pkg, 0)
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                    info.longVersionCode
                } else {
                    @Suppress("DEPRECATION")
                    info.versionCode.toLong()
                }
            } catch (_: Exception) {
                -1L
            }
        }

        @JavascriptInterface
        fun getInstalledVersionName(pkg: String?): String {
            if (pkg.isNullOrBlank() || !pkg.matches(Regex("^[a-zA-Z0-9._-]{3,120}$"))) return ""
            return try {
                packageManager.getPackageInfo(pkg, 0).versionName ?: ""
            } catch (_: Exception) {
                ""
            }
        }

        @JavascriptInterface
        fun openApp(pkg: String?): Boolean {
            if (pkg.isNullOrBlank() || !pkg.matches(Regex("^[a-zA-Z0-9._-]{3,120}$"))) return false
            return try {
                val intent = packageManager.getLaunchIntentForPackage(pkg) ?: return false
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                startActivity(intent)
                true
            } catch (_: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun uninstallApp(pkg: String?): Boolean {
            if (pkg.isNullOrBlank() || !pkg.matches(Regex("^[a-zA-Z0-9._-]{3,120}$"))) return false
            return try {
                val intent = Intent(Intent.ACTION_DELETE, Uri.parse("package:$pkg"))
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                startActivity(intent)
                true
            } catch (_: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun getDeviceInfo(): String {
            return try {
                val appVer = try {
                    packageManager.getPackageInfo(packageName, 0).versionName ?: "1.0.0"
                } catch (_: Exception) {
                    "1.0.0"
                }
                JSONObject().apply {
                    put("brand", Build.BRAND ?: "")
                    put("model", Build.MODEL ?: "")
                    put("manufacturer", Build.MANUFACTURER ?: "")
                    put("androidVersion", Build.VERSION.RELEASE ?: "")
                    put("sdkInt", Build.VERSION.SDK_INT)
                    put("appVersion", appVer)
                }.toString()
            } catch (_: Exception) {
                "{}"
            }
        }

        @JavascriptInterface
        fun getPermissionsStatus(): String {
            val notifGranted = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                ContextCompat.checkSelfPermission(
                    this@MainActivity,
                    Manifest.permission.POST_NOTIFICATIONS
                ) == PackageManager.PERMISSION_GRANTED
            } else {
                true
            }
            val installGranted = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                packageManager.canRequestPackageInstalls()
            } else {
                true
            }
            val storageGranted = hasFileMediaPermission()
            return JSONObject().apply {
                put("notifications", notifGranted)
                put("installPackages", installGranted)
                put("storage", storageGranted)
            }.toString()
        }

        @JavascriptInterface
        fun requestAllPermissions() {
            runOnUiThread {
                val launchedRuntime = requestRuntimePermissionsIfNeeded()
                if (launchedRuntime) {
                    // Wait for Notification/Storage dialog to finish before opening Unknown Apps Settings
                    openInstallSettingsAfterRuntimePerm = true
                } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !packageManager.canRequestPackageInstalls()) {
                    try {
                        val intent = Intent(
                            Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                            Uri.parse("package:$packageName")
                        )
                        startActivity(intent)
                    } catch (_: Exception) {
                    }
                } else if (::webView.isInitialized) {
                    webView.evaluateJavascript(
                        "window.__jkOnPermissionsUpdated && window.__jkOnPermissionsUpdated();",
                        null
                    )
                }
            }
        }

        @JavascriptInterface
        fun openAppSettings() {
            runOnUiThread {
                try {
                    val intent = Intent(
                        Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                        Uri.parse("package:$packageName")
                    )
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    startActivity(intent)
                } catch (_: Exception) {
                }
            }
        }

        @JavascriptInterface
        fun getDeviceSecurityStatus(): String = getDeviceSecurityStateJson()

        @JavascriptInterface
        fun openVpnSettings() {
            runOnUiThread {
                try {
                    val intent = Intent(Settings.ACTION_VPN_SETTINGS).apply {
                        addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    }
                    startActivity(intent)
                } catch (_: Exception) {
                    try {
                        startActivity(Intent(Settings.ACTION_WIRELESS_SETTINGS).apply {
                            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                        })
                    } catch (_: Exception) {
                        try {
                            startActivity(Intent(Settings.ACTION_SETTINGS).apply {
                                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                            })
                        } catch (_: Exception) {
                        }
                    }
                }
            }
        }

        @JavascriptInterface
        fun openDeveloperSettings() {
            runOnUiThread {
                try {
                    val intent = Intent(Settings.ACTION_APPLICATION_DEVELOPMENT_SETTINGS).apply {
                        addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    }
                    startActivity(intent)
                } catch (_: Exception) {
                    try {
                        startActivity(Intent(Settings.ACTION_SETTINGS).apply {
                            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                        })
                    } catch (_: Exception) {
                    }
                }
            }
        }

        @JavascriptInterface
        fun exitApp() {
            runOnUiThread {
                finishAffinity()
            }
        }

        @JavascriptInterface
        fun downloadAndInstallApk(
            itemKey: String?,
            url: String?,
            fileName: String?,
            title: String?
        ): Boolean {
            val safeUrl = url?.trim().orEmpty()
            if (!safeUrl.startsWith("https://", ignoreCase = true)) return false
            val key = itemKey?.trim().orEmpty().ifEmpty { "apk" }
            val safeFile = fileName?.trim().orEmpty()
            val safeTitle = title?.trim().orEmpty()
            runOnUiThread {
                startSecureDownload(
                    safeUrl,
                    if (::webView.isInitialized) webView.settings.userAgentString else "",
                    "",
                    "application/vnd.android.package-archive",
                    key,
                    safeFile.ifEmpty { null },
                    safeTitle.ifEmpty { null }
                )
            }
            return true
        }

        @JavascriptInterface
        fun cancelApkDownload(): Boolean {
            val prevId = pendingApkDownloadId
            val prevKey = activeDownloadKey ?: installerLaunchedForKey ?: "apk"
            pendingApkDownloadId = -1L
            pendingApkFileName = null
            activeDownloadKey = null
            installerLaunchedForKey = null
            downloadProgressJob?.cancel()
            downloadProgressJob = null
            if (prevId != -1L) {
                try {
                    val dm = getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager
                    dm.remove(prevId)
                } catch (_: Exception) {
                }
            }
            dispatchApkDownloadState(prevKey, "cancelled", 0, 0L, 0L, null)
            return true
        }

        @JavascriptInterface
        fun notifyAppReady() {
            runOnUiThread {
                hideSplashOverlay()
            }
        }

        @JavascriptInterface
        fun setDarkStatusBar(isDark: Boolean) {
            runOnUiThread {
                try {
                    getSharedPreferences("jk_store_prefs", Context.MODE_PRIVATE)
                        .edit()
                        .putBoolean("dark_mode", isDark)
                        .apply()
                } catch (_: Exception) {
                }
                val bg = if (isDark) Color.parseColor("#090D16") else Color.WHITE
                if (::rootContainer.isInitialized) rootContainer.setBackgroundColor(bg)
                if (::webView.isInitialized) webView.setBackgroundColor(bg)
                val controller = WindowInsetsControllerCompat(window, window.decorView)
                controller.isAppearanceLightStatusBars = !isDark
                controller.isAppearanceLightNavigationBars = !isDark
            }
        }

        @JavascriptInterface
        fun areNotificationsEnabled(): Boolean {
            return try {
                val permOk = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                    ContextCompat.checkSelfPermission(
                        this@MainActivity,
                        Manifest.permission.POST_NOTIFICATIONS
                    ) == PackageManager.PERMISSION_GRANTED
                } else {
                    true
                }
                permOk && NotificationManagerCompat.from(this@MainActivity).areNotificationsEnabled()
            } catch (_: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun requestNotificationPermission(): Boolean {
            return try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                    val granted = ContextCompat.checkSelfPermission(
                        this@MainActivity,
                        Manifest.permission.POST_NOTIFICATIONS
                    ) == PackageManager.PERMISSION_GRANTED
                    if (!granted) {
                        runOnUiThread {
                            runtimePermissionsLauncher.launch(arrayOf(Manifest.permission.POST_NOTIFICATIONS))
                        }
                        return false
                    }
                }
                true
            } catch (_: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun showSystemNotification(
            title: String?,
            body: String?,
            channelType: String?,
            deepRoute: String?
        ): Boolean {
            val safeTitle = title?.trim().orEmpty().ifEmpty { getString(R.string.app_name) }
            val safeBody = body?.trim().orEmpty()
            if (safeBody.isEmpty()) return false
            val isUpdate = channelType?.trim().equals("update", ignoreCase = true) ||
                channelType?.trim().equals("store_update", ignoreCase = true)
            val route = deepRoute?.trim().orEmpty().ifEmpty { if (isUpdate) "updates" else "notifications" }
            runOnUiThread {
                postHeadsUpNotification(safeTitle, safeBody, isUpdate, route)
            }
            return true
        }

        @JavascriptInterface
        fun consumePendingNotificationRoute(): String {
            val r = pendingDeepRoute ?: ""
            pendingDeepRoute = null
            return r
        }

        @JavascriptInterface
        fun getHardwareSpecs(): String {
            return try {
                val am = getSystemService(Context.ACTIVITY_SERVICE) as? ActivityManager
                val memInfo = ActivityManager.MemoryInfo()
                am?.getMemoryInfo(memInfo)
                val totalRamMb = (memInfo.totalMem / (1024L * 1024L)).toInt()
                val availRamMb = (memInfo.availMem / (1024L * 1024L)).toInt()

                val stat = StatFs(Environment.getDataDirectory().path)
                val freeStorageMb = (stat.availableBytes / (1024L * 1024L)).toInt()
                val totalStorageMb = (stat.totalBytes / (1024L * 1024L)).toInt()

                val bm = getSystemService(Context.BATTERY_SERVICE) as? BatteryManager
                val batteryLevel = bm?.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY) ?: -1
                val isCharging = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    bm?.isCharging ?: false
                } else {
                    false
                }

                val pm = getSystemService(Context.POWER_SERVICE) as? PowerManager
                val batteryOptIgnored = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    pm?.isIgnoringBatteryOptimizations(packageName) ?: true
                } else {
                    true
                }

                val abisJson = JSONArray()
                Build.SUPPORTED_ABIS.forEach { abisJson.put(it) }

                val biometricAvailable = try {
                    val bMgr = BiometricManager.from(this@MainActivity)
                    bMgr.canAuthenticate(
                        BiometricManager.Authenticators.BIOMETRIC_WEAK or
                            BiometricManager.Authenticators.DEVICE_CREDENTIAL
                    ) == BiometricManager.BIOMETRIC_SUCCESS
                } catch (_: Exception) {
                    false
                }

                JSONObject().apply {
                    put("totalRamMb", totalRamMb)
                    put("availRamMb", availRamMb)
                    put("freeStorageMb", freeStorageMb)
                    put("totalStorageMb", totalStorageMb)
                    put("supportedAbis", abisJson)
                    put("sdkInt", Build.VERSION.SDK_INT)
                    put("androidVersion", Build.VERSION.RELEASE ?: "")
                    put("batteryLevel", batteryLevel)
                    put("isCharging", isCharging)
                    put("batteryOptIgnored", batteryOptIgnored)
                    put("biometricAvailable", biometricAvailable)
                }.toString()
            } catch (_: Exception) {
                "{}"
            }
        }

        @JavascriptInterface
        fun exportInstalledApk(targetPackage: String?): String {
            val pkg = targetPackage?.trim().orEmpty()
            if (pkg.isEmpty() || !pkg.matches(Regex("^[a-zA-Z0-9._-]+$"))) {
                return JSONObject().apply {
                    put("ok", false)
                    put("error", "Invalid package name")
                }.toString()
            }
            return try {
                val appInfo = packageManager.getApplicationInfo(pkg, 0)
                val pkgInfo = packageManager.getPackageInfo(pkg, 0)
                val srcFile = File(appInfo.sourceDir)
                if (!srcFile.exists() || !srcFile.canRead()) {
                    return JSONObject().apply {
                        put("ok", false)
                        put("error", "Source APK is protected or unavailable on this device.")
                    }.toString()
                }
                val rawLabel = packageManager.getApplicationLabel(appInfo)?.toString() ?: pkg
                val cleanLabel = rawLabel.replace(Regex("[^a-zA-Z0-9._-]+"), "-").trim('-').ifEmpty { pkg }
                val verName = (pkgInfo.versionName ?: "1.0").replace(Regex("[^a-zA-Z0-9._-]+"), "")
                val fileName = "${cleanLabel}-v${verName}-backup.apk"
                val sizeBytes = srcFile.length()

                val savedPath: String
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    val values = ContentValues().apply {
                        put(MediaStore.Downloads.DISPLAY_NAME, fileName)
                        put(MediaStore.Downloads.MIME_TYPE, "application/vnd.android.package-archive")
                        put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/JKStore-Backups")
                    }
                    val uri = contentResolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)
                        ?: throw IllegalStateException("Could not create backup file in Downloads.")
                    contentResolver.openOutputStream(uri)?.use { out ->
                        FileInputStream(srcFile).use { input ->
                            input.copyTo(out)
                        }
                    } ?: throw IllegalStateException("Could not open backup output stream.")
                    savedPath = "Downloads/JKStore-Backups/$fileName"
                } else {
                    @Suppress("DEPRECATION")
                    val dir = File(
                        Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS),
                        "JKStore-Backups"
                    )
                    if (!dir.exists()) dir.mkdirs()
                    val destFile = File(dir, fileName)
                    FileInputStream(srcFile).use { input ->
                        FileOutputStream(destFile).use { out ->
                            input.copyTo(out)
                        }
                    }
                    savedPath = destFile.absolutePath
                }

                JSONObject().apply {
                    put("ok", true)
                    put("fileName", fileName)
                    put("path", savedPath)
                    put("sizeBytes", sizeBytes)
                }.toString()
            } catch (e: Exception) {
                JSONObject().apply {
                    put("ok", false)
                    put("error", e.message ?: "Could not export APK backup.")
                }.toString()
            }
        }

        @JavascriptInterface
        fun authenticateBiometric(title: String?, subtitle: String?): Boolean {
            val safeTitle = title?.trim().orEmpty().ifEmpty { "Unlock JK Store Vault" }
            val safeSubtitle = subtitle?.trim().orEmpty().ifEmpty { "Verify your fingerprint, face, or device lock" }
            runOnUiThread {
                try {
                    val executor = ContextCompat.getMainExecutor(this@MainActivity)
                    val prompt = BiometricPrompt(
                        this@MainActivity,
                        executor,
                        object : BiometricPrompt.AuthenticationCallback() {
                            override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) {
                                super.onAuthenticationSucceeded(result)
                                dispatchBiometricResult(true, null)
                            }

                            override fun onAuthenticationError(errorCode: Int, errString: CharSequence) {
                                super.onAuthenticationError(errorCode, errString)
                                dispatchBiometricResult(false, errString.toString())
                            }

                            override fun onAuthenticationFailed() {
                                super.onAuthenticationFailed()
                            }
                        }
                    )
                    val infoBuilder = BiometricPrompt.PromptInfo.Builder()
                        .setTitle(safeTitle)
                        .setSubtitle(safeSubtitle)
                        .setAllowedAuthenticators(
                            BiometricManager.Authenticators.BIOMETRIC_WEAK or
                                BiometricManager.Authenticators.DEVICE_CREDENTIAL
                        )
                    prompt.authenticate(infoBuilder.build())
                } catch (e: Exception) {
                    dispatchBiometricResult(false, e.message ?: "Biometric unlock unavailable on this device.")
                }
            }
            return true
        }

        @JavascriptInterface
        fun requestBatteryOptimizationExemption(): Boolean {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) return true
            return try {
                val pm = getSystemService(Context.POWER_SERVICE) as? PowerManager
                if (pm?.isIgnoringBatteryOptimizations(packageName) == true) {
                    return true
                }
                runOnUiThread {
                    try {
                        startActivity(Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS).apply {
                            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                        })
                    } catch (_: Exception) {
                        try {
                            startActivity(Intent(
                                Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                                Uri.parse("package:$packageName")
                            ).apply {
                                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                            })
                        } catch (_: Exception) {
                        }
                    }
                }
                true
            } catch (_: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun syncBackgroundPushState(
            apiBaseUrl: String?,
            seenIdsJson: String?,
            lastReleaseCode: Int
        ): Boolean {
            return try {
                val prefs = getSharedPreferences(JKPushEngine.PREFS_NAME, Context.MODE_PRIVATE)
                val editor = prefs.edit()
                val cleanApi = apiBaseUrl?.trim().orEmpty().trimEnd('/')
                if (cleanApi.startsWith("https://")) {
                    editor.putString(JKPushEngine.KEY_API_BASE, cleanApi)
                }
                if (!seenIdsJson.isNullOrBlank()) {
                    try {
                        val incoming = JSONArray(seenIdsJson)
                        val existing = prefs.getStringSet(JKPushEngine.KEY_SEEN_IDS, emptySet())?.toMutableSet()
                            ?: mutableSetOf()
                        for (i in 0 until incoming.length()) {
                            val id = incoming.optString(i).trim()
                            if (id.isNotEmpty()) existing.add(id)
                        }
                        val trimmed = if (existing.size > 120) existing.toList().takeLast(120).toSet() else existing
                        editor.putStringSet(JKPushEngine.KEY_SEEN_IDS, trimmed)
                        editor.putBoolean(JKPushEngine.KEY_SEEDED, true)
                    } catch (_: Exception) {
                    }
                }
                if (lastReleaseCode > 0) {
                    val prev = prefs.getInt(JKPushEngine.KEY_LAST_RELEASE_CODE, 0)
                    if (lastReleaseCode > prev) {
                        editor.putInt(JKPushEngine.KEY_LAST_RELEASE_CODE, lastReleaseCode)
                    }
                }
                editor.apply()
                JKPushEngine.scheduleAllBackgroundJobs(this@MainActivity)
                true
            } catch (_: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun triggerBackgroundPushCheckNow(): Boolean {
            return try {
                JKPushEngine.triggerImmediateCheck(this@MainActivity)
                true
            } catch (_: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun updateHomeWidget(pendingCount: Int, subtitle: String?): Boolean {
            return try {
                JKStoreWidgetProvider.updateAllWidgets(
                    this@MainActivity,
                    pendingCount.coerceAtLeast(0),
                    subtitle?.trim().orEmpty().ifEmpty { "All apps up to date" }
                )
                true
            } catch (_: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun setAdminScreenProtectionExempt(isAdmin: Boolean): Boolean {
            return try {
                val effectiveExempt = if (IS_MANAGER_FLAVOR) false else isAdmin
                screenProtectionExempt = effectiveExempt
                runOnUiThread {
                    applyScreenAndOverlayProtection(effectiveExempt)
                }
                true
            } catch (_: Exception) {
                false
            }
        }
    }

    private fun applyScreenAndOverlayProtection(exemptAdmin: Boolean) {
        try {
            val effectiveExempt = if (IS_MANAGER_FLAVOR) false else exemptAdmin
            if (effectiveExempt) {
                window.clearFlags(WindowManager.LayoutParams.FLAG_SECURE)
            } else {
                window.addFlags(WindowManager.LayoutParams.FLAG_SECURE)
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                try {
                    window.setHideOverlayWindows(!effectiveExempt)
                } catch (_: Exception) {
                }
            }
            if (::rootContainer.isInitialized) {
                rootContainer.filterTouchesWhenObscured = !effectiveExempt
            }
            if (::webView.isInitialized) {
                webView.filterTouchesWhenObscured = !effectiveExempt
            }
        } catch (_: Exception) {
        }
    }

    private fun dispatchBiometricResult(ok: Boolean, error: String?) {
        if (!::webView.isInitialized) return
        val payload = JSONObject().apply {
            put("ok", ok)
            put("error", error ?: "")
        }.toString()
        runOnUiThread {
            webView.evaluateJavascript(
                "window.__jkOnBiometricResult && window.__jkOnBiometricResult($payload);",
                null
            )
        }
    }

    private fun verifyApkSignature(): Boolean {
        return try {
            val signatures = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                val info = packageManager.getPackageInfo(
                    packageName,
                    PackageManager.GET_SIGNING_CERTIFICATES
                )
                info.signingInfo?.apkContentsSigners ?: emptyArray()
            } else {
                @Suppress("DEPRECATION")
                val info = packageManager.getPackageInfo(packageName, PackageManager.GET_SIGNATURES)
                @Suppress("DEPRECATION")
                info.signatures ?: emptyArray()
            }
            val md = MessageDigest.getInstance("SHA-1")
            signatures.any { sig ->
                val digest = md.digest(sig.toByteArray())
                val hex = digest.joinToString("") { "%02x".format(it) }
                hex.equals(EXPECTED_SIGNING_SHA1, ignoreCase = true)
            }
        } catch (_: Exception) {
            true
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Reverse-engineering & repackaging tamper protection
        WebView.setWebContentsDebuggingEnabled(false)
        if (!verifyApkSignature()) {
            Toast.makeText(
                this,
                "App integrity check failed. Please install the official JK Store APK.",
                Toast.LENGTH_LONG
            ).show()
            finish()
            return
        }

        configureEdgeToEdgeDisplay()
        setContentView(R.layout.activity_main)

        rootContainer = findViewById(R.id.rootContainer)
        webView = findViewById(R.id.webView)
        progressBar = findViewById(R.id.progressBar)
        splashOverlay = findViewById(R.id.splashOverlay)
        offlineContainer = findViewById(R.id.offlineContainer)
        retryButton = findViewById(R.id.retryButton)

        // Default-LOCKED everywhere, including JK Manager APK (zero screenshot/overlay bypass)
        screenProtectionExempt = false
        applyScreenAndOverlayProtection(false)

        // Zero-flicker cold-launch dark/light surface alignment
        val savedDark = try {
            getSharedPreferences("jk_store_prefs", Context.MODE_PRIVATE).getBoolean("dark_mode", false)
        } catch (_: Exception) {
            false
        }
        if (savedDark) {
            val darkBg = Color.parseColor("#090D16")
            rootContainer.setBackgroundColor(darkBg)
            splashOverlay.setBackgroundColor(darkBg)
            webView.setBackgroundColor(darkBg)
            findViewById<TextView?>(R.id.splashTitleText)?.setTextColor(Color.WHITE)
            findViewById<TextView?>(R.id.splashVersionText)?.setTextColor(Color.parseColor("#CBD5E1"))
            findViewById<TextView?>(R.id.splashMadeInIndiaTitle)?.setTextColor(Color.WHITE)
            findViewById<TextView?>(R.id.splashMadeInIndiaSub)?.setTextColor(Color.parseColor("#94A3B8"))
            val controller = WindowInsetsControllerCompat(window, window.decorView)
            controller.isAppearanceLightStatusBars = false
            controller.isAppearanceLightNavigationBars = false
        }

        // Show live installed app version below App Name + smooth 3D physics tilt on Made in India badge
        findViewById<TextView?>(R.id.splashVersionText)?.text =
            "Version v${BuildConfig.VERSION_NAME} · Build ${BuildConfig.VERSION_CODE}"
        findViewById<View?>(R.id.splashMadeInIndiaCard)?.let { badge ->
            val density = resources.displayMetrics.density
            badge.cameraDistance = 6000f * density
            android.animation.ObjectAnimator.ofFloat(badge, "rotationY", -6f, 6f, -6f).apply {
                duration = 3200L
                repeatCount = android.animation.ValueAnimator.INFINITE
                interpolator = android.view.animation.AccelerateDecelerateInterpolator()
                start()
            }
            android.animation.ObjectAnimator.ofFloat(badge, "translationY", 0f, -6f * density, 0f).apply {
                duration = 2800L
                repeatCount = android.animation.ValueAnimator.INFINITE
                interpolator = android.view.animation.AccelerateDecelerateInterpolator()
                start()
            }
        }

        applyResponsiveSystemInsets()

        assetLoader = WebViewAssetLoader.Builder()
            .setDomain(LOCAL_APP_HOST)
            .addPathHandler("/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        createNotificationChannels()
        JKPushEngine.ensureChannels(this)
        JKPushEngine.scheduleAllBackgroundJobs(this)
        subscribeToFirebaseTopicsSafe()
        captureDeepRouteFromIntent(intent)
        requestRuntimePermissionsIfNeeded()
        registerApkDownloadReceiver()
        registerLiveNetworkMonitor()
        configureWebView()

        retryButton.setOnClickListener {
            offlineContainer.visibility = View.GONE
            webView.visibility = View.VISIBLE
            webView.loadUrl(LOCAL_APP_URL)
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (authDialog?.isShowing == true) {
                    closeAuthPopup()
                    return
                }
                webView.evaluateJavascript(
                    "(function(){ return window.__jkHandleHardwareBack ? window.__jkHandleHardwareBack() : false; })()"
                ) { result ->
                    if (result == "true") {
                        return@evaluateJavascript
                    }
                    if (webView.canGoBack()) {
                        webView.goBack()
                        return@evaluateJavascript
                    }
                    val now = System.currentTimeMillis()
                    if (now - lastBackPressMs < 2000L) {
                        finish()
                    } else {
                        lastBackPressMs = now
                        Toast.makeText(
                            this@MainActivity,
                            "Press back again to exit",
                            Toast.LENGTH_SHORT
                        ).show()
                    }
                }
            }
        })

        webView.loadUrl(LOCAL_APP_URL)
    }

    override fun onResume() {
        super.onResume()
        applyScreenAndOverlayProtection(screenProtectionExempt)
        JKPushEngine.scheduleAllBackgroundJobs(this)
        if (::webView.isInitialized) {
            injectSafeAreaCss()
            dispatchNetworkState(isNetworkConnected())
            dispatchDeviceSecurityState()
            webView.evaluateJavascript("window.__jkOnAppResume && window.__jkOnAppResume();", null)
        }
        val queuedPath = pendingInstallApkPath
        if (!queuedPath.isNullOrBlank()) {
            val canInstall = Build.VERSION.SDK_INT < Build.VERSION_CODES.O || packageManager.canRequestPackageInstalls()
            if (canInstall) {
                pendingInstallApkPath = null
                val apkFile = File(queuedPath)
                if (apkFile.exists()) {
                    val key = installerLaunchedForKey ?: "apk"
                    dispatchApkDownloadState(key, "installing", 100, 0L, 0L, null)
                    installDownloadedApkFile(apkFile)
                } else {
                    val key = installerLaunchedForKey ?: "apk"
                    installerLaunchedForKey = null
                    dispatchApkDownloadState(key, "failed", 0, 0L, 0L, "Downloaded APK file not found. Please tap Update again.")
                }
            } else {
                // User returned from Settings without granting Install Unknown Apps permission
                val key = installerLaunchedForKey ?: "apk"
                pendingInstallApkPath = null
                installerLaunchedForKey = null
                dispatchApkDownloadState(
                    key,
                    "failed",
                    0,
                    0L,
                    0L,
                    "Please allow 'Install unknown apps' for JK Store in Settings, then tap Update again."
                )
            }
        } else {
            val finishedKey = installerLaunchedForKey
            if (!finishedKey.isNullOrBlank()) {
                installerLaunchedForKey = null
                dispatchApkDownloadState(finishedKey, "completed", 100, 0L, 0L, null)
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        captureDeepRouteFromIntent(intent)
    }

    private fun captureDeepRouteFromIntent(intent: Intent?) {
        val route = intent?.getStringExtra(EXTRA_DEEP_ROUTE)?.trim().orEmpty()
        if (route.isEmpty()) return
        pendingDeepRoute = route
        intent?.removeExtra(EXTRA_DEEP_ROUTE)
        if (::webView.isInitialized) {
            val quoted = JSONObject.quote(route)
            runOnUiThread {
                webView.evaluateJavascript(
                    "window.__jkOnNotificationTap && window.__jkOnNotificationTap($quoted);",
                    null
                )
            }
        }
    }

    private fun createNotificationChannels() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return
        try {
            val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            val alertsChannel = NotificationChannel(
                CHANNEL_ALERTS,
                "JK Store Push Notifications",
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = "Live announcements, app alerts, and support replies from JK Store"
                enableVibration(true)
                enableLights(true)
                lightColor = Color.parseColor("#059669")
                setShowBadge(true)
            }
            val updatesChannel = NotificationChannel(
                CHANNEL_UPDATES,
                "JK Store Updates",
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = "High-priority store and app update alerts"
                enableVibration(true)
                enableLights(true)
                lightColor = Color.parseColor("#059669")
                setShowBadge(true)
            }
            nm.createNotificationChannel(alertsChannel)
            nm.createNotificationChannel(updatesChannel)
        } catch (_: Exception) {
        }
    }

    private fun subscribeToFirebaseTopicsSafe() {
        try {
            val fcmClass = Class.forName("com.google.firebase.messaging.FirebaseMessaging")
            val instance = fcmClass.getMethod("getInstance").invoke(null) ?: return
            val subMethod = fcmClass.getMethod("subscribeToTopic", String::class.java)
            subMethod.invoke(instance, "all_users")
            subMethod.invoke(instance, "store_updates")
        } catch (_: Exception) {
            // Firebase Messaging optional if google-services.json wasn't bundled
        }
    }

    private fun postHeadsUpNotification(
        title: String,
        body: String,
        isUpdate: Boolean,
        deepRoute: String
    ) {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
                ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS)
                != PackageManager.PERMISSION_GRANTED
            ) {
                return
            }
            createNotificationChannels()
            val channelId = if (isUpdate) CHANNEL_UPDATES else CHANNEL_ALERTS
            val tapIntent = Intent(this, MainActivity::class.java).apply {
                flags = Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP
                putExtra(EXTRA_DEEP_ROUTE, deepRoute)
            }
            notificationSeq += 1
            val pendingIntent = PendingIntent.getActivity(
                this,
                notificationSeq,
                tapIntent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            val builder = NotificationCompat.Builder(this, channelId)
                .setSmallIcon(R.drawable.ic_launcher_foreground)
                .setColor(Color.parseColor("#059669"))
                .setContentTitle(title)
                .setContentText(body)
                .setStyle(NotificationCompat.BigTextStyle().bigText(body))
                .setPriority(NotificationCompat.PRIORITY_MAX)
                .setDefaults(NotificationCompat.DEFAULT_ALL)
                .setCategory(
                    if (isUpdate) NotificationCompat.CATEGORY_STATUS
                    else NotificationCompat.CATEGORY_MESSAGE
                )
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setAutoCancel(true)
                .setContentIntent(pendingIntent)

            NotificationManagerCompat.from(this).notify(notificationSeq, builder.build())
        } catch (_: Exception) {
        }
    }

    override fun onStop() {
        super.onStop()
        if (::webView.isInitialized) {
            webView.evaluateJavascript("window.__jkOnAppBackground && window.__jkOnAppBackground();", null)
        }
    }

    private fun configureEdgeToEdgeDisplay() {
        WindowCompat.setDecorFitsSystemWindows(window, false)
        @Suppress("DEPRECATION")
        window.statusBarColor = Color.TRANSPARENT
        @Suppress("DEPRECATION")
        window.navigationBarColor = Color.TRANSPARENT

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            window.attributes = window.attributes.apply {
                layoutInDisplayCutoutMode =
                    WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
            }
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            window.isNavigationBarContrastEnforced = false
            window.isStatusBarContrastEnforced = false
        }

        val controller = WindowInsetsControllerCompat(window, window.decorView)
        controller.isAppearanceLightStatusBars = true
        controller.isAppearanceLightNavigationBars = true
    }

    private fun injectSafeAreaCss() {
        if (!::webView.isInitialized) return
        val js = "document.documentElement.style.setProperty('--jk-safe-top','${safeTopDp}px');" +
            "document.documentElement.style.setProperty('--jk-safe-bottom','${safeBottomDp}px');" +
            "document.documentElement.style.setProperty('--jk-safe-left','${safeLeftDp}px');" +
            "document.documentElement.style.setProperty('--jk-safe-right','${safeRightDp}px');"
        runOnUiThread {
            webView.evaluateJavascript(js, null)
        }
    }

    private fun applyResponsiveSystemInsets() {
        ViewCompat.setOnApplyWindowInsetsListener(rootContainer) { view, windowInsets ->
            val systemBars = windowInsets.getInsets(
                WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout()
            )
            val ime = windowInsets.getInsets(WindowInsetsCompat.Type.ime())
            val density = resources.displayMetrics.density.coerceAtLeast(1f)

            safeTopDp = kotlin.math.ceil((systemBars.top / density).toDouble()).toInt()
            safeBottomDp = if (ime.bottom > 0) 0 else kotlin.math.ceil((systemBars.bottom / density).toDouble()).toInt()
            safeLeftDp = kotlin.math.ceil((systemBars.left / density).toDouble()).toInt()
            safeRightDp = kotlin.math.ceil((systemBars.right / density).toDouble()).toInt()

            // True full-screen edge-to-edge WebView; only pad bottom for IME keyboard
            view.setPadding(0, 0, 0, ime.bottom)
            injectSafeAreaCss()
            WindowInsetsCompat.CONSUMED
        }
        ViewCompat.requestApplyInsets(rootContainer)
    }

    private fun cleanChromeUserAgent(defaultUa: String): String {
        return defaultUa
            .replace("; wv)", ")")
            .replace("; wv;", ";")
            .replace("Version/4.0 ", "")
    }

    private fun isTrustedAuthHost(host: String): Boolean {
        val h = host.lowercase()
        return h == LOCAL_APP_HOST ||
            h == "accounts.google.com" ||
            h == "accounts.youtube.com" ||
            h.endsWith(".firebaseapp.com") ||
            h.endsWith(".google.com") ||
            h.endsWith(".gstatic.com") ||
            h.endsWith(".googleapis.com")
    }

    private fun hideSplashOverlay() {
        if (splashOverlay.visibility == View.VISIBLE) {
            splashOverlay.animate()
                .alpha(0f)
                .setDuration(220L)
                .withEndAction {
                    splashOverlay.visibility = View.GONE
                }
                .start()
        }
    }

    private fun hasFileMediaPermission(): Boolean {
        // File uploads use Android Storage Access Framework (ACTION_OPEN_DOCUMENT) and
        // backups use MediaStore.Downloads, so no dangerous storage/media permissions are required.
        return true
    }

    private fun requestRuntimePermissionsIfNeeded(): Boolean {
        val missing = mutableListOf<String>()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS)
                != PackageManager.PERMISSION_GRANTED
            ) {
                missing.add(Manifest.permission.POST_NOTIFICATIONS)
            }
        }
        if (missing.isNotEmpty()) {
            runtimePermissionsLauncher.launch(missing.toTypedArray())
            return true
        }
        return false
    }

    private fun registerApkDownloadReceiver() {
        val filter = IntentFilter(DownloadManager.ACTION_DOWNLOAD_COMPLETE)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            registerReceiver(downloadCompleteReceiver, filter, RECEIVER_NOT_EXPORTED)
        } else {
            @Suppress("DEPRECATION")
            registerReceiver(downloadCompleteReceiver, filter)
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun configureWebView() {
        val settings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.databaseEnabled = true
        settings.loadWithOverviewMode = true
        settings.useWideViewPort = true
        settings.setSupportZoom(false)
        settings.builtInZoomControls = false
        settings.displayZoomControls = false
        settings.textZoom = 100
        settings.allowFileAccess = false
        settings.allowContentAccess = false
        @Suppress("DEPRECATION")
        settings.allowFileAccessFromFileURLs = false
        @Suppress("DEPRECATION")
        settings.allowUniversalAccessFromFileURLs = false
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            settings.safeBrowsingEnabled = true
        }
        settings.mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
        settings.setSupportMultipleWindows(true)
        settings.javaScriptCanOpenWindowsAutomatically = true
        settings.cacheMode = WebSettings.LOAD_DEFAULT
        settings.userAgentString = cleanChromeUserAgent(settings.userAgentString)

        webView.overScrollMode = View.OVER_SCROLL_NEVER
        webView.isVerticalScrollBarEnabled = false
        webView.isHorizontalScrollBarEnabled = false
        webView.addJavascriptInterface(NativeAppBridge(), "JKStoreNative")

        CookieManager.getInstance().setAcceptCookie(true)
        CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true)

        webView.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(
                webView: WebView?,
                callback: ValueCallback<Array<Uri>>?,
                fileChooserParams: FileChooserParams?
            ): Boolean {
                filePathCallback?.onReceiveValue(null)
                filePathCallback = callback

                val acceptTypes = fileChooserParams?.acceptTypes
                    ?.map { it.trim().lowercase() }
                    ?.filter { it.isNotEmpty() }
                    ?: emptyList()

                val onlyImages = acceptTypes.isNotEmpty() && acceptTypes.all {
                    it.startsWith("image/") || it == ".png" || it == ".jpg" || it == ".jpeg" || it == ".webp" || it == ".svg"
                }

                val allowMultiple = fileChooserParams?.mode == FileChooserParams.MODE_OPEN_MULTIPLE

                val primaryIntent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
                    addCategory(Intent.CATEGORY_OPENABLE)
                    addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                    type = if (onlyImages) "image/*" else "*/*"
                    if (allowMultiple) {
                        putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
                    }
                }

                return try {
                    fileChooserLauncher.launch(primaryIntent)
                    true
                } catch (_: Exception) {
                    try {
                        val fallbackIntent = Intent(Intent.ACTION_GET_CONTENT).apply {
                            addCategory(Intent.CATEGORY_OPENABLE)
                            type = if (onlyImages) "image/*" else "*/*"
                            if (allowMultiple) {
                                putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
                            }
                        }
                        fileChooserLauncher.launch(Intent.createChooser(fallbackIntent, "Select file"))
                        true
                    } catch (_: Exception) {
                        filePathCallback?.onReceiveValue(null)
                        filePathCallback = null
                        Toast.makeText(
                            this@MainActivity,
                            "Unable to open file picker on this device.",
                            Toast.LENGTH_SHORT
                        ).show()
                        false
                    }
                }
            }

            override fun onProgressChanged(view: WebView?, newProgress: Int) {
                progressBar.progress = newProgress
                progressBar.visibility = if (newProgress in 1..99 && splashOverlay.visibility != View.VISIBLE) {
                    View.VISIBLE
                } else {
                    View.GONE
                }
            }

            override fun onCreateWindow(
                view: WebView?,
                isDialog: Boolean,
                isUserGesture: Boolean,
                resultMsg: Message?
            ): Boolean {
                val transport = resultMsg?.obj as? WebView.WebViewTransport ?: return false
                closeAuthPopup()

                val popupWebView = WebView(this@MainActivity).apply {
                    layoutParams = ViewGroup.LayoutParams(
                        ViewGroup.LayoutParams.MATCH_PARENT,
                        ViewGroup.LayoutParams.MATCH_PARENT
                    )
                    this.settings.javaScriptEnabled = true
                    this.settings.domStorageEnabled = true
                    this.settings.databaseEnabled = true
                    this.settings.allowFileAccess = false
                    this.settings.allowContentAccess = false
                    this.settings.mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
                    this.settings.setSupportMultipleWindows(false)
                    this.settings.userAgentString = cleanChromeUserAgent(this.settings.userAgentString)
                }

                CookieManager.getInstance().setAcceptCookie(true)
                CookieManager.getInstance().setAcceptThirdPartyCookies(popupWebView, true)

                popupWebView.webChromeClient = object : WebChromeClient() {
                    override fun onCloseWindow(window: WebView?) {
                        closeAuthPopup()
                    }
                }

                popupWebView.webViewClient = object : WebViewClient() {
                    override fun shouldInterceptRequest(
                        v: WebView?,
                        request: WebResourceRequest?
                    ): WebResourceResponse? {
                        val uri = request?.url ?: return null
                        if (uri.host.equals(LOCAL_APP_HOST, ignoreCase = true)) {
                            return assetLoader.shouldInterceptRequest(uri)
                        }
                        return super.shouldInterceptRequest(v, request)
                    }

                    override fun shouldOverrideUrlLoading(
                        v: WebView?,
                        request: WebResourceRequest?
                    ): Boolean {
                        val uri = request?.url ?: return false
                        val scheme = uri.scheme?.lowercase() ?: return true
                        if (scheme != "https") {
                            closeAuthPopup()
                            return true
                        }
                        val host = uri.host?.lowercase() ?: return true
                        if (isTrustedAuthHost(host)) {
                            return false
                        }
                        closeAuthPopup()
                        val pathLower = uri.path?.lowercase() ?: ""
                        if (pathLower.endsWith(".apk") || pathLower.endsWith(".zip")) {
                            startSecureDownload(
                                uri.toString(),
                                webView.settings.userAgentString,
                                "",
                                "application/vnd.android.package-archive"
                            )
                            return true
                        }
                        try {
                            val customTabs = CustomTabsIntent.Builder().setShowTitle(true).build()
                            customTabs.launchUrl(this@MainActivity, uri)
                        } catch (_: Exception) {
                            try {
                                startActivity(Intent(Intent.ACTION_VIEW, uri))
                            } catch (_: Exception) {
                            }
                        }
                        return true
                    }

                    override fun onReceivedSslError(
                        v: WebView?,
                        handler: SslErrorHandler?,
                        error: SslError?
                    ) {
                        handler?.cancel()
                    }
                }

                val dialog = Dialog(this@MainActivity, android.R.style.Theme_DeviceDefault_Light_NoActionBar_Fullscreen)
                dialog.setContentView(popupWebView)
                dialog.setOnCancelListener { closeAuthPopup() }
                dialog.show()

                authPopupWebView = popupWebView
                authDialog = dialog

                transport.webView = popupWebView
                resultMsg.sendToTarget()
                return true
            }

            override fun onCloseWindow(window: WebView?) {
                closeAuthPopup()
            }
        }

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView?,
                request: WebResourceRequest?
            ): WebResourceResponse? {
                val uri = request?.url ?: return null
                if (uri.host.equals(LOCAL_APP_HOST, ignoreCase = true)) {
                    val assetResponse = assetLoader.shouldInterceptRequest(uri)
                    if (assetResponse != null) {
                        return assetResponse
                    }
                    if (request.isForMainFrame) {
                        return assetLoader.shouldInterceptRequest(Uri.parse(LOCAL_APP_URL))
                    }
                }
                return super.shouldInterceptRequest(view, request)
            }

            override fun onPageStarted(view: WebView?, url: String?, favicon: Bitmap?) {
                offlineContainer.visibility = View.GONE
                webView.visibility = View.VISIBLE
            }

            override fun onPageFinished(view: WebView?, url: String?) {
                ViewCompat.requestApplyInsets(rootContainer)
                injectSafeAreaCss()
                rootContainer.postDelayed({ injectSafeAreaCss() }, 180L)
                dispatchNetworkState(isNetworkConnected())
                dispatchDeviceSecurityState()
                // Wait cleanly for React notifyAppReady() to prevent auth/splash flicker, with safety fallback
                splashOverlay.postDelayed({ hideSplashOverlay() }, 1800L)
            }

            override fun shouldOverrideUrlLoading(
                view: WebView?,
                request: WebResourceRequest?
            ): Boolean {
                val uri = request?.url ?: return false
                val scheme = uri.scheme?.lowercase() ?: return true
                if (scheme != "https") {
                    return true
                }

                val host = uri.host?.lowercase() ?: return true
                if (isTrustedAuthHost(host)) {
                    return false
                }

                val pathLower = uri.path?.lowercase() ?: ""
                if (pathLower.endsWith(".apk") || pathLower.endsWith(".zip")) {
                    startSecureDownload(uri.toString(), webView.settings.userAgentString, "", "application/vnd.android.package-archive")
                    return true
                }

                try {
                    val customTabs = CustomTabsIntent.Builder().setShowTitle(true).build()
                    customTabs.launchUrl(this@MainActivity, uri)
                } catch (_: Exception) {
                    startActivity(Intent(Intent.ACTION_VIEW, uri))
                }
                return true
            }

            override fun onReceivedError(
                view: WebView?,
                request: WebResourceRequest?,
                error: WebResourceError?
            ) {
                if (request?.isForMainFrame == true) {
                    hideSplashOverlay()
                    val urlStr = request.url?.toString() ?: ""
                    if (!urlStr.startsWith("https://$LOCAL_APP_HOST")) {
                        webView.loadUrl(LOCAL_APP_URL)
                    } else {
                        webView.visibility = View.GONE
                        offlineContainer.visibility = View.VISIBLE
                    }
                }
            }

            override fun onReceivedSslError(
                view: WebView?,
                handler: SslErrorHandler?,
                error: SslError?
            ) {
                handler?.cancel()
            }
        }

        webView.setDownloadListener(DownloadListener { url, userAgent, contentDisposition, mimeType, _ ->
            if (!url.startsWith("https://", ignoreCase = true)) {
                Toast.makeText(this, "Only secure HTTPS downloads are supported.", Toast.LENGTH_SHORT).show()
                return@DownloadListener
            }
            startSecureDownload(url, userAgent, contentDisposition, mimeType)
        })
    }

    private fun closeAuthPopup() {
        try {
            authPopupWebView?.destroy()
        } catch (_: Exception) {
        }
        authPopupWebView = null
        try {
            if (authDialog?.isShowing == true) {
                authDialog?.dismiss()
            }
        } catch (_: Exception) {
        }
        authDialog = null
    }

    private fun dispatchApkDownloadState(
        key: String,
        status: String,
        progress: Int,
        downloadedBytes: Long,
        totalBytes: Long,
        error: String? = null
    ) {
        if (!::webView.isInitialized) return
        val payload = JSONObject().apply {
            put("key", key)
            put("status", status)
            put("progress", progress.coerceIn(0, 100))
            put("downloadedBytes", downloadedBytes)
            put("totalBytes", totalBytes)
            if (!error.isNullOrBlank()) put("error", error)
        }.toString()
        runOnUiThread {
            webView.evaluateJavascript(
                "window.__jkOnApkDownloadState && window.__jkOnApkDownloadState($payload);",
                null
            )
        }
    }

    private fun startDownloadProgressMonitor(
        downloadId: Long,
        itemKey: String,
        fallbackFileName: String
    ) {
        downloadProgressJob?.cancel()
        downloadProgressJob = lifecycleScope.launch {
            val dm = getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager
            while (isActive && pendingApkDownloadId == downloadId) {
                var finished = false
                try {
                    dm.query(DownloadManager.Query().setFilterById(downloadId))?.use { cursor ->
                        if (!cursor.moveToFirst()) {
                            finished = true
                            pendingApkDownloadId = -1L
                            activeDownloadKey = null
                            dispatchApkDownloadState(itemKey, "cancelled", 0, 0L, 0L, null)
                        } else {
                            val statusIdx = cursor.getColumnIndex(DownloadManager.COLUMN_STATUS)
                            val dlIdx = cursor.getColumnIndex(DownloadManager.COLUMN_BYTES_DOWNLOADED_SO_FAR)
                            val totalIdx = cursor.getColumnIndex(DownloadManager.COLUMN_TOTAL_SIZE_BYTES)
                            val localUriIdx = cursor.getColumnIndex(DownloadManager.COLUMN_LOCAL_URI)

                            val status = if (statusIdx >= 0) cursor.getInt(statusIdx) else -1
                            val downloaded = if (dlIdx >= 0) cursor.getLong(dlIdx).coerceAtLeast(0L) else 0L
                            val total = if (totalIdx >= 0) cursor.getLong(totalIdx).coerceAtLeast(0L) else 0L

                            when (status) {
                                DownloadManager.STATUS_PENDING,
                                DownloadManager.STATUS_RUNNING,
                                DownloadManager.STATUS_PAUSED -> {
                                    val pct = if (total > 0L) {
                                        ((downloaded * 100L) / total).toInt().coerceIn(0, 99)
                                    } else {
                                        0
                                    }
                                    dispatchApkDownloadState(itemKey, "downloading", pct, downloaded, total, null)
                                }
                                DownloadManager.STATUS_SUCCESSFUL -> {
                                    finished = true
                                    pendingApkDownloadId = -1L
                                    pendingApkFileName = null
                                    activeDownloadKey = null
                                    dispatchApkDownloadState(itemKey, "installing", 100, total, total, null)
                                    installerLaunchedForKey = itemKey
                                    var resolvedFile: File? = null
                                    if (localUriIdx >= 0) {
                                        val uriStr = cursor.getString(localUriIdx)
                                        val path = if (!uriStr.isNullOrBlank()) Uri.parse(uriStr).path else null
                                        if (!path.isNullOrBlank()) {
                                            val candidate = File(path)
                                            if (candidate.exists()) resolvedFile = candidate
                                        }
                                    }
                                    runOnUiThread {
                                        if (resolvedFile != null) {
                                            installDownloadedApkFile(resolvedFile!!)
                                        } else {
                                            installDownloadedApk(fallbackFileName)
                                        }
                                    }
                                }
                                DownloadManager.STATUS_FAILED -> {
                                    finished = true
                                    pendingApkDownloadId = -1L
                                    pendingApkFileName = null
                                    activeDownloadKey = null
                                    dispatchApkDownloadState(
                                        itemKey,
                                        "failed",
                                        0,
                                        downloaded,
                                        total,
                                        "Download failed. Please check your internet connection and try again."
                                    )
                                }
                            }
                        }
                    }
                } catch (_: Exception) {
                }
                if (finished) break
                delay(300)
            }
        }
    }

    private fun startSecureDownload(
        url: String,
        userAgent: String,
        contentDisposition: String,
        mimeType: String,
        itemKey: String = "apk",
        customFileName: String? = null,
        displayTitle: String? = null
    ) {
        if (isDeviceSecurityBlocked()) {
            dispatchDeviceSecurityState()
            dispatchApkDownloadState(
                itemKey,
                "failed",
                0,
                0L,
                0L,
                "Turn off VPN & Developer Mode to install updates."
            )
            return
        }
        try {
            val parsedUri = Uri.parse(url.trim())
            val scheme = parsedUri.scheme?.lowercase() ?: ""
            val host = parsedUri.host?.lowercase() ?: ""
            if (scheme != "https" || host.isBlank()) {
                dispatchApkDownloadState(
                    itemKey,
                    "failed",
                    0,
                    0L,
                    0L,
                    "Blocked unsafe download URL (HTTPS required)."
                )
                return
            }

            // Cancel any previous in-flight download cleanly
            if (pendingApkDownloadId != -1L) {
                try {
                    val prevDm = getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager
                    prevDm.remove(pendingApkDownloadId)
                } catch (_: Exception) {
                }
                downloadProgressJob?.cancel()
                downloadProgressJob = null
                pendingApkDownloadId = -1L
            }

            val guessed = if (!customFileName.isNullOrBlank()) {
                customFileName
            } else {
                URLUtil.guessFileName(url, contentDisposition, mimeType)
            }
            val rawName = guessed
                .replace(Regex("[^a-zA-Z0-9._-]"), "_")
                .replace(Regex("[.]{2,}"), ".")
                .trimStart('.')
                .ifBlank { "jk_store_download.apk" }
            val isApk = rawName.endsWith(".apk", ignoreCase = true) ||
                url.lowercase().contains(".apk") ||
                mimeType.equals("application/vnd.android.package-archive", ignoreCase = true)
            val fileName = if (isApk && !rawName.endsWith(".apk", ignoreCase = true)) {
                "${rawName}.apk"
            } else {
                rawName
            }

            // Remove any stale APK with the same filename (strictly confined inside app downloadsDir)
            try {
                val downloadsDir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS)
                if (downloadsDir != null) {
                    val baseCanonical = downloadsDir.canonicalPath + File.separator
                    val existing = File(downloadsDir, fileName)
                    if (existing.canonicalPath.startsWith(baseCanonical) && existing.exists()) {
                        existing.delete()
                    }
                }
            } catch (_: Exception) {
            }

            val resolvedMime = if (isApk) "application/vnd.android.package-archive" else mimeType
            val request = DownloadManager.Request(Uri.parse(url)).apply {
                if (resolvedMime.isNotBlank()) {
                    setMimeType(resolvedMime)
                }
                if (userAgent.isNotBlank()) {
                    addRequestHeader("User-Agent", userAgent)
                }
                setTitle(displayTitle?.ifBlank { fileName } ?: fileName)
                setDescription("Downloading from JK Store...")
                setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
                setDestinationInExternalFilesDir(this@MainActivity, Environment.DIRECTORY_DOWNLOADS, fileName)
            }

            val dm = getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager
            val downloadId = dm.enqueue(request)

            if (isApk) {
                pendingApkDownloadId = downloadId
                pendingApkFileName = fileName
                activeDownloadKey = itemKey
                dispatchApkDownloadState(itemKey, "downloading", 0, 0L, 0L, null)
                startDownloadProgressMonitor(downloadId, itemKey, fileName)
            }
        } catch (e: Exception) {
            dispatchApkDownloadState(
                itemKey,
                "failed",
                0,
                0L,
                0L,
                "Unable to start download. Please try again."
            )
        }
    }

    private fun installDownloadedApk(fileName: String) {
        val downloadsDir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS) ?: return
        val safeName = fileName.replace(Regex("[^a-zA-Z0-9._-]"), "_").replace(Regex("[.]{2,}"), ".").trimStart('.')
        if (safeName.isBlank()) return
        val target = File(downloadsDir, safeName)
        val baseCanonical = downloadsDir.canonicalPath + File.separator
        if (!target.canonicalPath.startsWith(baseCanonical)) return
        installDownloadedApkFile(target)
    }

    private fun installDownloadedApkFile(apkFile: File) {
        try {
            if (!apkFile.exists()) return

            // Strict Upgrade-Only Guard: allow old -> new upgrades, block new -> old downgrades
            val archiveInfo = try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                    packageManager.getPackageArchiveInfo(
                        apkFile.absolutePath,
                        PackageManager.PackageInfoFlags.of(0)
                    )
                } else {
                    @Suppress("DEPRECATION")
                    packageManager.getPackageArchiveInfo(apkFile.absolutePath, 0)
                }
            } catch (_: Exception) {
                null
            }

            if (archiveInfo != null) {
                val targetPkg = archiveInfo.packageName
                val targetCode = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                    archiveInfo.longVersionCode
                } else {
                    @Suppress("DEPRECATION")
                    archiveInfo.versionCode.toLong()
                }
                val installedInfo = try {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                        packageManager.getPackageInfo(targetPkg, PackageManager.PackageInfoFlags.of(0))
                    } else {
                        @Suppress("DEPRECATION")
                        packageManager.getPackageInfo(targetPkg, 0)
                    }
                } catch (_: Exception) {
                    null
                }
                if (installedInfo != null) {
                    val installedCode = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                        installedInfo.longVersionCode
                    } else {
                        @Suppress("DEPRECATION")
                        installedInfo.versionCode.toLong()
                    }
                    val installedVerName = installedInfo.versionName ?: installedCode.toString()
                    val targetVerName = archiveInfo.versionName ?: targetCode.toString()
                    if (targetCode < installedCode) {
                        try {
                            apkFile.delete()
                        } catch (_: Exception) {
                        }
                        val key = activeDownloadKey ?: "store_self"
                        dispatchApkDownloadState(
                            key,
                            "failed",
                            0,
                            0L,
                            0L,
                            "Downgrade blocked: v$installedVerName (Build $installedCode) is already installed. Older v$targetVerName cannot replace a newer version."
                        )
                        Toast.makeText(
                            this,
                            "Downgrade blocked: newer v$installedVerName is already installed.",
                            Toast.LENGTH_LONG
                        ).show()
                        return
                    }
                }
            }

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !packageManager.canRequestPackageInstalls()) {
                pendingInstallApkPath = apkFile.absolutePath
                Toast.makeText(
                    this,
                    "Allow 'Install unknown apps' to update without uninstalling.",
                    Toast.LENGTH_LONG
                ).show()
                try {
                    val settingsIntent = Intent(
                        Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                        Uri.parse("package:$packageName")
                    )
                    startActivity(settingsIntent)
                } catch (_: Exception) {
                }
                return
            }

            val apkUri = FileProvider.getUriForFile(
                this,
                "${packageName}.fileprovider",
                apkFile
            )

            val installIntent = Intent(Intent.ACTION_VIEW).apply {
                setDataAndType(apkUri, "application/vnd.android.package-archive")
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            startActivity(installIntent)
        } catch (e: Exception) {
            Toast.makeText(
                this,
                "Download complete. Open your Downloads folder to install.",
                Toast.LENGTH_LONG
            ).show()
        }
    }

    override fun onDestroy() {
        downloadProgressJob?.cancel()
        downloadProgressJob = null
        filePathCallback?.onReceiveValue(null)
        filePathCallback = null
        closeAuthPopup()
        if (networkCallbackRegistered) {
            try {
                connectivityManager?.unregisterNetworkCallback(networkCallback)
            } catch (_: Exception) {
            }
            networkCallbackRegistered = false
        }
        if (vpnCallbackRegistered) {
            try {
                connectivityManager?.unregisterNetworkCallback(vpnCallback)
            } catch (_: Exception) {
            }
            vpnCallbackRegistered = false
        }
        try {
            unregisterReceiver(downloadCompleteReceiver)
        } catch (_: Exception) {
        }
        super.onDestroy()
    }
}
