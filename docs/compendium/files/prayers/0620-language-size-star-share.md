---
title: Language, size, star, share
summary: The buttons at the top of a prayer, and sharing it.
---
@@ ^
**EN | LA**: remember the choice and redraw.

@@ changeSize
**`changeSize(by)`** moves a tenth at a time. Rounding matters: adding 0.1 again and again on a computer drifts to numbers like 1.2000000000000002.

@@ "$('favBtn').onclick = () => {"
The star in the sheet uses the same [[toggleFavorite]] as the stars in the lists.

@@ sharePrayer
**`sharePrayer()`** makes the prayer's name and words plain text ([[prayerPlain]]) and opens the phone's own share menu, or copies them where there's no such menu. From the web, the app's own prayers go with a link that opens that prayer; a prayer you added goes without one, since nobody else's phone has it. In Latin, it shares the Latin.
