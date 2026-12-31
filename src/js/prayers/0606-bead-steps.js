/* Prayers that repeat: lighting the next icon by tap, swipe, key or controller, and keeping your place */
// Light or take back icons in row r, then show it: a small pop, the next words, and the page moved if need be
function setBeads(r, n) {
  const rows = beadRows(),
    x = rows[r],
    was = rows.findIndex(y => y.n < y.seq.length);
  if (!x) return;
  beadCounts()[x.key] = n;
  saveBeads();
  drawBeads();
  const after = beadRows(),
    now = after.findIndex(y => y.n < y.seq.length),
    full = n === x.seq.length && n > x.n,
    lit = document.querySelectorAll('#prayText .bead-row')[r].children;
  if (n > x.n)
    [...lit].slice(full ? 0 : n - 1, n).forEach((b, i) => {
      b.classList.add('pop');
      b.firstElementChild.style.animationDelay = i * 40 + 'ms';
    });
  if (now < 0) toast('All the prayers are said. Thanks be to God.');
  else keepPlace(now, now !== was, full);
}
// Next (1) or back (-1), whatever was used to ask for it. Past either end it goes on to the next or previous prayer.
function stepOn(dir) {
  const rows = beadRows();
  let r = rows.findIndex(x => x.n < x.seq.length);
  if (dir > 0) {
    if (r < 0) return stepPrayer(1);
  } else {
    if (r < 0) r = rows.length;
    if (!rows[r] || !rows[r].n) r--; // nothing lit in this row: back into the one before
    if (r < 0) return stepPrayer(-1);
  }
  try {
    if (navigator.vibrate) navigator.vibrate(8);
  } catch (e) {}
  setBeads(r, rows[r].n + dir);
}
// Where a row’s part of the prayer begins: its heading, or else the first words after the row before
function startOf(el) {
  let s = el;
  for (let x = el.previousElementSibling; x && !x.classList.contains('beads'); x = x.previousElementSibling) {
    s = x;
    if (x.tagName === 'H4') break;
  }
  return s;
}
// Going on to a new row brings the start of its part to the top; within a row the page moves only if the box is out of sight
function keepPlace(r, moved, wait) {
  const el = document.querySelectorAll('#prayText .beads')[r],
    sheet = $('praySheet'),
    head = sheet.querySelector('.sheet-head').offsetHeight,
    y = x => x.getBoundingClientRect().top - sheet.getBoundingClientRect().top - head;
  const go = () => {
    if (!el.isConnected) return; // the prayer was changed or closed meanwhile
    const box = el.querySelector('.next-prayer'),
      room = sheet.clientHeight - head - document.querySelector('.pray-nav').offsetHeight;
    if (moved) sheet.scrollBy({ top: y(startOf(el)) - 6, behavior: 'smooth' });
    else if (box && (y(box) < 0 || y(box) + Math.min(box.offsetHeight, room) > room))
      sheet.scrollBy({ top: y(el) - 6, behavior: 'smooth' });
  };
  if (wait)
    setTimeout(go, 450); // time to see the row turn gold
  else go();
}
// Opened again later the same day: straight to where you were
function resumeBeads() {
  const rows = beadRows(),
    r = rows.findIndex(x => x.n < x.seq.length);
  if (r >= 0 && rows.some(x => x.n)) keepPlace(r, true, false);
}
function clearBeads() {
  const c = beadCounts();
  for (const x of beadRows()) delete c[x.key];
  saveBeads();
}
// The Angelus is prayed three times a day: a prayer that was finished starts afresh when it’s opened
function forgetIfFinished() {
  const rows = beadRows();
  if (rows.length && rows.every(x => x.n === x.seq.length)) clearBeads();
}
function startAgain() {
  clearBeads();
  drawBeads();
  $('praySheet').scrollTo({ top: 0, behavior: 'smooth' });
}
// As in Rose Garden of Mary: tap the newest lit icon to take it back; any other icon in the row lights the next one
$('prayBody').addEventListener('click', e => {
  const b = e.target.closest('.bead');
  if (!b) return;
  const r = Number(b.closest('.beads').dataset.r),
    { n, seq } = beadRows()[r];
  setBeads(r, Number(b.dataset.i) === n - 1 ? n - 1 : Math.min(seq.length, n + 1));
});
