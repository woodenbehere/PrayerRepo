---
title: Backup, installing, and offline
summary: Keeping your prayers safe, and using the app without a signal.
---
## Backup

**Save a backup** writes the whole record to a file. **Restore** *adds* a file's contents to what's on the phone and never takes anything away:

```try
id: merge
title: Restoring a backup
kind: logic
show: mergeBackup
ideas: Make the backup's wording newer: change `at: 1` to `at: 9` in `backup` | Star the same prayer in both and see it once
---
const phone = { fav: { memorare: 5 }, recent: ['angelus'], mine: [{ id: 'my-a', title: 'Family grace (edited)', at: 2 }] };
const backup = { fav: { 'st-michael': 1 }, recent: ['rosary'], mine: [{ id: 'my-a', title: 'Family grace', at: 1 }, { id: 'my-b', title: 'Grandmother’s prayer', at: 1 }] };
const r = mergeBackup(phone, backup);
table([['Favorites', Object.keys(r.fav).join(', ')], ['Recently opened', r.recent.join(', ')], ['My Prayers', r.mine.map(p => p.title).join(', ')]], ['After restoring', '']);
```

It also means a backup is a way to give your prayers to someone else: they restore your file and keep their own.

## Installing

On Android, the browser offers its own prompt and the **Install** button shows it. On an iPhone, the button shows the three steps for **Add to Home Screen** ([[app/0820-install.js]]).

## Offline

The first visit saves the page and icons; every prayer is inside the page, so the whole collection then works without a signal. With a signal, the page is fetched fresh each time it's opened, so a new version arrives by itself ([[sw.js]]).

Only the fonts come from elsewhere (Google Fonts). They're saved after the first visit too; until then, the phone's own serif font is used.
