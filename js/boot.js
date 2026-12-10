/* Boot: language + adaptive rem before first paint (loaded synchronously in <head>) */
(function () {
  var html = document.documentElement, lang = 'ar';
  try {
    var q = new URLSearchParams(location.search).get('lang');
    var s = localStorage.getItem('bouhentala-lang');
    lang = (q === 'fr' || q === 'ar') ? q : (s === 'fr' || s === 'ar') ? s : 'ar';
  } catch (e) {}
  html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr'; window.__LANG = lang;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  var FONT_BASE = 16, BASE_W = 1920, COEF = 0.6666;
  var reduction = ((BASE_W - innerWidth) / BASE_W) * 100 * COEF;
  var size = FONT_BASE - (FONT_BASE * reduction) / 100;
  if (size > FONT_BASE) html.style.fontSize = size + 'px';
})();

/* Safety net: never leave the loader up if the app script fails */
setTimeout(function () {
  if (!window.__booted) { var l = document.getElementById('loader'); if (l) l.remove(); }
}, 9000);
