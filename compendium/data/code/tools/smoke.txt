#!/usr/bin/env node
/* Smoke test: opens the built index.html in headless Chrome at the three phone widths (Samsung folded 344,
   iPhone 390, Samsung unfolded 884), in light and dark, checks the prayers themselves (every id, category and
   "@prayer" line), the footer
   version, and walks through the app the way it's used. Fails on any script error.
   Usage:  node tools/smoke.mjs [--out=DIR]   (screenshots go to DIR, default smoke-out/)
   Needs Chrome (CHROME=/path/to/chrome to choose) and playwright-core. */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { ROOT, version } from './build.mjs';

const require = createRequire(import.meta.url);
let pw;
for (const p of ['playwright-core', 'playwright', '/opt/npm-tools/node_modules/playwright-core'])
  try {
    pw = require(p);
    break;
  } catch (e) {}
if (!pw) throw new Error('playwright-core not found: npm i --no-save playwright-core');
const CHROME =
  process.env.CHROME ||
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const OUT = path.resolve(
  (process.argv.find(a => a.startsWith('--out=')) || '').slice(6) || path.join(ROOT, 'smoke-out')
);
fs.mkdirSync(OUT, { recursive: true });

/* a tiny static server for the repo, so the service worker and manifest load as they do on GitHub Pages */
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
  '.css': 'text/css',
};
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const f = p.endsWith('/') ? p + 'index.html' : p;
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://localhost:${server.address().port}/index.html`;

