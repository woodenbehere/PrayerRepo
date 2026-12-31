---
title: The smoke test
summary: Checks every prayer entry, then uses the app at three widths, light and dark.
---
See [[build-and-tools]]; the screenshots in this book come from it.

@@ ^
Finds playwright and Chrome, and makes the screenshots folder.

@@ "const TYPES ="
A tiny web server for the repo, so the app loads over `http://localhost` as it would from GitHub Pages (the service worker works there).

@@ "const browser = await pw.chromium.launch"
For each width (344, 390, 884) and each theme: a fresh browser with Google Fonts blocked (they may not be reachable, and don't matter).

@@ "// a pretend controller"
Before the page loads, a **pretend controller**: `navigator.getGamepads` is replaced by a function returning one pad whose buttons and sticks the test moves. Any script error or console error is recorded as a problem. `step` runs one check and notes what failed instead of stopping; `shot` takes a picture; `tap` clicks.

@@ "await step('footer version'"
The footer must show the version from `sw.js`.

@@ "/* ---- the walk-through"
The helpers: **`is`** fails with a message unless something is true in the page, **`open`** goes to an address, **`back`** closes the prayer, **`pad`** presses and lets go of a controller button.

@@ "await step('the prayers are well formed'"
**Every prayer entry is checked**: no two share an id, none is missing its name, words or source, every category exists, and every `@prayer` line names a real prayer. Every row of icons must be understood, have an icon for each prayer, use everything in `parts`, and be the same length in Latin as in English. Then [[forThisHour]] is asked for every fifth hour of a whole leap year, to be sure it never names a prayer that isn't there. This is the check that catches a slip when prayers are added.

@@ "await step('Easter, Advent and the seasons'"
Five known Easters, one Advent, and three days either side of a change of season. See [[church-year]].

@@ "await step('nothing is wider than the screen'"
The page must not scroll sideways; then a category is opened, and the Prayer for Breaking Curses must be first in Protection & Deliverance.

@@ "await step('open a prayer, and step"
Opens that prayer, checks it from its first words to its last, then steps through the list every way there is: the **Next** button, the → key, a swipe made of touch events, and the controller's ✕ and ○. The 400 ms wait is there because the app treats a key and a button within 250 ms of each other as one press.

@@ "await step('icons for prayers that repeat'"
On the Angelic Trisagion: a swipe on the box, a swipe on the words, ✕, ○, →, and taps must each move by exactly one, with the box always under the right row and showing the right count. A finished row must be gold and the next heading must come to the top. The place must survive closing the prayer and reloading the app; a finished prayer must start afresh; **Start again** and a new day must clear it. In the Angelus, the verse before the next Hail Mary must be in sight. Sharing must give the words once.

@@ "await step('the right stick scrolls"
Tilts the pretend stick for half a second on the Litany of the Saints, and checks **Next** is still at the bottom of the screen.

@@ "await step('Latin and text size'"
The Angelus in Latin must bring in the Hail Mary in Latin too; three presses of **A** must make it taller but never wider than the sheet.

@@ "await step('favorites'"
The star in the sheet and the star in a row must agree.

@@ "await step('search'"
Seven searches, each with the prayer that must come first (or none). Then: open a result, go back, and the results must still be there.

@@ "await step('add a prayer of my own'"
An empty form can't be saved; closing with unsaved words asks first; HTML typed in a name shows as plain text; the prayer appears in its category; and an edit shows at once.

@@ "await step('it is still there"
Reloads the page on that prayer's address: it must open again.

@@ "await step('delete it, then bring it back"
Deleting asks first. A file that isn't a backup must be refused, and the real one must bring the prayer back.

@@ "await step('the backup reminder'"
A prayer restored from a backup must not bring up the reminder, nor two new ones; three must. **Later** must hide it, **Save a backup** must really hand over a file and clear it, and one prayer added eight days ago must bring it back. The sample prayers are then removed.

@@ "await step('Escape closes only what is on top'"
Then a last picture of the home screen after use. Any problem at all fails the test and lists them.
