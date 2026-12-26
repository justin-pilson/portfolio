// SCOA website: events page. Generated from the design canvas.
// The page logic (class Component) is the same code the design uses; view() is the page's markup.
import { h as __h, render as __render, Component as __PreactComponent } from './preact.js';
import __htm from './htm.js';

const __html = __htm.bind(__h);
const __S = (x) => (x == null ? '' : x);

class DCLogic extends __PreactComponent {
  render() { return __view(this.renderVals()); }
}

var EVENTS = [{"id":"sc-week-bc","name":"Supply Chain Week BC","kind":"ext","kindName":"External event","iso":"2026-09-14","dow":"Mon","mon":"Sep","day":"14","year":"2026","full":"Mon, Sep 14","monFull":"September","time":"Sep 14 to 18","place":"UBC Campus and partner venues","blurb":"","link":"#showpass-sc-week-bc","btn":"Learn more","btnLong":"Learn more on Showpass"},{"id":"sc-summit","name":"Supply Chain Summit","kind":"ext","kindName":"External event","iso":"2026-09-15","dow":"Tue","mon":"Sep","day":"15","year":"2026","full":"Tue, Sep 15","monFull":"September","time":"5:00 to 9:00 PM","place":"Jack Poole Hall, UBC Alumni Centre","blurb":"","link":"#showpass-sc-summit","btn":"Learn more","btnLong":"Learn more on Showpass"},{"id":"launch-party","name":"Launch Party","kind":"panel","kindName":"Panel","iso":"2026-09-22","dow":"Tue","mon":"Sep","day":"22","year":"2026","full":"Tue, Sep 22","monFull":"September","time":"4:30 to 8:30 PM","place":"Birmingham Room, UBC Sauder","blurb":"","link":"#showpass-launch-party","btn":"Learn more","btnLong":"Learn more on Showpass"},{"id":"bullwhip-blitz","name":"Bullwhip Blitz","kind":"work","kindName":"Workshop","iso":"2026-10-07","dow":"Wed","mon":"Oct","day":"7","year":"2026","full":"Wed, Oct 7","monFull":"October","time":"6:00 to 8:00 PM","place":"Birmingham Room, UBC Sauder","blurb":"","link":"#showpass-bullwhip-blitz","btn":"Learn more","btnLong":"Learn more on Showpass"},{"id":"wisc-night","name":"Women in Supply Chain Night","kind":"panel","kindName":"Panel","iso":"2026-10-28","dow":"Wed","mon":"Oct","day":"28","year":"2026","full":"Wed, Oct 28","monFull":"October","time":"4:30 to 8:30 PM","place":"Birmingham Room, UBC Sauder","blurb":"","link":"#showpass-wisc-night","btn":"Learn more","btnLong":"Learn more on Showpass"},{"id":"yvr-tour","name":"YVR Tour","kind":"tour","kindName":"Tour","iso":"2026-11-06","dow":"Fri","mon":"Nov","day":"6","year":"2026","full":"Fri, Nov 6","monFull":"November","time":"3:00 to 5:00 PM","place":"YVR Airport","blurb":"","link":"#showpass-yvr-tour","btn":"Learn more","btnLong":"Learn more on Showpass"},{"id":"case-comp-1","name":"First Sem Case Competition","kind":"comp","kindName":"Case competition","iso":"2026-11-28","dow":"Sat","mon":"Nov","day":"28","year":"2026","full":"Sat, Nov 28","monFull":"November","time":"","place":"Big 4 Conference Room, UBC Sauder","blurb":"","link":"#showpass-case-comp-1","btn":"Learn more","btnLong":"Learn more on Showpass"},{"id":"connect-trek","name":"Connect Trek","kind":"net","kindName":"Networking","iso":"2026-12-03","dow":"Thu","mon":"Dec","day":"3","year":"2026","full":"Thu, Dec 3","monFull":"December","time":"6:00 to 8:30 PM","place":"CPA Hall","blurb":"Meet supply chain and operations professionals and start building your network.","link":"https://www.showpass.com/connect-trek-2/","btn":"Learn more","btnLong":"Learn more on Showpass"},{"id":"study-204","name":"Study with SCOA: COMM 204","kind":"tutor","kindName":"Study session","iso":"2026-12-17","dow":"Thu","mon":"Dec","day":"17","year":"2026","full":"Thu, Dec 17","monFull":"December","time":"2:00 to 5:00 PM","place":"UBC Sauder","blurb":"A review session to get you ready for the COMM 204 final.","link":"https://www.instagram.com/ubc.scoa/","btn":"Updates on Instagram","btnLong":"Updates on Instagram"},{"id":"labatt-tour","name":"Labatt Breweries Facility Tour","kind":"tour","kindName":"Tour","iso":"2027-01-15","dow":"Fri","mon":"Jan","day":"15","year":"2027","full":"Fri, Jan 15","monFull":"January","time":"Time TBD","place":"Labatt Breweries","blurb":"A behind-the-scenes look at how Labatt runs its brewing operations.","link":"https://www.instagram.com/ubc.scoa/","btn":"Updates on Instagram","btnLong":"Updates on Instagram"},{"id":"amazon-tour","name":"Amazon Warehouse Tour","kind":"tour","kindName":"Tour","iso":"2027-02-10","dow":"Wed","mon":"Feb","day":"10","year":"2027","full":"Wed, Feb 10","monFull":"February","time":"12:30 PM","place":"Amazon warehouse","blurb":"See up close how an Amazon warehouse picks, packs and ships orders.","link":"https://www.instagram.com/ubc.scoa/","btn":"Updates on Instagram","btnLong":"Updates on Instagram"},{"id":"symposium","name":"Supply Chain Symposium","kind":"sym","kindName":"Conference","iso":"2027-03-06","dow":"Sat","mon":"Mar","day":"6","year":"2027","full":"Sat, Mar 6","monFull":"March","time":"Time TBD","place":"AMS Nest, Great Hall North","blurb":"Students and industry come together at the Nest to talk all things supply chain.","link":"https://www.instagram.com/ubc.scoa/","btn":"Updates on Instagram","btnLong":"Updates on Instagram"},{"id":"industry-connect","name":"Industry Connect","kind":"net","kindName":"Networking","iso":"2027-03-31","dow":"Wed","mon":"Mar","day":"31","year":"2027","full":"Wed, Mar 31","monFull":"March","time":"Time TBD","place":"Big 4 Conference Room, UBC Sauder","blurb":"Meet professionals from across the industry and learn where supply chain can take you.","link":"https://www.instagram.com/ubc.scoa/","btn":"Updates on Instagram","btnLong":"Updates on Instagram"},{"id":"critical-path","name":"The Critical Path","kind":"comp","kindName":"Case competition","iso":"2027-03","dow":"","mon":"Mar","day":"","year":"2027","full":"March 2027","monFull":"March","time":"Time TBD","place":"UBC Sauder","blurb":"SCOA’s second semester case competition. Team up and solve a real supply chain problem.","link":"https://www.instagram.com/ubc.scoa/","btn":"Updates on Instagram","btnLong":"Updates on Instagram"}];

