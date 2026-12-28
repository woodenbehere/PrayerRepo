---
title: Pop-ups, toast and confirm box
summary: Showing and hiding, the short message, yes / no, and what closing means.
---
@@ ^
**`show(id)`** and **`hide(id)`**: a pop-up is an element that is hidden or not.

@@ toastT
**`toast(msg)`**: the short message at the bottom, gone after 3.2 seconds. The element is made the first time it's needed and reused; a new message restarts the clock. `role="status"` has a screen reader say it.

@@ confirmCb
**`confirmBox(title, text, yes, cb)`** asks a question; `cb` runs only on yes. The keyboard's focus goes to **Cancel**, so pressing Enter by habit does no harm.

@@ "$('confirmNo').onclick = () => {"
The two buttons. Both forget the waiting action *before* closing; **Yes** then runs it. Taking it out first means it can't run twice, and lets the action open another question.

@@ closeOverlay
**`closeOverlay(id)`**: closing means different things. The confirm box is a "no"; the prayer sheet goes back a page ([[closePrayer]]); the form asks about unsaved words ([[closeForm]]); the install steps just close.

@@ "document.querySelectorAll('.overlay').forEach(o =>"
A tap on the dimmed part closes that pop-up.

@@ "document.addEventListener('keydown', e => {"
**Escape** closes only the one on top. The pop-ups are in the page in the order they can cover each other, so the last open one is the top one.
