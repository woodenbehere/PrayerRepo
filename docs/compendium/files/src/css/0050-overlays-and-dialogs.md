---
title: Pop-ups, form and toast
summary: The dimmed backdrop, the sheets, the form, the install steps and the toast.
shots: 390-light-7-add-a-prayer
---
@@ ^
**`.overlay`** dims the whole screen and holds a **`.sheet`** at the bottom; from 640 pixels wide the sheet sits in the middle instead. `overscroll-behavior: contain` stops a sheet scrolled to its end from scrolling the page behind.

@@ "/* adding a prayer */"
The form's boxes: 17-pixel text, which also keeps an iPhone from zooming in when one is tapped (it does that below 16).

@@ "/* installing */"
The numbered steps; the numbers are counted by CSS.

@@ ".toast {"
The short message sits above the Previous and Next bar, so it never covers them.
