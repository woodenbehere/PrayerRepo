/* App settings, the saved data, loading and saving it */
const APP_VERSION = '@@VERSION@@';
const LS_KEY = 'prayerrepo-data',
  THEME_KEY = 'prayerrepo-theme',
  LANG_KEY = 'prayerrepo-lang',
  SIZE_KEY = 'prayerrepo-size';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// fav: prayer id → when it was starred.  recent: the last prayers opened, newest first.  mine: your own prayers.
function blankState() {
  return { v: 1, fav: {}, recent: [], mine: [], updatedAt: 0 };
}
// A saved or restored record, checked: anything missing or of the wrong kind becomes empty rather than breaking the app
function cleanState(s) {
  const b = blankState();
  if (!s || typeof s !== 'object') return b;
  if (s.fav && typeof s.fav === 'object' && !Array.isArray(s.fav)) b.fav = s.fav;
  if (Array.isArray(s.recent)) b.recent = s.recent.filter(x => typeof x === 'string');
  if (Array.isArray(s.mine))
    b.mine = s.mine
      .filter(p => p && ['id', 'title', 'en'].every(k => typeof p[k] === 'string'))
      .map(p => ({ ...p, cat: /^mine( |$)/.test(p.cat) ? p.cat : 'mine' }));
  b.updatedAt = Number(s.updatedAt) || 0;
  return b;
}
/** @type {AppState} */
let state = blankState();
try {
  state = cleanState(JSON.parse(localStorage.getItem(LS_KEY) || 'null'));
} catch (e) {}

// Returns false when the phone refuses (private browsing, or storage is full), so the caller can say so
function save() {
  state.updatedAt = Date.now();
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
    return true;
  } catch (e) {
    return false;
  }
}
