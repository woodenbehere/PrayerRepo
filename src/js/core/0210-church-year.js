/* The Church year: Easter, Advent and the seasons */
const dayStart = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const plusDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
// Easter Sunday of a year (the Meeus / Jones / Butcher rule for the Gregorian calendar)
function easter(y) {
  const a = y % 19,
    b = Math.floor(y / 100),
    c = y % 100,
    d = Math.floor(b / 4),
    e = b % 4,
    f = Math.floor((b + 8) / 25),
    g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30,
    i = Math.floor(c / 4),
    k = c % 4,
    l = (32 + 2 * e + 2 * i - h - k) % 7,
    m = Math.floor((a + 11 * h + 22 * l) / 451),
    n = h + l - 7 * m + 114;
  return new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1);
}
// The first Sunday of Advent: the Sunday nearest St. Andrew’s day, 30 November (27 November to 3 December)
function adventStart(y) {
  const d = new Date(y, 10, 27);
  return plusDays(d, (7 - d.getDay()) % 7);
}
// advent, christmas (to the Presentation, 2 February, as Our Lady’s antiphon goes), lent, easter or ordinary
function season(date) {
  const t = dayStart(date),
    y = t.getFullYear(),
    E = easter(y);
  if (t >= plusDays(E, -46) && t < E) return 'lent';
  if (t >= E && t <= plusDays(E, 49)) return 'easter';
  if (t >= new Date(y, 11, 25) || t <= new Date(y, 1, 2)) return 'christmas';
  if (t >= adventStart(y)) return 'advent';
  return 'ordinary';
}
