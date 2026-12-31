---
title: Rows of icons
summary: How many are lit, drawing them, and the box with the next prayer.
---
See [[prayers-that-repeat]].

@@ ^
**`beads`** is the day and, for each row, **one number**: how many of its prayers are said. Which icons are lit follows from that, so they can't be out of order. It's kept apart from the record, and never in a backup.

@@ beadCounts
**`beadCounts()`** gives today's numbers, and forgets them all when the day has changed. **`saveBeads()`** keeps them.

@@ beadRows
**`beadRows()`** reads the open prayer's rows afresh each time from its words, with how many are lit. Nothing about the rows is stored anywhere else.

@@ beadIcon
**`beadIcon(b)`** is one icon. **`beadCount(seq, i)`** is "4 of 10", counting only the same prayer within the row, or nothing if it's said once.

@@ rowHtml
**`rowHtml(row)`**: a button for each prayer, with a small gap where the prayer changes; lit ones are `on`, and all of them `gold` when the row is finished. The label tells a screen reader which prayer it is and whether it's been said.

@@ boxHtml
**`boxHtml(row)`**: the next prayer's name, its count and its words, drawn by the same [[prayerHtml]] as everything else. `aria-live` has a screen reader say the new words by itself.

@@ drawBeads
**`drawBeads()`** fills every row and puts the box under the first one that isn't finished. A finished part's heading turns gold, and **Start again** shows only when something is lit.

@@ headingOf
**`headingOf(el)`**: the nearest heading above a row.
