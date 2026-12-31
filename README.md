# Prayer Repository

Catholic prayers for every need, in one place: search them by name, need or words, keep favorites, and add your own. 187 prayers in 15 categories, 85 of them in Latin as well. “For this hour” suggests prayers for the time of day, the weekday and the season of the Church. In a prayer, swipe (or tap Next, or press ✕ on a game controller) to go on to the next in the list. Prayers that repeat, like the Rosary and the chaplets, have a row of icons for each part: tap or swipe through them, as in Rose Garden of Mary, and your place is kept for the day. Everything stays on the phone. It works offline and installs to the home screen.

Use it: https://woodenbehere.github.io/PrayerRepo/

Jacoby / Parden Web Apps 2026

**Code Compendium:** https://woodenbehere.github.io/PrayerRepo/compendium/ explains every line of the code, with live examples you can edit and run, and a list of possible improvements. It installs as its own app (the prayer book with a CC seal).

## Where the words come from

- **Scripture** (psalms, canticles, the verses in the Way of the Cross) is copied by a script from a Douay-Rheims (Challoner) source file. The Latin psalms, the Latin Litany of the Saints and the Te Deum come from the public Divinum Officium files.
- **Traditional prayers** are the familiar public-domain English texts; many were compared with other published copies.
- **“Written for this app”** under a prayer means exactly that: it’s new, not a traditional or approved text. Change any line you like.
- The **Prayer for Breaking Curses** is as supplied by the app’s owner. It is inspired by the prayers of John Eckhardt, a Protestant minister, and says so under the text.

No collection holds every Catholic prayer. To add one for everybody, see below; to add one just on your phone, use My Prayers.

## Adding or changing a prayer

Prayers live in `src/js/data/`, one file per category. Copy an existing entry and change it:

```js
{
  id: 'st-cecilia',              // short name: never change it once published
  cat: 'saints needs',           // the first category is its home; the rest also list it
  title: 'Prayer to St. Cecilia',
  aka: 'Music, choir, singers',  // other words people might search for
  from: 'Traditional',           // where the text comes from
  en: `First paragraph.

V. A versicle.
R. Its response.

[A small gray note.]

@hail-mary`,
  la: `…`,                       // optional
},
```

A blank line starts a new paragraph; `Holy Mary, | pray for us.` is a line of a litany; `# Title` is a heading; `@hail-mary` on its own line puts in that whole prayer; `= our-father hail-mary*10` on its own line is a row of icons to count on. Words used only in one prayer’s rows go in its `parts` (see the Angelic Trisagion), and `times: 3` makes a short prayer a row of itself. The smoke test checks every id, category and `@` line.

## Working on the code

The app is one page, `index.html`, but that file is **built** from the sources in `src/`. Edit `src/`, never `index.html`.

```
src/
  index.template.html      the page: head and all the markup
  css/NNNN-name.css        the styles, one file per part of the page
  js/data/                 the prayers and the categories
  js/core/                 settings, saved data, the Church year, search, turning words into lines
  js/ui/                   pop-ups, the toast, the confirm box, light and dark
  js/home/                 “For this hour”
  js/browse/               the home screen, a category, search results, rows
  js/prayers/              the prayer sheet: open, step, swipe, controller, Latin, size, share, screen kept on
  js/mine/                 My Prayers
  js/app/                  addresses, backup, install, start-up
tools/                     build, code map, version bump, smoke test, compendium
CODEMAP.md                 every file and every function, with links (generated)
compendium/                the Code Compendium app (built; its data is generated)
docs/compendium/           the compendium's chapters and explanations (written by hand)
```

The script files all run in one shared scope, in the order of their numbers, exactly as if they were one script. So a function in `browse/` can call one in `prayers/` with no imports. Numbers go up in tens, so a new file can slot in between two others.

### In VS Code

Open the folder and accept the recommended extensions (Prettier and ESLint). Then:

- **Ctrl+Shift+B** builds `index.html`.
- **Terminal › Run Task** has the rest: unminified build for debugging, standalone copy, lint, code map, and a local server.
- **Ctrl+P** and a file name, or **Ctrl+Shift+O** and a function name, gets you anywhere fast.
- Saving a `.js` or `.css` file formats it with Prettier. `index.html` and `CODEMAP.md` open read-only: they're generated.

### Commands

| Command | What it does |
|---|---|
| `node tools/build.mjs` | Build `index.html` (minified, names kept) |
| `node tools/build.mjs --dev` | Build it unminified, easier to debug in the browser |
| `node tools/build.mjs --copies` | Also write `dist/PrayerRepo.html` (opens from the phone's files) |
| `node tools/version.mjs` | Bump the version (in `sw.js`; the footer follows) and rebuild |
| `node tools/codemap.mjs` | Refresh CODEMAP.md and the linter's list of names |
| `npx eslint src/js` | Lint: undefined names, duplicate keys and the like |
| `node tools/smoke.mjs` | Check every prayer entry, then use the app at 344, 390 and 884 px, light and dark |
| `node tools/compendium.mjs` | Rebuild the compendium (`--status` lists what needs review) |

The steps for releasing a change are in [CLAUDE.md](CLAUDE.md).
