/* The library: finding a prayer by id, by category, and by searching */
const allPrayers = () => PRAYERS.concat(state.mine);
const catsOf = p => p.cat.split(' ');
const catById = id => CATS.find(c => c.id === id);
const prayerById = id => PRAYERS.find(p => p.id === id) || state.mine.find(p => p.id === id);
// A category’s prayers, in the order they’re written: first those at home in it, then those that only visit
function prayersIn(cat) {
  const all = allPrayers().filter(p => catsOf(p).includes(cat));
  if (cat === 'mine') return all;
  return all.filter(p => catsOf(p)[0] === cat).concat(all.filter(p => catsOf(p)[0] !== cat));
}
// "Thérèse’s" and "thereses" should find each other: small letters, no accents, no punctuation
const plain = s =>
  String(s)
    .normalize('NFD')
    .replace(/[\u0300-\u036f’'“”"]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
const plainText = new Map(); // id → the prayer’s searchable words, worked out once
function searchable(p) {
  let x = plainText.get(p.id);
  if (!x) {
    const cats = catsOf(p).map(c => (catById(c) || { name: '' }).name);
    x = {
      title: plain(p.title),
      aka: plain((p.aka || '') + ' ' + cats.join(' ')),
      text: plain([p, ...Object.values(p.parts || {})].map(w => `${w.en} ${w.la || ''} ${w.from || ''}`).join(' ')),
    };
    plainText.set(p.id, x);
  }
  return x;
}
// Every word typed must be somewhere in the prayer. The name counts most, then other names, then the words themselves.
function searchPrayers(query) {
  const q = plain(query),
    words = q.split(' ').filter(Boolean);
  if (!words.length) return [];
  const hits = [];
  for (const p of allPrayers()) {
    const x = searchable(p),
      whole = x.title + ' ' + x.aka + ' ' + x.text;
    if (!words.every(w => whole.includes(w))) continue;
    let score = 0;
    if (x.title === q) score += 100;
    if (x.title.startsWith(q)) score += 40;
    if (x.title.includes(q)) score += 30;
    if (x.aka.includes(q)) score += 20;
    if (x.text.includes(q)) score += 5;
    for (const w of words) score += (' ' + x.title).includes(' ' + w) ? 10 : (' ' + x.aka).includes(' ' + w) ? 6 : 0;
    hits.push({ p, score });
  }
  return hits.sort((a, b) => b.score - a.score || a.p.title.localeCompare(b.p.title)).map(h => h.p);
}
