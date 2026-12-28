/* Behaviour for the SCOA case study. The playable website is a copy of the real one, in site/. */
{
const $ = (id) => document.getElementById(id);
const all = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const G = '#174336', G2 = '#1f5244', DEEP = '#0f2f25', C = '#fffdf1', Y = '#feea00';
document.documentElement.classList.add('js');

/* ---------- Section tracker: a truck driving down the route ---------- */
const secs = all('main > section'), darks = all('[data-dark]');
const TRUCK = '<svg id="mark" viewBox="0 0 20 32" aria-hidden="true"><rect x="2" y="0" width="16" height="20" rx="2.5" fill="#174336" stroke="#fffdf1" stroke-width="1.4"/><path d="M5 5h10M5 9.5h10M5 14h10" stroke="#fffdf1" stroke-opacity=".5"/><path d="M3 21.6h14V27a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" fill="#feea00" stroke="#174336" stroke-width="1.6"/><path d="M6 26h8" stroke="#174336" stroke-width="2" stroke-linecap="round"/></svg>';
$('tocl').innerHTML = secs.map((s) => `<li><a href="#${s.id}">${s.dataset.t}</a></li>`).join('') + TRUCK;
$('nowl').innerHTML = secs.map((s) => `<a href="#${s.id}">${s.dataset.t}</a>`).join('');
const li = all('li', $('tocl')), nl = all('a', $('nowl'));
let cur = -1, wait = false;
const track = () => {
  wait = false;
  const y = innerHeight * 0.36;
  let i = 0;
  secs.forEach((s, j) => { if (s.getBoundingClientRect().top < y) i = j; });
  if (innerHeight + scrollY > document.documentElement.scrollHeight - 40) i = secs.length - 1;
  const dk = darks.map((d) => d.getBoundingClientRect());
  li.forEach((l) => { const r = l.getBoundingClientRect(), m = r.top + r.height / 2; l.classList.toggle('on-dark', dk.some((d) => m > d.top && m < d.bottom)); });
  if (i === cur) return;
  cur = i;
  li.forEach((l, j) => (j === i ? l.firstElementChild.setAttribute('aria-current', 'true') : l.firstElementChild.removeAttribute('aria-current')));
  nl.forEach((a, j) => (j === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  $('mark').style.transform = `translateY(${li[i].offsetTop - 1}px)`; $('tocl').style.setProperty('--done', li[i].offsetTop + 'px');
  $('nowt').textContent = secs[i].dataset.t; $('nown').textContent = `${i + 1} of ${secs.length}`;
};
addEventListener('scroll', () => { if (!wait) { wait = true; requestAnimationFrame(track); } }, { passive: true });
addEventListener('resize', track);
$('nowl').addEventListener('click', () => ($('now').open = false));

/* ---------- Reveals and video ---------- */
const seen = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; seen.unobserve(e.target); e.target.classList.add('in'); }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
const once = (el, fn, o = { threshold: 0.4 }) => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(); } }, o); io.observe(el); };
const v = $('v');
if (calm) { v.autoplay = false; v.pause(); }
else { const go = () => v.paused && v.play().catch(() => {}); go(); addEventListener('pointerdown', go, { passive: true }); } // phones on low power mode wait for a tap
/* The road under the video fills up as it plays. Click or drag along it to skip around. */
{
  const hero = $('hero'), road = $('road'), dot = $('dot'), seek = $('seek');
  let on = true, still = calm, second = -1;
  let aim = null, held = false, copy = null; // aim: the time someone asked for, until the video gets there
  const draw = () => {
    const t = aim ?? v.currentTime, p = v.duration ? clamp(t / v.duration) : 0, w = road.clientWidth;
    road.style.setProperty('--p', p.toFixed(4)); dot.style.translate = `${Math.max(p * w, dot.clientWidth * 0.98).toFixed(1)}px 0`;
    if (Math.floor(t) !== second) { second = Math.floor(t); seek.setAttribute('aria-valuenow', second); seek.setAttribute('aria-valuetext', `${second} of ${Math.round(v.duration || 24)} seconds`); }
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
  const at = (e) => { const b = road.getBoundingClientRect(); return ((e.clientX - b.left) / b.width) * v.duration; };
  seek.addEventListener('pointerdown', (e) => { if (e.button) return; held = true; seek.setPointerCapture(e.pointerId); skipTo(at(e)); });
  seek.addEventListener('pointermove', (e) => { if (held) skipTo(at(e)); });
  for (const end of ['pointerup', 'pointercancel']) seek.addEventListener(end, () => { held = false; });
  seek.addEventListener('pointerenter', () => { if (v.duration && !canReach(v.duration - 0.1)) loadAll(); }, { once: true });
  seek.addEventListener('keydown', (e) => {
    const t = aim ?? v.currentTime, to = { ArrowRight: t + 2, ArrowUp: t + 2, ArrowLeft: t - 2, ArrowDown: t - 2, Home: 0, End: v.duration }[e.key];
    if (to !== undefined) { e.preventDefault(); skipTo(to); }
  });
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) tick(); }).observe(hero);
  addEventListener('resize', draw); tick();
}

