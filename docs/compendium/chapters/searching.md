---
title: How search works
summary: Every word must be there; the name counts most.
---
!shot 390-light-6-search | Results as you type

Typing in the box searches names, other names, categories, sources and every word of every prayer, in both languages.

**First, text is made plain** ([[plain]]): no accents, no punctuation, small letters.

```try
id: plain
title: Making text comparable
kind: logic
show: plain
ideas: Try `St. Nicholas of Flüe` | Take out the line with `\u0300` and see what happens to é
---
table(['Labouré', 'St. Thérèse’s', 'Hail, Holy Queen!', '  O   my JESUS '].map(s => [s, plain(s)]), ['Typed', 'Compared as']);
```

**Then every word typed must be somewhere in the prayer**, and the ones that pass are put in order by points ([[searchPrayers]]). The name counts most, so *hail mary* finds the Hail Mary first, though dozens of others mention it.

```try
id: search
title: What a search finds
kind: logic
show: searchPrayers
pull: PRAYERS, CATS
inputs: hail mary = 0 | psalm 23 = 1 | sick = 2 | regina = 3
ideas: Search for a line you remember: change `'regina'` to `'now and at the hour'` and choose it | Make the name count for nothing: change both `+= 40` and `+= 30` to `+= 0` | Find prayers with *any* of the words: change `words.every` to `words.some`
---
state = { mine: [] };
const q = ['hail mary', 'psalm 23', 'sick', 'regina'][input];
const found = searchPrayers(q);
print(`“${q}”: ${found.length} found. The first ten:`);
table(found.slice(0, 10).map((p, i) => [i + 1, p.title, p.aka || '']), ['', 'Prayer', 'Also known as']);
```

A word matches the start or middle of a longer one, so *angel* also finds *angels* and *evangelists*. There's no spelling help: *rosery* finds nothing.
