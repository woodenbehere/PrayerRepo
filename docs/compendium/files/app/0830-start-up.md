---
title: Starting the app
summary: The first drawing, and getting ready to work offline.
---
@@ ^
Runs last, when everything it uses is defined: the version in the footer, the home screen, then the address if the app was opened on one.

@@ "document.addEventListener('visibilitychange', () => {"
Phones keep apps open for days. On coming back to the home screen it's drawn again, so "For this hour" isn't yesterday evening's.

@@ "if ('serviceWorker' in navigator"
Registers [[sw.js]], which makes the app work offline. Last, asks the browser not to clear the saved data when the phone runs short of space; it may say no.
