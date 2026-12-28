---
title: Pages and addresses
summary: Why the Back button works, and how a prayer can be a link.
shots: 390-light-2-category
---
The app is one page, but it behaves like many, because everything you can go to has an address:

| Address | Shows |
|---|---|
| `#/` or nothing | The home screen |
| `#/c/mary` | A category |
| `#/p/memorare` | A prayer, over whatever page was there |

A tap never opens anything directly. It changes the address, and [[route]] makes the screen match. That one rule gives three things for free: the phone's **Back** button works, a prayer can be **shared as a link**, and reloading brings you back to where you were.

## Next doesn't fill up Back

Stepping to the next prayer *replaces* the address instead of adding one ([[stepPrayer]]). However many you read, one Back returns to the list.

## Drawing

[[drawView]] draws the whole page from the current data each time something changes. The page itself keeps no information of its own, so it can't get out of step with the record. Taps are caught by one listener on the part of the page that never gets redrawn ([[browse/0520-search-box-and-taps.js]]).

Each page's scroll place is remembered in [[scrolls]] and put back when you return.
