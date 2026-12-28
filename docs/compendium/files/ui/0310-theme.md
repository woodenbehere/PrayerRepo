---
title: Light and dark
summary: Auto, Light and Dark, remembered.
---
@@ ^
The three choices, and the one saved. An unknown saved value is ignored.

@@ applyTheme
**`applyTheme()`**: Auto removes the `data-theme` mark from the page, so the phone's own setting decides; Light or Dark sets it. The colours themselves are in [[src/css/0010-colours-and-layout.css]].

@@ "$('themeBtn').onclick = () => {"
Each tap moves to the next and saves it. The last line applies the saved choice as the app starts.
