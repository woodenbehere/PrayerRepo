---
title: Colours and layout
summary: Evergreen, gold and rubric red, in light and dark; the page, and its cards.
shots: 884-light-1-home, 390-dark-9-home-used
---
See [[styles-and-themes]].

@@ ^
Every colour has a name, and the rest of the stylesheets only use the names. `--deep` is the evergreen of buttons and headings, `--rubric` the red that missals print **V.** and **R.** in, `--gold` the stars. `--rose` and its two companions are for icons already prayed, `--bud` for those still to come, and `--gold-line` for the edge of finished ones.

@@ "@media (prefers-color-scheme: dark) {"
The dark colours, written twice: once for a phone set to dark (unless Light was chosen in the app) and once for Dark chosen in the app. CSS has no way to say "either" across a media query, so the two lists must be kept the same. In the dark, the rose's edge is the light shade and its inside the deep one, the other way round from daylight, so the petals still show.

@@ "body {"
The text, the page's column, and the gaps. The padding uses `env(safe-area-inset-…)` to stay clear of a notch. `body.reading` stops the page behind an open prayer from scrolling.

@@ "/* wide or unfolded"
From 640 pixels, the home screen has two columns: lists on the left, the tiles on the right.

@@ "button,"
Buttons and boxes use the app's own font; the outline for keyboard users; the cards, headings and small labels.
