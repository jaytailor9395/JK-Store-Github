package com.jkstore.app

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

class JKBootReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent?) {
        val action = intent?.action ?: return
        if (
            action == Intent.ACTION_BOOT_COMPLETED ||
            action == Intent.ACTION_LOCKED_BOOT_COMPLETED ||
            action == "android.intent.action.QUICKBOOT_POWERON" ||
            action == "com.htc.intent.action.QUICKBOOT_POWERON" ||
            action == Intent.ACTION_MY_PACKAGE_REPLACED
        ) {
            JKPushEngine.ensureChannels(context)
            JKPushEngine.scheduleAllBackgroundJobs(context)
            JKPushEngine.triggerImmediateCheck(context)
        }
    }
}
