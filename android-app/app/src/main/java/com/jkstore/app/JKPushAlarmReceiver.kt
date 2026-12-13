package com.jkstore.app

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

class JKPushAlarmReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent?) {
        JKPushEngine.triggerImmediateCheck(context)
        JKPushEngine.scheduleNextAlarmPulse(context)
    }
}
