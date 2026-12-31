---
title: Prayers that repeat
summary: Rows of icons for the Rosary, the chaplets and the rest, and how to write one.
shots: 390-light-13-rosary 390-light-12-icons-gold
---
!shot 390-light-11-icons | The Angelic Trisagion, five praises said and the sixth in the box

A chaplet is easier to pray than to read. So where prayers repeat there's a row of icons, one for each prayer to be said, and under it a box with the words of the next one. It works as in Rose Garden of Mary, with the same icons for the same prayers.

| To go on | To go back |
|---|---|
| Tap any icon in the row that isn't the newest lit one | Tap the newest lit icon |
| Swipe left, anywhere on the prayer | Swipe right |
| → or ✕ | ← or ○ |

A finished row turns gold and the next part comes to the top. **Previous** and **Next** still change the prayer, at any time.

## Writing a row

One line in the prayer's words:

```text
= our-father hail-mary*10 glory-be fatima-o-my-jesus
```

Each name is a prayer's id, and `*10` means ten times. Words that belong to one prayer only, such as the Trisagion's praise, go in its `parts`, each with a title, an icon and the words in one or both languages. A short prayer simply said three times needs only `times: 3`.

[[beadSeq]] reads the line. If a name isn't known, the line is left as it was typed.

```try
id: bead-row
title: Make your own row
kind: art
show: beadSeq
pull: PRAYERS, BEAD_ICONS
ideas: Make it a chaplet of your own: change the line to `sign-of-the-cross our-father hail-mary*3 hail-holy-queen` | Misspell a name and run it
---
const line = 'our-father hail-mary*3 glory-be fatima-o-my-jesus';
const seq = beadSeq(line, {});
if (!seq) print('Something in that line isn’t a prayer’s id, so the app would show it as typed.');
else for (const b of seq) svg(`<svg viewBox="-26 -26 52 52" width="56">${BEAD_ICONS[b.icon || b.id] || BEAD_ICONS.book}</svg>`, { width: 56, caption: b.title });
```

It works in the prayers you add yourself as well.

## One number per row

What's kept is how many prayers of each row are said ([[beads]]), not which icons are lit. The numbers last until the end of the day, so you can stop halfway and come back. A prayer that was finished starts afresh when it's opened again, because some, like the Angelus, are prayed several times a day.

Unlike Rose Garden of Mary, nothing is counted towards a history: this app doesn't keep score.
