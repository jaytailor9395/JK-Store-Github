package com.jkstore.app

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.widget.RemoteViews

class JKStoreWidgetProvider : AppWidgetProvider() {

    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray
    ) {
        val prefs = context.getSharedPreferences(JKPushEngine.PREFS_NAME, Context.MODE_PRIVATE)
        val pending = prefs.getInt(JKPushEngine.KEY_WIDGET_PENDING, 0)
        val subtitle = prefs.getString(JKPushEngine.KEY_WIDGET_SUBTITLE, "Tap to check updates")
            ?: "Tap to check updates"
        for (widgetId in appWidgetIds) {
            renderWidget(context, appWidgetManager, widgetId, pending, subtitle)
        }
    }

    companion object {
        fun updateAllWidgets(context: Context, pendingCount: Int, subtitle: String) {
            try {
                context.getSharedPreferences(JKPushEngine.PREFS_NAME, Context.MODE_PRIVATE)
                    .edit()
                    .putInt(JKPushEngine.KEY_WIDGET_PENDING, pendingCount)
                    .putString(JKPushEngine.KEY_WIDGET_SUBTITLE, subtitle)
                    .apply()

                val manager = AppWidgetManager.getInstance(context)
                val ids = manager.getAppWidgetIds(ComponentName(context, JKStoreWidgetProvider::class.java))
                for (id in ids) {
                    renderWidget(context, manager, id, pendingCount, subtitle)
                }
            } catch (_: Exception) {
            }
        }

        private fun renderWidget(
            context: Context,
            manager: AppWidgetManager,
            widgetId: Int,
            pendingCount: Int,
            subtitle: String
        ) {
            val views = RemoteViews(context.packageName, R.layout.widget_jk_store)
            val countLabel = if (pendingCount > 0) {
                "$pendingCount Update${if (pendingCount == 1) "" else "s"} Ready"
            } else {
                "Store Up to Date"
            }
            views.setTextViewText(R.id.widgetCountText, countLabel)
            views.setTextViewText(R.id.widgetSubtitleText, subtitle)

            val launchIntent = Intent(context, MainActivity::class.java).apply {
                flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
                putExtra(MainActivity.EXTRA_DEEP_ROUTE, "updates")
            }
            val pendingIntent = PendingIntent.getActivity(
                context,
                widgetId + 5000,
                launchIntent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            views.setOnClickPendingIntent(R.id.widgetRoot, pendingIntent)
            manager.updateAppWidget(widgetId, views)
        }
    }
}
