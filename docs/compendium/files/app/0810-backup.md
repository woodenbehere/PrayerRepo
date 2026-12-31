---
title: Backup and restore
summary: Saving everything to a file, and adding a file’s contents back.
---
See [[backup-install-offline]].

@@ ^
**Save a backup**: the whole record as readable text, in a file named with the date. The browser is handed it through a link that is made, clicked and removed. Then your prayers are noted as backed up ([[markBackedUp]]) and the page is redrawn, so the reminder goes away.

@@ mergeBackup
**`mergeBackup(now, b)`**: restoring **adds**. Your prayers are matched by id, and where both have one, the one saved last wins; favorites are joined; the recent list is only taken if this phone has none. Nothing is removed, so there's no need to ask first.

@@ "$('importBtn').onclick = () => $('importFile').click();"
**Restore a backup** opens the phone's file picker. A file that isn't a backup, or isn't even JSON, gets a message and changes nothing. [[cleanState]] checks what's inside, and the prayers in the file count as backed up, since the file exists. Emptying the picker's value at the end lets the same file be chosen twice in a row.
