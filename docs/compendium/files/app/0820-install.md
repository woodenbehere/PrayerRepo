---
title: Installing to the home screen
summary: The Install button: Chrome’s own prompt on Android, three steps on an iPhone.
---
See [[backup-install-offline]].

@@ ^
Everything runs inside a function called once, so its names stay private.

- **`standalone()`**: is the app already running installed? **`onWeb`**: is it on a real web address? If it's installed, or opened from a file, there's nothing to do and the button stays hidden.
- **`isIOS`**: an iPhone or iPad. iPads ask to be treated as Macs, so a "Mac" with a touch screen counts too.
- Two small pictures for the steps.

@@ "window.addEventListener('beforeinstallprompt', e => {"
On Android, Chrome offers to install by sending `beforeinstallprompt`. The app keeps it for later and shows the button.

@@ "window.addEventListener('appinstalled', () => {"
Once installed: hide the button and say where to look.

@@ "if (isIOS) btn.hidden = false;"
On an iPhone there's no such event, but **Add to Home Screen** always works in Safari, so the button shows at once.

@@ "function guide() {"
**`guide()`**: the pop-up with three numbered steps, for an iPhone or for another browser's menu.

@@ "btn.onclick = async () => {"
The button: if Chrome's prompt was kept, show it, and hide the button if accepted; otherwise show the steps. **Got it** closes them.
