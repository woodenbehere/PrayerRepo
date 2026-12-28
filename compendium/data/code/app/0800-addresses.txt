/* Addresses: #/c/mary is a category, #/p/memorare a prayer, anything else the home screen */
// Using the address means the phone’s Back button works, and every prayer has a link that can be shared.
function route() {
  const [, kind, id] = location.hash.split('/');
  if (kind === 'p' && prayerById(id)) {
    showPrayer(id);
    return;
  }
  const was = viewKey(),
    wasReading = !!reading;
  if (wasReading) hidePrayer();
  else {
    scrolls[was] = scrollY;
    $('search').value = ''; // moving to another page of the app means the search is over
  }
  view = kind === 'c' && catById(id) ? id : 'home';
  drawView();
  // Back from a prayer, or back home: the same place as before. A category just opened: its top.
  scrollTo(0, wasReading || view === 'home' ? scrolls[viewKey()] || 0 : 0);
}
history.scrollRestoration = 'manual'; // route() puts the page back itself
addEventListener('hashchange', route);
