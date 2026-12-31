---
title: The page
summary: The head, all the markup, and the markers the build fills in.
shots: 390-light-1-home
---
The page every screen is drawn into. [[tools/build.mjs]] puts the stylesheet at `/*@@CSS@@*/`, the script at `/*@@JS@@*/`, and the version at `@@VERSION@@`.

@@ ^
**The head**: the viewport (with `viewport-fit=cover`, so the page can reach under a notch), the manifest, the evergreen theme colour for the status bar, the iPhone home-screen settings, the icons, the Google Fonts, and a tiny first stylesheet so nothing flashes unstyled, or shows a hidden element, while the main one loads.

@@ "<div class="wrap">"
**The home screen**: the header, with the Install button (hidden until [[app/0820-install.js]] knows it can work) and the theme button, then the search box. `enterkeyhint="search"` puts a search key on the phone's keyboard; capital letters and spelling help are off because prayer names confuse them.

**`<main id="view">`** is empty: [[drawView]] fills it with the home screen, a category or search results.

@@ "<div class="sync">"
**Save a backup**, **Restore a backup** and the hidden file picker it opens; then the footer with the credits, the version, **Donate** (Venmo) and the email link.

@@ "<div class="overlay" id="prayOverlay" hidden>"
**The prayer sheet**: the heading with the prayer's name, the star, **EN | LA**, **a | A** and ×; an empty body that [[drawPrayer]] fills; and the bar with **Previous**, the place in the list, and **Next**. `tabindex="-1"` lets the script move the keyboard's focus into the sheet.

@@ "<div class="overlay" id="formOverlay" hidden>"
**The form** for a prayer of your own: name, words, category, source, and a hint about the marks, with the line that makes a row of icons. The categories are put in the drop-down by [[mine/0700-my-prayers.js]]. `role="alert"` makes a screen reader say the error line as soon as it appears.

@@ "<div class="overlay" id="installOverlay" hidden>"
**The install steps** and **the confirm box**. The pop-ups come in this order for a reason: when two are open, the later one is on top, and Escape relies on that ([[ui/0300-overlays-toast-confirm.js]]).

@@ "<script>"
Where the whole script goes.
