---
title: The project files
summary: The page template, the service worker, the manifest, the tools and the settings.
---
Everything that isn't the app's own script or styles. The chapter [[build-and-tools]] explains how they fit together.

| File | What it is |
|---|---|
| [[src/index.template.html]] | The page: head, all the markup, and the markers the build fills |
| [[sw.js]] | The service worker: offline, updates, and the version number |
| [[manifest.webmanifest]] | Name, colours and icons for installing |
| [[tools/build.mjs]], [[tools/version.mjs]], [[tools/codemap.mjs]] | Build, bump the version, write the code map |
| [[tools/smoke.mjs]] | Checks the prayers and uses the app in headless Chrome |
| [[tools/compendium.mjs]], [[tools/tries.mjs]], [[tools/try-check.js]], [[tools/compendium-shots.py]] | Build and check this book |
| [[eslint.config.mjs]], [[package.json]], [[.github/workflows/check.yml]] | Lint settings, scripts and packages, and the GitHub check |
