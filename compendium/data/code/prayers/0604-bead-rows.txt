/* Prayers that repeat: rows of icons, lit one by one, and the box with the next prayer’s words */
// How many icons of each row are lit, kept for today only: c['rosary:2'] is the third row of the Rosary.
const BEADS_KEY = 'prayerrepo-beads';
let beads = { day: '', c: {} };
try {
  const b = JSON.parse(localStorage.getItem(BEADS_KEY) || 'null');
  if (b && b.c) beads = b;
} catch (e) {}
function beadCounts() {
  const d = new Date().toDateString();
  if (beads.day !== d) beads = { day: d, c: {} };
  return beads.c;
}
function saveBeads() {
  try {
    localStorage.setItem(BEADS_KEY, JSON.stringify(beads));
  } catch (e) {}
}
// The open prayer’s rows: { key, seq, n }, n being how many are lit
function beadRows() {
  const p = prayerById(reading);
  if (!p) return [];
  const l = langFor(p),
    c = beadCounts();
  return prayerLines(wordsOf(p, l), l, p.parts)
    .filter(x => x.k === 'row')
    .map(({ seq }, r) => {
      const key = p.id + ':' + r;
      return { key, seq, n: Math.min(seq.length, c[key] || 0) };
    });
}
const beadIcon = b =>
  `<svg viewBox="-26 -26 52 52" aria-hidden="true">${BEAD_ICONS[b.icon || b.id] || BEAD_ICONS.book}</svg>`;
// "4 of 10", when the row says this prayer more than once
function beadCount(seq, i) {
  const all = seq.filter(b => b === seq[i]).length;
  return all > 1 ? `${seq.slice(0, i + 1).filter(b => b === seq[i]).length} of ${all}` : '';
}
function rowHtml({ seq, n }) {
  const full = n === seq.length;
  return seq
    .map((b, i) => {
      const gap = i && b !== seq[i - 1] ? ' gap' : '',
        on = i < n ? (full ? ' on gold' : ' on') : '';
      return `<button class="bead${on}${gap}" data-i="${i}" aria-label="${esc(b.title)} ${beadCount(seq, i)}${on ? ', prayed' : ''}">${beadIcon(b)}</button>`;
    })
    .join('');
}
function boxHtml({ seq, n }) {
  const b = seq[n],
    l = lang === 'la' && b.la ? 'la' : 'en',
    count = beadCount(seq, n);
  return `<div class="next-prayer" lang="${l}" aria-live="polite"><p class="np-label" lang="en"><span>Next · ${esc(b.title)}</span>${count ? ` <span class="np-of">${count}</span>` : ''}<span class="np-hint" aria-hidden="true">‹ swipe ›</span></p>${prayerHtml(b[l], l)}</div>`;
}
// Fills every row, and puts the box under the first one that isn’t finished
function drawBeads() {
  const rows = beadRows(),
    now = rows.findIndex(x => x.n < x.seq.length);
  document.querySelectorAll('#prayText .beads').forEach((el, r) => {
    const x = rows[r];
    el.innerHTML = `<div class="bead-row" role="group" aria-label="Prayers said: ${x.n} of ${x.seq.length}">${rowHtml(x)}</div>${r === now ? boxHtml(x) : ''}`;
    const h = headingOf(el);
    if (h) h.classList.toggle('said', x.n === x.seq.length);
  });
  $('againBtn').hidden = !rows.some(x => x.n);
}
// The heading a row is under, if it has one
function headingOf(el) {
  while (el && el.tagName !== 'H4') el = el.previousElementSibling;
  return el;
}
