---
title: Home, category, results
summary: What’s on the page, and drawing it.
shots: 390-light-1-home, 390-light-6-search
---
See [[screens-and-addresses]].

@@ ^
**`view`** is the page we're on. **`scrolls`** remembers how far down each one was. **`listNow`** is the list Next and Previous step through. **`viewKey()`** is the page's name for `scrolls`: anything typed in the search box counts as a page of its own.

@@ plural
Small helpers: **`plural(1, 'prayer')`** is "1 prayer"; **`byIds`** turns ids into prayers and skips any that no longer exist; **`favorites()`** are the starred ones, newest first.

@@ homeHtml
**`homeHtml()`**: the backup reminder if one is due ([[backupNoteHtml]]), For This Hour, Favorites, Recently Opened (only once there are some) and the category tiles. The tiles are ordinary links (`#/c/mary`), so they can be opened with a keyboard or in a new tab.

@@ categoryHtml
**`categoryHtml(id)`**: the way back, the heading, and the list. **My Prayers** also has the **Add a prayer** button and, while empty, a few words of encouragement.

@@ searchHtml
**`searchHtml(q)`**: the results and how many. With none, it suggests fewer words or adding the prayer yourself. What was typed is never put into the page, so it can't be mistaken for HTML.

@@ drawView
**`drawView()`** draws whichever page is due, from nothing, every time. With a couple of hundred prayers that takes an instant, and there's never a half-updated page. Buttons that were just drawn (the reminder's two, and **Add a prayer**) are given their actions here.
