---
title: From words to lines
summary: Reads the marks in a prayer’s words, and shows it as HTML or plain text.
shots: 390-light-3-prayer, 390-light-4-litany
---
The heart of the app. See [[prayer-format]], which has a live example.

@@ ^
**`beadSeq(s, parts)`** reads a row, like `our-father hail-mary*10`, into the list of prayers it stands for, looking in the prayer's own `parts` first. Anything it doesn't understand makes the whole line `null`, so it's shown as typed; so does a prayer that has rows itself, which couldn't be one icon, and a row of more than a hundred.

**`wordsOf(p, l)`** is a prayer's words as written, in Latin if asked for and there is any. With `times: 3`, it's one row of the prayer itself.

**`prayerLines(text, lang, parts, depth)`** goes through the words a line at a time and gives each a kind (`k`). Order matters: `@prayer` is tried first, then a row (`= `), then `# `, `V. `, `R. `, square brackets, and ` | `; anything left is ordinary words.

For `@hail-mary` it calls itself on that prayer, in the same language if there is one, and puts the lines in place. `depth` stops it after two levels, so two prayers that name each other can't go round for ever. An `@` line that names no prayer stays as it was typed.

@@ prayerHtml
**`prayerHtml(text, lang)`** turns the lines into HTML. Neighbouring ordinary lines are gathered in `para` and written as one paragraph with line breaks, which is how a verse of a hymn or psalm stays together; anything else ends the paragraph first (`flush`). Every piece of text goes through [[esc]]. Notes are marked as English even in a Latin prayer, so a screen reader says them properly. A row becomes an empty, numbered place that [[drawBeads]] fills.

@@ prayerPlain
**`prayerPlain(text, lang, parts)`**: the same lines as plain text for sharing, with notes in round brackets and never more than one empty line together. In a row, prayers said several times running are given once with the count, and in full only the first time; otherwise a shared Rosary would hold fifty-three Hail Marys. **`one`** has a small function for each kind of line.
