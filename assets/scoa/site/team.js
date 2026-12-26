// SCOA website: team page. Generated from the design canvas.
// The page logic (class Component) is the same code the design uses; view() is the page's markup.
import { h as __h, render as __render, Component as __PreactComponent } from './preact.js';
import __htm from './htm.js';

const __html = __htm.bind(__h);
const __S = (x) => (x == null ? '' : x);

class DCLogic extends __PreactComponent {
  render() { return __view(this.renderVals()); }
}

var TEAMS = [{"id":"int","name":"Internal","blurb":"Set the club’s direction and keep it running, from finances and operations to the exec team itself.","count":5,"countLabel":"5 people","no":"01","cls":"aisle cr","d":300,"members":[{"name":"Ewan Sloan","pos":"President","year":"3rd year","spec":"Operations & Logistics","specLabel":"Specialization","hasSpec":true,"hasExp":true,"photo":"images/team/ewan-sloan.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"Contracts Analyst Intern","org":"MDA Space","when":""},"linkedin":"https://www.linkedin.com/in/ewansloan/","lead":true,"ph":"ph t1","d":200},{"name":"Biranavi Vimal","pos":"VP Internal","year":"2nd year","spec":"Undeclared","specLabel":"Specialization","hasSpec":true,"hasExp":false,"photo":"images/team/biranavi-vimal.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"","org":"","when":""},"linkedin":"https://www.linkedin.com/in/vbiranavi/","lead":true,"ph":"ph t2","d":310},{"name":"Gabriela Susanto","pos":"VP Operations","year":"4th year","spec":"Global Supply Chain & Logistics Management","specLabel":"Specialization","hasSpec":true,"hasExp":true,"photo":"images/team/gabriela-susanto.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"Supply Control Intern","org":"Western Forest","when":""},"linkedin":"https://www.linkedin.com/in/gabriela-susanto/","lead":true,"ph":"ph t0","d":420},{"name":"Claire Li","pos":"VP Finance","year":"4th year","spec":"Global Supply Chain & Logistics Management","specLabel":"Specialization","hasSpec":true,"hasExp":true,"photo":"images/team/claire-li.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"Trade & Customs Intern","org":"KPMG","when":""},"linkedin":"https://www.linkedin.com/in/claireli-/","lead":true,"ph":"ph t1","d":530},{"name":"Annika Matusch","pos":"AVP Finance","year":"4th year","spec":"Operations & Logistics","specLabel":"Specialization","hasSpec":true,"hasExp":true,"photo":"images/team/annika-matusch.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"Product Supply Intern","org":"P&G","when":""},"linkedin":"https://www.linkedin.com/in/annika-matusch/","lead":false,"ph":"ph t2","d":640}]},{"id":"events","name":"Events","blurb":"Plan every event and handle the logistics that make it run smoothly on the day.","count":5,"countLabel":"5 people","no":"02","cls":"aisle gr","d":370,"members":[{"name":"Anna Bentham","pos":"VP Events","year":"3rd year","spec":"General Business Management","specLabel":"Specialization","hasSpec":true,"hasExp":false,"photo":"images/team/anna-bentham.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"","org":"","when":""},"linkedin":"https://www.linkedin.com/in/anna-bentham-a3229a326/","lead":true,"ph":"ph t0","d":200},{"name":"Ella Lim","pos":"Logistics Coordinator","year":"2nd year","spec":"Undeclared","specLabel":"Specialization","hasSpec":true,"hasExp":false,"photo":"images/team/ella-lim.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"","org":"","when":""},"linkedin":"https://www.linkedin.com/in/ellalime/","lead":false,"ph":"ph t1","d":310},{"name":"Katherine Chen","pos":"Logistics Coordinator","year":"3rd year","spec":"Global Supply Chain & Logistics Management","specLabel":"Specialization","hasSpec":true,"hasExp":true,"photo":"images/team/katherine-chen.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"Purchasing Agent Co-op","org":"Kardium","when":""},"linkedin":"https://www.linkedin.com/in/katherinechen826/","lead":false,"ph":"ph t2","d":420},{"name":"Laura Lunardi","pos":"Logistics Coordinator","year":"3rd year","spec":"Operations & Logistics","specLabel":"Specialization","hasSpec":true,"hasExp":true,"photo":"images/team/laura-lunardi.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"Procurement & Process Analyst Intern","org":"Ledcor","when":""},"linkedin":"https://www.linkedin.com/in/laurapezzilunardi/","lead":false,"ph":"ph t0","d":530},{"name":"Sheila Nguyen","pos":"Logistics Coordinator","year":"3rd year","spec":"Global Supply Chain & Logistics Management","specLabel":"Specialization","hasSpec":true,"hasExp":false,"photo":"images/team/sheila-nguyen.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"","org":"","when":""},"linkedin":"https://www.linkedin.com/in/nguyensheila/","lead":false,"ph":"ph t1","d":640}]},{"id":"mkt","name":"Marketing","blurb":"From brand and socials to industry news and data, this team shapes how members see SCOA.","count":8,"countLabel":"8 people","no":"03","cls":"aisle cr","d":440,"members":[{"name":"Evangeline Mandic","pos":"VP Marketing","year":"4th year","spec":"Operations & Logistics","specLabel":"Specialization","hasSpec":true,"hasExp":false,"photo":"images/team/evangeline-mandic.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"","org":"","when":""},"linkedin":"https://www.linkedin.com/in/evangeline-mandic/","lead":true,"ph":"ph t2","d":200},{"name":"Madalyn Gillis","pos":"Brand Manager","year":"4th year","spec":"Operations & Logistics","specLabel":"Specialization","hasSpec":true,"hasExp":true,"photo":"images/team/madalyn-gillis.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"Procurement Co-op","org":"Multimatic","when":""},"linkedin":"https://www.linkedin.com/in/madalyn-gillis/","lead":false,"ph":"ph t0","d":310},{"name":"Justin Pilson","pos":"Data Analytics Manager","year":"5th year","spec":"BTM + Data Science","specLabel":"Specialization","hasSpec":true,"hasExp":true,"photo":"images/team/justin-pilson.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"Incoming Project Management Intern","org":"Aritzia","when":""},"linkedin":"https://www.linkedin.com/in/justin-pilson/","lead":false,"ph":"ph t1","d":420},{"name":"Luke Winger","pos":"Industry News Director","year":"3rd year","spec":"Global Supply Chain & Logistics Management","specLabel":"Specialization","hasSpec":true,"hasExp":false,"photo":"images/team/luke-winger.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"","org":"","when":""},"linkedin":"https://www.linkedin.com/in/lukewinger/","lead":false,"ph":"ph t2","d":530},{"name":"Peter Boudjok","pos":"Industry News Director","year":"3rd year","spec":"Operations & Logistics","specLabel":"Specialization","hasSpec":true,"hasExp":false,"photo":"images/team/peter-boudjok.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"","org":"","when":""},"linkedin":"https://www.linkedin.com/in/peter-boudjok/","lead":false,"ph":"ph t0","d":640},{"name":"Kayla Shafai","pos":"Social Media Director","year":"2nd year","spec":"Undeclared","specLabel":"Specialization","hasSpec":true,"hasExp":false,"photo":"images/team/kayla-shafai.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"","org":"","when":""},"linkedin":"https://www.linkedin.com/in/kayla-shafai-8116a2332/","lead":false,"ph":"ph t1","d":750},{"name":"Simeon Dee","pos":"Social Media Director","year":"1st year","spec":"Undeclared","specLabel":"Specialization","hasSpec":true,"hasExp":false,"photo":"images/team/simeon-dee.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"","org":"","when":""},"linkedin":"https://www.linkedin.com/in/simeon-d-5a39a6242/","lead":false,"ph":"ph t2","d":860},{"name":"Alexia Hutchinson","pos":"Social Media and Design Coordinator","year":"3rd year","spec":"Bioeconomy & Technology","specLabel":"Major","hasSpec":true,"hasExp":false,"photo":"images/team/alexia-hutchinson.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"","org":"","when":""},"linkedin":"https://www.linkedin.com/in/alexiahutchinson/","lead":false,"ph":"ph t0","d":970}]},{"id":"cr","name":"Corporate Relations","blurb":"Bring industry to campus, from speakers and delegates to sponsors and mentors.","count":5,"countLabel":"5 people","no":"04","cls":"aisle gr","d":510,"members":[{"name":"Jinny Lim","pos":"VP CR Delegates","year":"5th year","spec":"Marketing + Operations & Logistics","specLabel":"Specialization","hasSpec":true,"hasExp":true,"photo":"images/team/jinny-lim.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"Operations Intern","org":"DHL","when":""},"linkedin":"https://www.linkedin.com/in/jinny-jieun-lim/","lead":true,"ph":"ph t1","d":200},{"name":"Vanessa Tan","pos":"VP CR Sponsorships","year":"3rd year","spec":"Operations & Logistics","specLabel":"Specialization","hasSpec":true,"hasExp":true,"photo":"images/team/vanessa-tan.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"Supply Chain Intern","org":"PepsiCo","when":""},"linkedin":"https://www.linkedin.com/in/vtan0902/","lead":true,"ph":"ph t2","d":310},{"name":"Sanjanaa Molaka","pos":"Mentorship Director","year":"3rd year","spec":"","specLabel":"Specialization","hasSpec":false,"hasExp":true,"photo":"images/team/sanjanaa-molaka.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"Operations Intern","org":"Niraam","when":""},"linkedin":"https://www.linkedin.com/in/sanjanaamolaka/","lead":false,"ph":"ph t0","d":420},{"name":"Raquel Egdes","pos":"CR Coordinator","year":"3rd year","spec":"Finance","specLabel":"Specialization","hasSpec":true,"hasExp":false,"photo":"images/team/raquel-egdes.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"","org":"","when":""},"linkedin":"https://www.linkedin.com/in/raquel-egdes/","lead":false,"ph":"ph t1","d":530},{"name":"Shay Monga","pos":"CR Coordinator","year":"3rd year","spec":"Marketing","specLabel":"Specialization","hasSpec":true,"hasExp":false,"photo":"images/team/shay-monga.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"","org":"","when":""},"linkedin":"https://www.linkedin.com/in/shaymonga/","lead":false,"ph":"ph t2","d":640}]},{"id":"cases","name":"Cases","blurb":"Write and run SCOA’s case competitions and help members prep for others.","count":3,"countLabel":"3 people","no":"05","cls":"aisle cr","d":580,"members":[{"name":"Brendan Trainor","pos":"VP Cases","year":"3rd year","spec":"","specLabel":"Specialization","hasSpec":false,"hasExp":false,"photo":"images/team/brendan-trainor.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"","org":"","when":""},"linkedin":"https://www.linkedin.com/in/brendanowentrainor/","lead":true,"ph":"ph t0","d":200},{"name":"Oscar Leung","pos":"VP Cases","year":"3rd year","spec":"Undeclared","specLabel":"Specialization","hasSpec":true,"hasExp":false,"photo":"images/team/oscar-leung.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"","org":"","when":""},"linkedin":"https://www.linkedin.com/in/oscarckleung/","lead":true,"ph":"ph t1","d":310},{"name":"Santiago Lopez","pos":"Director, Cases","year":"3rd year","spec":"Finance","specLabel":"Specialization","hasSpec":true,"hasExp":true,"photo":"images/team/santiago-lopez.jpg","hasPhoto":true,"noPhoto":false,"x":{"role":"Air Service Development Intern","org":"YVR","when":""},"linkedin":"https://www.linkedin.com/in/santiago-lopezg/","lead":false,"ph":"ph t2","d":420}]}];

class PageLogic extends DCLogic {
  renderVals() { return { teams: TEAMS }; }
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
<div class="cp ta">
  <header class="nav">
    <a class="brand" href="home.html" aria-label="SCOA home"><svg class="mark" viewBox="0 0 1310 1112" aria-hidden="true"><path class="peak" fill="#FEFDF0" d="M852.915 4.18051L854.225 4.31653C857.905 15.0325 864.745 29.8635 869.375 40.5835L1269.09 964.927C1282.35 995.568 1297.09 1028.12 1309.48 1058.98C1298.69 1059.66 1280.59 1062.89 1269.44 1064.51C1245.15 1068.08 1220.8 1071.41 1196.44 1074.5C1119.58 1084.28 1042.52 1092.33 965.295 1098.65C643.085 1124.06 318.979 1110.54 0 1058.39C9.091 1035.09 19.606 999.318 27.722 974.557L81.692 810.167C98.481 813.737 115.302 817.147 132.153 820.407C148.116 779.197 163.297 734.057 178.559 692.157C194.004 695.757 226.438 707.288 242.114 712.488C255.147 674.678 269.719 636.767 282.973 598.877C381.576 641.627 481.848 687.957 580.154 732.027L1309.97 1059.07C1280.08 1033.66 1240.53 1004.68 1209.18 980.397L1019.83 833.647C999.585 741.017 981.465 643.557 962.725 550.404L852.915 4.18051ZM1169.33 1030.46C1174.39 1031.61 1199.11 1037.06 1203.11 1036.52C1196.03 1032.93 1183.84 1029.73 1175.82 1027.06L1125.15 1010.37L211.813 713.897C204.395 711.487 191.819 707.838 185.046 705.057C172.255 743.477 156.71 784.237 142.872 822.637L1078.31 1012.11L1140.74 1024.86C1145.73 1025.88 1165.09 1030.18 1169.33 1030.46Z"></path><path class="flag" fill="#FEEA00" d="M852.915 4.18051L852.835 0.017511C856.995 -0.589489 886.315 14.7655 892.955 17.8855L993.885 65.4145C1076.21 104.236 1161.27 143.153 1242.98 182.853C1177.99 175.134 1111.26 170.756 1046.09 163.746C1020.3 160.972 988.295 159.412 963.185 155.522C928.075 107.714 890.175 53.4635 856.215 4.4215L854.225 4.31653L852.915 4.18051Z"></path></svg></a>
    <nav class="links" aria-label="Main"><a class="lk" href="events.html"><span class="roll"><span class="r1">Events</span><span class="r2" aria-hidden="true">Events</span></span></a><a class="lk cur" href="team.html" aria-current="page"><span class="roll"><span class="r1">Team</span><span class="r2" aria-hidden="true">Team</span></span></a><a class="lk" href="careers.html"><span class="roll"><span class="r1">Careers</span><span class="r2" aria-hidden="true">Careers</span></span></a></nav>
    <a class="join" href="https://www.showpass.com/m/ubc-scoa-membership-20262027/" target="_blank" rel="noopener"><span>Join SCOA</span><span class="dot"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></a>
  </header>
  <section class="top" aria-label="Team">
    <div>
      <h1 class="h"><span class="w" style="animation-delay: 100ms">Meet</span> <span class="w" style="animation-delay: 160ms">the</span> <em class="w" style="animation-delay: 240ms">crew</em><span class="w yd" style="animation-delay: 320ms">.</span></h1>
      <p class="lede">Every team keeps one part of SCOA running. Walk the aisles to meet the people behind our events, partnerships, content and more.</p>
    </div>
    <div class="stat"><div><b>26</b><span>Execs</span></div><div><b>5</b><span>Teams</span></div></div>
  </section>
  ${(__v.teams || []).map((t, $index) => __html`
    <section class=${t?.cls} id="aisle-${__S(t?.id)}" aria-label=${t?.name}>
      <div class="ah">
        <div class="plate"><span class="pn"><span><span>Aisle</span><b>${t?.no}</b></span></span><h2>${t?.name}</h2></div>
        <p>${t?.blurb}</p>
      </div>
      <div class="shelf">
        ${(t?.members || []).map((m, $index) => __html`
          <article class="lab" style="animation-delay: ${__S(m?.d)}ms">
            <div class=${m?.ph}>${m?.hasPhoto ? __html`<img class="pic" src=${m?.photo} alt=${m?.name} loading="lazy" />` : null}${m?.noPhoto ? __html`<svg class="sil" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="40" r="17"></circle><path d="M16 100V86c0-13 10-22 24-23h20c14 1 24 10 24 23v14Z"></path></svg>` : null}</div>
            <div class="bd">
              <h3>${m?.name}</h3>
              <p class="pos">${m?.pos}</p>
              <dl class="facts"><dt>Year</dt><dd>${m?.year}</dd>${m?.hasSpec ? __html`<dt>${m?.specLabel}</dt><dd>${m?.spec}</dd>` : null}</dl>
              ${m?.hasExp ? __html`<p class="exh">Work experience</p><p class="ex"><b>${m?.x?.role}</b><span>${m?.x?.org}</span></p>` : null}
              <div class="ft"><a class="li" href=${m?.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn profile"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11ZM9.5 9.75h3.8v1.6h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.62 4.8 6.04v5.42h-4v-4.8c0-1.15-.02-2.62-1.6-2.62-1.6 0-1.85 1.25-1.85 2.54v4.88h-4v-11Z"></path></svg><span class="tx">LinkedIn</span></a><span class="bars" aria-hidden="true"><i style="width: 2px"></i><i style="width: 1px"></i><i style="width: 3px"></i><i style="width: 1px"></i><i style="width: 1px"></i><i style="width: 2px"></i><i style="width: 1px"></i><i style="width: 3px"></i><i style="width: 2px"></i><i style="width: 1px"></i><i style="width: 1px"></i><i style="width: 2px"></i><i style="width: 3px"></i><i style="width: 1px"></i><i style="width: 2px"></i><i style="width: 1px"></i><i style="width: 1px"></i><i style="width: 3px"></i><i style="width: 1px"></i><i style="width: 2px"></i><i style="width: 2px"></i><i style="width: 1px"></i><i style="width: 3px"></i><i style="width: 1px"></i><i style="width: 1px"></i><i style="width: 2px"></i></span></div>
            </div>
          </article>
        `)}
      </div>
    </section>
  `)}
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
