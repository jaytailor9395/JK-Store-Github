package com.jkstore.app

import android.Manifest
import android.app.AlarmManager
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Color
import android.media.AudioAttributes
import android.media.RingtoneManager
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import androidx.work.BackoffPolicy
import androidx.work.Constraints
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.ExistingWorkPolicy
import androidx.work.NetworkType
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.OutOfQuotaPolicy
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import java.util.concurrent.TimeUnit

object JKPushEngine {
    const val PREFS_NAME = "jk_push_state"
    const val KEY_API_BASE = "api_base_url"
    const val KEY_SEEN_IDS = "seen_notif_ids"
    const val KEY_SEEDED = "initial_seeded"
    const val KEY_LAST_RELEASE_CODE = "last_notified_release_code"
    const val KEY_NOTIFIED_APPS = "notified_app_versions"
    const val KEY_WIDGET_PENDING = "widget_pending_updates"
    const val KEY_WIDGET_SUBTITLE = "widget_subtitle"

    const val FALLBACK_GITHUB_FEED_URL =
        "https://raw.githubusercontent.com/jaytailor9395/JK-Store-Github/main/push-feed.json"

    private const val PERIODIC_WORK_NAME = "jk_store_bg_push_periodic"
    private const val IMMEDIATE_WORK_NAME = "jk_store_bg_push_now"
    private const val ALARM_REQUEST_CODE = 44019
    private const val ALARM_INTERVAL_MS = 3L * 60L * 1000L // 3-minute banking-grade pulse

    fun ensureChannels(context: Context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return
        try {
            val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            val soundUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION)
            val audioAttrs = AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_NOTIFICATION)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build()

            val alerts = NotificationChannel(
                MainActivity.CHANNEL_ALERTS,
                "JK Store Push Notifications",
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = "High-priority alerts, announcements, and app releases even when closed"
                enableVibration(true)
                vibrationPattern = longArrayOf(0L, 220L, 110L, 260L)
                enableLights(true)
                lightColor = Color.parseColor("#059669")
                lockscreenVisibility = Notification.VISIBILITY_PUBLIC
                setShowBadge(true)
                setSound(soundUri, audioAttrs)
            }

            val updates = NotificationChannel(
                MainActivity.CHANNEL_UPDATES,
                "JK Store Updates",
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = "Instant JK Store and installed app update alerts"
                enableVibration(true)
                vibrationPattern = longArrayOf(0L, 180L, 90L, 220L)
                enableLights(true)
                lightColor = Color.parseColor("#059669")
                lockscreenVisibility = Notification.VISIBILITY_PUBLIC
                setShowBadge(true)
                setSound(soundUri, audioAttrs)
            }

            nm.createNotificationChannel(alerts)
            nm.createNotificationChannel(updates)
        } catch (_: Exception) {
        }
    }

    fun showBankingHeadsUp(
        context: Context,
        title: String,
        body: String,
        isUpdate: Boolean,
        deepRoute: String,
        stableKey: String
    ) {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
                ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS)
                != PackageManager.PERMISSION_GRANTED
            ) {
                return
            }
            ensureChannels(context)
            val channelId = if (isUpdate) MainActivity.CHANNEL_UPDATES else MainActivity.CHANNEL_ALERTS
            val tapIntent = Intent(context, MainActivity::class.java).apply {
                flags = Intent.FLAG_ACTIVITY_NEW_TASK or
                    Intent.FLAG_ACTIVITY_SINGLE_TOP or
                    Intent.FLAG_ACTIVITY_CLEAR_TOP
                putExtra(MainActivity.EXTRA_DEEP_ROUTE, deepRoute)
            }
            val notifId = (stableKey.hashCode() and 0x7FFFFFFF).coerceAtLeast(3000)
            val pendingIntent = PendingIntent.getActivity(
                context,
                notifId,
                tapIntent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            val notification = NotificationCompat.Builder(context, channelId)
                .setSmallIcon(R.drawable.ic_launcher_foreground)
                .setColor(Color.parseColor("#059669"))
                .setContentTitle(title)
                .setContentText(body)
                .setStyle(NotificationCompat.BigTextStyle().bigText(body))
                .setPriority(NotificationCompat.PRIORITY_MAX)
                .setDefaults(NotificationCompat.DEFAULT_ALL)
                .setVibrate(longArrayOf(0L, 220L, 110L, 260L))
                .setCategory(
                    if (isUpdate) NotificationCompat.CATEGORY_STATUS
                    else NotificationCompat.CATEGORY_MESSAGE
                )
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setAutoCancel(true)
                .setContentIntent(pendingIntent)
                .build()

            NotificationManagerCompat.from(context).notify(notifId, notification)
        } catch (_: Exception) {
        }
    }

    fun scheduleAllBackgroundJobs(context: Context) {
        try {
            val constraints = Constraints.Builder()
                .setRequiredNetworkType(NetworkType.CONNECTED)
                .build()
            val periodic = PeriodicWorkRequestBuilder<JKPushWorker>(15, TimeUnit.MINUTES)
                .setConstraints(constraints)
                .setBackoffCriteria(BackoffPolicy.EXPONENTIAL, 1, TimeUnit.MINUTES)
                .build()
            WorkManager.getInstance(context).enqueueUniquePeriodicWork(
                PERIODIC_WORK_NAME,
                ExistingPeriodicWorkPolicy.UPDATE,
                periodic
            )
        } catch (_: Exception) {
        }
        scheduleNextAlarmPulse(context)
    }

    fun scheduleNextAlarmPulse(context: Context) {
        try {
            val am = context.getSystemService(Context.ALARM_SERVICE) as? AlarmManager ?: return
            val intent = Intent(context, JKPushAlarmReceiver::class.java)
            val pendingIntent = PendingIntent.getBroadcast(
                context,
                ALARM_REQUEST_CODE,
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            val triggerAt = System.currentTimeMillis() + ALARM_INTERVAL_MS
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAt, pendingIntent)
            } else {
                am.set(AlarmManager.RTC_WAKEUP, triggerAt, pendingIntent)
            }
        } catch (_: Exception) {
        }
    }

    fun triggerImmediateCheck(context: Context) {
        try {
            val constraints = Constraints.Builder()
                .setRequiredNetworkType(NetworkType.CONNECTED)
                .build()
            val request = OneTimeWorkRequestBuilder<JKPushWorker>()
                .setConstraints(constraints)
                .setExpedited(OutOfQuotaPolicy.RUN_AS_NON_EXPEDITED_WORK_REQUEST)
                .build()
            WorkManager.getInstance(context).enqueueUniqueWork(
                IMMEDIATE_WORK_NAME,
                ExistingWorkPolicy.REPLACE,
                request
            )
        } catch (_: Exception) {
        }
    }
}
