---
title: Keeping the screen on
summary: A long litany shouldn’t end with a dark screen.
---
@@ ^
**`wake`** is the lock the phone gave us; **`wantAwake`** is whether we'd like one.

@@ keepAwake
**`keepAwake(on)`** asks the phone to keep its screen on while a prayer is open, and lets go when it closes. Asking takes a moment, so when the answer comes it checks again: if the prayer has closed meanwhile, or a lock is already held, the new one is let go at once. A phone low on battery may refuse, and a browser without the feature is skipped; nothing else depends on it.

@@ "document.addEventListener('visibilitychange', () => {"
The phone takes the lock back whenever the app is hidden, so it's asked for again on return.
