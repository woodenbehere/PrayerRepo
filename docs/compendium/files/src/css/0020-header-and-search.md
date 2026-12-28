---
title: Header and search box
summary: The app’s name, its two buttons, and the search box that stays in reach.
---
@@ ^
The small red line, the name (its size follows the screen's width between 30 and 42 pixels), and the round buttons. On a narrow phone, **Install** is only its icon.

@@ "/* the search box stays at the top"
`position: sticky` keeps the search box on screen while the list scrolls under it. The browser's own little clear button is hidden, because ours is bigger. The whole box gets the green edge when the cursor is in it (`:focus-within`).
