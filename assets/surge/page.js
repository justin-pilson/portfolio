/* Behaviour for the case study page. The product screens themselves live in surge-app.js. */
{
const $ = (id) => document.getElementById(id);
const all = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
let freed = () => {};
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const STAR = 'M12 0 15.2 8.8 24 12 15.2 15.2 12 24 8.8 15.2 0 12 8.8 8.8Z';
document.documentElement.classList.add('js');

/* ---------- Section tracker ---------- */
const secs = all('main > section');
$('tocl').innerHTML = secs.map((s) => `<li><a href="#${s.id}">${s.dataset.t}</a></li>`).join('') + '<svg id="mark" class="star" viewBox="0 0 24 24" aria-hidden="true"><use href="#s"/></svg>';
$('nowl').innerHTML = secs.map((s) => `<a href="#${s.id}">${s.dataset.t}</a>`).join('');
const li = all('li', $('tocl')), nl = all('a', $('nowl'));
let cur = -1, wait = false;
const track = () => {
  wait = false;
  const y = innerHeight * 0.36;
  let i = 0;
  secs.forEach((s, j) => { if (s.getBoundingClientRect().top < y) i = j; });
  if (innerHeight + scrollY > document.documentElement.scrollHeight - 40) i = secs.length - 1;
  if (i === cur) return;
  cur = i;
  li.forEach((l, j) => { l.classList.toggle('past', j < i); j === i ? l.firstElementChild.setAttribute('aria-current', 'true') : l.firstElementChild.removeAttribute('aria-current'); });
  nl.forEach((a, j) => (j === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  $('mark').style.transform = `translateY(${li[i].offsetTop}px)`;
  $('nowt').textContent = secs[i].dataset.t; $('nown').textContent = `${i + 1} of ${secs.length}`;
};
addEventListener('scroll', () => { if (!wait) { wait = true; requestAnimationFrame(track); } }, { passive: true });
addEventListener('resize', track);
$('nowl').addEventListener('click', () => ($('now').open = false));
track();

/* ---------- Ticks, counting numbers, and reveals ---------- */
all('.ticks').forEach((t) => { const n = t.dataset.k === '8' ? 100 : 50, k = Math.round((+t.dataset.k / 100) * n); t.innerHTML = Array.from({ length: n }, (_, i) => `<i style="--i:${i}" class="${i < k ? 'on' : ''}"></i>`).join(''); });
const count = (el) => { const end = +el.dataset.n, t0 = performance.now(); const step = (t) => { const k = clamp((t - t0) / 1000); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 4))) + '%'; if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
const seen = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; seen.unobserve(e.target); e.target.classList.add('in'); if (!calm) all('[data-n]', e.target).forEach(count); }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
all('[data-r]').forEach((e) => seen.observe(e));

/* ---------- Video ---------- */
const v = $('v');
if (calm) { v.autoplay = false; v.pause(); }
else { const go = () => v.paused && v.play().catch(() => {}); go(); addEventListener('pointerdown', go, { passive: true }); } // phones on low power mode wait for a tap
/* The curve under the video fills up as it plays. Click or drag along it to skip around. */
{
  const hero = $('hero'), curve = $('curve'), dot = $('dot'), seek = $('seek'), [base, fill] = all('path', curve);
  let w = 0, h = 0, on = true, still = calm, second = -1;
  let aim = null, held = false, copy = null; // aim: the time someone asked for, until the video gets there
  const rise = (x) => 4 + (h - 10) * Math.pow(2 * x - 1, 2); // how far down the curve sits, x going from 0 to 1 across the screen
  const lay = () => {
    w = curve.clientWidth; h = curve.clientHeight; const a = (rise(0) / h) * 100, b = ((2 * rise(0.5) - rise(0)) / h) * 100, d = `M0 ${a}Q50 ${b} 100 ${a}`;
    base.setAttribute('d', d + 'V160H0Z'); fill.setAttribute('d', d); hero.classList.toggle('gap', v.clientWidth < w - 1);
  };
  const draw = () => {
    const t = aim ?? v.currentTime, p = v.duration ? clamp(t / v.duration) : 0;
    curve.style.setProperty('--p', p.toFixed(4)); dot.style.translate = `${p * w}px ${rise(p)}px`;
    if (Math.floor(t) !== second) { second = Math.floor(t); seek.setAttribute('aria-valuenow', second); seek.setAttribute('aria-valuetext', `${second} of ${Math.round(v.duration || 22)} seconds`); }
  };
  const tick = () => { draw(); if (on && !still) requestAnimationFrame(tick); };

  // Some hosts can't send a video from the middle. There, load the whole file first, then skip.
  const canReach = (t) => { for (let i = 0; i < v.seekable.length; i++) if (t >= v.seekable.start(i) && t <= v.seekable.end(i)) return true; return false; };
  const loadAll = () => copy ??= fetch(v.currentSrc).then((r) => r.blob()).then((b) => {
    aim ??= v.currentTime; v.removeAttribute('poster');
    v.addEventListener('loadedmetadata', () => { go(); v.play().catch(() => {}); }, { once: true });
    v.src = URL.createObjectURL(b);
  }).catch(() => { copy = null; aim = null; });
  const go = () => { if (aim === null || v.seeking || !v.duration) return; if (canReach(aim)) v.currentTime = aim; else loadAll(); };
  v.addEventListener('seeked', () => { if (aim === null) return; if (Math.abs(v.currentTime - aim) > 0.08) go(); else aim = null; });

  const skipTo = (t) => {
    if (!v.duration) return; aim = Math.max(0, Math.min(v.duration - 0.1, t)); go();
    if (still) { still = false; tick(); } v.play().catch(() => {});
  };
  const at = (e) => { const b = curve.getBoundingClientRect(); return ((e.clientX - b.left) / b.width) * v.duration; };
  seek.addEventListener('pointerdown', (e) => { if (e.button) return; held = true; seek.setPointerCapture(e.pointerId); skipTo(at(e)); });
  seek.addEventListener('pointermove', (e) => { if (held) skipTo(at(e)); });
  for (const end of ['pointerup', 'pointercancel']) seek.addEventListener(end, () => { held = false; });
  seek.addEventListener('pointerenter', () => { if (v.duration && !canReach(v.duration - 0.1)) loadAll(); }, { once: true });
  seek.addEventListener('keydown', (e) => {
    const t = aim ?? v.currentTime, to = { ArrowRight: t + 2, ArrowUp: t + 2, ArrowLeft: t - 2, ArrowDown: t - 2, Home: 0, End: v.duration }[e.key];
    if (to !== undefined) { e.preventDefault(); skipTo(to); }
  });

  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) tick(); }).observe(hero);
  lay(); addEventListener('resize', lay); tick();
}

