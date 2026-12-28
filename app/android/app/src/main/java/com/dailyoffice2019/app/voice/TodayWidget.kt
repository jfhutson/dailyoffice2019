package com.dailyoffice2019.app.voice

import android.app.AlarmManager
import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.res.Configuration
import android.os.Bundle
import android.widget.RemoteViews
import androidx.core.content.edit
import androidx.core.graphics.toColorInt
import com.dailyoffice2019.app.R
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Locale
import org.json.JSONObject

/**
 * The day in the church calendar on the home screen: the feast or Sunday, its season and color,
 * the saint remembered, and any fast. After 3 p.m. it shows the evening's observance (the eve of a
 * feast). The Android side of ios/App/DailyOfficeWidget/DailyOfficeWidget.swift.
 *
 * On a plain weekday (a feria) with a saint it names the saint, or the weekday if someone chooses
 * so (TodayWidgetConfigureActivity, from the widget's settings). It reads the calendar API, keeps
 * the last day it read for when there is no network, and reads again at 3 p.m. and just after
 * midnight.
 *
 * On a day with two feasts it names the one the reader keeps in the app (app/src/helpers/feastChoice.js),
 * which the app passes on when it opens and when the choice changes (keepFeasts).
 *
 * Where it is made large enough it also shows the picture of the feast or saint it names (WidgetPicture.kt).
 */
class TodayWidget : AppWidgetProvider() {