/* ---------- Isometric drawing ---------- */
const K = Math.cos(Math.PI / 6);
const iso = (s) => (a, b, c) => [(a - b) * K * s, (a + b) * 0.5 * s - c * s];
const pts = (l) => l.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ');
const face = (l, f, st = C, w = 1.6) => `<polygon points="${pts(l)}" fill="${f}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/>`;
const seg = (a, b, st, w) => `<path d="M${a.map((n) => n.toFixed(1)).join(' ')}L${b.map((n) => n.toFixed(1)).join(' ')}" stroke="${st}" stroke-width="${w}" fill="none"/>`;
const container = (s, lid, text = true, edge = C) => {
  const P = iso(s), a0 = -3.05, a1 = 3.05, b0 = -1.22, b1 = 1.22, h = 2.6; let o = '';
  if (lid > 0.01) o += face([P(a0, b0, 0), P(a1, b0, 0), P(a1, b0, h), P(a0, b0, h)], '#0c281f', edge) + face([P(a0, b0, 0), P(a0, b1, 0), P(a0, b1, h), P(a0, b0, h)], '#0a231b', edge) + `<polygon points="${pts([P(a0, b0, h * 0.25), P(a1, b0, h * 0.25), P(a1, b1, h), P(a0, b1, h)])}" fill="${Y}" opacity="${(0.9 * clamp(lid)).toFixed(2)}"/>`;
  o += face([P(a0, b1, 0), P(a1, b1, 0), P(a1, b1, h), P(a0, b1, h)], G2, edge);
  for (let i = 1; i < 26; i++) { const q = a0 + (6.1 * i) / 26; o += seg(P(q, b1, 0.14), P(q, b1, h - 0.14), i % 2 ? 'rgba(255,253,241,.2)' : 'rgba(8,30,23,.4)', 1); }
  o += face([P(a1, b0, 0), P(a1, b1, 0), P(a1, b1, h), P(a1, b0, h)], '#12382c', edge);
  for (const q of [-0.8, -0.4, 0, 0.4, 0.8]) o += seg(P(a1, q, 0.14), P(a1, q, h - 0.14), 'rgba(255,253,241,.55)', q ? 1 : 1.4);
  const th = lid * Math.PI * 0.62, ly = b0 + 2.44 * Math.cos(th), lz = h + 2.44 * Math.sin(th);
  o += face([P(a0, b0, h), P(a1, b0, h), P(a1, ly, lz), P(a0, ly, lz)], lid > 0.5 ? '#1a4a3b' : '#2a6353', edge);
  for (let i = 1; i < 18; i++) { const q = a0 + (6.1 * i) / 18; o += seg(P(q, b0, h), P(q, ly, lz), 'rgba(255,253,241,.16)', 1); }
  if (text) { const A = P(a0, b1, h), m = [K * s / 100, 0.5 * s / 100, 0, s / 100, A[0], A[1]].map((n) => n.toFixed(4)).join(' '); o += `<g transform="matrix(${m})" fill="${C}"><text x="34" y="94" font-size="62">Operations</text><text x="34" y="158" font-size="62">and Logistics</text><g transform="translate(470 118) scale(.09)"><path d="${LOGO}" fill-rule="evenodd"/><path d="${FLAG}" fill="${Y}"/></g></g>`; }
  for (const p of [P(a0, b1, 0), P(a1, b1, 0), P(a1, b0, 0), P(a0, b1, h), P(a1, b1, h), P(a1, b0, h), P(a0, b0, h)]) o += `<rect x="${(p[0] - s * 0.07).toFixed(1)}" y="${(p[1] - s * 0.07).toFixed(1)}" width="${(s * 0.14).toFixed(1)}" height="${(s * 0.14).toFixed(1)}" fill="${edge}"/>`;
  return o;
};
const LOGO = 'M852.915 4.18051L854.225 4.31653C857.905 15.0325 864.745 29.8635 869.375 40.5835L1269.09 964.927C1282.35 995.568 1297.09 1028.12 1309.48 1058.98C1298.69 1059.66 1280.59 1062.89 1269.44 1064.51C1245.15 1068.08 1220.8 1071.41 1196.44 1074.5C1119.58 1084.28 1042.52 1092.33 965.295 1098.65C643.085 1124.06 318.979 1110.54 0 1058.39C9.091 1035.09 19.606 999.318 27.722 974.557L81.692 810.167C98.481 813.737 115.302 817.147 132.153 820.407C148.116 779.197 163.297 734.057 178.559 692.157C194.004 695.757 226.438 707.288 242.114 712.488C255.147 674.678 269.719 636.767 282.973 598.877C381.576 641.627 481.848 687.957 580.154 732.027L1309.97 1059.07C1280.08 1033.66 1240.53 1004.68 1209.18 980.397L1019.83 833.647C999.585 741.017 981.465 643.557 962.725 550.404L852.915 4.18051ZM1169.33 1030.46C1174.39 1031.61 1199.11 1037.06 1203.11 1036.52C1196.03 1032.93 1183.84 1029.73 1175.82 1027.06L1125.15 1010.37L211.813 713.897C204.395 711.487 191.819 707.838 185.046 705.057C172.255 743.477 156.71 784.237 142.872 822.637L1078.31 1012.11L1140.74 1024.86C1145.73 1025.88 1165.09 1030.18 1169.33 1030.46Z';
const FLAG = 'M852.915 4.18051L852.835 0.017511C856.995 -0.589489 886.315 14.7655 892.955 17.8855L993.885 65.4145C1076.21 104.236 1161.27 143.153 1242.98 182.853C1177.99 175.134 1111.26 170.756 1046.09 163.746C1020.3 160.972 988.295 159.412 963.185 155.522C928.075 107.714 890.175 53.4635 856.215 4.4215L854.225 4.31653L852.915 4.18051Z';
const crate = (s, hot) => {
  const P = (a, b, c) => iso(s)(a, b, c), q = 0.5, e = hot ? G : C, t = hot ? G : Y;
  return `<polygon points="${pts([P(-q, q, 0), P(q, q, 0), P(q, q, 1), P(-q, q, 1)])}" fill="${hot ? '#f4df00' : '#2a6353'}"/><polygon points="${pts([P(q, -q, 0), P(q, q, 0), P(q, q, 1), P(q, -q, 1)])}" fill="${hot ? '#d6c300' : '#174336'}"/><polygon points="${pts([P(-q, -q, 1), P(q, -q, 1), P(q, q, 1), P(-q, q, 1)])}" fill="${hot ? Y : '#3f8370'}"/>` + seg(P(0, -q, 1), P(0, q, 1), t, s * 0.1) + seg(P(0, q, 1), P(0, q, 0.62), t, s * 0.1) + `<g fill="none" stroke="${e}" stroke-width="${(s * 0.035).toFixed(2)}" stroke-linejoin="round"><polygon points="${pts([P(-q, -q, 1), P(q, -q, 1), P(q, -q, 0), P(q, q, 0), P(-q, q, 0), P(-q, q, 1)])}"/><path d="M${P(-q, q, 1).join(' ')}L${P(q, q, 1).join(' ')}L${P(q, -q, 1).join(' ')}M${P(q, q, 1).join(' ')}L${P(q, q, 0).join(' ')}"/></g>`;
};

