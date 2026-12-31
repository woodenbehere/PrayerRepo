---
title: Rows of icons and the next-prayer box
summary: Outlines, rose when said, gold when finished.
shots: 390-light-11-icons
---
See [[prayers-that-repeat]].

@@ ^
Icons share the width evenly, up to 42 pixels each. `flex-wrap` starts a new line only when they'd be narrower than 18, so the Rosary's thirteen fit on one line even on a folded phone.

@@ ".bead .hp-o,"
Three classes colour every drawing: `hp-o` the outer shape, `hp-i` the inner, `hp-c` lines only. Unlit they're outlines; `on` is rose, `gold` gold.

@@ ".bead.pop svg {"
A lit icon turns and grows into place; each waits its turn when a whole row pops.

@@ ".next-prayer {"
The box, in the soft evergreen. Selecting text is off inside it, so a swipe doesn't select words. The last rules turn the movement off for people who've asked for less.
