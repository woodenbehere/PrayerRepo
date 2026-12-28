/* The search box, and taps on rows and stars */
$('search').addEventListener('input', () => {
  drawView();
  scrollTo(0, 0);
});
$('search').addEventListener('keydown', e => {
  if (e.key === 'Enter') $('search').blur(); // put the phone’s keyboard away so the results can be seen
});
$('searchClear').onclick = () => {
  $('search').value = '';
  drawView();
  $('search').focus();
};
function toggleFavorite(id) {
  if (state.fav[id]) delete state.fav[id];
  else state.fav[id] = Date.now();
  if (!save()) toast('This phone wouldn’t save that. Is its storage full?');
}
$('view').addEventListener('click', e => {
  const star = e.target.closest('[data-star]'),
    open = e.target.closest('[data-open]');
  if (star) {
    const id = star.dataset.star;
    toggleFavorite(id);
    drawView();
    const again = document.querySelector(`[data-star="${CSS.escape(id)}"]`); // the row was redrawn: keep the keyboard’s place
    if (again) again.focus({ preventScroll: true });
  } else if (open) {
    // Next and Previous step through the list this row is in
    listNow = [...open.closest('.p-list').querySelectorAll('[data-open]')].map(b => b.dataset.open);
    goToPrayer(open.dataset.open);
  }
});
