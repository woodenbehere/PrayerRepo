/* Opening a prayer, stepping through the list, and closing */
let openedHere = false; // the sheet was opened by a tap in the app (so Back has a page to go back to), not by a shared link
function goToPrayer(id) {
  scrolls[viewKey()] = scrollY;
  openedHere = true;
  location.hash = '#/p/' + id;
}
// Called by the router (0800) once the address says which prayer
function showPrayer(id) {
  if (!listNow.includes(id)) listNow = prayersIn(catsOf(prayerById(id))[0]).map(p => p.id);
  reading = id;
  forgetIfFinished();
  state.recent = [id, ...state.recent.filter(x => x !== id)].slice(0, 12);
  save();
  drawPrayer();
  show('prayOverlay');
  $('praySheet').scrollTop = 0;
  resumeBeads();
  $('praySheet').focus({ preventScroll: true });
  document.body.classList.add('reading');
  keepAwake(true);
}
// Next (1) or Previous (-1). The address changes without adding to the history, so Back still returns to the list.
function stepPrayer(dir) {
  const next = listNow[listNow.indexOf(reading) + dir];
  if (!next) {
    toast(dir > 0 ? 'That’s the last prayer in this list' : 'That’s the first prayer in this list');
    return;
  }
  history.replaceState(null, '', '#/p/' + next);
  showPrayer(next);
}
function closePrayer() {
  if (openedHere) history.back();
  else location.hash = '#/';
}
// Called by the router when the address no longer names a prayer
function hidePrayer() {
  reading = null;
  openedHere = false;
  hide('prayOverlay');
  document.body.classList.remove('reading');
  keepAwake(false);
}
$('prayClose').onclick = closePrayer;
$('prevBtn').onclick = () => stepPrayer(-1);
$('nextBtn').onclick = () => stepPrayer(1);