/* ---------- Three small pictures at the top ---------- */
{
  $('gl1').innerHTML = `<g transform="translate(62 82)">${container(17, 0, true, G)}</g>` + '<path d="M140 62h30" stroke="#174336" stroke-width="2" stroke-dasharray="3 4"/><circle cx="196" cy="62" r="22" fill="none" stroke="#174336" stroke-width="2" stroke-dasharray="4 5"/><text x="196" y="72" text-anchor="middle" font-size="28" font-weight="900" font-family="Avenir" fill="#174336">?</text>';
  const ys = [14, 35, 56, 77, 98]; let o = '';
  ys.forEach((y, i) => { o += `<path d="M52 56H${100}${y === 56 ? 'H214' : `Q118 56 118 ${56 + Math.sign(y - 56) * 14}V${y - Math.sign(y - 56) * 12}Q118 ${y} 132 ${y}H214`}" fill="none" stroke="${i === 3 ? G : 'rgba(23,67,54,.35)'}" stroke-width="${i === 3 ? 5 : 1.8}"/>`; });
  $('gl2').innerHTML = o + `<path d="M52 56H100Q118 56 118 70V65Q118 77 132 77H214" fill="none" stroke="${Y}" stroke-width="2.4" stroke-dasharray="7 4"/><circle cx="34" cy="56" r="19" fill="${G}"/><g transform="translate(22 46) scale(.0185)"><path d="${LOGO}" fill="${C}" fill-rule="evenodd"/><path d="${FLAG}" fill="${Y}"/></g>` + ys.map((y, i) => `<circle cx="222" cy="${y}" r="7" fill="${i === 3 ? Y : '#fffdf1'}" stroke="${G}" stroke-width="2.6"/>`).join('');
  $('gl3').innerHTML = `<g transform="rotate(-5 120 56)"><path d="M12 16h206a10 10 0 0 1 10 10v20a10 10 0 0 0 0 20v20a10 10 0 0 1-10 10H12A10 10 0 0 1 2 86V66a10 10 0 0 0 0-20V26a10 10 0 0 1 10-10Z" fill="${G}"/><path d="M164 22v68" stroke="${C}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="4 5"/>${[34, 50, 66].map((y, i) => `<circle cx="26" cy="${y}" r="4" fill="none" stroke="${C}" stroke-width="2"/><rect x="40" y="${y - 3.5}" width="${[62, 84, 50][i]}" height="7" rx="3.5" fill="${C}" opacity=".55"/>`).join('')}<circle cx="26" cy="82" r="5" fill="${Y}"/><rect x="40" y="78" width="96" height="8" rx="4" fill="${Y}"/><text x="192" y="59" text-anchor="middle" font-size="16" font-weight="900" font-family="Avenir" fill="${Y}">$130k</text></g>`;
}

