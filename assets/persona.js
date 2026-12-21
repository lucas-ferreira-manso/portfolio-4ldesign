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

  // Persona switch pill in the header of case pages.
  if (!pageSet) {
    var btn = document.querySelector('.btn-nav');
    var cta = btn && btn.parentElement;
    if (cta && cta.tagName === 'NAV') {
      var wrap = document.createElement('div');
      cta.insertBefore(wrap, btn);
      wrap.appendChild(btn);
      cta = wrap;
    }
    if (cta) {
      var other = persona === 'hire' ? 'studio' : 'hire';
      var label = other === 'hire'
        ? { full: "Hiring? See Lucas's profile", short: 'Hiring?', title: "Hiring for an in house role? See Lucas's profile" }
        : { full: 'Need a freelancer? See the studio', short: 'Freelance?', title: 'Looking for a freelance designer? See the 4LDESIGN studio' };
      var st = document.createElement('style');
      st.textContent =
        '.switch-pill-wrap{display:flex;align-items:center;gap:12px}' +
        '.switch-pill{display:inline-flex;align-items:center;gap:8px;padding:8px 16px;background:rgba(8,8,8,.88);border:1px solid rgba(13,207,190,.75);border-radius:100px;color:#fff;font-family:inherit;font-size:13px;font-weight:500;letter-spacing:.01em;white-space:nowrap;cursor:none;transition:background .25s,color .25s,border-color .25s,transform .25s}' +
        '.switch-pill:hover{background:#0DCFBE;border-color:#0DCFBE;color:#080808;transform:translateY(-1px)}' +
        '.switch-dot{width:6px;height:6px;border-radius:50%;background:#0DCFBE;animation:switchPulse 2.4s infinite}' +
        '.switch-pill:hover .switch-dot{background:#080808;animation:none}' +
        '.switch-pill .sp-short{display:none}' +
        '@keyframes switchPulse{0%{box-shadow:0 0 0 0 rgba(13,207,190,.55)}70%{box-shadow:0 0 0 7px rgba(13,207,190,0)}100%{box-shadow:0 0 0 0 rgba(13,207,190,0)}}' +
        '@media (max-width:900px){.switch-pill-wrap{margin-left:auto;margin-right:58px}.switch-pill{padding:7px 11px;font-size:12px;gap:6px;cursor:pointer}.switch-pill .sp-full,.switch-pill>span[aria-hidden]{display:none}.switch-pill .sp-short{display:inline}}';
      document.head.appendChild(st);
      var pill = document.createElement('a');
      pill.className = 'switch-pill';
      pill.href = HOME[other];
      pill.title = label.title;
      pill.innerHTML = '<span class="switch-dot"></span><span class="sp-full"></span><span class="sp-short"></span><span aria-hidden="true">\u2192</span>';
      pill.querySelector('.sp-full').textContent = label.full;
      pill.querySelector('.sp-short').textContent = label.short;
      cta.classList.add('switch-pill-wrap');
      cta.insertBefore(pill, cta.firstChild);
    }
  }

  // Persona pages keep "./" so the logo returns to the splash.
  if (pageSet) return;

  document.querySelectorAll('a[href]').forEach(function (a) {
    var h = a.getAttribute('href');
    if (h === './' || h === './index.html') a.setAttribute('href', HOME[persona]);
    else if (h.indexOf('./#') === 0) a.setAttribute('href', HOME[persona] + h.slice(2));
  });
})();
