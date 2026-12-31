/* The buttons at the top of the prayer: language, text size, star; and sharing */
$('langBtn').addEventListener('click', e => {
  const b = e.target.closest('[data-l]');
  if (!b) return;
  lang = b.dataset.l;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch (err) {}
  drawPrayer();
});
function changeSize(by) {
  size = Math.min(1.8, Math.max(0.8, Math.round((size + by) * 10) / 10));
  try {
    localStorage.setItem(SIZE_KEY, String(size));
  } catch (e) {}
  applySize();
}
$('fsDown').onclick = () => changeSize(-0.1);
$('fsUp').onclick = () => changeSize(0.1);
$('favBtn').onclick = () => {
  toggleFavorite(reading);
  drawPrayer();
  toast(state.fav[reading] ? 'Added to your favorites' : 'Removed from your favorites');
};
// The phone’s own share menu where there is one, otherwise the clipboard. Your own prayers go without a link,
// because no one else’s phone has them.
async function sharePrayer() {
  const p = prayerById(reading),
    l = langFor(p),
    text = p.title + '\n\n' + prayerPlain(wordsOf(p, l), l, p.parts),
    onWeb = location.protocol === 'https:' && catsOf(p)[0] !== 'mine',
    link = onWeb ? location.href.split('#')[0] + '#/p/' + p.id : '';
  if (navigator.share) {
    try {
      await navigator.share(link ? { title: p.title, text, url: link } : { title: p.title, text });
    } catch (e) {} // closing the share menu without choosing is not a problem
    return;
  }
  try {
    await navigator.clipboard.writeText(link ? text + '\n\n' + link : text);
    toast('Copied. Paste it wherever you like');
  } catch (e) {
    toast('This browser can’t share or copy from here');
  }
}
