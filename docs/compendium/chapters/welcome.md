---
title: Welcome
summary: What this book is, and how to read it.
---
This is the **Code Compendium** for the Prayer Repository: every line of the app's code beside an explanation of what it does and why. It's built from the app's own source, so the code you see here is the code that runs.

## The parts

- **Start here**: what the app does, how the code is laid out, and how it's built.
- **The prayers**: how a prayer is written, and how its words become what you see.
- **Finding a prayer**: search, the Church year, and the pages of the app.
- **Reading a prayer**: stepping, swiping, the controller.
- **Your own**: the saved record, My Prayers, backups, working offline.
- **The look**: colours and stylesheets.

## Reading a file page

Each file is shown with its explanation beside the lines it's about. Names in the code are links: tap one to go to where it's defined. If the code has changed since an explanation was written, the block says **needs review**.

## Live examples

Boxes like this one run the app's real code. Change it, press Run, and see what happens. Nothing you do here can harm the app.

```try
id: first-edit
title: Your first edit: the category icons
kind: art
show: catIcon
pull: CATS
ideas: Make every icon bigger: change `size` to `72` where it says `catIcon(c.id, 44)` | Show only one: put `.filter(c => c.id === 'spirit')` after `CATS`
---
for (const c of CATS) svg(catIcon(c.id, 44), { width: 44, caption: c.name });
```

## Finding things

- **Search** (⌕ at the top) finds files, functions, chapters and any word in the explanations or the code.
- **The index** in the appendices lists every function and value, A to Z.
- **Optimizations & corrections** lists ideas for making the app better.