/* ---------- Three small pictures at the top ---------- */
{
  let a = '';
  for (let y = 0; y < 7; y++) for (let x = 0; x < 18; x++) { const hot = x === 11 && y === 4; const r = hot ? 4.6 : 2 + 1.5 * Math.sin(x * 0.55 + y * 0.8); a += `<circle cx="${6 + x * 14}" cy="${6 + y * 14}" r="${r.toFixed(2)}" fill="${hot ? '#23CE6B' : '#525B5B'}"${hot ? ' style="animation:bl 1.8s ease-in-out infinite"' : ''}/>`; }
  $('gl1').innerHTML = a;
  const from = Array.from({ length: 6 }, (_, i) => 6 + i * 16.8), to = [14, 48, 82];
  let b = '';
  from.forEach((y) => to.forEach((z) => { b += `<path d="M14 ${y}C120 ${y} 120 ${z} 226 ${z}" fill="none" stroke="#566060" stroke-width="1"/>`; }));
  $('gl2').innerHTML = b + from.map((y) => `<circle cx="8" cy="${y}" r="5.4" fill="#F6F8FF"/>`).join('') + to.map((y) => `<circle cx="236" cy="${y}" r="10" fill="#23CE6B"/>`).join('');
  $('gl3').innerHTML = `<path d="${STAR}" fill="#23CE6B" transform="translate(6 24) scale(2)"/>` + [8, 38, 68].map((y, i) => `<rect x="82" y="${y}" width="164" height="22" rx="7" fill="#2F3737"/><rect x="90" y="${y + 8}" width="${[70, 46, 58][i]}" height="6" rx="3" fill="#8D9698"/><rect x="${[164, 140, 152][i]}" y="${y + 8}" width="${[30, 22, 26][i]}" height="6" rx="3" fill="#23CE6B"/><circle cx="234" cy="${y + 11}" r="4.5" fill="#23CE6B"/>`).join('');
}

