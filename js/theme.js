/* ============================================================================
   الوضع الليلي — the switch, the circle that carries it, and the memory of the
   reader's choice.

   The theme itself is only a `data-theme` attribute on <html>: every colour in
   site.css comes from a token, and the night block redefines those tokens. So
   this file never touches a colour — it flips one attribute.

   · the reader's own choice is remembered; with no choice the system decides,
     and keeps deciding while they have not chosen.
   · where the browser supports it the change is revealed by a circle growing
     out of the button itself, so the switch and the theme are one gesture.
   · prefers-reduced-motion turns both the icon morph and the wipe off.
   ========================================================================== */
(function () {
  var root = document.documentElement;
  var KEY = 'tamred-theme';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sys = window.matchMedia('(prefers-color-scheme: dark)');

  function remembered() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function paint(t) {
    root.setAttribute('data-theme', t);
    var b = document.getElementById('themeBtn');
    if (b) {
      b.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
      b.setAttribute('aria-label', t === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي');
    }
    var m = document.querySelector('meta[name="theme-color"]');
    if (!m) {
      m = document.createElement('meta');
      m.setAttribute('name', 'theme-color');
      document.head.appendChild(m);
    }
    m.setAttribute('content', t === 'dark' ? '#120826' : '#F6EBFE');
  }

  function set(t, ev) {
    var apply = function () {
      try { localStorage.setItem(KEY, t); } catch (e) {}
      paint(t);
    };
    if (!ev || reduce || !document.startViewTransition) { apply(); return; }
    var r = ev.currentTarget.getBoundingClientRect();
    var x = r.left + r.width / 2;
    var y = r.top + r.height / 2;
    root.style.setProperty('--wipe-x', x + 'px');
    root.style.setProperty('--wipe-y', y + 'px');
    root.style.setProperty('--wipe-r',
      Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 'px');
    document.startViewTransition(apply);
  }

  paint(remembered() || (sys.matches ? 'dark' : 'light'));

  var btn = document.getElementById('themeBtn');
  if (btn) {
    btn.addEventListener('click', function (e) {
      set(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', e);
    });
  }

  /* while the reader has not chosen, follow the system */
  var onChange = function () { if (!remembered()) paint(sys.matches ? 'dark' : 'light'); };
  if (sys.addEventListener) sys.addEventListener('change', onChange);
  else if (sys.addListener) sys.addListener(onChange);
})();
