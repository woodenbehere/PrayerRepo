---
title: For this hour
summary: Three prayers chosen by the time of day, the weekday and the season.
shots: 390-light-1-home
---
See [[church-year]], with live examples of all three.

@@ ^
**`hourPrayer(d)`**: the Morning Offering from 4 to 11, the Angelus around noon and in the evening, the hour of mercy from 3 to 4, *Into Thy Hands* at night. In Easter time the *Regina Caeli* takes the Angelus's place, as the Church does.

@@ WEEKDAYS
**`WEEKDAYS`**, Sunday first because that's how JavaScript counts (`getDay()` is 0 on Sunday): the old devotions of the week.

@@ seasonPrayer
**`seasonPrayer(d)`**: the ten days from Ascension Thursday to Pentecost come first, then the seasons, then the months with a devotion of their own (`2` is March: months count from 0). Any other time, the *Salve Regina*.

@@ forThisHour
**`forThisHour(d)`** puts the three together. If two are the same prayer (the *Regina Caeli* at noon in Easter time is both), it's listed once, with the first reason.
