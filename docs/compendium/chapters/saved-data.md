---
title: What’s saved
summary: One small record on the phone, and nothing anywhere else.
---
Everything lives in the phone's own storage for this app. Nothing is sent anywhere.

```js
{
  v: 1,
  fav: { 'memorare': 1798473600000 },     // when each was starred
  recent: ['angelus', 'st-michael'],      // the last twelve opened, newest first
  mine: [{ id: 'my-mk3x9a', cat: 'mine home', title: '…', en: '…', from: '', at: 1798473600000 }],
  updatedAt: 1798473600000
}
```

The times are milliseconds since 1970, which is how JavaScript keeps them.

The app's own prayers aren't in the record, only their ids. That's why a correction to a prayer reaches everyone with the next version, and why an id must never change.

[[cleanState]] checks the record when it's read. The theme, the language, the text size, the backup reminder's notes and today's place in prayers with icons are kept apart, so a backup doesn't carry one phone's settings to another.

Clearing the browser's data for the site, or deleting the app on an iPhone, deletes the record. Hence [[backup-install-offline|backups]].
