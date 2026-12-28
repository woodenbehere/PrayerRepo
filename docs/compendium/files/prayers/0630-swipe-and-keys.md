---
title: Swipe and keys
summary: Swiping across to the next prayer, and ← →.
---
See [[reading-a-prayer]].

@@ ^
**`swipe`** notes where one finger went down. A second finger (a pinch) cancels it.

@@ "'touchmove',"
The first 10 pixels decide: clearly more across than down (half as much again) is a swipe; anything else is scrolling, and stays scrolling until the finger lifts. While swiping, the words follow at 0.4 of the finger's speed and fade a little, which is how you know something will happen. `passive: true` promises the browser that scrolling won't be blocked, which keeps it smooth.

@@ endSwipe
**`endSwipe(go)`**: the words slide back, and if the finger went 60 pixels or more, [[stepPrayer]]: left for next, right for previous. A touch the phone cancelled (a call coming in) doesn't count.

@@ prayerOnTop
**`prayerOnTop()`**: a prayer is open with neither the form nor a question over it. The keys and the controller both ask this first. Arrow keys with Alt, Ctrl or ⌘ are left to the browser (Alt+← is Back).