var DOW_LONG = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday' };
function classify() {
  var n = new Date(), t = new Date(n.getFullYear(), n.getMonth(), n.getDate());
  return EVENTS.map(function (e) {
    if (!e.iso) { var q = {}; for (var j in e) q[j] = e[j]; q.days = -1e6; q.past = true; q.dd = ''; q.dowLong = ''; q.when = ''; q.top = ''; q.ftop = ''; q.whenLine = ''; q.ic = 'ic t-' + e.kind; return q; }
    var p = e.iso.split('-'), o = {};
    for (var k in e) o[k] = e[k];
    o.ic = 'ic t-' + e.kind;
    if (p.length === 2) {  // month known, exact day not confirmed yet
      var mEnd = new Date(+p[0], +p[1], 0);
      o.days = Math.round((mEnd - t) / 864e5); o.past = o.days < 0;
      o.dd = e.mon; o.top = e.year; o.ftop = e.year; o.dowLong = 'Date TBD';
      o.when = 'In ' + e.monFull; o.whenLine = e.monFull + ', exact date TBD';
      return o;
    }
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    var days = Math.round((d - t) / 864e5);
    o.days = days; o.past = days < 0; o.dd = (e.day.length < 2 ? '0' : '') + e.day; o.dowLong = DOW_LONG[e.dow] || e.dow;
    o.when = days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : days > 1 ? 'In ' + days + ' days' : '';
    o.top = e.mon; o.ftop = e.mon + ' ' + e.year; o.whenLine = o.dowLong + ', ' + o.when.toLowerCase();
    return o;
  });
}
function todayLabel() {
  var n = new Date(), m = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], w = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  return w[n.getDay()] + ', ' + m[n.getMonth()] + ' ' + n.getDate();
}

