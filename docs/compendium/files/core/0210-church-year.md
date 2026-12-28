---
title: The Church year
summary: Easter, Advent, and which season a day is in.
---
See [[church-year]], with live examples.

@@ ^
**`dayStart(d)`** is midnight at the start of a day, so days can be compared without the time getting in the way.

@@ plusDays
**`plusDays(d, n)`** moves a date by days. It builds the new date from year, month and day, so a change to or from daylight saving time can't push it into the wrong day.

@@ easter
**`easter(y)`**: the date of Easter Sunday, by the published rule known as Meeus/Jones/Butcher. The letters follow the published version; roughly, `a` is the year's place in the moon's 19-year cycle, `h` finds the full moon, and `l` moves on to the Sunday after it.

@@ adventStart
**`adventStart(y)`**: the first Sunday on or after 27 November, which is always the Sunday nearest St. Andrew's day (the 30th).

@@ season
**`season(date)`**: Lent begins 46 days before Easter (Ash Wednesday); Easter time runs 49 days after it, to Pentecost. "Christmas" runs to 2 February, the Presentation, because that's how long the *Alma Redemptoris* is traditionally prayed, not because the Christmas season itself lasts that long. Lent is checked before Christmas time, but the two never meet: the earliest Ash Wednesday is 4 February.
