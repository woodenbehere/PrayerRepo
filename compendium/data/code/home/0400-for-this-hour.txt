/* "For this hour": prayers that suit the time of day, the weekday and the season */
// Each is { id, why }: the prayer and the small line that says why it’s there.
function hourPrayer(d) {
  const h = d.getHours(),
    noon = season(d) === 'easter' ? 'regina-caeli' : 'angelus';
  if (h >= 4 && h < 11) return { id: 'morning-offering', why: 'This morning' };
  if (h >= 11 && h < 15) return { id: noon, why: 'At midday' };
  if (h === 15) return { id: 'three-oclock', why: 'The hour of mercy' };
  if (h >= 16 && h < 20) return { id: noon, why: 'This evening' };
  return { id: 'into-thy-hands', why: 'Before sleep' };
}
// The Church’s old custom gives each weekday a devotion
const WEEKDAYS = [
  { id: 'te-deum', why: 'Sunday: the Lord’s day' },
  { id: 'st-gertrude', why: 'Monday: the holy souls' },
  { id: 'guardian-angel', why: 'Tuesday: the angels' },
  { id: 'to-you-o-blessed-joseph', why: 'Wednesday: St. Joseph' },
  { id: 'spiritual-communion', why: 'Thursday: the Blessed Sacrament' },
  { id: 'before-a-crucifix', why: 'Friday: the Passion' },
  { id: 'memorare', why: 'Saturday: Our Lady' },
];
function seasonPrayer(d) {
  const s = season(d),
    m = d.getMonth(),
    E = easter(d.getFullYear()),
    t = dayStart(d);
  if (t >= plusDays(E, 40) && t <= plusDays(E, 49)) return { id: 'veni-sancte-spiritus', why: 'Waiting for Pentecost' };
  if (s === 'easter') return { id: 'regina-caeli', why: 'Easter time' };
  if (s === 'lent') return { id: 'stations-of-the-cross', why: 'Lent' };
  if (s === 'advent') return { id: 'alma-redemptoris', why: 'Advent' };
  if (s === 'christmas') return { id: 'alma-redemptoris', why: 'Christmas time' };
  const months = {
    2: { id: 'litany-of-st-joseph', why: 'March: St. Joseph' },
    4: { id: 'litany-of-loreto', why: 'May: Our Lady' },
    5: { id: 'litany-of-the-sacred-heart', why: 'June: the Sacred Heart' },
    6: { id: 'litany-of-the-precious-blood', why: 'July: the Precious Blood' },
    9: { id: 'rosary', why: 'October: the Rosary' },
    10: { id: 'eternal-rest', why: 'November: the holy souls' },
  };
  return months[m] || { id: 'hail-holy-queen', why: 'Our Lady’s antiphon for this season' };
}
// The three, without saying the same prayer twice
function forThisHour(d) {
  const out = [];
  for (const x of [hourPrayer(d), WEEKDAYS[d.getDay()], seasonPrayer(d)])
    if (!out.some(y => y.id === x.id)) out.push(x);
  return out;
}
