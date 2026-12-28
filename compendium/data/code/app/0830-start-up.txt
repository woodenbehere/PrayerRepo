/* Starting the app */
$('appVersion').textContent = 'v' + APP_VERSION;
drawView();
if (location.hash) route(); // opened from a shared link, or reloaded in the middle of something
// Coming back to the app at another time of day: "For this hour" should be for this hour
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && !reading && viewKey() === 'home') drawView();
});
/* ---------- installable app support ---------- */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
// Ask the browser to keep the saved data even when the phone is short of space
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
