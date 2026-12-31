---
title: Drawing the prayer
summary: The open prayer: its name, words, source and buttons.
shots: 390-light-3-prayer, 390-light-5-latin-large
---
See [[reading-a-prayer]].

@@ ^
**`reading`** is the open prayer's id, or `null`. The language and text size are the ones chosen last time; the size is kept between 0.8 and 1.8 even if the saved value is odd.

@@ langFor
**`langFor(p)`**: Latin only if it's chosen *and* this prayer has it. The choice itself isn't changed, so the next prayer with Latin shows Latin again.

@@ drawPrayer
**`drawPrayer()`** fills the sheet: the name, **EN | LA** (hidden if there's no Latin), the star, the words from [[prayerHtml]], the source, and the buttons (**Start again** only while icons are lit); **Edit** and **Delete** only for your own. `lang` on the words tells the phone which language it's reading, for its voice and for breaking words. [[drawBeads]] then fills any rows of icons. Then the place in the list, and **Previous** or **Next** greyed out at the ends.

@@ applySize
**`applySize()`** sets the CSS value `--ps`, which the stylesheet multiplies every size by. Called once at the start so the first prayer already has the right size.
