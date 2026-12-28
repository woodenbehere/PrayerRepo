---
title: Rows and icons
summary: One prayer’s row, the star, and the category icons.
shots: 390-light-2-category
---
@@ ^
**`catIcon(id, size)`** wraps a category's drawing from [[CATS]] in an `<svg>`; an unknown category gets the cross. **`starIcon(on)`** is the star, filled when `on`.

@@ iconCat
**`iconCat(p)`**: the icon a prayer wears is its first category's. For one of your own, it's the category you chose, or the pencil if you didn't.

@@ firstWords
**`firstWords(p)`**: the grey line under a name: the first real words, skipping notes and headings. It reads the prayer with [[prayerLines]], so a prayer that starts with `@sign-of-the-cross` shows "In the name of the Father…".

@@ prayerRow
**`prayerRow(p, why)`**: two buttons side by side, one to open and one to star. `data-open` and `data-star` carry the prayer's id; the taps are handled in one place ([[browse/0520-search-box-and-taps.js]]). `aria-pressed` and the label tell a screen reader what the star does and whether it's on.

@@ prayerList
**`prayerList(list, why)`**: rows in a list. `why` can give some prayers a different second line, as "For this hour" does.
