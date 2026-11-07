// Extra slide layouts, stick-figure scenes, icons and flags (used by Videos 2+).
// Loaded before deck.js, which calls each function in window.DECK_EXT with its building blocks.
(window.DECK_EXT = window.DECK_EXT || []).push(function (K) {
  "use strict";
  var R = K.R, FIGS = K.FIGS, HEROS = K.HEROS, esc = K.esc, md = K.md, figure = K.figure, label = K.label;

  var ACC = { teal: "var(--teal)", amber: "var(--amber)", coral: "var(--coral)", cream: "var(--cream)" };
  function acc(n) { return ACC[n] || ACC.amber; }
  function dl(s) { return "transition-delay:" + s + "s;"; }

  // ---------- line icons (64×64, stroke = currentColor) ----------
  var IC = {
    store: '<path d="M8 26 L14 10 H50 L56 26"/><path d="M8 26 Q14 34 20 26 Q26 34 32 26 Q38 34 44 26 Q50 34 56 26"/><path d="M12 30 V56 H52 V30"/><path d="M26 56 V42 H38 V56"/>',
    past: '<path d="M14 32 A18 18 0 1 0 20 18"/><path d="M12 9 V20 H23"/><path d="M32 22 V33 L40 38"/>',
    future: '<path d="M8 52 L24 36 L34 44 L54 18"/><path d="M42 18 H54 V30"/>',
    data: '<ellipse cx="32" cy="14" rx="20" ry="7"/><path d="M12 14 V50 A20 7 0 0 0 52 50 V14"/><path d="M12 32 A20 7 0 0 0 52 32"/>',
    brief: '<rect x="8" y="20" width="48" height="34" rx="5"/><path d="M24 20 V14 H40 V20"/><path d="M8 34 H56"/>',
    rocket: '<path d="M32 6 C44 14 46 30 40 44 H24 C18 30 20 14 32 6 Z"/><circle cx="32" cy="24" r="5"/><path d="M24 44 L16 54 M40 44 L48 54 M32 46 V58"/>',
    monitor: '<rect x="6" y="10" width="52" height="34" rx="4"/><path d="M12 30 H22 L26 20 L32 38 L36 28 H52"/><path d="M24 54 H40 M32 44 V54"/>',
    forecast: '<rect x="8" y="12" width="48" height="42" rx="5"/><path d="M8 24 H56 M20 7 V16 M44 7 V16"/><path d="M16 46 L26 38 L34 42 L48 30"/>',
    anomaly: '<path d="M6 42 H18 L22 36 L26 42 H30 L36 12 L42 42 H58"/><circle cx="36" cy="10" r="4"/>',
    alert: '<path d="M18 44 V28 A14 14 0 0 1 46 28 V44 L50 50 H14 Z"/><path d="M27 54 A5 5 0 0 0 37 54"/>',
    causal: '<circle cx="14" cy="32" r="7"/><circle cx="50" cy="16" r="7"/><circle cx="50" cy="48" r="7"/><path d="M21 29 L42 19 M21 35 L42 45"/>',
    ml: '<circle cx="12" cy="20" r="5"/><circle cx="12" cy="44" r="5"/><circle cx="32" cy="14" r="5"/><circle cx="32" cy="32" r="5"/><circle cx="32" cy="50" r="5"/><circle cx="52" cy="32" r="5"/><path d="M17 20 L27 14 M17 20 L27 32 M17 44 L27 32 M17 44 L27 50 M37 14 L47 32 M37 32 L47 32 M37 50 L47 32"/>',
    ab: '<rect x="6" y="12" width="22" height="40" rx="4"/><rect x="36" y="12" width="22" height="40" rx="4"/><path d="M12 40 L17 24 L22 40 M14 34 H20"/><path d="M42 24 H48 A4 4 0 0 1 48 32 H42 V24 M42 32 H49 A4 4 0 0 1 49 40 H42 V32"/>',
    person: '<circle cx="32" cy="18" r="10"/><path d="M12 56 C12 36 52 36 52 56"/><path d="M8 8 L56 56"/>',
    clock: '<circle cx="32" cy="35" r="21"/><path d="M32 23 V35 L41 41"/><path d="M25 7 H39 M32 7 V14"/>',
    rules: '<path d="M10 16 H54 M10 32 H40 M10 48 H30"/><path d="M44 40 L54 50 M54 40 L44 50"/>'
  };
  function ico(name, size) {
    if (!IC[name]) return "";
    size = size || 64;
    return '<svg class="ico" viewBox="0 0 64 64" width="' + size + '" height="' + size + '" aria-hidden="true">' + IC[name] + "</svg>";
  }

  // ---------- small flags for tables ([us] [ca] [uk] [de] [fr] at the start of a cell) ----------
  function usFlag() {
    var s = '<svg class="fsm" viewBox="0 0 76 40" width="61" height="32"><rect width="76" height="40" fill="#fff"/>';
    for (var i = 0; i < 13; i += 2) s += '<rect y="' + (i * 40 / 13) + '" width="76" height="' + (40 / 13) + '" fill="#B22234"/>';
    s += '<rect width="30.4" height="21.5" fill="#3C3B6E"/>';
    for (var r = 0; r < 4; r++) for (var c = 0; c < 5; c++) s += '<circle cx="' + (4 + c * 5.6) + '" cy="' + (3.5 + r * 4.8) + '" r="1" fill="#fff"/>';
    return s + "</svg>";
  }
  var SMALLFLAGS = {
    us: usFlag(),
    ca: '<svg class="fsm" viewBox="0 0 9600 4800" width="64" height="32"><rect width="9600" height="4800" fill="#D52B1E"/><rect x="2400" width="4800" height="4800" fill="#fff"/><path fill="#D52B1E" d="m4890 4430-45-863a95 95 0 0 1 111-98l859 151-116-320a65 65 0 0 1 20-73l941-762-212-99a65 65 0 0 1-34-79l186-572-542 115a65 65 0 0 1-73-38l-105-247-423 454a65 65 0 0 1-111-57l204-1052-327 189a65 65 0 0 1-91-27l-332-652-332 652a65 65 0 0 1-91 27l-327-189 204 1052a65 65 0 0 1-111 57l-423-454-105 247a65 65 0 0 1-73 38l-542-115 186 572a65 65 0 0 1-34 79l-212 99 941 762a65 65 0 0 1 20 73l-116 320 859-151a95 95 0 0 1 111 98l-45 863z"/></svg>',
    uk: '<svg class="fsm" viewBox="0 0 60 30" width="64" height="32"><clipPath id="ukc"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#ukc)" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></svg>',
    de: '<svg class="fsm" viewBox="0 0 5 3" width="53" height="32"><rect width="5" height="1" fill="#000"/><rect y="1" width="5" height="1" fill="#DD0000"/><rect y="2" width="5" height="1" fill="#FFCE00"/></svg>',
    fr: '<svg class="fsm" viewBox="0 0 3 2" width="48" height="32"><rect width="1" height="2" fill="#002395"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ED2939"/></svg>'
  };
  function cell(c) {
    var m = /^\[(\w\w)\]\s*/.exec(String(c));
    if (m && SMALLFLAGS[m[1]]) return '<span class="fcell">' + SMALLFLAGS[m[1]] + "<span>" + md(String(c).slice(m[0].length)) + "</span></span>";
    return md(c);
  }

  // ---------- more stick-figure scenes (viewBox 0 -20 320 240, ground at y=205) ----------
  var G = '<line class="gr" x1="20" y1="205" x2="300" y2="205"/>';
  function man(x, headY, o) { // simple standing figure; o.arms = custom arm path
    o = o || {};
    var hy = headY, by = hy + 16, hip = hy + 76;
    return '<circle class="st" cx="' + x + '" cy="' + hy + '" r="15"/><line class="st" x1="' + x + '" y1="' + by + '" x2="' + x + '" y2="' + hip + '"/>' +
      '<path class="st" d="M' + (x - 20) + " 205 L" + x + " " + hip + " L" + (x + 20) + ' 205"/>' + (o.arms || "");
  }
  function mini(x, y, s) { // small figure for crowds
    return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><circle class="st" cx="0" cy="-60" r="12"/><path class="st" d="M0 -48 V-14 M-14 20 L0 -14 L14 20 M-16 -36 L0 -44 L16 -36"/></g>';
  }
  FIGS.analyst = G +
    '<path class="st thin" d="M30 190 V70 M30 190 H150"/>' +
    '<rect class="tlf" x="44" y="140" width="20" height="50" rx="2"/><rect class="tlf" x="74" y="110" width="20" height="80" rx="2"/>' +
    '<rect class="tlf" x="104" y="124" width="20" height="66" rx="2"/><rect class="ambf" x="134" y="150" width="14" height="40" rx="2"/>' +
    '<g class="a-rewind"><path class="st thin amb" d="M126 40 A34 34 0 1 0 70 52"/><path class="st thin amb" d="M62 38 L70 54 L84 46"/></g>' +
    man(236, 72, { arms: '<path class="st" d="M236 104 L254 136"/><path class="st a-pointL" d="M236 104 L204 96 L176 100"/>' });
  FIGS.forecaster = G +
    '<path class="st thin tl" d="M150 160 L180 140 L205 150 L230 120"/>' +
    '<path class="st thin amb a-flowdash" d="M230 120 L255 100 L280 84 L305 56" style="stroke-dasharray:6 9"/>' +
    '<circle class="ambf a-pulse" cx="305" cy="56" r="7"/>' +
    man(90, 82, { arms: '<path class="st" d="M90 112 L112 98 L126 84"/><path class="st" d="M90 112 L108 120 L132 92"/>' }) +
    '<g class="a-bob"><line class="st amb" x1="104" y1="92" x2="172" y2="52" style="stroke-width:11"/><circle class="st amb" cx="176" cy="50" r="9"/></g>';
  FIGS.plumber = G +
    '<path class="pipe" d="M100 62 H170 V112 H236"/>' +
    '<rect class="st thin" x="160" y="54" width="20" height="16" rx="3"/><rect class="st thin" x="160" y="104" width="20" height="16" rx="3"/>' +
    '<circle class="ambf" r="6"><animateMotion dur="2.4s" repeatCount="indefinite" path="M100 62 H170 V112 H236"/></circle>' +
    '<circle class="ambf" r="6"><animateMotion dur="2.4s" begin="-0.8s" repeatCount="indefinite" path="M100 62 H170 V112 H236"/></circle>' +
    '<circle class="ambf" r="6"><animateMotion dur="2.4s" begin="-1.6s" repeatCount="indefinite" path="M100 62 H170 V112 H236"/></circle>' +
    '<rect class="ambf" x="236" y="150" width="70" height="44" style="opacity:.35"/>' +
    '<ellipse class="st thin" cx="271" cy="104" rx="35" ry="10"/><path class="st thin" d="M236 104 V194 A35 10 0 0 0 306 194 V104"/>' +
    man(56, 80, { arms: '<path class="st" d="M56 110 L40 140"/><g class="a-wrench"><path class="st" d="M56 110 L78 92 L94 72"/><path class="st thin amb" d="M90 78 L104 62 M100 58 L110 66"/></g>' });
  FIGS.abtest = G +
    '<text x="80" y="6" text-anchor="middle" style="font-size:26px;fill:var(--amber)">A</text><text x="240" y="6" text-anchor="middle" style="font-size:26px;fill:var(--amber)">B</text>' +
    '<rect class="st thin" x="20" y="18" width="120" height="120" rx="8"/><line class="st thin" x1="20" y1="40" x2="140" y2="40"/>' +
    '<rect class="cf" x="40" y="56" width="80" height="12" rx="3" style="opacity:.4"/><rect class="cf" x="40" y="76" width="56" height="10" rx="3" style="opacity:.25"/><rect class="st thin" x="40" y="104" width="80" height="22" rx="6"/>' +
    '<rect class="st thin" x="180" y="18" width="120" height="120" rx="8"/><line class="st thin" x1="180" y1="40" x2="300" y2="40"/>' +
    '<rect class="cf" x="200" y="56" width="80" height="12" rx="3" style="opacity:.4"/><rect class="tlf" x="200" y="96" width="80" height="30" rx="8"/>' +
    '<text x="80" y="172" text-anchor="middle" style="font-size:20px">50%</text><text x="240" y="172" text-anchor="middle" style="font-size:20px">50%</text>' +
    '<circle class="cf" r="6"><animateMotion dur="2s" repeatCount="indefinite" path="M160 205 Q160 150 80 140"/></circle>' +
    '<circle class="cf" r="6"><animateMotion dur="2s" begin="-1s" repeatCount="indefinite" path="M160 205 Q160 150 240 140"/></circle>' +
    '<g class="a-flip"><circle class="ambf" cx="160" cy="78" r="18"/><text x="160" y="86" text-anchor="middle" style="font-size:22px;fill:#10262B">?</text></g>';
  FIGS.asker = G +
    man(80, 80, { arms: '<path class="st" d="M80 110 L62 140"/><path class="st" d="M80 110 L104 92 L116 66"/>' }) +
    '<g class="a-popq"><rect class="st thin" x="140" y="10" width="60" height="44" rx="12"/><text x="170" y="42" text-anchor="middle" style="font-size:26px;fill:var(--amber)">?</text></g>' +
    '<g class="a-popq q2"><rect class="st thin" x="222" y="54" width="60" height="44" rx="12"/><text x="252" y="86" text-anchor="middle" style="font-size:26px;fill:var(--amber)">?</text></g>' +
    '<g class="a-popq q3"><rect class="st thin" x="150" y="104" width="60" height="44" rx="12"/><text x="180" y="136" text-anchor="middle" style="font-size:26px;fill:var(--amber)">?</text></g>';
  FIGS.vp = G +
    man(150, 70, { arms: '<path class="st" d="M150 102 L128 132"/><path class="st a-point" d="M150 102 L178 90 L200 70"/>' }) +
    '<path class="ambf" d="M146 88 L154 88 L157 112 L150 120 L143 112 Z"/>';
  FIGS.solo = G + man(160, 96, { arms: '<path class="st" d="M160 128 L132 108 L120 84 M160 128 L188 108 L200 84"/>' }) +
    '<g><circle class="st thin tl" r="16"/><text text-anchor="middle" y="6" style="font-size:16px">A</text><animateMotion dur="2.4s" repeatCount="indefinite" path="M120 70 Q160 -30 200 70 Q160 30 120 70"/></g>' +
    '<g><circle class="st thin amb" r="16"/><text text-anchor="middle" y="6" style="font-size:16px">S</text><animateMotion dur="2.4s" begin="-0.8s" repeatCount="indefinite" path="M120 70 Q160 -30 200 70 Q160 30 120 70"/></g>' +
    '<g><circle class="st thin" r="16" style="stroke:var(--coral)"/><text text-anchor="middle" y="6" style="font-size:16px">E</text><animateMotion dur="2.4s" begin="-1.6s" repeatCount="indefinite" path="M120 70 Q160 -30 200 70 Q160 30 120 70"/></g>';
  FIGS.teams = G +
    '<g class="a-bob">' + mini(30, 160, .9) + mini(60, 160, .9) + mini(90, 160, .9) + "</g>" +
    '<g class="a-bob d2">' + mini(130, 160, .9) + mini(160, 160, .9) + mini(190, 160, .9) + "</g>" +
    '<g class="a-bob d3">' + mini(230, 160, .9) + mini(260, 160, .9) + mini(290, 160, .9) + "</g>" +
    '<text x="60" y="198" text-anchor="middle" style="font-size:15px;fill:var(--teal)">Analysts</text>' +
    '<text x="160" y="198" text-anchor="middle" style="font-size:15px;fill:var(--amber)">Scientists</text>' +
    '<text x="260" y="198" text-anchor="middle" style="font-size:15px;fill:var(--coral)">Engineers</text>';

  // ---------- hero scenes for title and close slides ----------
  HEROS.crossroads = { vb: "0 0 330 420", top: 250, h: 420, svg: function (d) {
    var L = d.heroLabels || ["Analyst", "Scientist", "Engineer"];
    return '<line class="gr" x1="10" y1="380" x2="320" y2="380"/><line class="st thin" x1="230" y1="80" x2="230" y2="380"/>' +
      '<path class="st thin tl" d="M226 96 H118 L104 113 L118 130 H226"/><text x="168" y="120" text-anchor="middle" style="font-size:17px">' + esc(L[0]) + "</text>" +
      '<path class="st thin amb" d="M234 150 H312 L326 167 L312 184 H234"/><text x="278" y="174" text-anchor="middle" style="font-size:17px">' + esc(L[1]) + "</text>" +
      '<path class="st thin" style="stroke:var(--coral)" d="M226 204 H124 L110 221 L124 238 H226"/><text x="172" y="228" text-anchor="middle" style="font-size:17px">' + esc(L[2]) + "</text>" +
      '<g class="a-look"><circle class="st" cx="100" cy="262" r="16"/></g><line class="st" x1="100" y1="278" x2="100" y2="330"/>' +
      '<path class="st" d="M80 380 L100 330 L120 380"/><path class="st" d="M100 292 L82 318"/><path class="st a-point" d="M100 292 L124 278 L140 258"/>' +
      '<text class="a-q" x="66" y="226" style="font-size:30px">?</text><text class="a-q a-q2" x="118" y="214" style="font-size:24px">?</text>';
  } };
  HEROS.trio = { vb: "0 0 330 400", top: 300, h: 400, svg: function (d) {
    var L = d.heroLabels || ["Predict", "Test", "Why"];
    function f(x, extra, cls) {
      return '<g class="a-bob ' + (cls || "") + '"><circle class="st" cx="' + x + '" cy="232" r="13"/><line class="st" x1="' + x + '" y1="245" x2="' + x + '" y2="300"/>' +
        '<path class="st" d="M' + (x - 16) + " 356 L" + x + " 300 L" + (x + 16) + ' 356"/>' + extra + "</g>";
    }
    return '<line class="gr" x1="10" y1="358" x2="320" y2="358"/>' +
      f(55, '<path class="st" d="M55 262 L70 250 L80 238"/><line class="st amb" x1="66" y1="246" x2="112" y2="214" style="stroke-width:9"/><path class="st" d="M55 262 L40 286"/>') +
      f(165, '<path class="st" d="M165 262 L182 252 M165 262 L148 252"/><rect class="st thin amb" x="140" y="196" width="50" height="34" rx="5"/><text x="165" y="219" text-anchor="middle" style="font-size:16px;fill:var(--amber)">A | B</text>', "d2") +
      f(275, '<path class="st" d="M275 262 L292 250 L300 236"/><circle class="st thin" cx="306" cy="222" r="14" style="stroke:var(--coral)"/><path class="st" d="M275 262 L260 286"/>', "d3") +
      '<text x="55" y="390" text-anchor="middle" style="font-size:16px;fill:var(--amber)">' + esc(L[0]) + "</text>" +
      '<text x="165" y="390" text-anchor="middle" style="font-size:16px;fill:var(--amber)">' + esc(L[1]) + "</text>" +
      '<text x="275" y="390" text-anchor="middle" style="font-size:16px;fill:var(--amber)">' + esc(L[2]) + "</text>";
  } };
  HEROS.connector = { vb: "0 0 330 420", top: 250, h: 420, svg:
    '<line class="gr" x1="10" y1="380" x2="320" y2="380"/>' +
    '<path class="st thin amb a-draw" d="M150 90 L232 62 L300 136 L222 196 L140 166 Z"/>' +
    '<circle class="ambf a-pulse" cx="150" cy="90" r="9"/><circle class="tlf" cx="232" cy="62" r="9"/><circle class="ambf a-pulse d2" cx="300" cy="136" r="9"/>' +
    '<circle class="tlf" cx="222" cy="196" r="9"/><circle class="ambf a-pulse d3" cx="140" cy="166" r="9"/>' +
    '<circle class="st" cx="70" cy="262" r="16"/><line class="st" x1="70" y1="278" x2="70" y2="330"/><path class="st" d="M50 380 L70 330 L90 380"/>' +
    '<path class="st" d="M70 292 L52 318"/><path class="st a-point" d="M70 292 L98 260 L124 184"/>' };

  // ---------- shared pieces ----------
  function head(d) {
    var h = "";
    if (d.kicker) h += '<div class="kicker" data-step="0">' + md(d.kicker) + "</div>";
    if (d.title) h += '<h2 class="title-sm' + (d.titleSize ? " " + d.titleSize : "") + '" data-step="0">' + (d.icon ? '<span class="hicon">' + ico(d.icon, 84) + "</span>" : "") + "<span>" + md(d.title) + "</span></h2>";
    if (d.sub) h += '<p class="subline" data-step="0" style="' + dl(.3) + '">' + md(d.sub) + "</p>";
    return h;
  }
  function foot(d, delayS) {
    if (!d.foot) return "";
    var st = d.footStep || 0;
    return '<p class="foot' + (d.footStyle ? " " + d.footStyle : " bar") + '" data-step="' + st + '" style="' + dl(st ? 0 : (delayS == null ? 1 : delayS)) + '">' + md(d.foot) + "</p>";
  }
  function tagsHTML(list, cls) {
    return '<div class="ttags">' + (list || []).map(function (t) { return '<span class="ttag ' + (cls || "") + '">' + md(t) + "</span>"; }).join("") + "</div>";
  }

  // ---------- statement: one big sentence ----------
  R.statement = function (d) {
    return label + '<div class="area"><div class="statement' + (d.size ? " " + d.size : "") + '">' +
      (d.kicker ? '<div class="kicker" data-step="0">' + md(d.kicker) + "</div>" : "") +
      '<div class="stext" data-step="0">' + md(d.text) + "</div>" +
      '<div class="sbar fade" data-step="0"></div>' +
      (d.sub ? '<p class="ssub" data-step="0" style="' + dl(.7) + '">' + md(d.sub) + "</p>" : "") +
      (d.tag ? '<div class="stag" data-step="' + (d.tagStep || 0) + '" style="' + dl(d.tagStep ? .1 : 1) + '">' + md(d.tag) + "</div>" : "") +
      (d.foot ? '<div class="sfoot" data-step="0" style="' + dl(1.3) + '"><span>' + md(d.foot) + "</span>" + tagsHTML(d.footTags) + "</div>" : "") +
      "</div></div>";
  };

  // ---------- cards: a row (or grid) of cards ----------
  R.cards = function (d) {
    var list = d.cards || [], cols = d.cols || list.length;
    var cards = list.map(function (c, i) {
      return '<div class="ccard' + (c.strike ? " x" : "") + (d.small ? " small" : "") + '" style="--acc:' + acc(c.accent || d.accent) + ";" + dl(.3 + i * .15) + '">' +
        (c.icon ? '<div class="cicon">' + ico(c.icon, d.small ? 48 : 60) + "</div>" : "") +
        (c.num ? '<div class="cnum">' + esc(c.num) + "</div>" : "") +
        (c.title ? '<div class="ctitle"><span class="strike2">' + md(c.title) + "</span></div>" : "") +
        (c.text ? '<div class="ctext">' + md(c.text) + "</div>" : "") +
        (c.stamp ? '<div class="cstamp">' + md(c.stamp) + "</div>" : "") + "</div>";
    }).join("");
    return label + '<div class="area">' + head(d) +
      '<div class="cgrid stagger fade" data-step="0" style="grid-template-columns:repeat(' + cols + ',1fr)">' + cards + "</div>" +
      (list.some(function (c) { return c.strike; }) ? '<i data-step="' + (d.strikeStep || 1) + '" style="display:none"></i>' : "") +
      foot(d, .3 + list.length * .15 + .3) + "</div>";
  };

  // ---------- profile: a role, a type, or an option (number, name, question, list, facts, tags, figure) ----------
  R.profile = function (d) {
    var a = acc(d.accent), i = 0, L = "";
    function blk(html) { return '<div class="pf-blk" data-step="0" style="' + dl(.1 + (i++) * .15) + '">' + html + "</div>"; }
    L += blk('<div class="pf-head"><span class="pf-num">' + esc(d.num || "") + '</span><span class="pf-name">' + md(d.name) + "</span></div>");
    if (d.question) L += blk('<div class="pf-q">' + md(d.question) + "</div>");
    if (d.does) L += blk('<p class="pf-does">' + md(d.does) + "</p>");
    if (d.chips) L += blk('<div class="pf-chips" style="grid-template-columns:repeat(' + d.chips.length + ',1fr)">' + d.chips.map(function (c) {
      return '<div class="pf-chip"><b>' + md(c.big) + "</b><span>" + md(c.small) + "</span></div>"; }).join("") + "</div>");
    function tagsBlk() { return d.tags ? blk((d.tagsTitle ? '<div class="pf-lt">' + esc(d.tagsTitle) + "</div>" : "") + tagsHTML(d.tags)) : ""; }
    if (d.tagsFirst) L += tagsBlk();
    if (d.list) L += blk((d.listTitle ? '<div class="pf-lt">' + esc(d.listTitle) + "</div>" : "") + '<ul class="pf-list">' +
      d.list.map(function (t) { return "<li><i>" + esc(d.bullet || "?") + "</i><span>" + md(t) + "</span></li>"; }).join("") + "</ul>");
    if (d.facts) L += blk('<div class="pf-facts">' + d.facts.map(function (f) { return '<div><span class="pf-fl">' + esc(f[0]) + "</span><span>" + md(f[1]) + "</span></div>"; }).join("") + "</div>");
    if (!d.tagsFirst) L += tagsBlk();
    var vis = d.visual ? '<div class="pf-vis fade" data-step="0" style="' + dl(.5) + '">' + figure(d.visual, "strong") + "</div>" : "";
    return label + '<div class="area"><div class="pf' + (vis ? " has-vis" : "") + '" style="--acc:' + a + '"><div class="pf-left">' + L + "</div>" + vis + "</div></div>";
  };

  // ---------- table ----------
  R.table = function (d) {
    var cols = d.cols || [], rows = d.rows || [];
    var cg = d.widths ? "<colgroup>" + d.widths.map(function (w) { return '<col style="width:' + w + '%">'; }).join("") + "</colgroup>" : "";
    var th = "<tr>" + cols.map(function (c) { return "<th>" + md(c) + "</th>"; }).join("") + "</tr>";
    var trs = rows.map(function (r, i) {
      var ra = d.rowAccents && d.rowAccents[i];
      return "<tr" + (ra ? ' class="racc"' : "") + ' style="' + dl(.35 + i * .12) + (ra ? "--acc:" + acc(ra) + ";" : "") + '">' +
        r.map(function (c) { return "<td>" + cell(c) + "</td>"; }).join("") + "</tr>";
    }).join("");
    return label + '<div class="area">' + head(d) +
      '<table class="dtable' + (d.size ? " " + d.size : "") + ' fade" data-step="0">' + cg + "<thead>" + th + "</thead><tbody>" + trs + "</tbody></table>" +
      (d.source ? '<p class="source" data-step="0" style="' + dl(1.2) + '">' + md(d.source) + "</p>" : "") + foot(d, 1.2) + "</div>";
  };

  // ---------- versus: two sides (plain, strike, highlight) ----------
  R.versus = function (d) {
    var click = d.reveal === "click";
    function side(s, k) {
      var st = k === 1 && click ? 1 : 0, sty = s.style || "plain";
      function txt(t, cls) {
        if (!t) return "";
        return '<div class="' + cls + '">' + (sty === "strike" ? '<span class="strike' + (click ? "" : " s0") + '">' + esc(t) + "</span>" : md(t)) + "</div>";
      }
      return '<div class="vs-col vs-' + sty + ' fade" data-step="' + st + '" style="' + dl(st ? .1 : .2 + k * .3) + '">' +
        (s.fig ? figure(s.fig, sty === "strike" ? "weak" : "strong") : "") +
        (s.kicker ? '<div class="vs-k">' + md(s.kicker) + "</div>" : "") + txt(s.head, "vs-h") + txt(s.text, "vs-t") + "</div>";
    }
    return label + '<div class="area">' + head(d) + '<div class="vs">' + side(d.left || {}, 0) +
      '<div class="vs-mid fade" data-step="0" style="' + dl(.5) + '">' + esc(d.mid || "") + "</div>" + side(d.right || {}, 1) + "</div>" + foot(d, 1.1) + "</div>";
  };

  // ---------- match: "Love X?" → role ----------
  R.match = function (d) {
    var rows = (d.rows || []).map(function (r, i) {
      var t = .4 + i * .6;
      return '<div class="mrow" style="' + dl(t) + '"><div class="mq">' + md(r[0]) + '</div><div class="marrow"><i style="' + dl(t + .35) + '"></i></div>' +
        '<div class="mrole" style="color:' + acc(r[2]) + ";" + dl(t + .6) + '">' + md(r[1]) + "</div></div>";
    }).join("");
    return label + '<div class="area">' + head(d) + '<div class="mrows stagger fade" data-step="0">' + rows + "</div>" + foot(d, 2.4) + "</div>";
  };

  // ---------- list: questions or points, optional figure ----------
  R.list = function (d) {
    var items = (d.items || []).map(function (t, i) { return '<li style="' + dl(.4 + i * .22) + '"><i>' + esc(d.bullet || "?") + "</i><span>" + md(t) + "</span></li>"; }).join("");
    var vis = d.visual ? '<div class="lv fade" data-step="0" style="' + dl(.5) + '">' + figure(d.visual, "strong") + "</div>" : "";
    return label + '<div class="area"><div class="lgrid' + (vis ? " has-vis" : "") + '"><div>' + head(d) +
      '<ul class="blist stagger fade" data-step="0">' + items + "</ul>" + foot(d, 1.8) + "</div>" + vis + "</div></div>";
  };

  // ---------- quote: a person and a speech bubble ----------
  R.quote = function (d) {
    var fs = d.footStep == null ? 1 : d.footStep;
    return label + '<div class="area">' + head(d) + '<div class="qwrap"><div class="qfig fade" data-step="0">' + figure(d.fig || "vp", "strong") +
      '<div class="qwho">' + esc(d.who || "") + "</div></div>" +
      '<div class="qbubble" data-step="0" style="' + dl(.4) + '">' + md(d.quote) + "</div></div>" +
      (d.foot ? '<p class="qfoot" data-step="' + fs + '">' + md(d.foot) + "</p>" : "") + "</div>";
  };

  // ---------- timeline ----------
  R.timeline = function (d) {
    var list = d.items || [];
    var items = list.map(function (it, i) {
      return '<div class="tl-item' + (it.muted ? " tl-muted" : "") + '" style="' + dl(.5 + i * .45) + '"><div class="tl-dot"></div>' +
        '<div class="tl-when">' + md(it.when) + '</div><div class="tl-what">' + md(it.what) + "</div>" + (it.note ? '<div class="tl-note">' + md(it.note) + "</div>" : "") + "</div>";
    }).join("");
    return label + '<div class="area">' + head(d) + '<div class="tl fade" data-step="0"><div class="tl-line"></div>' +
      '<div class="tl-items stagger" style="grid-template-columns:repeat(' + list.length + ',1fr)">' + items + "</div></div>" + foot(d, .6 + list.length * .45) + "</div>";
  };

  // ---------- connect: separate boxes that (optionally) line up and connect on click ----------
  R.connect = function (d) {
    var items = d.items || [], n = items.length, W = 1110, bw = d.boxW || 184, gap = n > 1 ? (W - n * bw) / (n - 1) : 0;
    var APART = { 4: [[30, 40], [600, 0], [230, 200], [790, 170]], 5: [[10, 50], [470, 0], [880, 80], [200, 210], [660, 200]] };
    var ap = d.apart || APART[n] || items.map(function (_, i) { return [i * (bw + gap), (i % 2) * 160]; });
    var cy = 110, boxes = "", arrows = "";
    items.forEach(function (t, i) {
      var cx = i * (bw + gap);
      boxes += '<div class="bx" style="--ax:' + ap[i][0] + "px;--ay:" + ap[i][1] + "px;--cx:" + cx + "px;--cy:" + cy + "px;width:" + bw + "px;animation-delay:" + (-i * 1.1) + 's">' + md(t) + "</div>";
      if (d.chain && i < n - 1) {
        var x1 = cx + bw + 8, x2 = cx + bw + gap - 8, y = cy + 36;
        arrows += '<path class="carr" style="' + dl(1.1 + i * .25) + '" d="M' + x1 + " " + y + " H" + x2 + " M" + (x2 - 10) + " " + (y - 8) + " L" + x2 + " " + y + " L" + (x2 - 10) + " " + (y + 8) + '"/>';
      }
    });
    var conn = '<div class="conn' + (d.chain ? " chainable" : "") + ' fade" data-step="0">' + boxes + '<svg class="carrows" width="1110" height="320">' + arrows + "</svg></div>";
    var after = "";
    if (d.chain) {
      after = '<div class="conn-after" data-step="1" style="' + dl(1.4) + '">' + (d.title ? '<h2 class="title-sm"><span>' + md(d.title) + "</span></h2>" : "") +
        (d.next ? '<div class="next"><span class="lbl">' + esc(d.nextLabel || "NEXT") + "</span><span>" + md(d.next) + '</span><span class="go">→</span></div>' : "") + "</div>";
      return label + '<div class="area">' + conn + after + "</div>";
    }
    return label + '<div class="area">' + head(d) + conn + foot(d, 1.2) + "</div>";
  };

  // ---------- confounder: two things rise together; on click the hidden cause appears ----------
  R.confounder = function (d) {
    var A = d.a || "Ice cream sales", B = d.b || "Sunburns", C = d.cause || "Hot, sunny weather";
    var svg = '<svg class="fig conf" viewBox="0 0 1110 600" aria-hidden="true">' +
      // ice cream
      '<g class="fade" data-step="0" style="' + dl(.2) + '"><circle cx="200" cy="268" r="36" style="fill:var(--cream);opacity:.92"/><circle cx="178" cy="282" r="22" style="fill:var(--coral);opacity:.85"/>' +
      '<path d="M166 290 L200 372 L234 290 Z" style="fill:var(--amber)"/><path d="M180 300 L214 330 M196 296 L222 318 M174 316 L206 344" style="stroke:#10262B;stroke-width:3;opacity:.4"/>' +
      '<text x="200" y="420" text-anchor="middle" style="font-size:26px">' + esc(A) + "</text>" +
      '<path class="st thin tl" d="M120 520 L160 505 L190 510 L230 480 L280 460"/><path class="st thin tl" d="M266 456 L282 459 L276 474"/></g>' +
      // sunburn
      '<g class="fade" data-step="0" style="' + dl(.45) + '"><circle cx="910" cy="300" r="40" style="fill:var(--coral)"/><circle cx="896" cy="294" r="4" style="fill:#10262B"/><circle cx="924" cy="294" r="4" style="fill:#10262B"/>' +
      '<path d="M894 316 Q910 308 926 316" class="st thin" style="stroke:#10262B"/><path class="st thin amb a-heat" d="M876 248 q6 -10 0 -20 q-6 -10 0 -20 M910 240 q6 -10 0 -20 q-6 -10 0 -20 M944 248 q6 -10 0 -20 q-6 -10 0 -20"/>' +
      '<text x="910" y="420" text-anchor="middle" style="font-size:26px">' + esc(B) + "</text>" +
      '<path class="st thin" style="stroke:var(--coral)" d="M830 520 L870 505 L900 510 L940 480 L990 460"/><path class="st thin" style="stroke:var(--coral)" d="M976 456 L992 459 L986 474"/></g>' +
      // "they rise together"
      '<g class="linkq fade" data-step="0" style="' + dl(.8) + '"><path class="st thin" d="M320 490 H790" style="stroke-dasharray:8 10;opacity:.6"/>' +
      '<circle class="ambf" cx="555" cy="490" r="24"/><text x="555" y="499" text-anchor="middle" style="font-size:26px;fill:#10262B">?</text>' +
      '<text x="555" y="448" text-anchor="middle" style="font-size:22px;opacity:.8">' + esc(d.together || "rise together") + "</text></g>" +
      // the hidden cause
      '<g class="fade" data-step="1"><g class="a-rays"><path class="st amb" d="M555 18 V2 M555 162 V178 M477 90 H461 M633 90 H649 M500 35 L489 24 M610 35 L621 24 M500 145 L489 156 M610 145 L621 156"/></g>' +
      '<circle class="ambf a-pulse" cx="555" cy="90" r="46"/>' +
      '<text x="680" y="98" style="font-size:28px;fill:var(--amber)">' + esc(C) + "</text>" +
      '<path class="carr2" d="M505 140 Q330 170 236 236"/><path class="carr2" d="M236 236 L240 214 M236 236 L258 232"/>' +
      '<path class="carr2" d="M605 140 Q780 170 870 246"/><path class="carr2" d="M870 246 L848 244 M870 246 L866 224"/></g>' +
      "</svg>";
    return label + '<div class="area">' + head(d) + svg +
      (d.tag ? '<div class="stag conf-tag" data-step="1" style="' + dl(.9) + '">' + md(d.tag) + "</div>" : "") + "</div>";
  };
});
