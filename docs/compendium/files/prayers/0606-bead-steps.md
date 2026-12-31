---
title: From one icon to the next
summary: Lighting and taking back, keeping your place on the page, and starting again.
---
See [[prayers-that-repeat]].

@@ ^
**`setBeads(r, n)`** is the one place a number changes: keep it, draw it, let the new icon pop (or the whole row, one after another, when it's finished), and move the page if need be. After the last prayer it says so.

@@ stepOn
**`stepOn(dir)`** is what a swipe, an arrow key and the controller all call. Forward lights the next icon; back takes one back, crossing into the row before if this one has none lit. With nothing left to light, or nothing to take back, it goes on to the next or previous prayer. For a prayer without rows that's true from the start, so this one function serves every prayer. The 8 ms buzz is for phones that allow it.

@@ startOf
**`startOf(el)`** walks up from a row to where its part begins: its heading, or the first words after the row before. In the Angelus that's the verse to be said before the Hail Mary.

@@ keepPlace
**`keepPlace(r, moved, wait)`**: a new row brings the start of its part to the top, so a verse or a mystery is read first. Within a row the page keeps still unless the box has gone out of sight. After finishing a row it waits a moment, so the gold can be seen.

@@ resumeBeads
**`resumeBeads()`**: opened again the same day, a prayer goes straight to where you were.

@@ clearBeads
**`clearBeads()`** forgets the open prayer's numbers.

@@ forgetIfFinished
**`forgetIfFinished()`**: a prayer finished earlier today is fresh when opened again. Otherwise the noon Angelus would find the morning's still lit.

@@ startAgain
**`startAgain()`**: the button for giving up halfway and beginning over.

@@ "$('prayBody').addEventListener('click', e => {"
**Taps**, the same as in Rose Garden of Mary: the newest lit icon is taken back; any other lights the next. So a thumb can tap anywhere in the row without looking.
