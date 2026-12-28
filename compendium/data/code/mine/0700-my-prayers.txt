/* My Prayers: adding, editing and deleting your own */
let editingId = null,
  formBefore = '';
const formNow = () => JSON.stringify([$('fTitle').value, $('fText').value, $('fCat').value, $('fFrom').value]);
$('fCat').innerHTML =
  '<option value="">My Prayers only</option>' +
  CATS.filter(c => c.id !== 'mine')
    .map(c => `<option value="${c.id}">${esc(c.name)}</option>`)
    .join('');
function openForm(p) {
  editingId = p ? p.id : null;
  $('formTitle').textContent = p ? 'Edit this prayer' : 'Add a prayer';
  $('fTitle').value = p ? p.title : '';
  $('fText').value = p ? p.en : '';
  $('fCat').value = (p && catsOf(p)[1]) || '';
  $('fFrom').value = (p && p.from) || '';
  $('formErr').textContent = '';
  formBefore = formNow();
  show('formOverlay');
  $('fTitle').focus();
}
// Closing with words not yet saved asks first
function closeForm() {
  if (formNow() === formBefore) return hide('formOverlay');
  confirmBox('Leave without saving?', 'What you’ve typed will be lost.', 'Leave', () => hide('formOverlay'));
}
function savePrayer() {
  const title = $('fTitle').value.trim(),
    en = $('fText').value.trim();
  if (!title || !en) {
    $('formErr').textContent = title ? 'Add the words of the prayer.' : 'Give the prayer a name.';
    $(title ? 'fText' : 'fTitle').focus();
    return;
  }
  const p = {
    id: editingId || 'my-' + Date.now().toString(36),
    cat: ('mine ' + $('fCat').value).trim(),
    title,
    en,
    from: $('fFrom').value.trim(),
    at: Date.now(),
  };
  const i = state.mine.findIndex(x => x.id === p.id),
    before = state.mine.slice();
  if (i >= 0) state.mine[i] = p;
  else state.mine.push(p);
  if (!save()) {
    state.mine = before; // keep the form open: the words are still there to copy
    $('formErr').textContent = 'This phone wouldn’t save it. Its storage may be full.';
    return;
  }
  plainText.delete(p.id);
  hide('formOverlay');
  drawView();
  if (reading === p.id) drawPrayer();
  toast(i >= 0 ? 'Changes saved' : 'Prayer added');
}
function deletePrayer(p) {
  confirmBox(
    'Delete this prayer?',
    `“${p.title}” will be gone from this phone. This can’t be undone.`,
    'Delete',
    () => {
      state.mine = state.mine.filter(x => x.id !== p.id);
      state.recent = state.recent.filter(x => x !== p.id);
      delete state.fav[p.id];
      plainText.delete(p.id);
      listNow = listNow.filter(x => x !== p.id);
      save();
      closePrayer();
      toast('Prayer deleted');
    }
  );
}
$('formSave').onclick = savePrayer;
$('formCancel').onclick = closeForm;
$('formClose').onclick = closeForm;
