---
title: Reading a prayer
summary: Next and back by button, swipe, key or controller, and the text size.
shots: 390-light-3-prayer, 390-light-5-latin-large
---
!shot 390-light-4-litany | The Litany of the Saints: Next stays in reach at the bottom

The list you opened a prayer from is the list you step through: a category, your favorites, or search results.

| To go on | To go back | Where it is |
|---|---|---|
| **Next** | **Previous** | [[prayers/0610-open-step-and-close.js]] |
| Swipe left | Swipe right | [[prayers/0630-swipe-and-keys.js]] |
| → | ← | the same |
| ✕ or D-pad → | ○ or D-pad ← | [[prayers/0640-game-controller.js]] |

**Previous** and **Next** always change the prayer. The other three call [[stepOn]], which in a prayer with rows of icons goes from icon to icon first ([[prayers-that-repeat]]), and otherwise calls [[stepPrayer]] as the buttons do.

## The game controller

A browser doesn't announce controller presses; the app has to look at the buttons about sixty times a second and notice what changed. It only does so while a controller is connected.

The right stick scrolls. Its speed grows with the *square* of the tilt, so a small tilt creeps along at reading speed and a full one races:

```try
id: stick-speed
title: How fast the right stick scrolls
kind: logic
ideas: Make the dead zone bigger for a worn stick: change `DEAD = 0.22` to `DEAD = 0.3` | Slow the top speed: change `MAXV = 1500` to `MAXV = 900`
---
// The same constants and curve as stick() in the controller file.
const DEAD = 0.22, MAXV = 1500;
const speed = m => (m < DEAD ? 0 : Math.pow((m - DEAD) / (1 - DEAD), 2) * MAXV);
const tilts = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.85, 1];
chart({ type: 'line', labels: tilts.map(m => Math.round(m * 100) + '%'), series: [{ name: 'pixels per second', values: tilts.map(m => Math.round(speed(m))) }] });
```

## Text size

**a** and **A** change one CSS value, `--ps`. Every size in the prayer is a multiple of it, so notes, headings and words grow together. The choice is remembered.

## The screen stays on

While a prayer is open the phone is asked not to go dark ([[keepAwake]]).