/* ---------- One deal, day by day ---------- */
{
  const total = 44, events = [[0, 'First email', 'Dec 16', 'up'], [2, 'Nike counters', 'Dec 18', ''], [8, 'Reply is due', 'Dec 24', 'up'], [17, 'Product ships', 'Jan 2', ''], [30, 'Content goes live', 'Jan 15', 'up'], [44, 'Payment arrives', 'Jan 29', 'end paid']];
  const at = (d) => ((d / total) * 100).toFixed(2) + '%';
  $('days').innerHTML = Array.from({ length: total + 1 }, (_, d) => `<i style="left:${at(d)}"></i>`).join('') + events.map(([d, a, b, c]) => `<div class="${c}" style="left:${at(d)}"><span>${a}<small>${b}</small></span></div>`).join('');
}

/* ---------- Dot canvas: every dot is an email ---------- */
const canvas = (el, draw) => {
  const x = el.getContext('2d'); let w = 0, h = 0, on = false, id = 0;
  const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); w = el.clientWidth; h = el.clientHeight; el.width = w * d; el.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); api.size && api.size(w, h); paint(performance.now()); };
  const paint = (t) => { x.clearRect(0, 0, w, h); draw(x, w, h, t / 1000); };
  const loop = (t) => { paint(t); if (on) id = requestAnimationFrame(loop); };
  const api = { size: null, fit, now: () => paint(performance.now()) };
  const ro = new ResizeObserver(fit);
  const io = new IntersectionObserver(([e]) => { on = e.isIntersecting && !calm; cancelAnimationFrame(id); if (on) id = requestAnimationFrame(loop); });
  queueMicrotask(() => { ro.observe(el); io.observe(el); });
  return api;
};
const put = (x, list, col, alpha = 1) => { x.globalAlpha = alpha; x.fillStyle = col; x.beginPath(); for (const [a, b, r] of list) if (r > 0.15) { x.moveTo(a + r, b); x.arc(a, b, r, 0, 7); } x.fill(); x.globalAlpha = 1; };
const lattice = (w, h, s) => { const c = Math.floor(w / s), r = Math.floor(h / s), ox = (w - (c - 1) * s) / 2, oy = (h - (r - 1) * s) / 2, out = []; for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) out.push([ox + i * s, oy + j * s]); return out; };
const nearest = (g, w, h, spots) => !g.length ? [] : spots.map(([a, b]) => g.reduce((p, q) => (Math.hypot(q[0] - a * w, q[1] - b * h) < Math.hypot(p[0] - a * w, p[1] - b * h) ? q : p)));
{
  const deals = [['N', 'Nike', 'New shoe launch', '$2,400'], ['FL', 'Foot Locker', 'New collab reel', '$650'], ['A', 'Airbnb', 'Share your stay', '$1,500']];
  $('sl').innerHTML = deals.map(([m, n, d, p]) => `<li><i>${m}</i><span><b>${n}</b><small>${d}</small></span><strong>${p}</strong></li>`).join('');
  const rows = all('li', $('sl'));
  let g = [], hot = [], t0 = calm ? -99 : null, end = [];
  const star = new Path2D(STAR), hit = [0.55, 1.1, 1.65];
  const find = canvas($('sc'), (x, w, h, now) => {
    const t = t0 === null ? 0 : Math.min(now - t0, 9), sweep = clamp((t - 0.2) / 1.9), sx = -40 + (w * 0.56) * ease(sweep), sy = h * (0.5 + 0.3 * Math.sin(sweep * Math.PI * 2.5));
    const grey = [], green = [], fade = clamp((t - 0.4) / 2.2);
    for (const q of g) {
      const [a, b] = q, k = hot.indexOf(q), near = sweep > 0 && sweep < 1 ? Math.exp(-(((a - sx) ** 2 + (b - sy) ** 2) / 1500)) : 0, base = 1.55 + 0.75 * Math.sin(a * 0.018 + b * 0.028 + now * 1.3);
      if (k >= 0) { const p = ease(clamp((t - 0.5 - hit[k]) / 0.5)); green.push([a + (end[k][0] - a) * p, b + (end[k][1] - b) * p, (2.6 + near * 4 + p * 3.5) * (1 - clamp((t - 1.02 - hit[k]) / 0.15))]); }
      else { const edge = 1 - clamp((a - w * 0.44) / (w * 0.2)); (near > 0.4 ? green : grey).push([a, b, (base * (1 - 0.35 * fade) + near * 3.4) * (edge * 0.75 + 0.25 * (1 - fade))]); }
    }
    put(x, grey, '#6B7476', 1 - fade * 0.4); put(x, green, '#23CE6B');
    if (sweep > 0) { const fin = ease(clamp((t - 2.1) / 0.5)), s = 1.25; x.save(); x.translate(sx, sy); x.rotate(sweep * 5); x.scale(s * (1 - fin), s * (1 - fin)); x.translate(-12, -12); x.fillStyle = '#23CE6B'; x.fill(star); x.restore(); }
    rows.forEach((r, i) => r.classList.toggle('on', t > hit[i] + 0.98));
  });
  find.size = (w, h) => { g = lattice(w, h, 14); hot = nearest(g, w, h, [[0.12, 0.28], [0.25, 0.72], [0.36, 0.4]]); const top = $('find').getBoundingClientRect(); end = rows.map((r) => { const b = r.getBoundingClientRect(); return [w * 0.53, b.top - top.top + b.height / 2]; }); };
  const go = () => { t0 = performance.now() / 1000; };
  $('again').addEventListener('click', () => { if (calm) return; rows.forEach((r) => r.classList.remove('on')); go(); });
  // plays once it's on screen and the versions above it have been scrolled through
  let near = false, free = false, begun = false;
  const begin = () => { if (near && free && !begun) { begun = true; once.disconnect(); setTimeout(go, 350); } };
  const once = new IntersectionObserver(([e]) => { near = e.isIntersecting; begin(); }, { threshold: 0.6 });
  once.observe($('find'));
  freed = () => { free = true; begin(); };
}

