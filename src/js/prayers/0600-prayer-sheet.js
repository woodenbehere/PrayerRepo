/* The prayer sheet: drawing one prayer */
let reading = null; // the id of the prayer that’s open
let lang = 'en',
  size = 1;
try {
  if (localStorage.getItem(LANG_KEY) === 'la') lang = 'la';
  size = Math.min(1.8, Math.max(0.8, Number(localStorage.getItem(SIZE_KEY)) || 1));
} catch (e) {}
const langFor = p => (lang === 'la' && p.la ? 'la' : 'en');

function drawPrayer() {
  const p = prayerById(reading);
  if (!p) return;
  const l = langFor(p),
    i = listNow.indexOf(p.id),
    fav = !!state.fav[p.id],
    mine = catsOf(p)[0] === 'mine';
  $('prayTitle').textContent = p.title;
  $('langBtn').hidden = !p.la;
  $('langBtn')
    .querySelectorAll('button')
    .forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === l)));
  $('favBtn').innerHTML = starIcon(fav);
  $('favBtn').setAttribute('aria-pressed', String(fav));
  $('prayBody').innerHTML =
    `<div class="prayer" id="prayText" lang="${l}">${prayerHtml(wordsOf(p, l), l, p.parts)}</div>` +
    (p.from ? `<p class="source"><span class="label">Source</span> ${esc(p.from)}</p>` : '') +
    `<div class="pray-acts"><button class="btn" id="againBtn" hidden>Start again</button><button class="btn" id="shareBtn">Share</button>${mine ? '<button class="btn" id="editBtn">Edit</button><button class="btn" id="deleteBtn">Delete</button>' : ''}</div>`;
  drawBeads();
  $('againBtn').onclick = startAgain;
  $('shareBtn').onclick = sharePrayer;
  if (mine) {
    $('editBtn').onclick = () => openForm(p);
    $('deleteBtn').onclick = () => deletePrayer(p);
  }
  $('prevBtn').disabled = i <= 0;
  $('nextBtn').disabled = i < 0 || i >= listNow.length - 1;
  $('prayPlace').textContent = listNow.length > 1 ? `${i + 1} of ${listNow.length}` : '';
}
function applySize() {
  $('prayBody').style.setProperty('--ps', size);
  $('fsDown').disabled = size <= 0.8;
  $('fsUp').disabled = size >= 1.8;
}
applySize();
