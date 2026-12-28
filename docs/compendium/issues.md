Found by hand while writing this book. Each says where to look and what could be done.

## [medium] [Prayers] The new prayers and the new translations need a reader
Many prayers in *Marriage, Family & Home*, *In Time of Need* and elsewhere were written for this app, and a few English versions were made for it from the Latin (*Hail, Star of the Sea*, *Late Have I Loved Thee*, *For a Safe Journey*). They say so on their source lines, but no priest or Latin reader has looked them over.

**Fix:** have someone read them, starting with [[data/0110-home-prayers.js]] and [[data/0130-protection-prayers.js]].

## [medium] [Data safety] Nothing reminds you to back up
Your own prayers are kept on one phone only ([[saved-data]]). The sister apps show a gentle reminder when it's been a while; this one doesn't.

**Fix:** copy the reminder from On My Knees, shown once there are three or more prayers in My Prayers.

## [low] [Prayers] Fewer than half have Latin
Some prayers whose original is Latin are in English only: among them the acts of faith, hope and charity, *Pierce My Soul*, and most of the litanies.

**Fix:** add `la` text from a public-domain source, a few at a time.

## [low] [Home] “For this hour” can go stale while the app stays open
It's redrawn on coming back to the app ([[app/0830-start-up.js]]) and whenever the page is redrawn, but not if the home screen simply stays open from morning to noon.

**Fix:** redraw at the top of each hour if the home screen is showing.

## [low] [Search] No help with spelling
Every word must match exactly as typed, so *rosery* finds nothing ([[searchPrayers]]).

**Fix:** when nothing is found, try again allowing one wrong letter per word.

## [low] [Styles] The dark colours are written twice
Once for a phone set to dark and once for Dark chosen in the app ([[src/css/0010-colours-and-layout.css]]). Changing one and forgetting the other would be easy.

**Fix:** a line in the smoke test comparing the two, or have the build make the second from the first.