/* ---------- Current solutions ---------- */
const options = [['Talent managers', 'They cover the whole process, but they’re expensive', 0, 1, 1], ['Creator marketplaces', 'Aspire and GRIN only show campaigns on their platform', 1, 0, 0], ['Scheduling apps', 'Later and Buffer are for planning and posting content', 1, 0, 0], ['Doing it yourself', 'Free except for the hours you spend on email', 1, 0, 0], ['Surge', 'Works with the offers already in a creator’s inbox', 1, 1, 1]];
$('cmp').innerHTML = options.map(([n, d, ...y]) => `<tr${n === 'Surge' ? ' class="us"' : ''}><th scope="row">${n}<span>${d}</span></th>${y.map((k) => `<td><i class="${k ? 'y' : ''}"></i><span class="sr">${k ? 'Yes' : 'No'}</span></td>`).join('')}</tr>`).join('');

/* ---------- Versions ---------- */
const versions = [['Version 1', 'Most of the page is stats. New deals only get the one highlighted row.'], ['Version 2', 'Deals take over the page, but the cards still had a lot of small text to read through.'], ['Current version', 'The cards show the first offer, how much Surge added, and how long is left to reply.']];
const show3 = [[0, 1], [2], [3]], layers = [...$('ver').children];
$('vers').innerHTML = versions.map(([a, b], i) => `<button data-i="${i}" aria-pressed="false"><strong>${a}</strong><span><i><u>${b}</u></i></span></button>`).join('');
let v3;
{
  const tabs = all('button', $('vers')), pin = $('pin'), ex = pin.querySelector('.ex'), held = $('held');
  let shown = -1;
  const pick = (i) => { if (i === shown) return; shown = i; tabs.forEach((b, j) => b.setAttribute('aria-pressed', i === j)); layers.forEach((l, j) => l.classList.toggle('on', show3[i].includes(j))); if (i === 2) ready(); };
  const ready = () => { if (!v3) { v3 = new Surge.Stage($('v3'), { start: 'Main', height: 1060, still: true }); $('v3').inert = true; } };
  const fill = (f) => tabs.forEach((b, j) => b.style.setProperty('--p', clamp(f - j).toFixed(3)));
  /* Hold the versions in place and use the scroll to move through them. If the screen is too short to fit them, they stay clickable tabs. */
  let room = 0;
  const top = () => parseFloat(getComputedStyle(held).top) || 0;
  const step = () => { if (!pin.classList.contains('hold')) return; const f = clamp((top() - pin.getBoundingClientRect().top) / room) * 3; pick(Math.min(2, Math.floor(f))); fill(f); if (f > 2.9) freed(); };
  let wide = 0;
  const fit = () => {
    if (innerWidth === wide && matchMedia('(pointer: coarse)').matches) return; // phones resize when their address bar hides
    wide = innerWidth;
    const pic = $('ver').offsetHeight, list = tabs.reduce((n, b) => n + b.firstElementChild.offsetHeight + 33, 1) + Math.max(...tabs.map((b) => b.querySelector('i').scrollHeight));
    $('vers').style.minHeight = list + 'px';
    const h = getComputedStyle(ex).gridTemplateColumns.split(' ').length > 1 ? Math.max(pic, list) : pic + 32 + list, bar = parseFloat(getComputedStyle(pin).getPropertyValue('--bar'));
    pin.classList.toggle('hold', h + bar + 40 <= innerHeight); room = pin.offsetHeight - held.offsetHeight;
    if (pin.classList.contains('hold')) step(); else { fill(shown + 1); freed(); }
  };
  $('vers').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i;
    if (pin.classList.contains('hold')) scrollTo({ top: scrollY + pin.getBoundingClientRect().top - top() + (room * (i + 0.5)) / 3 }); else { pick(i); fill(i + 1); }
  });
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { ready(); o.disconnect(); } }, { rootMargin: '900px 0px' }).observe(pin);
  pick(0); fit(); document.fonts.ready.then(() => { wide = 0; fit(); });
  addEventListener('resize', fit); addEventListener('scroll', () => requestAnimationFrame(step), { passive: true });
}

