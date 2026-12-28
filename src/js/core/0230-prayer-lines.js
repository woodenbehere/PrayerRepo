/* Turning a prayer’s written words into lines on the screen */
// Each line becomes { k, t }: p (words), v and r (versicle and response), call (a litany line, with its answer in u),
// rub (small gray note), h (heading), gap (a new paragraph). "@hail-mary" brings in that prayer’s own lines.
function prayerLines(text, lang, depth = 0) {
  const out = [];
  for (const raw of String(text).split('\n')) {
    const s = raw.trim();
    if (!s) {
      out.push({ k: 'gap' });
      continue;
    }
    const other = /^@[a-z0-9-]+$/.test(s) && depth < 2 && PRAYERS.find(p => p.id === s.slice(1));
    const bar = s.indexOf(' | ');
    if (other) out.push(...prayerLines((lang === 'la' && other.la) || other.en, lang, depth + 1), { k: 'gap' });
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
function prayerHtml(text, lang) {
  let html = '',
    para = [];
  const flush = () => {
    if (para.length) html += `<p>${para.join('<br>')}</p>`;
    para = [];
  };
  for (const l of prayerLines(text, lang)) {
    if (l.k === 'p') {
      para.push(esc(l.t));
      continue;
    }
    flush();
    if (l.k === 'h') html += `<h4>${esc(l.t)}</h4>`;
    else if (l.k === 'rub') html += `<p class="rub" lang="en">${esc(l.t)}</p>`;
    else if (l.k === 'v' || l.k === 'r')
      html += `<p class="vr ${l.k}"><span class="vr-k">${l.k === 'v' ? 'V.' : 'R.'}</span><span>${esc(l.t)}</span></p>`;
    else if (l.k === 'call') html += `<p class="call"><span>${esc(l.t)}</span> <b>${esc(l.u)}</b></p>`;
  }
  flush();
  return html;
}
// The same words as plain text, for sharing
function prayerPlain(text, lang) {
  return prayerLines(text, lang)
    .map(l =>
      l.k === 'gap'
        ? ''
        : l.k === 'v'
          ? 'V. ' + l.t
          : l.k === 'r'
            ? 'R. ' + l.t
            : l.k === 'call'
              ? `${l.t} ${l.u}`
              : l.k === 'rub'
                ? `(${l.t})`
                : l.t
    )
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
