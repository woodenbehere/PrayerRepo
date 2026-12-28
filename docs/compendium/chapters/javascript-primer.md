---
title: A little JavaScript
summary: The few forms this code uses all the time, with lines from the app.
---
Enough to read the rest of the book.

| Form | Example from the app | What it means |
|---|---|---|
| Arrow function | `const catById = id => CATS.find(c => c.id === id)` | A function of `id`; the part after `=>` is its answer |
| Template string | `` `${n} prayers` `` | Text with values put in. Can run over several lines, which is how the prayers are written |
| `? :` | `fav ? 'Remove from' : 'Add to'` | If … then … otherwise |
| `&&` and `\|\|` | `p.from \|\| ''` | `\|\|`: the first that isn't empty. `&&`: the second, only if the first is there |
| Spread | `[id, ...state.recent]` | A new list: `id`, then everything in the old one |
| Taking apart | `const { dx, across } = swipe` | Two values out of an object at once |
| `filter`, `map`, `join` | `CATS.map(…).join('')` | Keep some; change each; stick together |
| `async` / `await` | `await navigator.share(…)` | Wait for the phone's answer without freezing the page |

`$('search')` is this app's shorthand for "the element whose id is search" ([[$]]).

A **`Map`** and a **`Set`** are a lookup table and a collection without repeats.
