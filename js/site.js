// The one page that holds both the welcome screen and the homepage (index.html, shown at / and /home).
// 1. Welcome screen: it sits on top of the homepage. "enter" lifts the three case files out of the folder,
//    then they fly down into "selected work" while the rest of the homepage fades in and zooms up to the top.
//    Nothing reloads, so the files never jump or change shape. The address changes to /home on its own.
// 2. Case videos: each card shows its logo; on hover the video plays, rests on the logo for 3 seconds, and repeats.
// 3. The heading glimmer and the barcode scan play out in full once a hover starts them. The glimmer also plays
//    once when the homepage first shows: on load, after the fly-in, or after coming back to it.
// 4. A small "selected work" cue at the bottom of the first screen, until the work section is in view.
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
      if (!c || !c.offsetWidth || window.innerWidth / (window.__byjZ || 1) < 900) return;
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
          w: p.offsetWidth * s * 1.06 * (window.__byjZ || 1),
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

      var z = window.__byjZ || 1;
      var vh = window.innerHeight / z, pageH = wrap.offsetHeight;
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
        var f = files[i] || { x: window.innerWidth / 2, y: window.innerHeight * 0.42, w: t.width * 0.8, r: 0 };
        var dx = (f.x - (t.left + t.width / 2)) / s0 / z;
        var dy = (f.y - (t.top + t.height / 2)) / s0 / z;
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
        loadGlimmer(150);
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
      if (window.innerWidth / (window.__byjZ || 1) < 900 || !root.animate) {
        welcome.classList.add('fading');
        window.setTimeout(function () { goHome(); loadGlimmer(250); }, 400);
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
      if (onHomePath()) { if (html.classList.contains('welcoming')) { showHome(); loadGlimmer(300); } }
      else showWelcome();
    });
  }

  // ---------- 2. case videos ----------
  // Each card shows its logo. Hovering plays the video; it rests on its last frame (the logo) for 3 seconds,
  // then fades back into the start and plays again, for as long as the mouse stays on the card.
  var HOLD = 3000;
  videos.forEach(function (el) {
    el.muted = true; el.defaultMuted = true; el.loop = false;
    try { el.pause(); } catch (e) {}
    var card = el.closest('.fc');
    if (!card) return;
    // a still of the frame on screen, used to fade smoothly from the logo back into the start
    var snap = document.createElement('canvas');
    snap.className = 'fi fsnap';
    snap.setAttribute('aria-hidden', 'true');
    snap.style.cssText = 'position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;pointer-events:none;opacity:0';
    el.insertAdjacentElement('afterend', snap);
    var hovering = false, hold = 0;

    var fromTop = function (fade) {
      if (fade && el.readyState >= 2 && el.videoWidth) {
        try {
          snap.width = el.videoWidth; snap.height = el.videoHeight;
          snap.getContext('2d').drawImage(el, 0, 0);
          snap.style.transition = 'transform .7s cubic-bezier(.2,.9,.25,1)'; snap.style.opacity = '1';
        } catch (e) { fade = false; }
      }
      var started = false;
      var go = function () {
        if (started) return;
        started = true;
        if (!hovering) { snap.style.opacity = '0'; return; }
        var p = el.play();
        if (p && p.catch) p.catch(function () {});
        if (fade) window.requestAnimationFrame(function () { window.requestAnimationFrame(function () {
          snap.style.transition = 'opacity .5s ease, transform .7s cubic-bezier(.2,.9,.25,1)'; snap.style.opacity = '0';
        }); });
      };
      el.addEventListener('seeked', go, { once: true });
      window.setTimeout(go, 350);
      try { el.currentTime = 0; } catch (e) { go(); }
    };

    var play = function () {
      if (still.matches || hovering || html.classList.contains('welcoming') || root.classList.contains('intro')) return;
      hovering = true;
      window.clearTimeout(hold);
      if (card.classList.contains('playing')) fromTop(true);
      else { card.classList.add('playing'); fromTop(false); }
    };
    var stop = function () {
      hovering = false;
      window.clearTimeout(hold);
      // resting on the last frame is already the logo, so it stays as it is
      if (el.ended || (el.duration && el.currentTime >= el.duration - 0.05)) return;
      try { el.pause(); } catch (e) {}
      card.classList.remove('playing');
      snap.style.opacity = '0';
    };
    card.addEventListener('mouseenter', play);
    card.addEventListener('focus', play);
    card.addEventListener('mouseleave', stop);
    card.addEventListener('blur', stop);
    el.addEventListener('ended', function () {
      if (hovering) hold = window.setTimeout(function () { if (hovering) fromTop(true); }, HOLD);
    });
  });

  // ---------- 3. hover effects that play out in full ----------
  // The glimmer on "hi, i'm justin" and the barcode scan start on hover, then finish even if the mouse moves away.
  // Hovering adds .play; it comes off once the effect is done (glimmer and twinkle 1.7s, scan 1.3s), ready for the next hover.
  function playOnce(el) {
    if (!el || el.classList.contains('play')) return;
    el.classList.add('play');
    window.setTimeout(function () { el.classList.remove('play'); }, el.classList.contains('l1') ? 1750 : 1400);
  }
  function loadGlimmer(wait) {
    window.setTimeout(cueCheck, wait);
    if (still.matches) return;
    window.setTimeout(function () { playOnce(root.querySelector('.l1')); }, wait);
  }
  document.addEventListener('mouseover', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('.l1, .bsw') : null;
    if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
    playOnce(el);
  });
  // ---------- 4. the "selected work" cue ----------
  // It sits at the bottom of the first screen only while the work section is still out of sight, then fades away.
  var cue = root.querySelector('.scue'), workHead = root.querySelector('#work h2');
  function cueCheck() {
    if (!cue || !workHead) return;
    var show = !html.classList.contains('welcoming') && window.scrollY < 40 && workHead.getBoundingClientRect().top > window.innerHeight - 8;
    html.classList.toggle('cue-on', show);
  }
  window.addEventListener('scroll', cueCheck, { passive: true });
  window.addEventListener('resize', cueCheck);
  if (cue) cue.addEventListener('click', function (e) {
    e.preventDefault();
    root.querySelector('#work').scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' });
  });
  // a straight visit to /home: wait for the fonts so the shine runs over the real lettering
  if (!html.classList.contains('welcoming')) {
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { loadGlimmer(450); });
  }
})();