/* ---------- The container full of roles ---------- */
{
  const roles = [['Data Analyst', 'c'], ['Business Intelligence Analyst', 'c'], ['Pricing Analyst', 'c'], ['Supply Chain Analyst', 'c'], ['Demand Planner', 'c'], ['Inventory Planner', 'c'], ['Functional Business Analyst', 'c'], ['Data Business Analyst', 'c'], ['Business Transformation', 'c'], ['Operations Consulting', 'c'], ['Process Improvement', 'c'], ['Sustainable Supply Chains', 'c'], ['Contract Administration', 'c'], ['Direct Procurement', 'c'], ['Project Procurement', 'c'], ['Strategic Sourcing', 'c'], ['Project Manager', 'c'], ['Global Supply Chain Management', 'l'], ['Supply Chain Planning', 'l'], ['Liquidation', 'l'], ['Inventory Control', 'l'], ['Logistics Management', 'l'], ['Ship Broker', 'l'], ['Fleet Operations', 'l'], ['Port Operations', 'l'], ['Cargo Planner', 'l'], ['Business Development', 'l'], ['Truck Dispatcher', 'l'], ['Freight Broker', 'l'], ['Route Scheduler', 'l'], ['Fleet Manager', 'l'], ['Flight Dispatcher', 'l'], ['Airfield Operations', 'l'], ['Airport Operations', 'l'], ['Air Cargo Coordinator', 'l'], ['Logistics Officer', 'l']];
  const list = $('tags'), can = $('can'), btn = $('lidb');
  const mixed = roles.map((r, i) => roles[(i * 13) % 36]);
  list.innerHTML = mixed.map(([n, k], i) => `<li class="${k}" style="--i:${(i * 7) % 36}">${n}</li>`).join('');
  let lid = 0, id = 0, open = false;
  const paint = () => { can.innerHTML = `<ellipse cx="0" cy="62" rx="215" ry="82" fill="#0c2b21" opacity=".5"/><g transform="translate(0 40)">${container(58, lid)}</g>`; };
  const aim = () => { const o = can.getBoundingClientRect(), mx = o.left + o.width / 2, my = o.top + o.height * 0.42; all('li', list).forEach((e, i) => { const l = list.getBoundingClientRect(); e.style.setProperty('--x', (mx - (l.left + e.offsetLeft - list.offsetLeft + e.offsetWidth / 2)).toFixed(0) + 'px'); e.style.setProperty('--yy', (my - (l.top + e.offsetTop - list.offsetTop + e.offsetHeight / 2)).toFixed(0) + 'px'); e.style.setProperty('--ro', ((i * 47) % 80) - 40 + 'deg'); }); };
  const to = (end) => { cancelAnimationFrame(id); const a = lid, t0 = performance.now(), d = calm ? 1 : 620; const f = (t) => { const k = clamp((t - t0) / d), e = end ? 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2) : 1 - Math.pow(1 - k, 3); lid = a + (end - a) * e; paint(); if (k < 1) id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); };
  const flip = (o) => { open = o; if (!o) aim(); btn.textContent = o ? 'Close it' : 'Open it'; if (o) { to(1); setTimeout(() => open && list.classList.add('open'), calm ? 0 : 260); } else { list.classList.remove('open'); setTimeout(() => !open && to(0), calm ? 0 : 520); } };
  paint(); aim(); addEventListener('resize', () => !open && aim());
  btn.addEventListener('click', () => flip(!open)); can.addEventListener('click', () => flip(!open));
  once(can, () => { aim(); setTimeout(() => !open && flip(true), 250); }, { threshold: 0.2 });
}

