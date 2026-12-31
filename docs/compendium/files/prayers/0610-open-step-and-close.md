---
title: Opening, stepping, closing
summary: How a prayer opens, how Next works, and why Back returns to the list.
---
See [[screens-and-addresses]] and [[reading-a-prayer]].

@@ ^
**`openedHere`**: was this prayer opened by a tap in the app? Then there's a page to go back to. If the app was started from a shared link, there isn't.

@@ goToPrayer
**`goToPrayer(id)`** remembers the page's place and changes the address. That's all: the address changing is what opens the prayer ([[route]]).

@@ showPrayer
**`showPrayer(id)`** does the opening. If the prayer isn't in the current list (a shared link), its home category becomes the list. If its icons were all lit earlier today, they start afresh ([[forgetIfFinished]]). It goes to the front of the last twelve opened; the sheet starts at its top, or where you were in a prayer with icons ([[resumeBeads]]), takes the keyboard's focus, the page behind is held still (`reading` on the body), and the screen is kept on ([[keepAwake]]).

@@ stepPrayer
**`stepPrayer(dir)`**: the next or previous in the list, or a message at the ends. `replaceState` changes the address **without** adding to the browser's history. After reading ten prayers in a row, one Back returns to the list, not to the ninth.

@@ closePrayer
**`closePrayer()`**: back a page if we came from one, otherwise to the home screen.

@@ hidePrayer
**`hidePrayer()`** tidies up, once the address no longer names a prayer. Then the sheet's three buttons.
