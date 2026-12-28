---
title: Addresses
summary: The address decides what’s on the screen.
---
See [[screens-and-addresses]].

@@ ^
**`route()`** reads the address and makes the screen match it.

- `#/p/…` with a prayer that exists: open it. The page behind is left as it was.
- Otherwise close any open prayer and draw the category, or home if the address means nothing.

If a prayer was just closed, the page goes back to where it was scrolled, with the search still in the box. Moving from page to page clears the search, and a newly opened category starts at its top.

@@ "history.scrollRestoration = 'manual';"
The browser's own guess at the scroll place is turned off, since `route` sets it. Then `route` runs every time the address changes: a tap on a tile, the phone's Back button, or a link.
