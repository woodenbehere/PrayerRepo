/* A row for one prayer, and the category icons */
const catIcon = (id, size = 24) =>
  `<svg class="cat-ic" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${(catById(id) || CATS[0]).icon}</svg>`;
const starIcon = on =>
  `<svg class="star${on ? ' on' : ''}" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3.1 1.2-6.2L3 9.6l6.3-.8z"/></svg>`;
// The icon a prayer wears: its home category’s, or for your own prayers the category you chose
const iconCat = p => {
  const c = catsOf(p);
  return c[0] === 'mine' && c[1] ? c[1] : c[0];
};
// The first words of a prayer, for the second line of its row
function firstWords(p) {
  const l = prayerLines(p.en, 'en', p.parts).find(x => x.t && x.k !== 'rub' && x.k !== 'h');
  return l ? l.t.slice(0, 90) : p.from || ''; // a guide that’s all icons and notes shows its source
}
function prayerRow(p, why) {
  const fav = !!state.fav[p.id];
  return `<li class="p-row"><button class="p-open" data-open="${esc(p.id)}">${catIcon(iconCat(p))}<span class="p-words"><span class="p-title">${esc(p.title)}</span><span class="p-sub">${esc(why || firstWords(p))}</span></span></button><button class="p-star" data-star="${esc(p.id)}" aria-pressed="${fav}" aria-label="${fav ? 'Remove from' : 'Add to'} favorites: ${esc(p.title)}">${starIcon(fav)}</button></li>`;
}
const prayerList = (list, why) => `<ul class="p-list">${list.map(p => prayerRow(p, why && why[p.id])).join('')}</ul>`;