    override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) {
        refresh(context, ids, goAsync())
    }

    /** Resized: there may be room for the picture now, or no longer. */
    override fun onAppWidgetOptionsChanged(context: Context, manager: AppWidgetManager, id: Int, options: Bundle) {
        refresh(context, intArrayOf(id), goAsync(), reread = false)
    }

    override fun onReceive(context: Context, intent: Intent) {
        super.onReceive(context, intent)
        if (intent.action == ACTION_REFRESH) {
            val ids = widgetIds(context)
            if (ids.isNotEmpty()) refresh(context, ids, goAsync())
        }
    }

    override fun onDeleted(context: Context, ids: IntArray) {
        preferences(context).edit { ids.forEach { remove(saintKey(it)) } }
    }

    companion object {
        private const val ACTION_REFRESH = "com.dailyoffice2019.app.voice.TodayWidget.REFRESH"
        private const val PREFERENCES = "TodayWidget"
        private const val EVENING_HOUR = 15
        private const val ALTERNATES = "alternates"
        private const val APP_DAYS = "app_days"

        /** One refresh at a time, so that the last to start, with the newest choices, is the one shown. */
        private val refreshing = Any()

        private fun preferences(context: Context) = context.getSharedPreferences(PREFERENCES, Context.MODE_PRIVATE)

        private fun saintKey(id: Int) = "saint_on_weekdays_$id"

        /** Whether this widget names a weekday by its saint (the default) rather than by the weekday. */
        fun showsSaint(context: Context, id: Int): Boolean = preferences(context).getBoolean(saintKey(id), true)

        fun setShowsSaint(context: Context, id: Int, saint: Boolean) {
            preferences(context).edit { putBoolean(saintKey(id), saint) }
        }

        private fun widgetIds(context: Context): IntArray =
            AppWidgetManager.getInstance(context).getAppWidgetIds(ComponentName(context, TodayWidget::class.java))

        /** Reads the day again for every widget, if there are any (the app calls this when it opens). */
        @JvmStatic
        fun refreshAll(context: Context) {
            val ids = widgetIds(context)
            if (ids.isNotEmpty()) refresh(context.applicationContext, ids, null)
        }

        /** The app's ?alternates= (app/src/offline/urls.js): the dates on which the reader keeps the other feast. */
        fun keepFeasts(context: Context, alternates: List<String>) {
            preferences(context).edit { putString(ALTERNATES, alternates.joinToString(",")) }
            refreshAll(context)
        }

        /**
         * TEST SITE ONLY: the coming days by date, as the app works them out while the server can't
         * (app/src/helpers/widgetDaysFallback.js). None once it can.
         */
        fun showDays(context: Context, days: JSONObject) {
            preferences(context).edit { putString(APP_DAYS, days.toString()) }
            refreshAll(context)
        }

        private fun appDay(context: Context, now: Calendar): CalendarDay? {
            val days = preferences(context).getString(APP_DAYS, null) ?: return null
            val date = SimpleDateFormat("yyyy-MM-dd", Locale.US).format(now.time)
            return JSONObject(days).optJSONObject(date)?.let { CalendarDay(it) }
        }

        /** Those that bear on this day, by the same rule as alternatesNear in app/src/offline/urls.js. */
        private fun alternatesNear(context: Context, now: Calendar): Map<String, String> {
            fun date(days: Int): String {
                val day = (now.clone() as Calendar).apply { add(Calendar.DAY_OF_MONTH, days) }
                return SimpleDateFormat("yyyy-MM-dd", Locale.US).format(day.time)
            }
            val near = date(-7)..date(2)
            val alternates = preferences(context).getString(ALTERNATES, null).orEmpty().split(",")
                // "sundays": the reader keeps Sundays, not the holy days on them (urls.js SUNDAYS_FIRST).
                .filter { it == "sundays" || it in near }
            return if (alternates.isEmpty()) emptyMap() else mapOf(ALTERNATES to alternates.joinToString(","))
        }

        /** Draws the widgets again; without `reread`, from the day as last read today, if it was. */
        fun refresh(
            context: Context,
            ids: IntArray,
            done: android.content.BroadcastReceiver.PendingResult?,
            reread: Boolean = true,
        ) {
            Thread {
                try {
                    synchronized(refreshing) {
                        val now = Calendar.getInstance()
                        val day = load(context, now, reread)
                        val manager = AppWidgetManager.getInstance(context)
                        for (id in ids) manager.updateAppWidget(id, views(context, id, day, now))
                        scheduleNext(context, now)
                        // The words don't wait for a picture that is still to be downloaded.
                        for (id in ids) {
                            if (day == null || sizes(manager, id).none { it.hasRoom(context) }) continue
                            val pictures = Shown(day, isEvening(now), showsSaint(context, id)).pictures
                            if (WidgetPicture.download(context, pictures)) {
                                manager.updateAppWidget(id, views(context, id, day, now))
                            }
                        }
                    }
                } catch (_: Exception) {
                    // Leave the widget as it was; the next refresh tries again.
                } finally {
                    done?.finish()
                }
            }.start()
        }

        /** Today, from the calendar, or as last read today. */
        private fun load(context: Context, now: Calendar, reread: Boolean): CalendarDay? {
            appDay(context, now)?.let { return it }
            val key = "day_${CalendarApi.apiDate(now)}"
            val store = preferences(context)
            if (!reread) store.getString(key, null)?.let { return CalendarDay(JSONObject(it)) }
            return try {
                val obj = CalendarApi.get("calendar/${CalendarApi.apiDate(now)}", alternatesNear(context, now)) as JSONObject
                // Keep only today's; the widgets' choices stay.
                store.edit {
                    store.all.keys.filter { it.startsWith("day_") && it != key }.forEach { remove(it) }
                    putString(key, obj.toString())
                }
                CalendarDay(obj)
            } catch (_: Exception) {
                store.getString(key, null)?.let { CalendarDay(JSONObject(it)) }
            }
        }

        private fun isEvening(now: Calendar) = now.get(Calendar.HOUR_OF_DAY) >= EVENING_HOUR

        /** The widget's size with the phone held sideways, then upright. */
        private fun sizes(manager: AppWidgetManager, id: Int): List<WidgetSize> {
            val options = manager.getAppWidgetOptions(id)
            return listOf(
                WidgetSize(
                    options.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH),
                    options.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT),
                ),
                WidgetSize(
                    options.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH),
                    options.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT),
                ),
            )
        }

        private fun views(context: Context, id: Int, day: CalendarDay?, now: Calendar): RemoteViews {
            val (landscape, portrait) = sizes(AppWidgetManager.getInstance(context), id)
                .map { views(context, id, day, now, it) }
            return RemoteViews(landscape, portrait)
        }

        /** What a widget says of the day, and the pictures of whom it names. */
        private class Shown(day: CalendarDay, evening: Boolean, saintFirst: Boolean) {
            private val observance =
                if (evening) day.primaryEveningFeast.ifEmpty { day.primaryFeast } else day.primaryFeast
            private val headline = if (evening) day.eveningHeadline else day.headline
            private val saintInTitle = saintFirst && headline != observance
            val title = if (saintInTitle) headline else observance

            /** The saint named under the title. */
            private val otherSaint = day.saints
                .filter { shorten(it.name) != shorten(day.primaryFeast) }
                .firstOrNull { !saintInTitle || shortSaint(it.name) != shortSaint(headline) }
            val saint = otherSaint?.let { shortSaint(it.name) }

            /** Of the feast or saint in the title, or if there is none, of the saint under it. */
            val pictures: List<CalendarDay.Picture> = run {
                val observances = if (evening) day.eveningObservances else day.commemorations
                val inTitle = observances.getOrNull(if (saintInTitle) 1 else 0)
                listOfNotNull(inTitle, otherSaint).map { it.pictures }.firstOrNull { it.isNotEmpty() }.orEmpty()
            }
        }

        private fun views(context: Context, id: Int, day: CalendarDay?, now: Calendar, size: WidgetSize): RemoteViews {
            val views = RemoteViews(context.packageName, R.layout.widget_today)
            val evening = isEvening(now)
            val night = (context.resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK) ==
                Configuration.UI_MODE_NIGHT_YES

            views.setTextViewText(
                R.id.widget_eyebrow,
                "● " + context.getString(if (evening) R.string.widget_this_evening else R.string.widget_today),
            )

            val shown = day?.let { Shown(it, evening, showsSaint(context, id)) }
            val besideText = WidgetPicture.show(context, views, shown?.pictures.orEmpty(), size)
            if (day == null || shown == null) {
                views.setTextViewText(R.id.widget_title, context.getString(R.string.widget_offline))
                views.setTextViewText(R.id.widget_details, "")
            } else {
                val season = if (day.seasonName.lowercase().startsWith("season")) {
                    day.seasonName.replace("After", "after")
                } else {
                    day.seasonName
                }
                val fast = if (day.fastDay > 0) fastLabel(day.fastDescription) else null
                views.setTextViewText(R.id.widget_title, shorten(shown.title))
                views.setTextViewText(
                    R.id.widget_details,
                    listOfNotNull(season.ifEmpty { null }, shown.saint, fast).joinToString(" · "),
                )
                val accent = seasonColor(if (evening) day.primaryEveningColor else day.primaryColor, night)
                views.setInt(R.id.widget_bar, "setBackgroundColor", accent)
                views.setTextColor(R.id.widget_eyebrow, accent)
                views.setTextColor(R.id.widget_pray, accent)
                views.setTextColor(R.id.widget_readings, accent)
            }

            // Beside a picture there is room only for a short date.
            val date = SimpleDateFormat(if (besideText) "MMM d" else "EEEE, MMMM d", Locale.getDefault())
            views.setTextViewText(R.id.widget_date, date.format(now.time))

            views.setOnClickPendingIntent(R.id.widget_root, VoiceLinks.pendingIntent(context, "/"))
            // The office for this time of day, ready to pray (not playing).
            views.setOnClickPendingIntent(R.id.widget_pray, VoiceLinks.pendingIntent(context, "/"))
            views.setOnClickPendingIntent(R.id.widget_readings, VoiceLinks.pendingIntent(context, "/readings/"))
            return views
        }

        /** Reads again at 3 p.m., when the evening's observance begins, and just after midnight. */
        private fun scheduleNext(context: Context, now: Calendar) {
            val next = (now.clone() as Calendar).apply {
                if (get(Calendar.HOUR_OF_DAY) < EVENING_HOUR) {
                    set(Calendar.HOUR_OF_DAY, EVENING_HOUR)
                    set(Calendar.MINUTE, 0)
                } else {
                    add(Calendar.DAY_OF_MONTH, 1)
                    set(Calendar.HOUR_OF_DAY, 0)
                    set(Calendar.MINUTE, 5)
                }
                set(Calendar.SECOND, 0)
            }
            val intent = Intent(context, TodayWidget::class.java).setAction(ACTION_REFRESH)
            val pending = PendingIntent.getBroadcast(
                context,
                0,
                intent,
                PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT,
            )
            // Inexact is fine: a few minutes late is still the right day.
            context.getSystemService(AlarmManager::class.java)?.set(AlarmManager.RTC, next.timeInMillis, pending)
        }

        /**
         * "Tuesday after the Twenty-third Sunday after Pentecost, or the Twenty-second Sunday after
         * Trinity (Proper 26)" -> "Tuesday after the Twenty-third Sunday after Pentecost".
         */
        fun shorten(name: String): String =
            name.substringBefore(", or the ").replace(Regex("\\s*\\(Proper \\d+\\)"), "").trim()

        /** "Willibrord, Archbishop of Utrecht and Missionary to Frisia, 739" -> "Willibrord". */
        fun shortSaint(name: String): String = name.substringBefore(",").trim()

        /** "Fast (Total abstinence)" -> "Fast · total abstinence". */
        fun fastLabel(description: String): String {
            val open = description.indexOf('(')
            val close = description.lastIndexOf(')')
            if (open in 0 until close) return "Fast · " + description.substring(open + 1, close).lowercase()
            return description.ifEmpty { "Fast day" }
        }

        /** The app's season colors (app/src/styles/tokens.css), light and dark. */
        fun seasonColor(name: String, night: Boolean): Int {
            val (light, dark) = when (name.lowercase()) {
                "red" -> "#A8241C" to "#E4776D"
                "green" -> "#2F6A3B" to "#82BF8F"
                "purple", "violet", "lenten array" -> "#5B2B84" to "#BB9CDB"
                "white", "gold" -> "#9A7A22" to "#DCBC66"
                "black" -> "#3A3733" to "#AAA298"
                "rose" -> "#A94A76" to "#E59ABA"
                "blue" -> "#2A4D97" to "#93B2EC"
                else -> "#8A2C25" to "#DF8A7C"
            }
            return (if (night) dark else light).toColorInt()
        }
    }
}