/* ---------- Negotiation chart, using the same ratios as the Nike deal ---------- */
const MIN = 2300;
const chart = () => {
  const o = +$('off').value, ask = Math.round((o * 1.5) / 50) * 50, end = Math.round((o + (ask - o) * (2 / 3)) / 50) * 50, ok = end >= MIN;
  const high = Math.max(3900, ask), Y = (n) => 184 - ((n - 1500) / (high - 1500)) * 170, X = [8, 150, 300, 512], c = ok ? '#23CE6B' : '#E5A33B';
  const tag = (x, y, a, b, col, end) => `<text x="${x}" y="${y}" font-size="12.5" fill="#AEB4BA"${end ? ' text-anchor="end"' : ''}>${a}<tspan x="${x}" dy="19" font-size="18" font-weight="800" letter-spacing="-.5" fill="${col}">${b}</tspan></text>`;
  $('ng').innerHTML = `<path d="M8 ${Y(MIN)}H512" stroke="#6B7476" stroke-width="1.2" stroke-dasharray="2 5" stroke-linecap="round"/><text x="8" y="${Y(MIN) + (o < MIN ? -8 : 17)}" font-size="12.5" fill="#8D9698">Your minimum ${money(MIN)}</text>
<path d="M${X[2]} ${Y(end)}H${X[3]}V${Y(o)}H${X[2]}Z" fill="${c}" opacity=".16"/><path d="M${X[1]} ${Y(o)}H${X[3]}" stroke="#59615F" stroke-width="1.2" stroke-dasharray="2 5" stroke-linecap="round"/>
<path d="M${X[0]} ${Y(o)}H${X[1]}V${Y(ask)}H${X[2]}V${Y(end)}H${X[3]}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X[0]}" cy="${Y(o)}" r="5" fill="#F6F8FF"/><path d="${STAR}" fill="${c}" transform="translate(${X[1] - 11} ${Y(ask) - 11}) scale(.92)"/><circle cx="${X[3]}" cy="${Y(end)}" r="6" fill="${c}"/>
${tag(8, Y(o) - 31, 'Nike offers', money(o), '#F6F8FF')}${tag(X[1] + 20, Y(ask) + 22, 'Surge asks', money(ask), '#F6F8FF')}${tag(X[3], Y(end) - 33, ok ? 'They meet at' : 'Best they’ll do', money(end), c, 1)}`;
  $('offo').textContent = money(o);
  $('nt').textContent = ok ? `That’s ${money(end - o)} more than the first offer. The creator still approves it.` : 'That’s still under the minimum. Surge would decline it, or save it if deals are slow.';
};
$('off').addEventListener('input', chart); chart();

