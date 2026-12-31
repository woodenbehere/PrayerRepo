---
title: How a prayer is written
summary: The fields of an entry, the marks in its words, and how they become lines.
shots: 390-light-3-prayer, 390-light-4-litany
---
Every prayer is one entry in a file in [[data]]:

```js
{
  id: 'eternal-rest',
  cat: 'dead everyday',
  title: 'Eternal Rest',
  aka: 'Requiem aeternam',
  from: 'Roman liturgy; 4 Esdras 2:34–35',
  en: `V. Eternal rest grant unto them, O Lord.
R. And let perpetual light shine upon them.`,
  la: `V. Requiem aeternam dona eis, Domine. …`,
}
```

- **`id`** must never change once published: favorites and shared links use it.
- **`cat`**: the first category is the prayer's home; the others list it too.
- **`aka`**: whatever else people might type to find it.
- **`from`**: where the words come from. Prayers made for this app say *Written for this app*.

## The marks

| In the words | Becomes |
|---|---|
| An empty line | A new paragraph |
| `V. ` and `R. ` | A versicle and its response, with red letters |
| `Holy Mary, \| pray for us.` | A litany line, the response in green |
| `[Name your intention.]` | A small grey note |
| `# On each decade` | A heading |
| `@hail-mary` | That whole prayer, in the language being read |
| `= our-father hail-mary*10` | A row of icons to count on ([[prayers-that-repeat]]) |

The same marks work in the prayers you add yourself.

```try
id: prayer-lines
title: From words to lines
kind: logic
show: prayerLines
pull: PRAYERS
inputs: English = 0 | Latin = 1
ideas: Add a heading: put `# At noon` on a line of its own | Name a prayer that doesn't exist, like `@hail-marry`, and see it left as typed | Put in `@angelus`, which itself brings in the Hail Mary three times
---
const words = `[Kneel.]
V. Pray for us, O holy Mother of God.
R. That we may be made worthy of the promises of Christ.

Holy Mary, | pray for us.

@glory-be`;
const names = { p: 'words', v: 'versicle', r: 'response', call: 'litany line', rub: 'note', h: 'heading', gap: '(new paragraph)' };
table(prayerLines(words, input ? 'la' : 'en').map(l => [names[l.k], l.t || '', l.u || '']), ['Kind', 'Text', 'Response']);
```

[[prayerHtml]] turns those lines into what you see, and [[prayerPlain]] into what you share. Because both start from the same lines, they can't disagree.

## Where the words come from

Scripture and the longer Latin texts were copied by a script from public-domain files. The familiar prayers are the traditional public-domain English. Two kinds deserve a careful reader: the prayers **written for this app**, and the few English versions made for it from the Latin. Their source lines say which they are.
