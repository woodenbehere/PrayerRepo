---
title: What the app does
summary: A tour of the screens, with the file behind each.
shots: 390-light-2-category, 390-light-3-prayer
---
!shot 390-light-1-home | The home screen on a first visit

| What you see | What it does | Where it is |
|---|---|---|
| **Search** | Finds prayers by name, need or any words, in English or Latin | [[searchPrayers]] |
| **For This Hour** | Three prayers for the time of day, the weekday and the season | [[forThisHour]] |
| **Favorites** | Prayers you've starred, newest first | [[toggleFavorite]] |
| **Recently Opened** | The last five you opened | [[showPrayer]] |
| **Browse** | Fifteen categories, and My Prayers | [[CATS]], [[categoryHtml]] |
| **A prayer** | The words, the source, star, Latin, text size, Previous and Next, Share | [[drawPrayer]] |
| **Rows of icons** | For the Rosary, the chaplets and other prayers that repeat | [[drawBeads]] |
| **Add a prayer** | A form for your own | [[openForm]] |
| **Save / Restore a backup** | Your favorites and prayers in a file | [[mergeBackup]] |

A prayer can be in several categories. It's written once, and wears the icon of its first one.

```try
id: per-category
title: How many prayers are in each category
kind: rules
show: prayersIn
pull: PRAYERS, CATS
ideas: Count only prayers with Latin: add `.filter(p => p.la)` after `prayersIn(c.id)` | Count only prayers at home there: add `.filter(p => catsOf(p)[0] === c.id)`
---
state = { mine: [] };
const n = CATS.filter(c => c.id !== 'mine').map(c => [c.name, prayersIn(c.id).length]);
table(n, ['Category', 'Prayers']);
print(`${PRAYERS.length} prayers in all, ${PRAYERS.filter(p => p.la).length} of them in Latin too.`);
```

## What it leaves out on purpose

Unlike its sister apps, it has **no PIN** (a prayer book should open at a prayer), and no streaks or achievements: it's a place to look things up.
