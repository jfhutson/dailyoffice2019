package com.dailyoffice2019.app.voice

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class WidgetSizeTest {
    private val portrait = 3f / 4

    private fun place(width: Int, height: Int, shape: Float = portrait, fontScale: Float = 1f, credited: Boolean = false) =
        WidgetSize(width, height).place(shape, fontScale, credited)

    @Test
    fun smallWidgetsShowNone() {
        assertNull(place(0, 0))
        assertNull(place(170, 180)) // 2 by 2
        assertNull(place(340, 80)) // 4 by 1
    }

    @Test
    fun aWideWidgetShowsItBesideTheWords() {
        val place = place(340, 180)!!
        assertTrue(place.beside)
        assertEquals(117f, place.width, 0.5f)
        assertEquals(156f, place.height, 0.5f)
    }

    @Test
    fun aTallOneShowsItBelowTheWords() {
        assertFalse(place(340, 420)!!.beside)
        assertFalse(place(170, 300)!!.beside)
    }

    @Test
    fun aWideSceneGoesBelowSoonerThanAPortrait() {
        assertTrue(place(340, 300)!!.beside)
        assertFalse(place(340, 300, shape = 1.6f)!!.beside)
    }

    @Test
    fun aWideSceneStillFitsTheUsualSize() {
        assertTrue(place(340, 180, shape = 2.2f)!!.beside)
    }

    @Test
    fun largerWordsAndACreditLeaveItLessRoom() {
        assertNull(place(340, 180, fontScale = 1.7f))
        assertTrue(place(340, 180, credited = true)!!.height < place(340, 180)!!.height)
    }
}
