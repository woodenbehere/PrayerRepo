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

## The reminder

Your own prayers are only on this phone, so the home screen suggests a backup when some of them aren't in one: when there are three, or when one has waited a week ([[backupDue]]).

```try
id: backup-due
title: When the reminder shows
kind: rules
show: backupDue
cut: DAY
ideas: Remind sooner: change `7 * DAY` to `2 * DAY` in the rule | Wait for five prayers: change `>= 3` to `>= 5`
---
const DAY = 864e5, now = Date.now();
const p = (id, days) => ({ id, at: now - days * DAY });
const none = { saved: {}, snooze: 0 };
const a = p('my-a', 20);
const rows = [
  ['No prayers of your own', [], none],
  ['Two added today', [p('my-a', 0), p('my-b', 0)], none],
  ['Three added today', [p('my-a', 0), p('my-b', 0), p('my-c', 0)], none],
  ['One added eight days ago', [p('my-a', 8)], none],
  ['One added 20 days ago, in a backup', [a], { saved: { 'my-a': a.at }, snooze: 0 }],
  ['Three today, but “Later” was tapped', [p('my-a', 0), p('my-b', 0), p('my-c', 0)], { saved: {}, snooze: now + DAY }],
];
table(rows.map(([what, mine, b]) => [what, backupDue(mine, b, now) || 'no reminder']), ['', 'Prayers to remind about']);
```

## Installing

On Android, the browser offers its own prompt and the **Install** button shows it. On an iPhone, the button shows the three steps for **Add to Home Screen** ([[app/0820-install.js]]).

## Offline

The first visit saves the page and icons; every prayer is inside the page, so the whole collection then works without a signal. With a signal, the page is fetched fresh each time it's opened, so a new version arrives by itself ([[sw.js]]).

Only the fonts come from elsewhere (Google Fonts). They're saved after the first visit too; until then, the phone's own serif font is used.
