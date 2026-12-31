---
title: The backup reminder
summary: When to suggest saving a backup, and when to keep quiet.
---
See [[backup-install-offline]], which has a live example of the rule.

@@ ^
**`BACKUP_KEY`**: where the reminder's own notes are kept, apart from the record, so they never travel in a backup. **`DAY`** is a day in milliseconds.

@@ backupInfo
**`backupInfo()`** reads the notes: `saved`, the prayers already in a backup file, each with the time of the wording that was saved; and `snooze`, when **Later** runs out. **`setBackupInfo(b)`** writes them. If the phone refuses, the only harm is a reminder too many.

@@ markBackedUp
**`markBackedUp(list)`** notes that these prayers are in a file. Called after saving a backup and after restoring one. The app can only know that it handed the file over, not that it was kept.

@@ backupDue
**`backupDue(mine, b, now)`** is the rule. A prayer counts if its current wording isn't in a backup, so editing one makes it count again. Three such prayers, or one that has waited a week, and the answer is how many there are; otherwise 0. With nothing new there's nothing to lose, so an old backup alone never brings it up. Everything it needs is passed in, which makes it easy to test.

@@ backupNoteHtml
**`backupNoteHtml()`**: the reminder in words, for one prayer or several, or nothing at all.

@@ wireBackupNote
**`wireBackupNote()`**: **Save a backup** presses the button at the bottom of the page, so there's only one way of saving. **Later** puts the reminder off for seven days.