const browser = await pw.chromium.launch({ executablePath: CHROME });
const problems = [];
const want = 'v' + version();
let n = 0;
for (const width of [344, 390, 884])
  for (const scheme of ['light', 'dark']) {
    const tag = `${width}-${scheme}`;
    const ctx = await browser.newContext({
      viewport: { width, height: 900 },
      colorScheme: scheme,
      deviceScaleFactor: 1,
    });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const pg = await ctx.newPage();
    await pg.addInitScript(() => {
      // a pretend controller, so the game controller code can be tested without one
      window.__pad = {
        index: 0,
        id: 'smoke test pad',
        connected: true,
        axes: [0, 0, 0, 0],
        buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })),
      };
      navigator.getGamepads = () => [window.__pad];
    });
    pg.on('pageerror', e => problems.push(`${tag}: ${e.message}`));
    pg.on('console', m => {
      if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|fonts\.g/.test(m.text()))
        problems.push(`${tag}: console: ${m.text()}`);
    });
    const step = async (what, fn) => {
      try {
        await fn();
      } catch (e) {
        problems.push(`${tag}: ${what}: ${e.message.split('\n')[0]}`);
      }
    };
    const shot = async (name, full) => pg.screenshot({ path: path.join(OUT, `${tag}-${name}.png`), fullPage: !!full });
    const tap = sel => pg.evaluate(s => document.querySelector(s).click(), sel);
    await pg.goto(URL0);
    await pg.waitForTimeout(300);

    await step('footer version', async () => {
      const v = await pg.evaluate(
        () => (document.getElementById('appVersion') || document.querySelector('footer') || document.body).textContent
      );
      if (!v.includes(want)) throw new Error(`the footer doesn't show ${want} (the version in sw.js)`);
    });
    await shot('1-home', true);

    /* ---- the walk-through: browse, read (buttons, a swipe, the arrow keys, a game controller), Back, Latin, text size,
       favorites, search, a shared link, and adding, editing, backing up and deleting a prayer of one's own ---- */
    const is = async (what, fn, arg) => {
      if (!(await pg.evaluate(fn, arg))) throw new Error(what);
    };
    const open = async hash => {
      await pg.evaluate(h => (location.hash = h), hash);
      await pg.waitForTimeout(150);
    };
    const back = async () => {
      await tap('#prayClose');
      await pg.waitForTimeout(250);
    };
    const pad = async button => {
      await pg.evaluate(b => (window.__pad.buttons[b].pressed = true), button);
      await pg.waitForTimeout(120);
      await pg.evaluate(b => (window.__pad.buttons[b].pressed = false), button);
      await pg.waitForTimeout(120);
    };
    await step('the prayers are well formed', async () => {
      const bad = await pg.evaluate(() => {
        const out = [],
          ids = new Set(PRAYERS.map(p => p.id));
        if (ids.size !== PRAYERS.length) out.push('two prayers share an id');
        for (const p of PRAYERS) {
          if (!/^[a-z0-9-]+$/.test(p.id) || p.id.startsWith('my-') || !p.title || !p.en || !p.from)
            out.push(p.id + ': something missing');
          for (const c of p.cat.split(' ')) if (!catById(c) || c === 'mine') out.push(`${p.id}: no category ${c}`);
          for (const m of (p.en + '\n' + (p.la || '')).matchAll(/^@(.*)$/gm))
            if (!ids.has(m[1])) out.push(`${p.id}: no prayer ${m[1]}`);
        }
        for (const p of PRAYERS) {
          const rows = l => prayerLines(wordsOf(p, l), l, p.parts).filter(x => x.k === 'row');
          for (const l of ['en', 'la'])
            if (prayerLines(wordsOf(p, l), l, p.parts).some(x => x.k === 'p' && /^= /.test(x.t)))
              out.push(p.id + ': a row names something unknown');
          if (
            rows('en')
              .map(x => x.seq.length)
              .join() !==
            rows('la')
              .map(x => x.seq.length)
              .join()
          )
            out.push(p.id + ': rows differ in Latin');
          for (const x of rows('en'))
            for (const b of x.seq) if (!BEAD_ICONS[b.icon || b.id]) out.push(`${p.id}: no icon for ${b.title}`);
          const used = new Set(rows('en').flatMap(x => x.seq));
          for (const k in p.parts || {}) if (!used.has(p.parts[k])) out.push(`${p.id}: ${k} is never used`);
        }
        for (let h = 0; h < 366 * 24; h += 5)
          // every hour of the day, every season
          for (const x of forThisHour(new Date(2028, 0, 1, h)))
            if (!ids.has(x.id)) out.push('For This Hour: no prayer ' + x.id);
        return out;
      });
      if (bad.length) throw new Error([...new Set(bad)].join('; '));
    });
    await step('Easter, Advent and the seasons', async () => {
      const got = await pg.evaluate(() =>
        [
          ...[2024, 2025, 2026, 2027, 2038].map(y => easter(y).toDateString()),
          adventStart(2026).toDateString(),
          season(new Date(2026, 1, 18)),
          season(new Date(2026, 4, 24)),
          season(new Date(2026, 4, 25)),
        ].join('|')
      );
      const want =
        'Sun Mar 31 2024|Sun Apr 20 2025|Sun Apr 05 2026|Sun Mar 28 2027|Sun Apr 25 2038|Sun Nov 29 2026|lent|easter|ordinary';
      if (got !== want) throw new Error('got ' + got);
    });
    await step('nothing is wider than the screen', () =>
      is('the page scrolls sideways', () => document.documentElement.scrollWidth <= innerWidth)
    );
    await step('open a category', async () => {
      await tap('a[href="#/c/protection"]');
      await pg.waitForTimeout(200);
      await is('no prayers listed', () => view === 'protection' && document.querySelectorAll('.p-row').length > 10);
      await is(
        'the breaking-curses prayer is not first',
        () => document.querySelector('[data-open]').dataset.open === 'breaking-curses'
      );
    });
    await shot('2-category');
    await step('open a prayer, and step with the button, arrow, swipe and controller', async () => {
      await tap('[data-open="breaking-curses"]');
      await pg.waitForTimeout(300);
      await is(
        'it did not open',
        () => !$('prayOverlay').hidden && reading === 'breaking-curses' && $('prevBtn').disabled
      );
      await is('its words are not all there', () =>
        /^Heavenly Father, I repent[\s\S]*result of a curse\. Amen\.$/.test($('prayText').innerText.trim())
      );
      await shot('3-prayer');
      const at = n => is(`not at prayer ${n + 1} of the list`, n => listNow.indexOf(reading) === n, n);
      await tap('#nextBtn');
      await at(1);
      await pg.keyboard.press('ArrowRight');
      await at(2);
      await pg.evaluate(() => {
        const b = $('prayText'),
          T = x => new Touch({ identifier: 1, target: b, clientX: x, clientY: 300 });
        b.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [T(250)] }));
        b.dispatchEvent(new TouchEvent('touchmove', { bubbles: true, touches: [T(200)] }));
        b.dispatchEvent(new TouchEvent('touchmove', { bubbles: true, touches: [T(130)] }));
        b.dispatchEvent(new TouchEvent('touchend', { bubbles: true, touches: [] }));
      });
      await at(3);
      await pg.evaluate(() => {
        const ev = new Event('gamepadconnected');
        Object.defineProperty(ev, 'gamepad', { value: window.__pad });
        dispatchEvent(ev);
      });
      await pg.waitForTimeout(400); // a button within 250 ms of a key counts as the same press
      await pad(0);
      await at(4);
      await pad(1);
      await at(3);
      await back();
      await is('Back did not return to the category', () => $('prayOverlay').hidden && view === 'protection');
    });
    await step('icons for prayers that repeat', async () => {
      const said = async (r, n, box) =>
        is(
          `row ${r + 1} should have ${n} lit, and the box “${box}”; it has ${await pg.evaluate(r => beadRows()[r].n, r)} and “${await pg.evaluate(() => (document.querySelector('.np-label') || { innerText: '' }).innerText)}”`,
          ([r, n, box]) => {
            const label = document.querySelector('.np-label');
            const lit = document.querySelectorAll('.bead-row')[r].querySelectorAll('.on').length;
            return (
              lit === n &&
              beadRows()[r].n === n &&
              (label ? label.textContent : '').includes(box) &&
              document.querySelectorAll('.next-prayer').length === (box ? 1 : 0)
            );
          },
          [r, n, box]
        );
      const swipeOn = (sel, by) =>
        pg.evaluate(
          ([sel, by]) => {
            const b = document.querySelector(sel),
              T = x => new Touch({ identifier: 1, target: b, clientX: x, clientY: 300 });
            b.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [T(200)] }));
            b.dispatchEvent(new TouchEvent('touchmove', { bubbles: true, touches: [T(200 + by / 4)] }));
            b.dispatchEvent(new TouchEvent('touchmove', { bubbles: true, touches: [T(200 + by)] }));
            b.dispatchEvent(new TouchEvent('touchend', { bubbles: true, touches: [] }));
          },
          [sel, by]
        );
      await open('#/p/angelic-trisagion');
      await is(
        'not three rows of twelve',
        () =>
          beadRows()
            .map(x => x.seq.length)
            .join() === '12,12,12'
      );
      await said(0, 0, 'Holy God');
      await swipeOn('.next-prayer', -120);
      await said(0, 1, 'Our Father');
      await swipeOn('.prayer h4', -120);
      await said(0, 2, '1 of 9');
      await pg.waitForTimeout(400);
      await pad(0);
      await said(0, 3, '2 of 9');
      await pad(1);
      await said(0, 2, '1 of 9');
      await pg.waitForTimeout(400);
      await pg.keyboard.press('ArrowRight');
      await said(0, 3, '2 of 9');
      await tap('.beads .bead:nth-child(3)');
      await said(0, 2, '1 of 9');
      for (let i = 0; i < 5; i++) await tap('.beads .bead:nth-child(12)');
      await said(0, 7, '6 of 9');
      await is('swiping changed the prayer', () => reading === 'angelic-trisagion');
      await pg.waitForTimeout(700);
      await shot('11-icons');
      for (let i = 0; i < 5; i++) await swipeOn('.next-prayer', -120);
      await said(0, 12, 'Holy God');
      await is(
        'the finished row is not gold',
        () => document.querySelectorAll('.bead-row')[0].querySelectorAll('.gold').length === 12
      );
      await pg.waitForTimeout(1300);
      await is('the next heading did not come to the top', () => {
        const y =
          document.querySelectorAll('.prayer h4')[2].getBoundingClientRect().top -
          document.querySelector('#praySheet .sheet-head').getBoundingClientRect().bottom;
        return y > -2 && y < 40;
      });
      await shot('12-icons-gold');
      await swipeOn('.next-prayer', 120);
      await said(0, 11, 'Glory Be');
      await open('#/');
      await open('#/p/angelic-trisagion');
      await said(0, 11, 'Glory Be');
      await pg.reload();
      await pg.waitForTimeout(400);
      await said(0, 11, 'Glory Be');
      for (let i = 0; i < 25; i++) await pg.evaluate(() => stepOn(1));
      await is(
        'no “all said” message',
        () =>
          /All the prayers are said/.test(document.querySelector('.toast').textContent) &&
          !document.querySelector('.next-prayer')
      );
      await open('#/');
      await open('#/p/angelic-trisagion');
      await said(0, 0, 'Holy God'); // finished, so it starts afresh
      await pg.evaluate(() => stepOn(1));
      await tap('#againBtn');
      await said(0, 0, 'Holy God');
      await is('Start again is still offered', () => $('againBtn').hidden);
      await pg.evaluate(() => {
        stepOn(1);
        beads.day = 'yesterday';
        drawBeads();
      });
      await said(0, 0, 'Holy God');
      await is('sharing should give the words once', () => {
        const p = prayerById('divine-mercy-chaplet'),
          s = prayerPlain(wordsOf(p, 'en'), 'en', p.parts);
        return s.split('Eternal Father, I offer').length === 2 && /For the Sake of His Passion \(10 times\)/.test(s);
      });
      await open('#/p/angelus');
      await pg.evaluate(() => stepOn(1));
      await pg.waitForTimeout(1300);
      await is('the second verse of the Angelus is out of sight', () => {
        const v = [...document.querySelectorAll('.prayer .vr')]
          .find(x => /handmaid/.test(x.textContent))
          .getBoundingClientRect();
        return (
          v.top >= document.querySelector('#praySheet .sheet-head').getBoundingClientRect().bottom - 2 &&
          v.bottom < innerHeight
        );
      });
      await open('#/p/fatima-pardon');
      await said(0, 0, '1 of 3');
      await open('#/p/rosary');
      await pg.evaluate(() => {
        for (let i = 0; i < 12; i++) stepOn(1);
      });
      await said(1, 5, '5 of 10');
      await is(
        'the rosary is wider than the screen',
        () => $('praySheet').scrollWidth <= $('praySheet').clientWidth + 1
      );
      await pg.waitForTimeout(4000);
      await shot('13-rosary');
    });
    await step('the right stick scrolls a long prayer', async () => {
      await open('#/p/litany-of-the-saints');
      await pg.evaluate(() => (window.__pad.axes[3] = 1));
      await pg.waitForTimeout(500);
      await pg.evaluate(() => (window.__pad.axes[3] = 0));
      await is('it did not scroll', () => $('praySheet').scrollTop > 100);
      await is('Next is not at the bottom of the screen', () => {
        const r = $('nextBtn').getBoundingClientRect();
        return r.bottom <= innerHeight && r.top > innerHeight - 90;
      });
      await pg.waitForTimeout(3300); // let "Controller ready" fade
      await shot('4-litany');
    });
    await step('Latin and text size', async () => {
      await open('#/p/angelus');
      await tap('#langBtn [data-l="la"]');
      await is(
        'not in Latin',
        () => /Angelus Domini[\s\S]*Ave Maria/.test($('prayText').innerText) && $('prayText').lang === 'la'
      );
      const h = () => pg.evaluate(() => $('prayText').offsetHeight);
      const before = await h();
      for (let i = 0; i < 3; i++) await tap('#fsUp');
      if ((await h()) <= before) throw new Error('A did not make the text larger');
      await is('wider than the screen', () => $('praySheet').scrollWidth <= $('praySheet').clientWidth + 1);
      await shot('5-latin-large');
      for (let i = 0; i < 3; i++) await tap('#fsDown');
      await tap('#langBtn [data-l="en"]');
    });
    await step('favorites', async () => {
      await tap('#favBtn');
      await open('#/');
      await is(
        'not among the favorites',
        () => state.fav.angelus && !!document.querySelector('[data-star="angelus"][aria-pressed="true"]')
      );
      await tap('[data-star="angelus"]');
      await is('the star did not come off', () => !state.fav.angelus);
      await tap('[data-star]');
    });
    await step('search', async () => {
      const find = (q, id) =>
        is(
          `“${q}” did not find ${id} first`,
          ([q, id]) => {
            $('search').value = q;
            $('search').dispatchEvent(new Event('input'));
            return (document.querySelector('[data-open]') || { dataset: {} }).dataset.open === id;
          },
          [q, id]
        );
      await find('salve regina', 'hail-holy-queen');
      await find('lord is my shepherd', 'psalm-22');
      await find('Therese labouré', undefined);
      await find('curses', 'breaking-curses');
      await find('hail mary', 'hail-mary');
      await find('trisagion', 'angelic-trisagion');
      await find('safe journey', 'for-travelers');
      await shot('6-search');
      await tap('[data-open]');
      await pg.waitForTimeout(200);
      await back();
      await is(
        'the results were lost on the way back',
        () => $('search').value === 'safe journey' && !!document.querySelector('[data-open="for-travelers"]')
      );
      await tap('#searchClear');
    });
    await step('add a prayer of my own', async () => {
      await open('#/c/mine');
      await tap('#addPrayer');
      await tap('#formSave');
      await is('an empty prayer was saved', () => !$('formOverlay').hidden && state.mine.length === 0);
      await pg.fill('#fTitle', 'Sample <b>prayer</b>');
      await pg.fill('#fText', 'First line\nsecond line\n\nV. Call\nR. Response');
      await pg.selectOption('#fCat', 'home');
      await shot('7-add-a-prayer');
      await tap('#formClose');
      await is('closing did not ask about unsaved words', () => !$('confirmOverlay').hidden);
      await tap('#confirmNo');
      await tap('#formSave');
      await pg.waitForTimeout(100);
      await is('not saved', () => state.mine.length === 1 && prayersIn('home').some(p => p.id === state.mine[0].id));
      await is(
        'typed HTML was not shown as plain text',
        () => document.querySelector('.p-title').textContent === 'Sample <b>prayer</b>'
      );
      await tap('[data-open]');
      await pg.waitForTimeout(200);
      await tap('#editBtn');
      await pg.fill('#fTitle', 'Sample prayer');
      await tap('#formSave');
      await is(
        'the edit did not show',
        () => $('prayTitle').textContent === 'Sample prayer' && state.mine.length === 1
      );
      await shot('8-my-own-prayer');
    });
    await step('it is still there after closing the app, and from its link', async () => {
      await pg.reload();
      await pg.waitForTimeout(300);
      await is('gone after a reload', () => reading === state.mine[0].id && !$('prayOverlay').hidden);
    });
    await step('delete it, then bring it back from a backup', async () => {
      const saved = await pg.evaluate(() => JSON.stringify(state));
      await tap('#deleteBtn');
      await is('deleting did not ask first', () => !$('confirmOverlay').hidden && state.mine.length === 1);
      await tap('#confirmYes');
      await pg.waitForTimeout(250);
      await is('not deleted', () => state.mine.length === 0 && $('prayOverlay').hidden);
      const restore = async text => {
        await pg.setInputFiles('#importFile', {
          name: 'b.json',
          mimeType: 'application/json',
          buffer: Buffer.from(text),
        });
        await pg.waitForTimeout(200);
      };
      await restore('{"something":"else"}');
      await is('a wrong file was accepted', () => /isn’t a Prayer/.test(document.querySelector('.toast').textContent));
      await restore(saved);
      await is('not restored', () => state.mine.length === 1 && Object.keys(state.fav).length >= 1);
    });
    await step('the backup reminder', async () => {
      const add = (n, days) =>
        pg.evaluate(
          ([n, days]) => {
            for (let i = 0; i < n; i++) {
              const at = Date.now() - days * 864e5;
              state.mine.push({
                id: `my-t${state.mine.length}`,
                cat: 'mine',
                title: 'Sample ' + i,
                en: 'Words',
                from: '',
                at,
              });
            }
            save();
            drawView();
          },
          [n, days]
        );
      await open('#/');
      await is('it nags about a prayer that came from a backup', () => !$('backupNote'));
      await add(2, 0);
      await is('two new prayers are too soon', () => !$('backupNote'));
      await add(1, 0);
      await is('three prayers not backed up did not show it', () => /^3 prayers/.test($('backupNote').textContent));
      await shot('10-backup-reminder');
      await tap('#backupLater');
      await is('Later did not hide it', () => !$('backupNote') && backupInfo().snooze > Date.now() + 6 * 864e5);
      await pg.evaluate(() => {
        setBackupInfo({ ...backupInfo(), snooze: 0 });
        drawView();
      });
      const [file] = await Promise.all([pg.waitForEvent('download'), tap('#backupNow')]);
      if (!/^prayer-repository-backup-.*json$/.test(file.suggestedFilename()))
        throw new Error('no backup file was saved');
      await is('it was still there after a backup', () => !$('backupNote'));
      await add(1, 8);
      await is('one prayer a week without a backup did not show it', () =>
        /^A prayer/.test($('backupNote').textContent)
      );
      await pg.evaluate(() => {
        state.mine = state.mine.filter(p => !p.id.startsWith('my-t'));
        save();
        drawView();
      });
    });
    await step('Escape closes only what is on top', async () => {
      await open('#/p/memorare');
      await pg.keyboard.press('Escape');
      await pg.waitForTimeout(250);
      await is('Escape did not close the prayer', () => $('prayOverlay').hidden && view === 'home');
    });
    await pg.waitForTimeout(3300);
    await shot('9-home-used', true);
    await ctx.close();
    n++;
  }
await browser.close();
server.close();
if (problems.length) {
  console.error(`smoke test: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`smoke test passed: ${n} widths × themes, screenshots in ${path.relative(ROOT, OUT) || OUT}`);
