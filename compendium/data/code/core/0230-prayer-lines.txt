/* Turning a prayer’s written words into lines on the screen */
// "our-father hail-mary*10": the prayers of one row of icons, or null if any of it isn’t understood (the line then stays
// as typed). A name is looked for in the prayer’s own parts first, then among all the prayers. A prayer that has rows of
// its own can’t be a single icon.
function beadSeq(s, parts) {
  const seq = [];
  for (const w of s.trim().split(/\s+/)) {
    const m = /^([a-z0-9-]+)(?:\*(\d{1,2}))?$/.exec(w),
      b = m && ((parts && parts[m[1]]) || PRAYERS.find(p => p.id === m[1]));
    if (!b || /^= /m.test(b.en)) return null;
    for (let i = 0; i < Number(m[2] || 1); i++) seq.push(b);
  }
  return seq.length && seq.length <= 100 ? seq : null;
}
// A prayer’s words as written. One that’s simply said several times (times: 3) is a single row of itself.
const wordsOf = (p, l) => (p.times ? `= ${p.id}*${p.times}` : (l === 'la' && p.la) || p.en);
// Each line becomes { k, t }: p (words), v and r (versicle and response), call (a litany line, with its answer in u),
// rub (small gray note), h (heading), gap (a new paragraph), row (icons to count on, one for each prayer in seq).
// "@hail-mary" brings in that prayer’s own lines. parts: words that belong to this prayer alone, for its rows.
function prayerLines(text, lang, parts = {}, depth = 0) {
  const out = [];
  for (const raw of String(text).split('\n')) {
    const s = raw.trim();
    if (!s) {
      out.push({ k: 'gap' });
      continue;
    }
    const other = /^@[a-z0-9-]+$/.test(s) && depth < 2 && PRAYERS.find(p => p.id === s.slice(1));
    const bar = s.indexOf(' | ');
    const seq = s.startsWith('= ') && beadSeq(s.slice(2), parts);
    if (other)
      out.push(...prayerLines((lang === 'la' && other.la) || other.en, lang, other.parts, depth + 1), { k: 'gap' });
    else if (seq) out.push({ k: 'row', seq });
    else if (s.startsWith('# ')) out.push({ k: 'h', t: s.slice(2) });
    else if (s.startsWith('V. ')) out.push({ k: 'v', t: s.slice(3) });
    else if (s.startsWith('R. ')) out.push({ k: 'r', t: s.slice(3) });
    else if (s.startsWith('[') && s.endsWith(']')) out.push({ k: 'rub', t: s.slice(1, -1) });
    else if (bar > 0) out.push({ k: 'call', t: s.slice(0, bar), u: s.slice(bar + 3) });
    else out.push({ k: 'p', t: s });
  }
  return out;
}
// The lines as HTML. Neighbouring "p" lines make one paragraph, one line under the other, as verses are printed.
function prayerHtml(text, lang, parts) {
  let rows = 0,
    html = '',
    para = [];
  const flush = () => {
    if (para.length) html += `<p>${para.join('<br>')}</p>`;
    para = [];
  };
  for (const l of prayerLines(text, lang, parts)) {
    if (l.k === 'p') {
      para.push(esc(l.t));
      continue;
    }
    flush();
    if (l.k === 'h') html += `<h4>${esc(l.t)}</h4>`;
    else if (l.k === 'row')
      html += `<div class="beads" data-r="${rows++}"></div>`; // filled by drawBeads()
    else if (l.k === 'rub') html += `<p class="rub" lang="en">${esc(l.t)}</p>`;
    else if (l.k === 'v' || l.k === 'r')
      html += `<p class="vr ${l.k}"><span class="vr-k">${l.k === 'v' ? 'V.' : 'R.'}</span><span>${esc(l.t)}</span></p>`;
    else if (l.k === 'call') html += `<p class="call"><span>${esc(l.t)}</span> <b>${esc(l.u)}</b></p>`;
  }
  flush();
  return html;
}
// The same words as plain text, for sharing. A row gives each of its prayers in full the first time, then only by name.
function prayerPlain(text, lang, parts) {
  const given = new Set();
  const row = seq => {
    const out = [];
    for (let i = 0, n; i < seq.length; i += n) {
      const b = seq[i];
      for (n = 1; seq[i + n] === b;) n++;
      const name = b.title + (n > 1 ? ` (${n} times)` : '');
      out.push(given.has(b) ? name : `${name}:\n${(lang === 'la' && b.la) || b.en}\n`);
      given.add(b);
    }
    return out.join('\n');
  };
  const one = {
    gap: () => '',
    v: l => 'V. ' + l.t,
    r: l => 'R. ' + l.t,
    call: l => `${l.t} ${l.u}`,
    rub: l => `(${l.t})`,
    row: l => row(l.seq),
  };
  return prayerLines(text, lang, parts)
    .map(l => (one[l.k] ? one[l.k](l) : l.t))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