/* ---------- The 30% that falls off ---------- */
$('kb').innerHTML = Array.from({ length: 80 }, (_, i) => (i < 56 ? '<i></i>' : `<i class="r" style="--i:${i - 56}"></i>`)).join('');
$('kw').innerHTML = '<i></i>'.repeat(80);
const drop = new IntersectionObserver(([e]) => { if (e.isIntersecting) { drop.disconnect(); $('kb').classList.add('in2'); } }, { threshold: 0.7 });
drop.observe($('keep'));

/* ---------- Small product crops ---------- */
const lazy = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; lazy.unobserve(e.target); const h = e.target; new Surge.Stage(h, { start: h.dataset.stage, height: 1060, still: true, view: h.dataset.view.split(',').map(Number) }); h.inert = true; }), { rootMargin: '900px' });
all('[data-stage]').forEach((h) => { const [, , w, t] = h.dataset.view.split(','); h.style.aspectRatio = `${w}/${t}`; lazy.observe(h); });

/* ---------- Labelled deal card ---------- */
const deal = Surge.draw('Main', {}).querySelector('article');
all('a', deal).forEach((a) => a.removeAttribute('href'));
all('span[aria-hidden]', deal).forEach((s) => { if (/246, 248|F6F8FF/i.test(s.style.background)) s.style.background = 'var(--bg)'; });
deal.inert = true; $('cardin').append(deal);
const [left, stub] = deal.children, [top, price] = left.children;
const wires = () => {
  const k = $('cardw').clientWidth / 520; $('cardin').style.transform = `scale(${k})`; $('cardw').style.height = deal.offsetHeight * k + 'px';
  const o = $('anat').getBoundingClientRect(), R = (e) => { const b = e.getBoundingClientRect(); return { l: b.left - o.left, r: b.right - o.left, t: b.top - o.top, b: b.bottom - o.top, x: b.left - o.left + b.width / 2, y: b.top - o.top + b.height / 2 }; };
  const wire = (from, to, down) => { const y0 = down ? from.b + 8 : from.t - 8, my = down ? to.edge - 14 : to.edge + 14; return `<path d="M${from.l + 1} ${y0}V${my}H${to.x}V${to.y}"/><circle cx="${to.x}" cy="${to.y}" r="3"/>`; };
  const c = R(deal), dot = R(top.querySelector('[aria-label="New"]')), ring = R(top.lastElementChild.firstElementChild), acc = R(stub.querySelector('.btn-accept')), bar = R(price.children[1]), st = R(stub);
  $('wires').innerHTML = wire(R($('c-dot')), { x: dot.x, y: dot.t - 3, edge: c.t }, 1) + wire(R($('c-ring')), { x: ring.x, y: ring.t - 3, edge: c.t }, 1) + wire(R($('c-green')), { x: acc.x, y: acc.t - 3, edge: c.t }, 1) + wire(R($('c-bar')), { x: bar.r - 40, y: bar.b + 4, edge: c.b }) + wire(R($('c-tear')), { x: st.l, y: c.b - 14, edge: c.b });
};
const ro = new ResizeObserver(wires); ro.observe($('anat')); document.fonts.ready.then(wires);

