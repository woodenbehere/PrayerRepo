---
title: The open prayer
summary: Its heading, the words, and Previous / Next.
shots: 390-light-3-prayer, 390-light-5-latin-large
---
See [[reading-a-prayer]].

@@ ^
The sheet is always 94% of the screen, whatever the prayer's length, so **Next** doesn't move about. The heading is `sticky`: it stays while the words scroll under it.

@@ "/* on a phone: the name"
On a phone the name and × share the first line and the other buttons go under them; `order: 3` moves them without changing the page. On a wider screen it's all one line.

@@ ".lang-btn,"
**EN | LA** and **a | A**, two rounded boxes with buttons inside.

@@ "/* the words."
`--ps` is the text size chosen with **a** and **A**; the prayer is 20 pixels times that, and everything inside it is measured in `em`, so it all grows together. `touch-action: pan-y` leaves up-and-down to the browser and sideways to our swipe.

@@ ".prayer .vr {"
**V.** and **R.** in red, the words lined up beside them, and the response in heavier type, so the parts are clear when two people pray. `+ :not(.vr)` adds a space after the last of a run.

@@ ".prayer .call {"
Litany lines: the response in green.

@@ ".source {"
The source, and the **Share**, **Edit** and **Delete** buttons.

@@ ".pray-nav {"
**Previous** and **Next** stay at the bottom of the sheet. The last rule turns off the swipe's slide for people who've asked their phone for less movement.
