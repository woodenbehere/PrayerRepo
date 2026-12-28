/* Pop-ups, the toast and the yes / no box */
function show(id) {
  $(id).hidden = false;
}
function hide(id) {
  $(id).hidden = true;
}
let toastT;
function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(() => (t.hidden = true), 3200);
}
/* ---------- confirm box ---------- */
let confirmCb = null;
function confirmBox(title, text, yes, cb) {
  $('confirmTitle').textContent = title;
  $('confirmText').textContent = text;
  $('confirmYes').textContent = yes;
  confirmCb = cb;
  show('confirmOverlay');
  $('confirmNo').focus();
}
$('confirmNo').onclick = () => {
  confirmCb = null;
  hide('confirmOverlay');
};
$('confirmYes').onclick = () => {
  const c = confirmCb;
  confirmCb = null;
  hide('confirmOverlay');
  if (c) c();
};
// What closing means for each pop-up: the prayer sheet goes back a page, the form asks before losing words
function closeOverlay(id) {
  if (id === 'confirmOverlay') $('confirmNo').click();
  else if (id === 'prayOverlay') closePrayer();
  else if (id === 'formOverlay') closeForm();
  else hide(id);
}
document.querySelectorAll('.overlay').forEach(o =>
  o.addEventListener('click', e => {
    if (e.target === o) closeOverlay(o.id);
  })
);
// Escape closes only the pop-up on top (they’re in this order in the page: the last one open is on top)
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const open = [...document.querySelectorAll('.overlay')].filter(o => !o.hidden);
  if (open.length) closeOverlay(open[open.length - 1].id);
});