/* ---------- Prototype ---------- */
const demo = new Surge.Stage($('demo'), { start: 'Main', height: 1068, minScale: 0.6, onChange: (...a) => queueMicrotask(() => moved(...a)) });
const link = (go, txt) => () => all(`a[data-go="${go}"]`, demo.find('[role=dialog]') || demo.root).find((n) => !txt || n.textContent.trim() === txt);
const tour = [
  ['Main', 'Nike sent over an offer. Open <b>Details</b> to see what they’re looking for.', link('PendingDetails', 'Details')],
  ['PendingDetails', 'They started at $2,400 and Surge got them up to $3,200. Press <b>Accept</b> to take the deal.', link('PendingAccept', 'Accept')],
  ['PendingAccept', 'Surge already drafted your reply. Press <b>Send and accept</b> if it looks good to you.', link('PendingAccepted', 'Send and accept')],
  ['PendingAccepted', 'Nike just moved over to Active. Press <b>View deal</b> to go there.', link('Active', 'View deal')],
  ['Active', 'Fashion Nova is due first, so press <b>Upload</b> to add the next TikTok.', link('ActiveUpload', 'Upload')],
  ['ActiveUpload', 'The brief asks for #ad and it’s missing from the caption. Press <b>Add #ad</b> and then <b>Save upload</b>.', () => demo.text('Add #ad') || demo.text('Save upload'), 'Saved. TikTok 1 is ready.'],
  ['Active', 'The Uniqlo post is ready to go. Press <b>Send</b> so the brand can review it.', link('ActiveSend', 'Send')],
  ['ActiveSend', 'This email is drafted for you too. Press <b>Send for review</b>.', link('Active', 'Send for review'), 'Sent to Kenji at Uniqlo'],
  ['Active', 'The brand reviews it from here. Open <b>Past</b> to see a deal that’s already finished.', link('Past')],
  ['Past', 'Press <b>Full details</b> on the Fashion Nova deal.', link('PastDetails', 'Full details')],
  ['PastDetails', 'This one’s been paid out, and the receipt and posts are saved with it. That’s the end of the walkthrough.', null],
];
$('prog').innerHTML = '<i></i>'.repeat(tour.length);
let step = 0;
const show = () => {
  const here = demo.current === tour[step][0], last = step === tour.length - 1;
  $('gt').innerHTML = here ? tour[step][1] : 'You’ve left the walkthrough, so feel free to look around.';
  $('gb').hidden = here && !last; $('gb').textContent = here ? 'Start over' : 'Go back to it';
  all('i', $('prog')).forEach((e, i) => e.classList.toggle('on', i <= step));
  demo.point(here && tour[step][2] ? tour[step][2]() : null);
};
function moved(name, from, via) {
  const next = tour[step + 1];
  if (next && from === tour[step][0] && name === next[0] && !/^(Cancel|Close|)$/.test(via ?? '')) { const t = tour[step][3]; step++; if (t) demo.toast(t); }
  requestAnimationFrame(show);
}
demo.root.addEventListener('click', () => requestAnimationFrame(() => demo.current === tour[step][0] && show()));
$('gb').addEventListener('click', () => { if (demo.current === tour[step][0]) step = 0; demo.go(tour[step][0], null); });
$('also').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) demo.go(b.dataset.to, null); });
show();
}
