/* Keeping the screen on while a prayer is open */
// The browser lets go of the lock whenever the app is hidden, so it’s asked for again on coming back.
let wake = null,
  wantAwake = false;
async function keepAwake(on) {
  wantAwake = on;
  if (!on) {
    if (wake) wake.release().catch(() => {});
    wake = null;
    return;
  }
  if (wake || !('wakeLock' in navigator) || document.hidden) return;
  try {
    const w = await navigator.wakeLock.request('screen');
    if (!wantAwake || wake) return void w.release(); // closed, or already locked, while the phone was answering
    wake = w;
    w.addEventListener('release', () => {
      if (wake === w) wake = null;
    });
  } catch (e) {} // low battery: the phone may say no, and that’s fine
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && wantAwake) keepAwake(true);
});
