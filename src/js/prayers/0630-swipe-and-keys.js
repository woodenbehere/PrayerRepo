/* Swiping and the arrow keys */
let swipe = null;
// What moves with the finger: the next-prayer box where there are icons to count on, otherwise the whole prayer
const swiped = () => document.querySelector('#prayText .next-prayer') || $('prayText');
$('prayBody').addEventListener(
  'touchstart',
  e => {
    swipe = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, dx: 0, across: null } : null;
  },
  { passive: true }
);
// The first 10 pixels decide whether a finger is swiping across or scrolling down; it can’t change its mind after that
$('prayBody').addEventListener(
  'touchmove',
  e => {
    if (!swipe) return;
    const dx = e.touches[0].clientX - swipe.x,
      dy = e.touches[0].clientY - swipe.y;
    if (swipe.across === null && Math.max(Math.abs(dx), Math.abs(dy)) > 10)
      swipe.across = Math.abs(dx) > Math.abs(dy) * 1.5;
    if (!swipe.across) return;
    swipe.dx = dx;
    const t = swiped();
    t.style.transition = 'none';
    t.style.transform = `translateX(${dx * 0.4}px)`;
    t.style.opacity = String(1 - Math.min(0.5, Math.abs(dx) / 400));
  },
  { passive: true }
);
function endSwipe(go) {
  if (!swipe) return;
  const { dx, across } = swipe;
  swipe = null;
  const t = swiped();
  if (t) t.style.cssText = 'transition:transform .2s,opacity .2s';
  if (go && across && Math.abs(dx) >= 60) stepOn(dx < 0 ? 1 : -1);
}
$('prayBody').addEventListener('touchend', () => endSwipe(true));
$('prayBody').addEventListener('touchcancel', () => endSwipe(false));
// Only while the prayer is open with nothing on top of it
const prayerOnTop = () => !!reading && $('formOverlay').hidden && $('confirmOverlay').hidden;
document.addEventListener('keydown', e => {
  if (!prayerOnTop() || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowRight') stepOn(1);
  else if (e.key === 'ArrowLeft') stepOn(-1);
});
