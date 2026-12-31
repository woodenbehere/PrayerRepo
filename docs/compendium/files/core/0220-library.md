---
title: The library
summary: Finding a prayer by id, by category, and by searching.
shots: 390-light-6-search
---
See [[searching]].

@@ ^
**`allPrayers()`**: the app's prayers followed by your own. **`catsOf(p)`** splits a prayer's categories into a list. **`catById`** and **`prayerById`** find one by its id; if nothing has that id, the answer is `undefined`, and every caller checks.

@@ prayersIn
**`prayersIn(cat)`**: a category's prayers, those at home in it first, then those that only visit. That's why Protection & Deliverance opens with its own five and then lists the Guardian Angel prayer.

@@ plain
**`plain(s)`** makes text comparable: accents taken off (`normalize('NFD')` splits é into e and its accent, and the accents are then removed), apostrophes and quotation marks dropped, small letters, everything else a single space. So *Thérèse’s* and *thereses* are the same.

@@ plainText
**`plainText`** remembers the result for each prayer, so the work is done once.

@@ searchable
**`searchable(p)`**: a prayer's three searchable parts: its name; its other names and its categories' names; and all its words in both languages, those in its `parts` too, with its source.

@@ searchPrayers
**`searchPrayers(query)`**: every word typed must be somewhere in the prayer. Those that pass get points, and the highest come first:

| Where | Points |
|---|---|
| The name is exactly what was typed | 100 |
| The name starts with it | 40 |
| The name contains it | 30 |
| Another name or category contains it | 20 |
| The words contain it, as typed | 5 |
| For each word: starts a word of the name | 10 |
| … or of another name | 6 |

A prayer whose name starts with what was typed collects several of these at once. Ties are in alphabetical order.
