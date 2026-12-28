package com.dailyoffice2019.app.voice

import android.app.Activity
import android.appwidget.AppWidgetManager
import android.content.ComponentName
import android.os.Bundle

/** TEMPORARY: asks the home screen to add the calendar widget (.github/tmp-try-app.mjs). */
class PinWidgetActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        AppWidgetManager.getInstance(this)
            .requestPinAppWidget(ComponentName(this, TodayWidget::class.java), null, null)
    }
}
