---
title: Swipe and keys
summary: Swiping across to the next prayer, and ← →.
---
See [[reading-a-prayer]].

@@ ^
**`swipe`** notes where one finger went down. A second finger (a pinch) cancels it. **`swiped()`** is what follows the finger: the next-prayer box in a prayer with icons, otherwise all the words.

@@ "'touchmove',"
The first 10 pixels decide: clearly more across than down (half as much again) is a swipe; anything else is scrolling, and stays scrolling until the finger lifts. While swiping, what moves follows at 0.4 of the finger's speed and fade a little, which is how you know something will happen. `passive: true` promises the browser that scrolling won't be blocked, which keeps it smooth.

@@ endSwipe
**`endSwipe(go)`**: the words slide back, and if the finger went 60 pixels or more, [[stepOn]]: left for next, right for back. That lights the next icon if there are any to light, and otherwise goes to the next prayer. A touch the phone cancelled (a call coming in) doesn't count.

@@ prayerOnTop
**`prayerOnTop()`**: a prayer is open with neither the form nor a question over it. The keys and the controller both ask this first. Arrow keys with Alt, Ctrl or ⌘ are left to the browser (Alt+← is Back). They call [[stepOn]] too.
