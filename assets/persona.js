(function () {
  var KEY = '4l-persona';
  var HOME = { studio: 'studio.html', hire: 'hire.html' };
  var pageSet = document.documentElement.getAttribute('data-persona');
  var fromUrl = new URLSearchParams(location.search).get('for');
  var persona = HOME[fromUrl] ? fromUrl : (HOME[pageSet] ? pageSet : null);

  try {
    if (persona) localStorage.setItem(KEY, persona);
    else persona = localStorage.getItem(KEY);
  } catch (e) {}
  if (!HOME[persona]) persona = 'studio';
  window.__persona = persona;

  document.querySelectorAll('[data-for]').forEach(function (el) {
    el.hidden = el.getAttribute('data-for') !== persona;
  });
  if (persona === 'hire') {
    document.querySelectorAll('.btn-nav').forEach(function (b) { b.textContent = 'Get in Touch'; });
  }

  // Persona pages keep "./" so the logo returns to the splash.
  if (pageSet) return;

  document.querySelectorAll('a[href]').forEach(function (a) {
    var h = a.getAttribute('href');
    if (h === './' || h === './index.html') a.setAttribute('href', HOME[persona]);
    else if (h.indexOf('./#') === 0) a.setAttribute('href', HOME[persona] + h.slice(2));
  });
})();
