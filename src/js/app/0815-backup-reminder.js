/* A gentle reminder to save a backup of your own prayers */
// Kept apart from the record: saved is which prayers are already in a backup file (id → the time of that wording),
// snooze is when “Later” runs out.
const BACKUP_KEY = 'prayerrepo-backup',
  DAY = 864e5;
function backupInfo() {
  try {
    const b = JSON.parse(localStorage.getItem(BACKUP_KEY) || 'null') || {};
    return { saved: b.saved || {}, snooze: Number(b.snooze) || 0 };
  } catch (e) {
    return { saved: {}, snooze: 0 };
  }
}
function setBackupInfo(b) {
  try {
    localStorage.setItem(BACKUP_KEY, JSON.stringify(b));
  } catch (e) {}
}
// These prayers are safe in a file: one just saved, or one just restored from
function markBackedUp(list) {
  const b = backupInfo();
  for (const p of list) b.saved[p.id] = p.at || 0;
  setBackupInfo(b);
}
// How many of your prayers to remind about, or 0 for no reminder: once three aren’t in a backup (new, or reworded
// since), or once any has gone a week without one. Nothing new means no reminder, however old the backup is.
function backupDue(mine, b, now) {
  const loose = mine.filter(p => b.saved[p.id] !== (p.at || 0));
  if (now < b.snooze) return 0;
  return loose.length >= 3 || loose.some(p => now - (p.at || 0) >= 7 * DAY) ? loose.length : 0;
}
function backupNoteHtml() {
  const n = backupDue(state.mine, backupInfo(), Date.now());
  if (!n) return '';
  return `<div class="backup-note" id="backupNote" role="status"><span>${n === 1 ? 'A prayer you added or changed is' : `${n} prayers you added or changed are`} kept only on this phone. Save a backup so ${n === 1 ? 'it’s' : 'they’re'} safe if anything happens to it.</span><span class="backup-acts"><button class="link-btn" id="backupNow">Save a backup</button><button class="link-btn" id="backupLater">Later</button></span></div>`;
}
// Called by drawView() each time the home screen is drawn
function wireBackupNote() {
  if (!$('backupNote')) return;
  $('backupNow').onclick = () => $('exportBtn').click();
  $('backupLater').onclick = () => {
    setBackupInfo({ ...backupInfo(), snooze: Date.now() + 7 * DAY });
    drawView();
  };
}
