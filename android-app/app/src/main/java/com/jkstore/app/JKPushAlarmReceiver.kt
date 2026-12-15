package com.jkstore.app

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

class JKPushAlarmReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent?) {
        try {
            JKPushEngine.ensureChannels(context)
            JKPushEngine.triggerImmediateCheck(context)
        } catch (_: Exception) {
        }
    }
}
