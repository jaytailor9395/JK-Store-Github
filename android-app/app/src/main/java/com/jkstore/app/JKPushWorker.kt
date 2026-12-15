package com.jkstore.app

import android.content.Context
import android.content.pm.PackageManager
import android.os.Build
import androidx.work.CoroutineWorker
import androidx.work.WorkerParameters
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.io.BufferedReader
import java.io.InputStreamReader
import java.net.HttpURLConnection
import java.net.URL

class JKPushWorker(
    appContext: Context,
    params: WorkerParameters
) : CoroutineWorker(appContext, params) {

    override suspend fun doWork(): Result = withContext(Dispatchers.IO) {
        try {
            val prefs = applicationContext.getSharedPreferences(JKPushEngine.PREFS_NAME, Context.MODE_PRIVATE)
            val configuredApi = prefs.getString(JKPushEngine.KEY_API_BASE, "")?.trim().orEmpty()
                .ifEmpty { applicationContext.getString(R.string.jk_api_base_url).trim() }
                .trimEnd('/')

            val candidateUrls = mutableListOf<String>()
            // Skip private dev-only proxy URLs that return HTML auth walls instead of JSON
            if (
                configuredApi.startsWith("https://") &&
                !configuredApi.contains("ais-dev-", ignoreCase = true)
            ) {
                candidateUrls.add("$configuredApi/api/push/feed?t=${System.currentTimeMillis() / 60000L}")
            }
            candidateUrls.add("${JKPushEngine.FALLBACK_GITHUB_FEED_URL}?t=${System.currentTimeMillis() / 60000L}")

            var rawJson: String? = null
            for (feedUrl in candidateUrls) {
                val fetched = fetchUrl(feedUrl)?.trim()
                if (!fetched.isNullOrEmpty() && fetched.startsWith("{")) {
                    rawJson = fetched
                    break
                }
            }

            if (rawJson.isNullOrBlank()) {
                return@withContext Result.retry()
            }

            val root = JSONObject(rawJson)
            val ownVersionCode = getOwnLongVersionCode()
            val nowMs = System.currentTimeMillis()
            val ttl24hMs = 24L * 60L * 60L * 1000L

            // 1. Check Broadcast & Update Push Notifications (24h auto-expiry window, fires even when closed!)
            val notifications = root.optJSONArray("notifications") ?: JSONArray()
            val alreadySeeded = prefs.getBoolean(JKPushEngine.KEY_SEEDED, false)
            val seenSet = prefs.getStringSet(JKPushEngine.KEY_SEEN_IDS, emptySet())?.toMutableSet()
                ?: mutableSetOf()
            var seenChanged = false

            if (!alreadySeeded) {
                // First background check on fresh install: notify up to 2 recent alerts created within 24 hours
                var initialFired = 0
                for (i in 0 until notifications.length()) {
                    val item = notifications.optJSONObject(i) ?: continue
                    val id = item.optString("id").trim()
                    if (id.isEmpty()) continue
                    val createdAt = item.optLong("createdAt", 0L)
                    val isFresh24h = createdAt <= 0L || (nowMs - createdAt) <= ttl24hMs
                    if (initialFired < 2 && isFresh24h) {
                        val title = item.optString("title").trim().ifEmpty { "JK Store Alert" }
                        val body = item.optString("body").trim()
                        val kind = item.optString("kind").trim()
                        val targetAppId = item.optString("targetAppId").trim()
                        if (body.isNotEmpty()) {
                            val isUpd = kind.equals("store_update", true) || kind.equals("app_update", true)
                            val route = if (targetAppId.isNotEmpty()) "app:$targetAppId" else if (isUpd) "updates" else "notifications"
                            JKPushEngine.showBankingHeadsUp(applicationContext, title, body, isUpd, route, "notif_$id")
                            initialFired += 1
                        }
                    }
                    seenSet.add(id)
                }
                prefs.edit()
                    .putBoolean(JKPushEngine.KEY_SEEDED, true)
                    .putStringSet(JKPushEngine.KEY_SEEN_IDS, seenSet.toList().takeLast(120).toSet())
                    .apply()
            } else {
                var fired = 0
                for (i in 0 until notifications.length()) {
                    val item = notifications.optJSONObject(i) ?: continue
                    val id = item.optString("id").trim()
                    if (id.isEmpty() || seenSet.contains(id)) continue
                    seenSet.add(id)
                    seenChanged = true
                    val createdAt = item.optLong("createdAt", 0L)
                    if (createdAt > 0L && (nowMs - createdAt) > ttl24hMs) continue
                    if (fired < 3) {
                        val title = item.optString("title").trim().ifEmpty { "JK Store" }
                        val body = item.optString("body").trim()
                        val kind = item.optString("kind").trim()
                        val targetAppId = item.optString("targetAppId").trim()
                        if (body.isNotEmpty()) {
                            val isUpd = kind.equals("store_update", true) || kind.equals("app_update", true)
                            val route = if (targetAppId.isNotEmpty()) "app:$targetAppId" else if (isUpd) "updates" else "notifications"
                            JKPushEngine.showBankingHeadsUp(applicationContext, title, body, isUpd, route, "notif_$id")
                            fired += 1
                        }
                    }
                }
                if (seenChanged) {
                    prefs.edit()
                        .putStringSet(JKPushEngine.KEY_SEEN_IDS, seenSet.toList().takeLast(120).toSet())
                        .apply()
                }
            }

            // 2. Check JK Store App Self-Update (only notifies if feed versionCode > installed versionCode)
            var pendingUpdatesCount = 0
            var widgetSubtitle = "All apps up to date"
            val latestRelease = root.optJSONObject("latestRelease")
            if (latestRelease != null) {
                val relCode = latestRelease.optInt("versionCode", 0)
                val relVer = latestRelease.optString("version").trim()
                val relTitle = latestRelease.optString("title").trim()
                if (relCode > ownVersionCode && ownVersionCode > 0) {
                    pendingUpdatesCount += 1
                    widgetSubtitle = "JK Store v$relVer ready"
                    val lastNotifiedCode = prefs.getInt(JKPushEngine.KEY_LAST_RELEASE_CODE, 0)
                    if (relCode > lastNotifiedCode) {
                        JKPushEngine.showBankingHeadsUp(
                            applicationContext,
                            "JK Store v$relVer Update Ready",
                            if (relTitle.isNotEmpty()) relTitle else "Tap to install build #$relCode now.",
                            true,
                            "updates",
                            "store_release_$relCode"
                        )
                        prefs.edit().putInt(JKPushEngine.KEY_LAST_RELEASE_CODE, relCode).apply()
                    }
                }
            }

            // 3. Silent Background Update Checker for Installed Store Apps
            val appsArr = root.optJSONArray("apps") ?: JSONArray()
            val notifiedApps = prefs.getStringSet(JKPushEngine.KEY_NOTIFIED_APPS, emptySet())?.toMutableSet()
                ?: mutableSetOf()
            var appNotifChanged = false

            for (i in 0 until appsArr.length()) {
                val appObj = appsArr.optJSONObject(i) ?: continue
                val pkg = appObj.optString("packageName").trim()
                val appVerCode = appObj.optInt("versionCode", 0)
                val appVer = appObj.optString("version").trim()
                val appName = appObj.optString("name").trim()
                val appId = appObj.optString("id").trim()
                if (pkg.isEmpty() || appVerCode <= 0) continue

                val installedCode = getInstalledAppVersionCode(pkg)
                if (installedCode > 0 && appVerCode > installedCode) {
                    pendingUpdatesCount += 1
                    if (widgetSubtitle == "All apps up to date") {
                        widgetSubtitle = "$appName v$appVer available"
                    }
                    val sig = "$pkg@$appVerCode"
                    if (!notifiedApps.contains(sig)) {
                        notifiedApps.add(sig)
                        appNotifChanged = true
                        JKPushEngine.showBankingHeadsUp(
                            applicationContext,
                            "$appName Update Available",
                            "Version $appVer is ready on JK Store. Tap to update.",
                            true,
                            if (appId.isNotEmpty()) "app:$appId" else "updates",
                            "app_upd_$sig"
                        )
                    }
                }
            }
            if (appNotifChanged) {
                prefs.edit()
                    .putStringSet(JKPushEngine.KEY_NOTIFIED_APPS, notifiedApps.toList().takeLast(80).toSet())
                    .apply()
            }

            // 4. Refresh Home Screen Widget with live pending update count
            JKStoreWidgetProvider.updateAllWidgets(applicationContext, pendingUpdatesCount, widgetSubtitle)
            Result.success()
        } catch (_: Exception) {
            Result.retry()
        }
    }

    private fun getOwnLongVersionCode(): Long {
        return try {
            val info = applicationContext.packageManager.getPackageInfo(applicationContext.packageName, 0)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                info.longVersionCode
            } else {
                @Suppress("DEPRECATION")
                info.versionCode.toLong()
            }
        } catch (_: Exception) {
            0L
        }
    }

    private fun getInstalledAppVersionCode(pkg: String): Long {
        return try {
            val info = applicationContext.packageManager.getPackageInfo(pkg, 0)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                info.longVersionCode
            } else {
                @Suppress("DEPRECATION")
                info.versionCode.toLong()
            }
        } catch (_: PackageManager.NameNotFoundException) {
            -1L
        } catch (_: Exception) {
            -1L
        }
    }

    private fun fetchUrl(urlStr: String): String? {
        var conn: HttpURLConnection? = null
        return try {
            val url = URL(urlStr)
            conn = (url.openConnection() as HttpURLConnection).apply {
                requestMethod = "GET"
                connectTimeout = 9000
                readTimeout = 9000
                useCaches = false
                setRequestProperty("Accept", "application/json")
                setRequestProperty("Cache-Control", "no-cache")
            }
            if (conn.responseCode !in 200..299) return null
            BufferedReader(InputStreamReader(conn.inputStream)).use { reader ->
                val sb = StringBuilder()
                var line = reader.readLine()
                while (line != null && sb.length < 250_000) {
                    sb.append(line)
                    line = reader.readLine()
                }
                sb.toString()
            }
        } catch (_: Exception) {
            null
        } finally {
            conn?.disconnect()
        }
    }
}
