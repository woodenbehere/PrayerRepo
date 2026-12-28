---
title: For this hour, and the Church year
summary: How the app knows it’s Easter, and what to suggest.
shots: 390-light-1-home
---
**For This Hour** puts three prayers at the top of the home screen: one for the time of day, one for the weekday, one for the season.

## The time of day

```try
id: hours
title: A prayer for every hour
kind: rules
show: hourPrayer
pull: PRAYERS
inputs: Today = 0 | An Easter day = 1
ideas: Start the morning earlier: change `h >= 4` to `h >= 3` | Say the Morning Offering until noon: change both `11`s to `12`
---
const day = input ? plusDays(easter(new Date().getFullYear()), 7) : new Date();
const rows = [];
let last = '';
for (let h = 0; h < 24; h++) {
  const x = hourPrayer(new Date(day.getFullYear(), day.getMonth(), day.getDate(), h));
  if (x.id !== last) rows.push([`${h}:00`, PRAYERS.find(p => p.id === x.id).title, x.why]);
  last = x.id;
}
table(rows, ['From', 'Prayer', 'The small line']);
```

## Easter

Easter is the Sunday after the first full moon of spring, as the Church reckons it, so it moves by up to five weeks. Lent, the Ascension and Pentecost are all counted from it. [[easter]] works it out for any year with whole-number arithmetic.

```try
id: easter
title: Easter, and what hangs on it
kind: rules
show: easter
inputs: This year = 0 | In ten years = 10 | In 2000 = -1
ideas: Look for a very late Easter: choose "In ten years" and change `i < 10` to `i < 30` | Add Corpus Christi, 60 days after Easter
---
const from = input < 0 ? 2000 : new Date().getFullYear() + input;
const f = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const rows = [];
for (let i = 0; i < 10; i++) {
  const E = easter(from + i);
  rows.push([from + i, f(plusDays(E, -46)), f(E), f(plusDays(E, 39)), f(plusDays(E, 49))]);
}
table(rows, ['Year', 'Ash Wednesday', 'Easter', 'Ascension', 'Pentecost']);
```

Ascension here is the Thursday. Many dioceses, most of those in the United States among them, keep it on the following Sunday; the app only uses it to know when the days of waiting for Pentecost begin.

## The season

```try
id: seasons
title: A year of suggestions
kind: rules
show: seasonPrayer
pull: PRAYERS
ideas: Give August the *Memorare*: add `7: { id: 'memorare', why: 'August: Our Lady' },` to `months` (August is 7, because months count from 0) | Put next year in: add 1 to `new Date().getFullYear()`
---
const y = new Date().getFullYear(), rows = [];
let last = '';
for (let d = new Date(y, 0, 1); d.getFullYear() === y; d = plusDays(d, 1)) {
  const x = seasonPrayer(d);
  if (x.why !== last) rows.push([d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), x.why, PRAYERS.find(p => p.id === x.id).title]);
  last = x.why;
}
table(rows, ['From', 'The small line', 'Prayer']);
```
