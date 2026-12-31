/* Backup and restore */
$('exportBtn').onclick = () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'),
    d = new Date();
  a.href = URL.createObjectURL(blob);
  a.download = `prayer-repository-backup-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
  markBackedUp(state.mine);
  drawView(); // the reminder, if it was showing, has done its job
  toast('Backup saved to your downloads');
};
// Restoring adds to what’s here and never removes anything. Where both have the same prayer, the newer wording wins.
function mergeBackup(now, b) {
  const mine = new Map(now.mine.map(p => [p.id, p]));
  for (const p of b.mine) {
    const have = mine.get(p.id);
    if (!have || (p.at || 0) > (have.at || 0)) mine.set(p.id, p);
  }
  return {
    ...now,
    fav: { ...b.fav, ...now.fav },
    recent: now.recent.length ? now.recent : b.recent,
    mine: [...mine.values()],
  };
}
$('importBtn').onclick = () => $('importFile').click();
$('importFile').onchange = async e => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (!d || !Array.isArray(d.mine) || !d.fav) throw new Error('not a backup');
    const b = cleanState(d);
    state = mergeBackup(state, b);
    markBackedUp(b.mine);
    plainText.clear();
    toast(save() ? 'Backup restored' : 'Restored, but this phone wouldn’t save it');
    drawView();
  } catch (err) {
    toast('That file isn’t a Prayer Repository backup');
  }
  e.target.value = '';
};
