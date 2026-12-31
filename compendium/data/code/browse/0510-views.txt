/* What’s on the page: the home screen, one category, or search results */
let view = 'home'; // 'home' or a category’s id; anything typed in the search box shows results over either
const scrolls = {}; // where each view was scrolled to, so Back returns to the same place
let listNow = []; // the prayers on the page, in order: what Next and Previous step through once one is opened
const viewKey = () => ($('search').value.trim() ? 'search' : view);

const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
const byIds = ids => ids.map(prayerById).filter(Boolean);
const favorites = () => byIds(Object.keys(state.fav).sort((a, b) => state.fav[b] - state.fav[a]));

function homeHtml() {
  const now = forThisHour(new Date()),
    why = Object.fromEntries(now.map(x => [x.id, x.why])),
    favs = favorites(),
    recent = byIds(state.recent).slice(0, 5);
  return `${backupNoteHtml()}<div class="main"><div class="col">
    <section class="card"><h2>For This Hour</h2>${prayerList(byIds(now.map(x => x.id)), why)}</section>
    <section class="card"><h2>Favorites</h2>${favs.length ? prayerList(favs) : '<p class="empty">Tap the star beside any prayer to keep it here.</p>'}</section>
    ${recent.length ? `<section class="card"><h2>Recently Opened</h2>${prayerList(recent)}</section>` : ''}
  </div><div class="col">
    <section class="card"><div class="head-row"><h2>Browse</h2><span class="meta">${plural(allPrayers().length, 'prayer')}</span></div>
    <div class="cats">${CATS.map(
      c =>
        `<a class="cat" href="#/c/${c.id}">${catIcon(c.id, 30)}<span class="cat-name">${esc(c.name)}</span><span class="meta">${prayersIn(c.id).length || 'Add one'}</span></a>`
    ).join('')}</div></section>
  </div></div>`;
}
function categoryHtml(id) {
  const c = catById(id),
    list = prayersIn(id),
    mine = id === 'mine';
  const empty =
    '<p class="empty">Nothing here yet. Add a prayer from a holy card, a prayer book or your own heart, and it will be kept with the rest: you can search it, star it and read it the same way.</p>';
  return `<a class="back" href="#/">‹ All prayers</a>
    <section class="card"><div class="cat-head">${catIcon(id, 40)}<div><h2>${esc(c.name)}</h2><p class="meta">${esc(c.about)}${list.length ? ` · ${plural(list.length, 'prayer')}` : ''}</p></div></div>
    ${list.length ? prayerList(list) : empty}
    ${mine ? '<button class="btn primary" id="addPrayer">Add a prayer</button>' : ''}</section>`;
}
function searchHtml(q) {
  const list = searchPrayers(q);
  return `<section class="card"><div class="head-row"><h2>Found</h2><span class="meta" role="status">${plural(list.length, 'prayer')}</span></div>
    ${list.length ? prayerList(list) : `<p class="empty">No prayer has all of those words. Try fewer words, or <a href="#/c/mine">add the prayer yourself</a>.</p>`}</section>`;
}
function drawView() {
  const q = $('search').value.trim();
  $('view').innerHTML = q ? searchHtml(q) : view === 'home' ? homeHtml() : categoryHtml(view);
  $('searchClear').hidden = !$('search').value;
  wireBackupNote();
  const add = $('addPrayer');
  if (add) add.onclick = () => openForm(null);
}
