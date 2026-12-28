# Corrections to the About page: a draft

The questions and answers on [the About page](https://www.dailyoffice2019.com/about) are stored in the production database, so they can only be changed in its admin. No branch can do it. This is proposed wording, checked against the production site on December 28, 2026. **None of it has been sent.**

## Answers that are wrong

| No. | Question | Now | Proposed |
|---|---|---|---|
| 1 | Where is the web version? (in the apps) | It has almost all the same functionality as the app, except it isn't available offline. | It has almost all the same features as the app, and it also works offline: choose **Offline** in the menu. Widgets, CarPlay, Android Auto, Siri and Google are only in the apps. |
| 2 | How can I use this site to pray in a group or remotely? | click the "Share Settings" link at the top of the page | choose **Share settings** at the bottom of the page, or **Share your settings** in the menu |
| 3 | Which translation of the Bible is used? | Lists the New International Version, which is not among the settings | Additional translations available under Settings are the *King James Version*, the *Revised Standard Version*, the *New American Standard Bible*, the *New Revised Standard Version*, and the *New American Bible: Revised Edition*, with several in Chinese and Spanish. |

Number 3 also corrects two names: "King James Versions/Authorized Edition" and "The Revised Standard Edition".

## For the maintainer to decide

| No. | Question | Why |
|---|---|---|
| 4 | What new features are coming soon? | Audio and biographies of the saints are on the site now. Only the maintainer knows which of the others are still planned |
| 5 | Why hasn't the address been updated to dailyoffice2023.com? | The year is old. "Why is 2019 in the address?" would not go out of date |

## Typing errors

| No. | Question | Now | Should be |
|---|---|---|---|
| 6 | Which translation of the Bible is used? | Traditional Language Edtion | Traditional Language Edition |
| 7 | How can I use this site to pray in a group or remotely? | Facebok Live | Facebook Live |
| 8 | Is this site a complete substitute for the paper Book of Common Prayer? | `taget="_blank"` in the link to Anglican House Publishers | `target="_blank"` |

## Questions to add

**Can I use it without a connection?**

> Yes, on the website and in the apps. The coming days are kept on your device, with your own settings. Choose **Offline** in the menu to see which days are ready, to keep more or fewer, or to download audio.

**Can I listen to the prayers?**

> Yes. The offices can be read aloud on the page, in English, from three days ago through nine days ahead, when your Bible translation is the ESV or the King James Version. Each office is also a daily podcast: choose **Podcasts** in the menu.

**Can I see the church calendar in my own calendar app?**

> Yes. Choose **Add to your calendar app** in the menu, and follow the steps for your calendar.

**Does it work with widgets, in the car, or by voice?**

> Yes, in the iPhone and Android apps. The page on [widgets, the car and voice](https://www.dailyoffice2019.com/voice) shows how to set up each one.

**How is the calendar decided?**

> It follows the rules on pages 687 to 690 of *The Book of Common Prayer (2019)*. Where the book leaves a choice, the site makes one. When a saint's day falls on a Sunday outside Advent, Lent and Easter, for example, the site shows both on Sunday and keeps the saint's day on Monday. The book appoints no liturgical colors, so those follow common custom, and your church's may differ.

The last answer describes the production site as it is. It needs new wording if `holy-days-on-sunday` is merged. The full explanation is [CALENDAR.md](https://github.com/jfhutson/dailyoffice2019/blob/calendar-rules/site/churchcal/CALENDAR.md) on the branch `calendar-rules`.

## Settings without a description

These four are also changed in the admin.

| Setting | Proposed description |
|---|---|
| Canticle Rotation | Which canticles follow the lessons: the same ones each day, one fixed and one that changes with the season, or a set that changes with the day of the week and the season. |
| Commemoration Info | What to show about the saint of the day: a full biography, a link to Wikipedia, or nothing. |
| Family Prayer readings | A brief reading for the time of day, or a longer one from the continuous lectionary. |
| Family Prayer collect | The prayer for the time of day, for the day of the week, or for the day of the church year. |
