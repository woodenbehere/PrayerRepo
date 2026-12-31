---
title: Settings and saved data
summary: The names used in the phone’s storage, the saved record, and saving it.
---
See [[saved-data]].

@@ ^
**`APP_VERSION`** is filled in by the build from [[sw.js]].

@@ LS_KEY
Four of the names this app uses in the phone's storage: the record, the theme, the language and the text size. (Two more, `prayerrepo-backup` and `prayerrepo-beads`, are in [[app/0815-backup-reminder.js]] and [[prayers/0604-bead-rows.js]].) All the Parden Web Apps share one address and so one storage, which is why each name starts with `prayerrepo-`.

@@ $
**`$('search')`** is short for `document.getElementById('search')`.

@@ esc
**`esc(s)`** makes text safe to put into HTML: `<` becomes `&lt;` and so on. Everything that could have been typed by a person goes through it, so a prayer called `<b>Hi</b>` shows exactly that.

@@ blankState
**`blankState()`**: an empty record: no favorites, nothing opened, no prayers of your own.

@@ cleanState
**`cleanState(s)`** takes a record from storage or a backup file and keeps only what makes sense. A missing or damaged part becomes empty; a prayer without an id, a name or words is dropped; and a prayer's category always starts with `mine`, whatever the file says. The rest of the app can then rely on the record's shape.

@@ state
**`state`** is the record in use. The comment above it tells VS Code its type ([[src/types/app.d.ts]]). It's read once, here, when the app starts; if storage can't be read, the app starts empty and still works.

@@ save
**`save()`** writes the record and says whether it worked. The callers that matter most, adding a prayer and starring one, tell you if it didn't.