class PageLogic extends DCLogic {
  renderVals() {
    var all = classify();
    var up = all.filter(function (e) { return !e.past; });
    var past = all.filter(function (e) { return e.past; }).reverse();
    var nx = up[0] || null, rest = up.slice(1);
    var low = function (w) { return w.charAt(0).toLowerCase() + w.slice(1); };
    if (nx) nx.whenLow = low(nx.when);
    return {
      hasNext: !!nx, nx: nx || {},
      up: rest.map(function (e, i) { e.d = 120 + i * 90; e.whenLow = low(e.when); return e; }),
      noUp: rest.length === 0, upCount: rest.length ? rest.length + (rest.length === 1 ? ' more event' : ' more events') : '',
      past: past.map(function (e, i) { e.d = 80 + i * 60; return e; }),
      pastCount: past.length + (past.length === 1 ? ' event' : ' events')
    };
  }
}
class Part {
  constructor() { this.state = {}; this.host = null; }
  get props() { return (this.host && this.host.props) || {}; }
  setState(u, cb) {
    var next = typeof u === 'function' ? u(this.state, this.props) : u;
    if (next) this.state = Object.assign({}, this.state, next);
    if (this.host && this.host.live) this.host.setState(function (s) { return { tick: (s.tick || 0) + 1 }; });
    if (cb) cb();
  }
}
class FooterPart extends Part {
  constructor(props) {
    super(props);
    this.state = { laps: 0 };
    this.busy = false;
    var self = this;
    this.drive = function () {
      if (self.busy) return;
      self.busy = true;
      self.setState(function (s) { return { laps: s.laps + 1 }; });
      clearTimeout(self.t);
      self.t = setTimeout(function () { self.busy = false; }, 3300);
    };
  }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    var n = this.state.laps;
    return { drive: this.drive, truckCls: n === 0 ? '' : (n % 2 ? 'la' : 'lb') };
  }
}

class Component extends PageLogic {
  constructor(props) {
    super(props);
    var self = this;
    if (!this.state) this.state = {};
    this.fp = new FooterPart(props); this.fp.host = this;
    this.ftSeen = false;
    this.ftRef = function (el) { if (el) self.ftEl = el; };
  }
  componentDidMount() {
    var self = this;
    this.live = true;
    if (super.componentDidMount) super.componentDidMount();
    var show = function () { self.ftSeen = true; self.setState(function (s) { return { ftTick: ((s && s.ftTick) || 0) + 1 }; }); };
    try {
      if (!this.ftEl || typeof IntersectionObserver === 'undefined') { show(); return; }
      this.ftIo = new IntersectionObserver(function (list) {
        if (list.some(function (en) { return en.isIntersecting; })) { self.ftIo.disconnect(); show(); }
      }, { threshold: 0.12 });
      this.ftIo.observe(this.ftEl);
    } catch (err) { show(); }
  }
  componentWillUnmount() {
    this.live = false;
    if (this.ftIo) this.ftIo.disconnect();
    this.fp.componentWillUnmount();
    if (super.componentWillUnmount) super.componentWillUnmount();
  }
  renderVals() {
    var v = super.renderVals(), f = this.fp.renderVals();
    for (var k in f) v['f_' + k] = f[k];
    v.ft_in = this.ftSeen ? 'in' : '';
    v.ft_ref = this.ftRef;
    return v;
  }
}

