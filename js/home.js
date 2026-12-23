// The homepage (home.html).
// 1. The fly-in from the welcome page: the page shows zoomed out, the three case files fly down
//    from where they were in the welcome folder into "selected work", then the page zooms in to the top.
// 2. The local time on the badge.
// 3. Each case video plays once when its card is half in view, then stops on its logo.
(function () {
  var html = document.documentElement;
  var root = document.querySelector('.rt');
  var still = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var introRunning = false;
  var afterIntro = [];

  function finishIntro() {
    html.classList.remove('intro-pending');
    if (root) root.classList.remove('intro');
    introRunning = false;
    afterIntro.splice(0).forEach(function (fn) { fn(); });
  }

  // ---------- 1. fly-in ----------
  (function intro() {
    var d = null;
    try { d = JSON.parse(sessionStorage.getItem('byj-enter') || 'null'); sessionStorage.removeItem('byj-enter'); } catch (e) {}
    var wrap = root && root.querySelector('.wrap');
    var cards = root ? Array.prototype.slice.call(root.querySelectorAll('.fc')) : [];
    if (!d || !d.files || Date.now() - d.t > 8000 || still.matches || window.innerWidth < 900 || !wrap || cards.length < 3 || !wrap.animate) {
      html.classList.remove('intro-pending');
      return;
    }
    introRunning = true;
    root.classList.add('intro');
    var overflowWas = html.style.overflow;
    html.style.overflow = 'hidden';
    window.scrollTo(0, 0);

    // the whole page, zoomed out to fit the window
    var vh = window.innerHeight, pageH = wrap.offsetHeight;
    var s0 = Math.min(0.62, (vh - 56) / pageH);
    var ty = Math.max(28, (vh - pageH * s0) / 2);
    var small = 'translateY(' + ty.toFixed(1) + 'px) scale(' + s0.toFixed(4) + ')';
    wrap.style.transformOrigin = '50% 0';
    wrap.style.transform = small;

    // everything except the case files fades in around them
    var rest = [root.querySelector('header'), root.querySelector('section.g12'), root.querySelector('#work > div'), root.querySelector('footer')]
      .concat(Array.prototype.filter.call(root.children, function (el) { return el !== wrap && !el.classList.contains('cur'); }));
    rest.forEach(function (el) {
      if (el) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 320, easing: 'ease', fill: 'backwards' });
    });

    // each case file starts where it was on the welcome page and flies down into its spot
    var flights = cards.map(function (c, i) {
      var t = c.getBoundingClientRect();
      var f = d.files[i] || { x: window.innerWidth / 2, y: vh * 0.42, w: t.width * 0.8, r: 0 };
      var dx = (f.x - (t.left + t.width / 2)) / s0;
      var dy = (f.y - (t.top + t.height / 2)) / s0;
      var k = f.w / t.width;
      return c.animate([
        { transform: 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) rotate(' + f.r + 'deg) scale(' + k.toFixed(3) + ')', opacity: 0.55 },
        { opacity: 1, offset: 0.2 },
        { transform: 'none', opacity: 1 }
      ], { duration: 860, delay: 60 + i * 80, easing: 'cubic-bezier(.62,0,.18,1)', fill: 'backwards' });
    });
    html.classList.remove('intro-pending');

    var done = function () {
      wrap.style.transform = '';
      wrap.style.transformOrigin = '';
      html.style.overflow = overflowWas;
      finishIntro();
    };
    // then the page zooms in to the top
    Promise.all(flights.map(function (a) { return a.finished; })).then(function () {
      var z = wrap.animate([{ transform: small }, { transform: 'none' }], { duration: 1000, delay: 90, easing: 'cubic-bezier(.66,0,.18,1)', fill: 'forwards' });
      z.finished.then(function () { done(); z.cancel(); }, done);
    }, done);
  })();

  // ---------- 2. local time on the badge ----------
  var timeEls = document.querySelectorAll('[data-local-time]');
  function setTime() {
    var t = '';
    try { t = new Date().toLocaleTimeString('en-US', { timeZone: 'America/Vancouver', hour: 'numeric', minute: '2-digit' }).toLowerCase(); } catch (e) {}
    if (t) Array.prototype.forEach.call(timeEls, function (el) { el.textContent = t; });
  }
  setTime();
  window.setInterval(setTime, 30000);

  // ---------- 3. case videos ----------
  Array.prototype.forEach.call(document.querySelectorAll('video.fi'), function (el) {
    el.muted = true; el.defaultMuted = true; el.loop = false;
    var toEnd = function () { try { el.pause(); el.currentTime = Math.max(0, (el.duration || 0) - 0.04); } catch (e) {} };
    if (still.matches) {
      if (el.readyState >= 1) toEnd(); else el.addEventListener('loadedmetadata', toEnd, { once: true });
      return;
    }
    if (!('IntersectionObserver' in window)) return;
    try { el.pause(); el.currentTime = 0; } catch (e) {}
    var watch = function () {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            io.disconnect();
            var p = el.play();
            if (p && p.catch) p.catch(function () {});
          }
        });
      }, { threshold: 0.5 });
      io.observe(el);
    };
    if (introRunning) afterIntro.push(watch); else watch();
  });
})();
