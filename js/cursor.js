// The custom cursor, shared by the welcome page and the homepage.
// It follows the mouse with a little lag, and changes shape over anything marked data-cursor
// ("view" on case files, "open" on links, "folder" on the skills and tools folders and the badge,
// "enter" on the welcome folder).
(function () {
  var root = document.querySelector('.rt');
  var cur = document.querySelector('.cur');
  if (!root || !cur) return;
  // only hide the normal arrow once this script is running, so the page never ends up with no cursor at all
  document.documentElement.classList.add('has-cur');

  var still = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var x = window.innerWidth / 2, y = window.innerHeight / 2, tx = x, ty = y;
  var mx = 0, my = 0, tmx = 0, tmy = 0, started = false;

  function loop() {
    var k = still.matches ? 1 : 0.22;
    x += (tx - x) * k;
    y += (ty - y) * k;
    if (still.matches) { mx = 0; my = 0; }
    else { mx += (tmx - mx) * 0.07; my += (tmy - my) * 0.07; }
    var z = window.__byjZ || 1;
    cur.style.transform = 'translate3d(' + (x / z).toFixed(1) + 'px,' + (y / z).toFixed(1) + 'px,0)';
    // (it used to also write the mouse position onto the page every frame; nothing reads it now, and it made hovers stutter)
    window.requestAnimationFrame(loop);
  }
  window.requestAnimationFrame(loop);

  root.addEventListener('mousemove', function (e) {
    tx = e.clientX; ty = e.clientY;
    tmx = (e.clientX / window.innerWidth) * 2 - 1;
    tmy = (e.clientY / window.innerHeight) * 2 - 1;
    if (cur.dataset.on !== '1') {
      if (!started) { x = tx; y = ty; started = true; }
      cur.dataset.on = '1';
    }
  });
  root.addEventListener('mouseover', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-cursor]') : null;
    cur.dataset.s = t ? t.getAttribute('data-cursor') : '';
  });
  root.addEventListener('mouseleave', function () {
    cur.dataset.on = '0';
    tmx = 0; tmy = 0;
  });
})();