function __view(__v) {
  return __html`<div class="site">
<div class="cp ya">
  <header class="nav">
    <a class="brand" href="home.html" aria-label="SCOA home"><svg class="mark" viewBox="0 0 1310 1112" aria-hidden="true"><path class="peak" fill="#FEFDF0" d="M852.915 4.18051L854.225 4.31653C857.905 15.0325 864.745 29.8635 869.375 40.5835L1269.09 964.927C1282.35 995.568 1297.09 1028.12 1309.48 1058.98C1298.69 1059.66 1280.59 1062.89 1269.44 1064.51C1245.15 1068.08 1220.8 1071.41 1196.44 1074.5C1119.58 1084.28 1042.52 1092.33 965.295 1098.65C643.085 1124.06 318.979 1110.54 0 1058.39C9.091 1035.09 19.606 999.318 27.722 974.557L81.692 810.167C98.481 813.737 115.302 817.147 132.153 820.407C148.116 779.197 163.297 734.057 178.559 692.157C194.004 695.757 226.438 707.288 242.114 712.488C255.147 674.678 269.719 636.767 282.973 598.877C381.576 641.627 481.848 687.957 580.154 732.027L1309.97 1059.07C1280.08 1033.66 1240.53 1004.68 1209.18 980.397L1019.83 833.647C999.585 741.017 981.465 643.557 962.725 550.404L852.915 4.18051ZM1169.33 1030.46C1174.39 1031.61 1199.11 1037.06 1203.11 1036.52C1196.03 1032.93 1183.84 1029.73 1175.82 1027.06L1125.15 1010.37L211.813 713.897C204.395 711.487 191.819 707.838 185.046 705.057C172.255 743.477 156.71 784.237 142.872 822.637L1078.31 1012.11L1140.74 1024.86C1145.73 1025.88 1165.09 1030.18 1169.33 1030.46Z"></path><path class="flag" fill="#FEEA00" d="M852.915 4.18051L852.835 0.017511C856.995 -0.589489 886.315 14.7655 892.955 17.8855L993.885 65.4145C1076.21 104.236 1161.27 143.153 1242.98 182.853C1177.99 175.134 1111.26 170.756 1046.09 163.746C1020.3 160.972 988.295 159.412 963.185 155.522C928.075 107.714 890.175 53.4635 856.215 4.4215L854.225 4.31653L852.915 4.18051Z"></path></svg></a>
    <nav class="links" aria-label="Main"><a class="lk cur" href="events.html" aria-current="page"><span class="roll"><span class="r1">Events</span><span class="r2" aria-hidden="true">Events</span></span></a><a class="lk" href="team.html"><span class="roll"><span class="r1">Team</span><span class="r2" aria-hidden="true">Team</span></span></a><a class="lk" href="careers.html"><span class="roll"><span class="r1">Careers</span><span class="r2" aria-hidden="true">Careers</span></span></a></nav>
    <a class="join" href="https://www.showpass.com/m/ubc-scoa-membership-20262027/" target="_blank" rel="noopener"><span>Join SCOA</span><span class="dot"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></a>
  </header>
  <section class="hd" aria-label="Next event">
    <div class="ttl">
      <h1 class="h"><span class="w" style="animation-delay: 100ms">Events</span><span class="w yd" style="animation-delay: 220ms">.</span></h1>
      <p class="lede rise" style="animation-delay: 250ms">Case competitions, industry nights, tutoring and socials. Here’s what’s next and everything we’ve run this year.</p>
    </div>
    ${__v.hasNext ? __html`
      <article class="feat rise" style="animation-delay: 300ms">
        <span class="cc a"></span><span class="cc b"></span>
        <div class="fdate"><span>${__v.nx?.ftop}</span><b>${__v.nx?.dd}</b><span>${__v.nx?.dowLong}</span></div>
        <div class="fbody">
          <div class="tags"><span class="chip"><span class=${__v.nx?.ic}></span>${__v.nx?.kindName}</span><span class="soon"><i></i>Next up, ${__v.nx?.whenLow}</span></div>
          <h2>${__v.nx?.name}</h2>
          <p class="meta"><span><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.2" stroke="currentColor" stroke-width="1.4"></circle><path d="M8 4.8V8l2.2 1.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"></path></svg>${__v.nx?.time}</span><span><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 14.5s4.8-4.3 4.8-8a4.8 4.8 0 0 0-9.6 0c0 3.7 4.8 8 4.8 8Z" stroke="currentColor" stroke-width="1.4"></path><circle cx="8" cy="6.5" r="1.7" stroke="currentColor" stroke-width="1.4"></circle></svg>${__v.nx?.place}</span></p>
          <p class="bl">${__v.nx?.blurb}</p>
        </div>
        <div class="fact"><a class="btn g" href=${__v.nx?.link} target="_blank" rel="noopener"><span class="tx">${__v.nx?.btnLong}</span><span class="dot"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></a></div>
      </article>
    ` : null}
  </section>
  <section class="up" aria-label="Coming up">
    <div class="sh"><h2>Coming up</h2></div>
    <div class="grid">
      ${(__v.up || []).map((e, $index) => __html`
        <article class="card rise" style="animation-delay: ${__S(e?.d)}ms">
          <div class="ctop"><span class="tile"><span>${e?.top}</span><b>${e?.dd}</b></span><div><span class="chip"><span class=${e?.ic}></span>${e?.kindName}</span><span class="in">${e?.whenLine}</span></div></div>
          <h3>${e?.name}</h3>
          <p class="meta"><span><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.2" stroke="currentColor" stroke-width="1.4"></circle><path d="M8 4.8V8l2.2 1.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"></path></svg>${e?.time}</span><span><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 14.5s4.8-4.3 4.8-8a4.8 4.8 0 0 0-9.6 0c0 3.7 4.8 8 4.8 8Z" stroke="currentColor" stroke-width="1.4"></path><circle cx="8" cy="6.5" r="1.7" stroke="currentColor" stroke-width="1.4"></circle></svg>${e?.place}</span></p>
          <p class="bl">${e?.blurb}</p>
          <a class="btn g" href=${e?.link} target="_blank" rel="noopener"><span class="tx">${e?.btn}</span><span class="dot"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></a>
        </article>
      `)}
    </div>
    ${__v.noUp ? __html`<p class="none">New events are on the way. Check back soon or follow us for updates.</p>` : null}
  </section>
  <section class="past" aria-label="Past events">
    <div class="sh"><h2>Past events</h2><span>${__v.pastCount}</span></div>
    <ul class="plist">
      ${(__v.past || []).map((e, $index) => __html`
        <li class="rise" style="animation-delay: ${__S(e?.d)}ms"><div class="pi"><span class="pd">${e?.mon} ${e?.day}<small>${e?.year}</small></span><div><h3>${e?.name}</h3><span class="k">${e?.kindName}</span></div></div></li>
      `)}
    </ul>
  </section>
</div>
<div class="ftsec ${__S(__v.ft_in)}" id="footer" ref=${__v.ft_ref}>
<footer class="f fc play" aria-label="Site footer">
  <div class="cols" aria-hidden="true"><span style="animation-delay: 0ms"></span><span style="animation-delay: 60ms"></span><span style="animation-delay: 120ms"></span><span style="animation-delay: 180ms"></span><span style="animation-delay: 240ms"></span><span style="animation-delay: 300ms"></span></div>
  <div class="main">
    <div class="lead">
      <h2><span class="w" style="animation-delay: 100ms">Your</span> <span class="w" style="animation-delay: 170ms">next</span> <span class="w" style="animation-delay: 240ms">move</span> <em class="w" style="animation-delay: 310ms">starts</em> <em class="w" style="animation-delay: 380ms">here.</em></h2>
      <p>Become a member and join us at networking events, case competitions, workshops and socials all year long.</p>
      <a class="cta" href="https://www.showpass.com/m/ubc-scoa-membership-20262027/" target="_blank" rel="noopener" onMouseEnter=${__v.f_drive} onFocus=${__v.f_drive}><span class="tx">Buy a membership</span><span class="dot"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></a>
    </div>
    <nav class="big" aria-label="Footer"><a href="events.html" style="animation-delay: 700ms"><span class="n">01</span><span class="pk"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z"></path><path d="M3 7.5 12 12l9-4.5M12 12v9"></path></svg></span><strong>Events</strong><span class="ar"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></a><a href="team.html" style="animation-delay: 800ms"><span class="n">02</span><span class="pk"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z"></path><path d="M3 7.5 12 12l9-4.5M12 12v9"></path></svg></span><strong>Team</strong><span class="ar"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></a><a href="careers.html" style="animation-delay: 900ms"><span class="n">03</span><span class="pk"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z"></path><path d="M3 7.5 12 12l9-4.5M12 12v9"></path></svg></span><strong>Careers</strong><span class="ar"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></a></nav>
    <div class="side">
      <div><h3>Follow us</h3><ul><li><a class="ln" href="https://www.instagram.com/ubc.scoa/" target="_blank" rel="noopener">Instagram</a></li><li><a class="ln" href="https://www.linkedin.com/company/ubcscoa/home/" target="_blank" rel="noopener">LinkedIn</a></li><li><a class="ln" href="mailto:ubcscoa@gmail.com">Email</a></li></ul></div>
      <p>Vancouver, BC<br />49.26° N, 123.25° W</p>
    </div>
  </div>
  <div class="road" onMouseEnter=${__v.f_drive}>
    <a class="brand" href="#top" aria-label="SCOA, back to top"><svg class="mark" viewBox="0 0 1310 1112" aria-hidden="true"><path fill="#fffdf1" d="M852.915 4.18051L854.225 4.31653C857.905 15.0325 864.745 29.8635 869.375 40.5835L1269.09 964.927C1282.35 995.568 1297.09 1028.12 1309.48 1058.98C1298.69 1059.66 1280.59 1062.89 1269.44 1064.51C1245.15 1068.08 1220.8 1071.41 1196.44 1074.5C1119.58 1084.28 1042.52 1092.33 965.295 1098.65C643.085 1124.06 318.979 1110.54 0 1058.39C9.091 1035.09 19.606 999.318 27.722 974.557L81.692 810.167C98.481 813.737 115.302 817.147 132.153 820.407C148.116 779.197 163.297 734.057 178.559 692.157C194.004 695.757 226.438 707.288 242.114 712.488C255.147 674.678 269.719 636.767 282.973 598.877C381.576 641.627 481.848 687.957 580.154 732.027L1309.97 1059.07C1280.08 1033.66 1240.53 1004.68 1209.18 980.397L1019.83 833.647C999.585 741.017 981.465 643.557 962.725 550.404L852.915 4.18051ZM1169.33 1030.46C1174.39 1031.61 1199.11 1037.06 1203.11 1036.52C1196.03 1032.93 1183.84 1029.73 1175.82 1027.06L1125.15 1010.37L211.813 713.897C204.395 711.487 191.819 707.838 185.046 705.057C172.255 743.477 156.71 784.237 142.872 822.637L1078.31 1012.11L1140.74 1024.86C1145.73 1025.88 1165.09 1030.18 1169.33 1030.46Z"></path><path class="flag" fill="#feea00" d="M852.915 4.18051L852.835 0.017511C856.995 -0.589489 886.315 14.7655 892.955 17.8855L993.885 65.4145C1076.21 104.236 1161.27 143.153 1242.98 182.853C1177.99 175.134 1111.26 170.756 1046.09 163.746C1020.3 160.972 988.295 159.412 963.185 155.522C928.075 107.714 890.175 53.4635 856.215 4.4215L854.225 4.31653L852.915 4.18051Z"></path></svg></a>
    <p class="copy">© 2026 SCOA, the Supply Chain & Operations Association at UBC Sauder.</p>
    <a class="btt" href="#top"><span class="tx">Back to top</span><span class="ub"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></a>
    <span class="lane" aria-hidden="true"></span>
    <span class="curb" aria-hidden="true"></span>
    <span class="tw" aria-hidden="true"><svg class="truck ${__S(__v.f_truckCls)}" width="100" height="50" viewBox="0 0 100 50" aria-hidden="true">
<rect x="2" y="4" width="60" height="32" rx="3" fill="#fffdf1"></rect>
<path d="M22 8v24M42 8v24" stroke="rgba(23,67,54,.3)" stroke-width="1.5"></path>
<path d="M65 12h17l12 13v11H65Z" fill="#fffdf1"></path>
<path d="M69 16h11l7.5 8H69Z" fill="#174336"></path>
<rect x="2" y="36" width="94" height="4" rx="1" fill="#fffdf1"></rect>
<rect x="92" y="28" width="4" height="4" rx="1" fill="#feea00" class="hl"></rect>
<g class="wl"><g class="wl2"><circle cx="20" cy="42" r="6.5" fill="#174336" stroke="#fffdf1" stroke-width="2.5"></circle><path d="M20 37.5v9M15.5 42h9" stroke="#fffdf1" stroke-width="1.4"></path></g></g>
<g class="wl"><g class="wl2"><circle cx="78" cy="42" r="6.5" fill="#174336" stroke="#fffdf1" stroke-width="2.5"></circle><path d="M78 37.5v9M73.5 42h9" stroke="#fffdf1" stroke-width="1.4"></path></g></g>
</svg></span>
  </div>
</footer>
</div>
</div>`;
}

__render(__h(Component, {}), document.getElementById('root'));
