package com.dailyoffice2019.app.voice

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.RectF
import android.view.View
import android.widget.RemoteViews
import com.dailyoffice2019.app.R
import java.io.File
import java.security.MessageDigest
import java.util.concurrent.TimeUnit
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

/** Where the picture goes, and how large it is, in dp. */
data class PicturePlace(val beside: Boolean, val width: Float, val height: Float)

/**
 * A widget's size in dp, and the room it has for a picture once the words have theirs. The figures
 * follow res/layout/widget_today.xml.
 */
data class WidgetSize(val width: Int, val height: Int) {

    /**
     * The place, beside the words or below them, that shows a picture of this shape (width / height)
     * larger; null if it would be too small to make out in either. It is always shown whole.
     */
    fun place(shape: Float, fontScale: Float, credited: Boolean): PicturePlace? {
        fun fit(beside: Boolean, room: Pair<Float, Float>): PicturePlace {
            // Beside the words it has two lines, as the picture is narrow there.
            val credit = if (credited) CREDIT * fontScale * (if (beside) 2 else 1) else 0f
            val height = min(room.second - credit, room.first / shape)
            return PicturePlace(beside, height * shape, height)
        }
        return listOf(fit(true, besideWords(fontScale)), fit(false, belowWords(fontScale)))
            .filter { min(it.width, it.height) >= SMALLEST }
            .maxByOrNull { it.width * it.height }
    }

    /** Whether any picture could be shown, before its shape is known. */
    fun hasRoom(context: Context): Boolean {
        val fontScale = context.resources.configuration.fontScale
        return listOf(besideWords(fontScale), belowWords(fontScale)).any { min(it.first, it.second) >= SMALLEST }
    }

    private fun besideWords(fontScale: Float) =
        Pair(width - SIDES - GAP - WORDS_WIDTH * fontScale, height - ENDS)

    private fun belowWords(fontScale: Float) =
        Pair(width - SIDES, height - ENDS - WORDS_HEIGHT * fontScale - BUTTONS - GAP_BELOW)

    private companion object {
        const val SIDES = 33f // the color bar and the padding
        const val ENDS = 24f
        const val GAP = 14f
        const val GAP_BELOW = 8f
        const val WORDS_WIDTH = 160f
        const val WORDS_HEIGHT = 124f // the date, three lines of title and two of details
        const val BUTTONS = 32f
        const val CREDIT = 13f
        const val SMALLEST = 48f
    }
}

/**
 * The picture of the feast or saint that the calendar widget names (TodayWidget.kt), kept in the
 * app's cache. A pair or group, with a picture for each, is shown side by side.
 */
object WidgetPicture {
    private const val FOLDER = "widget_pictures"
    private const val LARGEST_PIXELS = 1000
    private const val GAP_PIXELS = 8

    /** One picture's file and its shape. */
    private class Kept(val file: File, val shape: Float)

    private fun file(context: Context, picture: CalendarDay.Picture): File {
        val hash = MessageDigest.getInstance("SHA-256").digest(picture.url.toByteArray())
        return File(File(context.cacheDir, FOLDER), hash.joinToString("") { "%02x".format(it) })
    }

    /** Downloads those not kept yet. True if all are here now and weren't before. Blocking. */
    fun download(context: Context, pictures: List<CalendarDay.Picture>): Boolean {
        val folder = File(context.cacheDir, FOLDER).apply { mkdirs() }
        val old = System.currentTimeMillis() - TimeUnit.DAYS.toMillis(7)
        folder.listFiles()?.filter { it.lastModified() < old }?.forEach { it.delete() }
        val missing = pictures.filterNot { file(context, it).exists() }
        if (missing.isEmpty()) return false
        return try {
            missing.forEach { CalendarApi.download(it.url, file(context, it)) }
            true
        } catch (_: Exception) {
            false // Without the picture for now; the next refresh tries again.
        }
    }

    /** Puts the pictures, if all are here and there is room, in the widget. True if beside the words. */
    fun show(context: Context, views: RemoteViews, pictures: List<CalendarDay.Picture>, size: WidgetSize): Boolean {
        // The home screen may put these into the views it already shows, picture and all.
        for (id in intArrayOf(
            R.id.widget_picture_beside,
            R.id.widget_picture_below,
            R.id.widget_credit_beside,
            R.id.widget_credit_below,
        )) {
            views.setViewVisibility(id, View.GONE)
        }
        return try {
            fill(context, views, pictures, size)
        } catch (_: Exception) {
            false // The words matter more than a picture that can't be drawn.
        }
    }

    private fun fill(context: Context, views: RemoteViews, pictures: List<CalendarDay.Picture>, size: WidgetSize): Boolean {
        val kept = pictures.mapNotNull { kept(file(context, it)) }
        if (kept.isEmpty() || kept.size < pictures.size) return false
        val credit = pictures.mapNotNull { it.credit }.distinct().joinToString("; ")
        val resources = context.resources
        val shape = kept.sumOf { it.shape.toDouble() }.toFloat()
        val place = size.place(shape, resources.configuration.fontScale, credit.isNotEmpty()) ?: return false

        val density = resources.displayMetrics.density
        // Below the words the view enlarges it to its room, so it needn't be drawn at full size.
        val scale = if (place.beside) density else min(density, LARGEST_PIXELS / max(place.width, place.height))
        val image = draw(kept, (place.width * scale).roundToInt(), (place.height * scale).roundToInt())
        val (slot, view, line) = if (place.beside) {
            Triple(R.id.widget_picture_beside, R.id.widget_image_beside, R.id.widget_credit_beside)
        } else {
            Triple(R.id.widget_picture_below, R.id.widget_image_below, R.id.widget_credit_below)
        }
        views.setImageViewBitmap(view, image)
        views.setViewVisibility(slot, View.VISIBLE)
        if (credit.isNotEmpty()) {
            views.setTextViewText(line, credit)
            views.setViewVisibility(line, View.VISIBLE)
        }
        return place.beside
    }

    private fun kept(file: File): Kept? {
        if (!file.exists()) return null
        val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        BitmapFactory.decodeFile(file.path, bounds)
        if (bounds.outWidth <= 0 || bounds.outHeight <= 0) return null
        return Kept(file, bounds.outWidth.toFloat() / bounds.outHeight)
    }

    /** All at one height, side by side. */
    private fun draw(pictures: List<Kept>, width: Int, height: Int): Bitmap {
        val image = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(image)
        val paint = Paint(Paint.FILTER_BITMAP_FLAG or Paint.ANTI_ALIAS_FLAG)
        val inner = width - GAP_PIXELS * (pictures.size - 1)
        val shapes = pictures.sumOf { it.shape.toDouble() }.toFloat()
        var left = 0f
        for (picture in pictures) {
            val own = inner * picture.shape / shapes
            val ownHeight = own / picture.shape
            val top = (height - ownHeight) / 2
            decode(picture.file, height)?.let {
                canvas.drawBitmap(it, null, RectF(left, top, left + own, top + ownHeight), paint)
                it.recycle()
            }
            left += own + GAP_PIXELS
        }
        return image
    }

    /** No larger in memory than it need be. */
    private fun decode(file: File, height: Int): Bitmap? {
        val options = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        BitmapFactory.decodeFile(file.path, options)
        var sample = 1
        while (options.outHeight / (sample * 2) >= height) sample *= 2
        return BitmapFactory.decodeFile(file.path, BitmapFactory.Options().apply { inSampleSize = sample })
    }
}
