// The one page that holds both the welcome screen and the homepage (index.html, shown at / and /home).
// 1. Welcome screen: it sits on top of the homepage. "enter" lifts the three case files out of the folder,
//    then they fly down into "selected work" while the rest of the homepage fades in and zooms up to the top.
//    Nothing reloads, so the files never jump or change shape. The address changes to /home on its own.
// 2. The local time on the badge.
// 3. Case videos: each card shows its logo, and the video plays while the card is hovered.
(function () {
  var html = document.documentElement;
  var root = document.querySelector('.rt');
  var welcome = document.getElementById('welcome');
  if (!root) return;
  var still = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var TITLE_WELCOME = 'byjustin. | welcome';
  var TITLE_HOME = 'Justin Pilson | product designer';
  var homeParts = Array.prototype.filter.call(root.children, function (el) {
    return el !== welcome && !el.classList.contains('cur');
  });
  var cards = Array.prototype.slice.call(root.querySelectorAll('.wrap .fc'));
  var videos = Array.prototype.slice.call(root.querySelectorAll('.wrap video.fi'));

  function onHomePath() { return location.pathname.replace(/\/+$/, '') === '/home'; }

  // while the welcome screen is up, the homepage behind it can't be tabbed to or read out
  function setHomeHidden(on) {
    homeParts.forEach(function (el) { if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert'); });
  }

  function stopVideos() {
    videos.forEach(function (v) { try { v.pause(); } catch (e) {} var c = v.closest('.fc'); if (c) c.classList.remove('playing'); });
  }

  function showWelcome() {
    if (!welcome) return;
    welcome.classList.remove('leaving', 'fading');
    html.classList.add('welcoming');
    setHomeHidden(true);
    document.title = TITLE_WELCOME;
    stopVideos();
    window.scrollTo(0, 0);
    // play the welcome screen's arrival again, as if it had just loaded
    if (welcome.getAnimations) welcome.getAnimations({ subtree: true }).forEach(function (a) { try { a.cancel(); a.play(); } catch (e) {} });
  }

  function showHome() {
    html.classList.remove('welcoming');
    if (welcome) welcome.classList.remove('leaving', 'fading');
    setHomeHidden(false);
    document.title = TITLE_HOME;
  }

  // ---------- 1. welcome screen and the fly-in ----------
  if (welcome) {
    var gate = welcome.querySelector('a.gate');
    var busy = false;

    // the folder holds tiny copies of the real case cards, so they need the real cards' shape
    var sizeMinis = function () {
      var c = cards[0];
      if (!c || !c.offsetWidth || window.innerWidth < 900) return;
      var w = c.offsetWidth, h = c.offsetHeight;
      welcome.style.setProperty('--cw', w + 'px');
      welcome.style.setProperty('--ch', h + 'px');
      welcome.style.setProperty('--ms', Math.min(200 / w, 290.6 / h).toFixed(5));
    };
    sizeMinis();
    window.addEventListener('resize', sizeMinis);

    if (html.classList.contains('welcoming')) setHomeHidden(true);

    // where the three tiny cards are on screen right now (centre, width, tilt)
    var miniSpots = function () {
      var box = welcome.querySelector('.fbox');
      var s = (box && parseFloat(getComputedStyle(box).getPropertyValue('--s'))) || 0.58;
      return Array.prototype.map.call(welcome.querySelectorAll('.paper'), function (p) {
        var r = p.getBoundingClientRect();
        return {
          x: r.left + r.width / 2,
          y: r.top + r.height / 2,
          w: p.offsetWidth * s * 1.06,
          r: parseFloat(getComputedStyle(p.parentElement).getPropertyValue('--hr')) || 0
        };
      });
    };

    // the homepage shows zoomed out, the cards fly from the folder into their spots, then the page zooms in
    var flyIn = function (files) {
      var wrap = root.querySelector('.wrap');
      if (!wrap || cards.length < 3) return;
      root.classList.add('intro');
      var overflowWas = html.style.overflow;
      html.style.overflow = 'hidden';
      window.scrollTo(0, 0);

      var vh = window.innerHeight, pageH = wrap.offsetHeight;
      var s0 = Math.min(0.62, (vh - 56) / pageH);
      var ty = Math.max(28, (vh - pageH * s0) / 2);
      var small = 'translateY(' + ty.toFixed(1) + 'px) scale(' + s0.toFixed(4) + ')';
      wrap.style.transformOrigin = '50% 0';
      wrap.style.transform = small;

      // everything except the case cards fades in around them
      var rest = [root.querySelector('.wrap header'), root.querySelector('section.g12'), root.querySelector('#work > div'), root.querySelector('.wrap footer')]
        .concat(homeParts.filter(function (el) { return el !== wrap; }));
      rest.forEach(function (el) {
        if (el) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 320, easing: 'ease', fill: 'backwards' });
      });

      // the same card, so only its size, spot, and tilt change on the way down
      var flights = cards.map(function (c, i) {
        var t = c.getBoundingClientRect();
        var f = files[i] || { x: window.innerWidth / 2, y: vh * 0.42, w: t.width * 0.8, r: 0 };
        var dx = (f.x - (t.left + t.width / 2)) / s0;
        var dy = (f.y - (t.top + t.height / 2)) / s0;
        var k = f.w / t.width;
        var opt = { duration: 840, delay: 40 + i * 70, easing: 'cubic-bezier(.5,0,.15,1)', fill: 'backwards' };
        var body = c.querySelector('.fbody');
        if (body) body.animate([{ boxShadow: '0 34px 70px rgba(0,0,0,.6)' }, { boxShadow: '0 34px 70px rgba(0,0,0,0)' }], opt);
        // the tab is red in the folder; it eases back to dark as the card lands
        c.classList.add('fly');
        window.setTimeout(function () { c.classList.remove('fly'); }, 340 + i * 70);
        return c.animate([
          { transform: 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) rotate(' + f.r + 'deg) scale(' + k.toFixed(3) + ')' },
          { transform: 'none' }
        ], opt);
      });

      var finished = false;
      var done = function () {
        if (finished) return;
        finished = true;
        wrap.style.transform = '';
        wrap.style.transformOrigin = '';
        html.style.overflow = overflowWas;
        root.classList.remove('intro');
        // if the mouse is already resting on a case card, its video starts now
        cards.forEach(function (c) { if (c.matches(':hover')) c.dispatchEvent(new Event('mouseenter')); });
      };
      Promise.all(flights.map(function (a) { return a.finished; })).then(function () {
        var z = wrap.animate([{ transform: small }, { transform: 'none' }], { duration: 1000, delay: 90, easing: 'cubic-bezier(.66,0,.18,1)', fill: 'forwards' });
        z.finished.then(function () { done(); z.cancel(); }, done);
      }, done);
    };

    var goHome = function () {
      if (!onHomePath()) { try { history.pushState({ byj: 'home' }, '', '/home'); } catch (e) {} }
      showHome();
      busy = false;
    };

    if (gate) gate.addEventListener('click', function (e) {
      // new-tab clicks and the like open /home normally
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (busy) return;
      busy = true;
      if (still.matches) { goHome(); return; }
      // phones: a quick fade instead of the fly-in
      if (window.innerWidth < 900 || !root.animate) {
        welcome.classList.add('fading');
        window.setTimeout(goHome, 400);
        return;
      }
      // the folder opens and lifts the files out, then they fly down into the homepage
      welcome.classList.add('leaving');
      window.setTimeout(function () {
        var files = miniSpots();
        flyIn(files);
        goHome();
      }, 360);
    });

    // the browser's back and forward buttons move between the welcome screen and the homepage
    window.addEventListener('popstate', function () {
      busy = false;
      if (onHomePath()) { if (html.classList.contains('welcoming')) showHome(); }
      else showWelcome();
    });
  }

  // ---------- 2. local time on the badge ----------
  var timeEls = document.querySelectorAll('[data-local-time]');
  function setTime() {
    var t = '';
    try { t = new Date().toLocaleTimeString('en-US', { timeZone: 'America/Vancouver', hour: 'numeric', minute: '2-digit' }).toLowerCase(); } catch (e) {}
    if (t) Array.prototype.forEach.call(timeEls, function (el) { el.textContent = t; });
  }
  setTime();
  window.setInterval(setTime, 30000);

  // ---------- 3. case videos: the logo until hovered, then the video plays from the start ----------
  videos.forEach(function (el) {
    el.muted = true; el.defaultMuted = true; el.loop = false;
    try { el.pause(); } catch (e) {}
    var card = el.closest('.fc');
    if (!card) return;
    var play = function () {
      if (still.matches || html.classList.contains('welcoming') || root.classList.contains('intro')) return;
      try { el.currentTime = 0; } catch (e) {}
      card.classList.add('playing');
      var p = el.play();
      if (p && p.catch) p.catch(function () {});
    };
    var stop = function () {
      card.classList.remove('playing');
      try { el.pause(); } catch (e) {}
    };
    card.addEventListener('mouseenter', play);
    card.addEventListener('focus', play);
    card.addEventListener('mouseleave', stop);
    card.addEventListener('blur', stop);
    // it stops on its logo at the end, and the still logo takes over again
    el.addEventListener('ended', function () { card.classList.remove('playing'); });
  });
})();
