---
title: Search box and taps
summary: Typing, clearing, and one listener for every row and star.
---
@@ ^
Each letter typed redraws the results and goes to the top. **Enter** only puts the phone's keyboard away, since the results are already there. **×** empties the box and leaves the cursor in it.

@@ toggleFavorite
**`toggleFavorite(id)`** stars or unstars, noting the time so the newest come first, and says so if the phone won't save.

@@ "$('view').addEventListener('click', e => {"
**One listener for the whole page**, instead of one per button: the buttons are redrawn all the time, but `#view` itself never is.

- A star: change it, redraw, and put the keyboard's focus back on the same star.
- A row: the list it's in becomes [[listNow]], so Next follows the list you were looking at (your favorites, a category, the results), then open it.