/* ---------- Six things every role answers ---------- */
{
  const ic = (d) => `<svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const rows = [
    ['What would I do all day?', '“Line up cranes, trucks and trains”', '<rect x="4" y="6" width="22" height="20" rx="3"/><path d="M4 12h22M10 3v6M20 3v6M10 18h4M10 22h8"/>'],
    ['What does it pay?', '$72k starting out and $130k a few years in', '<rect x="3" y="7" width="24" height="16" rx="3"/><circle cx="15" cy="15" r="3.6"/><path d="M7.5 15h.01M22.5 15h.01"/>'],
    ['Where does it go from there?', 'Terminal Operations Manager, then Director', '<circle cx="6" cy="24" r="3"/><circle cx="24" cy="6" r="3"/><path d="M9 24h6a4 4 0 0 0 4-4v-7a4 4 0 0 1 2-3.4"/>'],
    ['Who hires for it?', 'Vancouver Fraser Port Authority, DP World, and others', '<path d="M4 26V10l8-5v21M12 12h12a2 2 0 0 1 2 2v12M2 26h26M17 17h4M17 21h4"/>'],
    ['What would I need to be good at?', 'Coordination, problem solving, and tracking data', '<path d="M15 3.5l3.5 7.2 7.9 1.1-5.7 5.6 1.4 7.9-7.1-3.8-7.1 3.8 1.4-7.9-5.7-5.6 7.9-1.1Z"/>'],
    ['How do I get started?', 'Take COMM 445 or tour a terminal', '<path d="M5 27V4M5 5h17l-4 5 4 5H5"/>'],
  ];
  $('six').innerHTML = rows.map(([q, a, d], i) => `<div style="--i:${i}">${ic(d)}<dt>${q}</dt><dd>${a}</dd></div>`).join('');
}

/* ---------- Roles per field, stacked as crates ---------- */
{
  const f = [['Data and Analytics', 6], ['Consulting', 4], ['Business Analyst', 3], ['Procurement', 3], ['Projects and Change', 2], ['Contract Admin', 1], ['Supply Manage\u00adment', 6], ['Maritime', 6], ['Trucking', 6], ['Air Transpor\u00adtation', 6], ['Ware\u00adhouse', 3], ['Armed Forces', 1]];
  const cell = ([n, c], i) => `<div style="--c:${i}"><b>${c}</b><div class="st">${Array.from({ length: c }, (_, k) => `<svg style="--n:${k}" viewBox="-19 -31 38 42" aria-hidden="true">${crate(20, i > 5)}</svg>`).join('')}</div><span>${n}</span></div>`;
  all('.yard').forEach((y, g) => { const part = f.slice(g * 6, g * 6 + 6); y.innerHTML = part.map((d, i) => cell(d, g * 6 + i)).join(''); y.setAttribute('role', 'img'); y.setAttribute('aria-label', 'Roles in each field: ' + part.map(([n, c]) => `${n.replace(/\u00ad/g, '')} ${c}`).join(', ')); });
}

/* ---------- Jump past the parts that stay put ---------- */
const jump = (el) => { let y = el.getBoundingClientRect().top + scrollY; for (let p = el.closest('.pin.hold'); p; p = p.parentElement.closest('.pin.hold')) { const h = p.firstElementChild; y += p.offsetHeight - h.offsetHeight - (h.getBoundingClientRect().top - p.getBoundingClientRect().top); } scrollTo({ top: y - 92, behavior: calm ? 'instant' : 'smooth' }); };
document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#s-"]'); if (a) { e.preventDefault(); jump($(a.hash.slice(1))); } });

/* ---------- A list and a picture that stay put while you scroll through the list ---------- */
const steps = (pin, opts, size, show, move) => { // show(i): a new step is on. move(f): how far along, where 1.5 is halfway through the second step.
  const n = opts.length, held = pin.firstElementChild, ex = pin.querySelector('.ex'), box = pin.querySelector('.vers');
  box.innerHTML = opts.map(([a, b], i) => `<button type="button" data-i="${i}" aria-pressed="false"><strong>${a}</strong><span><i><u>${b}</u></i></span></button>`).join('');
  const tabs = all('button', box); let shown = -1, room = 0, wide = 0;
  const pick = (i) => { if (i === shown) return; shown = i; tabs.forEach((b, j) => b.setAttribute('aria-pressed', i === j)); show(i); };
  const fill = (f) => tabs.forEach((b, j) => b.style.setProperty('--p', clamp(f - j).toFixed(3)));
  const top = () => parseFloat(getComputedStyle(held).top) || 0, holds = () => pin.classList.contains('hold');
  const step = () => { if (!holds()) return; const f = clamp((top() - pin.getBoundingClientRect().top) / room) * n; pick(Math.min(n - 1, Math.floor(f))); fill(f); move?.(f, true); };
  const fit = () => {
    if (innerWidth === wide && matchMedia('(pointer: coarse)').matches) return;
    wide = innerWidth;
    const pic = size(), list = tabs.reduce((h, b) => h + b.firstElementChild.offsetHeight + 29, 1) + Math.max(...tabs.map((b) => b.querySelector('i').scrollHeight));
    box.style.minHeight = list + 'px';
    const two = getComputedStyle(ex).gridTemplateColumns.split(' ').length > 1, h = two ? Math.max(pic, list) : pic + 26 + list, bar = parseFloat(getComputedStyle(pin).getPropertyValue('--bar'));
    pin.classList.toggle('hold', two && !calm && h + bar + 40 <= innerHeight); room = pin.offsetHeight - held.offsetHeight;
    if (holds()) step(); else { fill(shown + 1); move?.(shown, false); }
  };
  box.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; if (holds()) scrollTo({ top: scrollY + pin.getBoundingClientRect().top - top() + (room * (i + 0.3)) / n }); else { pick(i); fill(i + 1); move?.(i, false); } });
  pick(0); fit(); document.fonts.ready.then(() => { wide = 0; fit(); });
  addEventListener('resize', fit); addEventListener('scroll', () => requestAnimationFrame(step), { passive: true });
  return () => { wide = 0; fit(); };
};
{
  const layers = [...$('ver').children];
  const rounds = all('#ev > div');
  steps($('p-ev'), [['Round one', 'All three looked too generic, like they could be for any club.'], ['Round two', 'I pushed the theme a lot further, and it got so busy that it was distracting.'], ['The final one', 'I simplified it so the events are what you notice.']], () => $('ev').offsetHeight, (i) => rounds.forEach((l, j) => l.classList.toggle('on', j === i)));
  steps($('p-vers'), [['The network map', 'It follows Ewan’s chart. The roles are dots without names, so you’d have to hover over every one.'], ['The hub', 'The two big choices are clearer, but the roles are still unnamed dots around the outside.'], ['The route planner', 'It asks for one thing at a time, and every option has a name and a short description.']], () => $('ver').offsetHeight, (i) => layers.forEach((l, j) => l.classList.toggle('on', j === i)));
}

/* ---------- The real homepage, moving from section to section ---------- */
{
  const fig = $('tour'), fr = fig.querySelector('iframe'); let stops = [[0, 900], [900, 675], [1575, 697], [2272, 778], [3050, 726]], tall = 4452, f = 0, held = false, now = 0, want = 0, id = 0;
  const base = () => (innerWidth <= 680 ? 390 : 1440), lay = () => { const w = fig.clientWidth; fig.style.setProperty('--w', w); fig.style.setProperty('--iw', base()); fig.style.setProperty('--sc', w / base()); fig.style.setProperty('--ih', tall); aim(true); };
  const spot = (i) => { const k = fig.clientWidth / base(), H = fig.clientHeight, [t, h] = stops[i]; return clamp(h * k > H ? t * k : (t + h / 2) * k - H / 2, 0, tall * k - H); };
  const aim = (jump) => { const i = Math.min(4, Math.floor(f)), r = held ? clamp((f - i - 0.62) / 0.38) : 0, e = r < 0.5 ? 4 * r * r * r : 1 - Math.pow(-2 * r + 2, 3) / 2; want = i < 4 ? spot(i) + (spot(i + 1) - spot(i)) * e : spot(4); if (jump) now = want; cancelAnimationFrame(id); go(); };
  const go = () => { now += (want - now) * 0.22; if (Math.abs(want - now) < 0.4) now = want; fig.style.setProperty('--ty', (-now).toFixed(1)); if (now !== want) id = requestAnimationFrame(go); };
  steps($('p-tour'), [['What is SCOA?', 'Two words and a container set the theme.' + (matchMedia('(hover:hover)').matches ? ' Hover over it to look inside.' : '')], ['What does it do?', 'The same container opens up, and each box is a type of event.'], ['What’s coming up?', 'Upcoming events are stops on a track, in order.'], ['Who runs it?', 'Only showing a few execs felt unfair, so the cards shuffle through the whole team.'], ['Where could it lead?', 'Four roles are enough for a preview, and the forklift takes you to the rest.']], () => fig.offsetHeight, () => {}, (x, h) => { f = x; held = h; aim(); });
  addEventListener('message', (e) => {
    if (e.source !== fr.contentWindow || !e.data?.scoa) return;
    if (e.data.stops?.length >= 5) { stops = e.data.stops; if (Math.abs(e.data.height - tall) > 2) { tall = e.data.height; lay(); } else aim(); }
    if (e.data.go && $('s-' + e.data.go)) jump($('s-' + e.data.go));
  });
  new ResizeObserver(lay).observe(fig); lay();
}

/* ---------- Four pages in container windows ---------- */
$('fleet').innerHTML = [['home', 'Home', 'A crane and a container', 26], ['events', 'Events', 'Dates on containers', 18], ['team', 'Team', 'Warehouse aisles', 24], ['careers', 'Careers', 'A route with a ticket', 11]].map(([k, n, d, t]) => `<a href="#s-${k}"><div class="win"><div><img src="/assets/scoa/tall-${k}.webp" alt="The ${n} page, scrolling" style="--s:${t}s"></div></div><h3>${n}</h3>${d}</a>`).join('');

/* ---------- The team on a conveyor belt ---------- */
{
  const names = [['Internal', ['Ewan Sloan', 'Biranavi Vimal', 'Gabriela Susanto', 'Claire Li', 'Annika Matusch']], ['Events', ['Anna Bentham', 'Ella Lim', 'Katherine Chen', 'Laura Lunardi', 'Sheila Nguyen']], ['Marketing', ['Evangeline Mandic', 'Madalyn Gillis', 'Justin Pilson', 'Luke Winger', 'Peter Boudjok']]];
  const one = (hide) => names.map(([t, p], a) => `<div class="sign"${hide ? ' aria-hidden="true"' : ''}><b><small>Aisle</small>0${a + 1}</b>${t}</div>` + p.map((n, i) => `<img src="/assets/scoa/exec-${a * 5 + i}.webp" alt="${hide ? '' : 'The label for ' + n}" width="400" height="849">`).join('')).join('');
  const run = document.querySelector('#belt .run'); run.innerHTML = one() + one(true);
}

/* ---------- Spotlight on the planner, column by column (boxes are in the page's own pixels) ---------- */
{
  const s = [['Pick a direction', 'There are only two, so the first choice is easy.', [272, 256, 244, 600]], ['Pick a field', 'Each card says how many roles are inside.', [538, 256, 264, 744]], ['Pick a role', 'Every role has a one-line description.', [824, 256, 274, 744]], ['Get your ticket', 'It sums up your route and the pay.', [1118, 256, 278, 634]]];
  $('steps').innerHTML = s.map(([a, b], i) => `<button type="button" aria-pressed="${!i}"><b>${a}</b>${b}</button>`).join('');
  const bs = all('button', $('steps')); let i = 0, auto = !calm, on = false;
  const go = (n) => { i = n; const [x, y, w, h] = s[n][2]; Object.assign($('lens').style, { left: x / 14.4 + '%', top: y / 10 + '%', width: w / 14.4 + '%', height: h / 10 + '%' }); bs.forEach((b, j) => b.setAttribute('aria-pressed', j === n)); };
  go(0); bs.forEach((b, n) => b.addEventListener('click', () => { auto = false; go(n); }));
  new IntersectionObserver(([e]) => (on = e.isIntersecting), { threshold: 0.4 }).observe($('spot'));
  setInterval(() => { if (auto && on) go((i + 1) % 4); }, 2600);
}

/* ---------- Pay at four points ---------- */
{
  const alts = { 'Port Operations Coordinator': ['Terminal Operations Coordinator', 'Marine Terminal Coordinator'], 'Terminal Operations Manager': ['Terminal Superintendent', 'Port Operations Manager'], 'Director of Terminal Operations': ['Director of Port Operations', 'Terminal General Manager'], 'Vice President, Operations': ['Chief Operating Officer', 'Vice President, Terminal Operations'], 'Data Analyst': ['Reporting Analyst', 'Insights Analyst'], 'Senior Data Analyst': ['Lead Data Analyst', 'Senior Insights Analyst'], 'Analytics Manager': ['Data Analytics Manager', 'Insights Manager'], 'Director of Analytics': ['Head of Analytics', 'Director of Insights'], 'Sourcing Analyst': ['Procurement Analyst', 'Sourcing Specialist'], 'Category Manager': ['Sourcing Manager', 'Category Lead'], 'Director of Strategic Sourcing': ['Head of Sourcing', 'Director of Category Management'], 'Chief Procurement Officer': ['Vice President, Procurement', 'Chief Purchasing Officer'], 'Freight Broker': ['Freight Agent', 'Carrier Sales Representative'], 'Senior Freight Broker': ['Senior Freight Agent'], 'Brokerage Manager': ['Freight Brokerage Manager', 'Brokerage Team Lead'], 'Director of Brokerage': ['Head of Brokerage', 'Director of Freight Brokerage'], Consultant: ['Associate', 'Analyst'], 'Senior Consultant': ['Senior Associate'], 'Senior Manager': ['Associate Director', 'Principal'], Partner: ['Managing Director'] };
  let turn = [0, 0, 0, 0], last = -1; const names = (i, small) => { const t = data[pick][i + 1][0]; return [t, ...(alts[t] || []).filter((a) => !small || a.split(' ').every((w) => w.length < 14))]; };
  const data = [['Port Operations', ['Port Operations Coordinator', 72], ['Terminal Operations Manager', 130], ['Director of Terminal Operations', 185], ['Vice President, Operations', 270]], ['Data Analyst', ['Data Analyst', 85], ['Senior Data Analyst', 120], ['Analytics Manager', 170], ['Director of Analytics', 230]], ['Strategic Sourcing', ['Sourcing Analyst', 80], ['Category Manager', 130], ['Director of Strategic Sourcing', 200], ['Chief Procurement Officer', 330]], ['Freight Broker', ['Freight Broker', 70], ['Senior Freight Broker', 110], ['Brokerage Manager', 165], ['Director of Brokerage', 230]], ['Operations Consulting', ['Consultant', 90], ['Senior Consultant', 125], ['Senior Manager', 200], ['Partner', 400]]];
  const box = document.querySelector('#ladder .pick'), svg = $('lad'); box.innerHTML = data.map(([n], i) => `<button type="button" aria-pressed="${!i}">${n}</button>`).join('');
  let now = data[0].slice(1).map((d) => d[1] * 0), pick = 0, id = 0;
  const wrap = (t, n) => t.split(' ').reduce((l, w) => { const c = (l.at(-1) + ' ' + w).trim(); c.length <= n || !l.at(-1) ? (l[l.length - 1] = c) : l.push(w); return l; }, ['']);
  const draw = (vals) => {
    const W = Math.max(300, svg.clientWidth), small = W < 620, H = small ? 400 : 390, x = (i) => 14 + (i * (W - 28)) / 4, y = (n) => H - 104 - (n / 400) * (H - 172), c = (W - 28) / 4;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    let d = `M0 ${y(0)}`, bars = '', txt = '';
    vals.forEach((n, i) => { const a = x(i), b = y(n), r = Math.min(14, Math.max(0, (i ? y(vals[i - 1]) - b : y(0) - b) / 2)); d += i ? `H${a - r}Q${a} ${y(vals[i - 1])} ${a} ${y(vals[i - 1]) - r}V${b + r}Q${a} ${b} ${a + r} ${b}` : `H${a - 0.01}V${b + r}Q${a} ${b} ${a + r} ${b}`;
      const nCr = Math.max(0, Math.round((y(0) - b) / 22)); for (let k = 0; k < nCr; k++) bars += `<rect x="${a + 4}" y="${y(0) - (k + 1) * 22 + 2}" width="${c - 8}" height="20" rx="3" fill="rgba(255,253,241,${k % 2 ? 0.05 : 0.085})"/>`;
      txt += `<text x="${a + 18}" y="${b - 14}" font-size="${small ? 21 : 34}" font-weight="900" letter-spacing="-1" fill="${i === 3 ? Y : C}">$${Math.round(n)}k</text>${names(i, small).map((_, k, l) => `<rect x="${a + (small ? 4 : 14) + k * 13}" y="${H - 84}" width="9" height="4" rx="2" fill="${k === turn[i] % l.length ? Y : C}" opacity="${k === turn[i] % l.length ? 1 : 0.3}"/>`).join('')}<g class="${i === last ? 'flip' : ''}">` + wrap(names(i, small)[turn[i] % names(i, small).length], small ? 11 : 20).map((l, k) => `<text x="${a + (small ? 4 : 14)}" y="${H - 52 + k * (small ? 15 : 19)}" font-size="${small ? 12 : 15.5}" font-weight="800" fill="${C}">${l}</text>`).join('') + '</g>'; });
    d += `H${W}`;
    svg.innerHTML = bars + `<path d="M0 ${y(0)}H${W}" stroke="rgba(255,253,241,.25)"/>` + `<path d="${d}" fill="none" stroke="#0a241b" stroke-width="9"/><path d="${d}" fill="none" stroke="${Y}" stroke-width="4.5" stroke-dasharray="13 8"/>` + vals.map((n, i) => `<circle cx="${x(i) + 18}" cy="${y(n)}" r="7" fill="${i === 3 ? Y : G}" stroke="${i === 3 ? '#0a241b' : C}" stroke-width="3"/>`).join('') + txt;
  };
  const go = (n) => { pick = n; turn = [0, 0, 0, 0]; last = -1; $('lname').textContent = data[n][0]; all('button', box).forEach((b, j) => b.setAttribute('aria-pressed', j === n)); const a = [...now], e = data[n].slice(1).map((d) => d[1]), t0 = performance.now(); svg.setAttribute('aria-label', `${data[n][0]}: ` + data[n].slice(1).map((d) => `${d[0]} $${d[1]}k`).join(', ')); cancelAnimationFrame(id); const f = (t) => { const k = calm ? 1 : clamp((t - t0) / 700), z = 1 - Math.pow(1 - k, 4); now = a.map((v, i) => v + (e[i] - v) * z); draw(now); if (k < 1) id = requestAnimationFrame(f); }; f(t0); };
  $('lname').textContent = data[0][0]; draw(now);
  box.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go(all('button', box).indexOf(b)); });
  once(svg, () => go(0), { threshold: 0.4 }); new ResizeObserver(() => { last = -1; draw(now); }).observe(svg);
  let seen = false; new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.3 }).observe(svg);
  if (!calm) setInterval(() => { if (!seen || now[0] !== data[pick][1][1]) return; last = (last + 1) % 4; turn[last]++; draw(now); }, 1500);
}

/* ---------- Placing the words: the same three pieces, moved around ---------- */
{
  const w = $('words'), box = document.querySelector('#tries .tri');
  box.innerHTML = [['First try', '“moves.” ran right into the container.'], ['Second try', 'Everything fit, but the container got too small.'], ['The final one', 'The words go in opposite corners, so the container can be big on any screen.']].map(([a, b], i) => `<button type="button" aria-pressed="${i === 2}"><b>${a}</b>${b}</button>`).join('');
  const bs = all('button', box); let i = 2, auto = !calm, on = false;
  const go = (n) => { i = n; w.dataset.s = n; bs.forEach((b, j) => b.setAttribute('aria-pressed', j === n)); };
  bs.forEach((b, n) => b.addEventListener('click', () => { auto = false; go(n); }));
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was && auto) go(0); }, { threshold: 0.5 }).observe(w);
  setInterval(() => { if (auto && on) go((i + 1) % 3); }, 2800);
}

/* ---------- Squint test ---------- */
{
  const r = $('blur'), fig = document.querySelector('#sq .fig');
  const set = (n) => { r.style.setProperty('--f', n + '%'); fig.style.setProperty('--b', ((n / 100) * fig.clientWidth * 0.021).toFixed(1)); all('.pt', fig).forEach((p, i) => p.style.setProperty('--o', clamp((n - 34 - i * 14) / 12).toFixed(2))); };
  r.addEventListener('input', () => { mine = true; set(+r.value); }); let mine = false; set(0);
  once(fig, () => { if (calm) { r.value = 80; return set(80); } const t0 = performance.now(); const f = (t) => { if (mine) return; const k = clamp((t - t0 - 500) / 2000), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; r.value = e * 82; set(e * 82); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }, { threshold: 0.7 });
}

/* ---------- Only the yellow ---------- */
{
  const s = [['home', 'Homepage', '0.4%'], ['events', 'Events', '0.5%'], ['careers', 'Careers', '1.3%'], ['role', 'Role page', '1.1%']];
  $('glow').innerHTML = s.map(([k, n, p], i) => `<figure style="--d:${i}"><div class="fig"><img src="/assets/scoa/y-${k}.webp" alt="${n}"><img src="/assets/scoa/y-${k}-only.webp" alt=""></div><figcaption>${n}<b>${p} yellow</b></figcaption></figure>`).join('');
  const seg = $('yseg'), bs = all('button', seg), set = (on) => { $('glow').classList.toggle('lit', on); seg.classList.toggle('b', on); bs.forEach((b, i) => b.setAttribute('aria-pressed', on === !!i)); };
  bs.forEach((b, i) => b.addEventListener('click', () => set(!!i)));
  once($('glow'), () => setTimeout(() => set(true), calm ? 0 : 900), { threshold: 0.35 });
}

/* ---------- Titles ---------- */
$('type').innerHTML = [['Upcoming', 'events', 'Homepage'], ['Career', 'paths', 'Homepage'], ['Meet the', 'crew', 'Team'], ['Plan your', 'route', 'Careers']].map(([a, b, c], i) => `<li style="--i:${i}"><div>${a} <em>${b}</em></div><span>${c}</span></li>`).join('');

/* ---------- Labelled ticket ---------- */
{
  const wires = () => {
    const o = $('anat').getBoundingClientRect(), t = document.querySelector('#anat .t').getBoundingClientRect(); let h = '';
    all('#anat [data-at]').forEach((n) => { const [px, py] = n.dataset.at.split(',').map(Number), b = n.getBoundingClientRect(), left = b.left < t.left, x = t.left - o.left + (px / 100) * t.width, y = t.top - o.top + (py / 100) * t.height, y0 = b.top - o.top + 12, x0 = left ? b.right - o.left + 6 : b.left - o.left - 8, m = left ? t.left - o.left - 16 : t.right - o.left + 16; h += `<path d="M${x0} ${y0}H${m}V${y}H${x}"/><circle cx="${x}" cy="${y}" r="5"/>`; });
    $('wires').innerHTML = h;
  };
  new ResizeObserver(wires).observe($('anat')); document.querySelector('#anat .t').addEventListener('load', wires); document.fonts.ready.then(wires);
}

/* ---------- The whole website at the end, scaled to fit ---------- */
{
  const box = $('screen'), fr = box.querySelector('iframe'), bs = all('button', $('also')), on = (p) => bs.forEach((b) => b.setAttribute('aria-pressed', b.dataset.p === p));
  new ResizeObserver(([e]) => box.style.setProperty('--w', e.contentRect.width.toFixed(1))).observe(box);
  bs.forEach((b) => b.addEventListener('click', () => { fr.src = `/assets/scoa/site/${b.dataset.p}.html`; on(b.dataset.p); }));
  addEventListener('message', (e) => { if (e.source === fr.contentWindow && e.data?.scoa) on(e.data.page); });
}

all('[data-r]').forEach((e) => seen.observe(e));
track();
}
