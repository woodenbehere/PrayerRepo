---
title: Adding, editing and deleting
summary: The form for a prayer of your own.
shots: 390-light-7-add-a-prayer, 390-light-8-my-own-prayer
---
See [[my-prayers]].

@@ ^
**`editingId`**: which prayer the form is changing, or `null` for a new one. **`formBefore`** and **`formNow()`**: the form's contents when it opened and now, as one piece of text each, so "has anything changed?" is one comparison.

@@ "$('fCat').innerHTML ="
The category drop-down, from [[CATS]].

@@ openForm
**`openForm(p)`** fills the form from a prayer, or empty for `null`, and puts the cursor in the name.

@@ closeForm
**`closeForm()`** closes at once if nothing changed; otherwise it asks first.

@@ savePrayer
**`savePrayer()`**: a name and some words are required; the message says which is missing and the cursor goes there. The id is `my-` and the time in base 36 (letters and digits), kept for ever once made. If the phone won't save, the old list is put back and the form stays open, so the words can still be copied. After saving, the prayer's remembered search words are dropped so the new ones are used.

@@ deletePrayer
**`deletePrayer(p)`** asks first, naming the prayer. Then it takes it out of everywhere: your prayers, favorites, recent, the search memory and the current list.
