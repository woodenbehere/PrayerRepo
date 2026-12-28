---
title: How the code is laid out
summary: Folders by feature, files in number order, one shared scope.
---
The app's source is in `src/`. Files are small, and each does what its name says.

| Folder | What's in it |
|---|---|
| [[data]] | The prayers, one file per category |
| [[core]] | Saved data, the Church year, search, words into lines |
| [[ui]] | Pop-ups and theme |
| [[home]] | For this hour |
| [[browse]] | The pages: home, category, results |
| [[prayers]] | The open prayer |
| [[mine]] | Your own prayers |
| [[app]] | Addresses, backup, install, start-up |
| [[css]] | The stylesheets |

## One shared scope

There are no imports. The build joins every file into one script in the order of the numbers in their names, so a function defined in one file can be used in any other. The price is that **order matters** for code that runs at once: [[app/0830-start-up.js]] has the highest number because it uses everything else.

Numbers go up in tens, so a new file can go between two others.

**CODEMAP.md** in the repo lists every file and name, with links VS Code can follow.
