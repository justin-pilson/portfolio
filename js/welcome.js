// The welcome page (index.html).
// Clicking "enter" fades the page away and keeps the three case files floating, saves where they are,
// then opens the homepage, which flies them down into their spots (see home.js).
(function () {
  var root = document.querySelector('.rt');
  var gate = document.querySelector('a.gate');
  if (!root || !gate) return;

  var still = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var leaving = false;

  // where the three files are on screen right now (centre, width, tilt)
  function save() {
    var size = parseFloat(getComputedStyle(root).getPropertyValue('--s')) || 0.58;
    var files = Array.prototype.map.call(root.querySelectorAll('.paper'), function (p) {
      var r = p.getBoundingClientRect();
      return {
        x: r.left + r.width / 2,
        y: r.top + r.height / 2,
        w: p.offsetWidth * size * 1.06,
        r: parseFloat(getComputedStyle(p.parentElement).getPropertyValue('--hr')) || 0
      };
    });
    try { sessionStorage.setItem('byj-enter', JSON.stringify({ t: Date.now(), files: files })); } catch (e) {}
  }

  gate.addEventListener('click', function (e) {
    // let new-tab clicks and the like work normally
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    // small screens and reduce-motion: straight to the homepage, no animation
    if (still.matches || window.innerWidth < 900) return;
    e.preventDefault();
    if (leaving) return;
    leaving = true;
    root.classList.add('leaving');
    save();
    window.setTimeout(function () {
      save();
      window.location.href = gate.href;
    }, 480);
  });

  // coming back with the browser's back button: show the welcome page again
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) { leaving = false; root.classList.remove('leaving'); }
  });
})();
