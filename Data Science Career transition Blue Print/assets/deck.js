// Shared deck engine for the Data Science Career Transition Blueprint slides.
// Each deck page holds its slides as JSON in <script id="deck">; deck-kinds.js adds extra layouts.
(function () {
  "use strict";
  var W = 1920, H = 1080;
  var MARKUP = '<div id="stage">\n  <canvas id="bg" width="1920" height="1080"></canvas>\n  <div id="slides"></div>\n  <div id="progress"><i></i></div>\n  <div id="counter"></div>\n  <div id="stagelbl"></div>\n</div>\n<div id="black"></div>\n<div id="jump" class="overlay"></div>\n<div id="notesbox" class="overlay"></div>\n<div id="help" class="overlay">\n  <h2>Controls</h2>\n  <table>\n    <tr><td>→ ↓ Space PgDn, click</td><td>Next</td></tr>\n    <tr><td>← ↑ PgUp Backspace</td><td>Previous (or click the left edge)</td></tr>\n    <tr><td>Home / End</td><td>First / last slide</td></tr>\n    <tr><td>number + Enter</td><td>Jump to slide</td></tr>\n    <tr><td>F</td><td>Fullscreen</td></tr>\n    <tr><td>N</td><td>Speaker notes (separate window, so OBS doesn\'t record them)</td></tr>\n    <tr><td>B</td><td>Black screen</td></tr>\n    <tr><td>M</td><td>Motion on / off</td></tr>\n    <tr><td>P</td><td>Progress bar and slide counter on / off</td></tr>\n    <tr><td>O</td><td>Back to the video list</td></tr>\n    <tr><td>H</td><td>This help</td></tr>\n  </table>\n</div>\n<div id="error"></div>\n<a id="homebtn" href="index.html">← All videos</a>';
  if (!document.getElementById("stage")) document.body.insertAdjacentHTML("afterbegin", MARKUP);
  var stage = document.getElementById("stage");
  var slidesEl = document.getElementById("slides");
  var body = document.body;

  // ---------- load deck ----------
  var deck;
  try {
    deck = JSON.parse(document.getElementById("deck").textContent);
    if (!deck || !Array.isArray(deck.slides) || !deck.slides.length) throw new Error("The JSON needs a non-empty \"slides\" list.");
  } catch (e) {
    var err = document.getElementById("error");
    var msg = String(e && e.message || e);
    var m = msg.match(/position (\d+)/);
    if (m) {
      var src = document.getElementById("deck").textContent;
      var pos = +m[1], line = src.slice(0, pos).split("\n").length;
      msg += "\n\nAround line " + line + " of the slide data:\n" + src.split("\n").slice(Math.max(0, line - 3), line + 2).join("\n");
    }
    err.innerHTML = "<h2>The slide text has an error, so the slides can't load.</h2><p>Check commas, quotes and brackets in the JSON block.</p><pre></pre>";
    err.querySelector("pre").textContent = msg;
    err.style.display = "block";
    return;
  }
  var S = deck.settings || {};

  // ---------- text markup ----------
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function md(s) {
    return esc(s)
      .replace(/\*(.+?)\*/g, '<span class="a">$1</span>')
      .replace(/_(.+?)_/g, '<span class="t">$1</span>')
      .replace(/~(.+?)~/g, '<span class="m">$1</span>')
      .replace(/\n/g, "<br>");
  }

  // ---------- stick figure scenes (viewBox 0 -20 320 240, ground at y=205) ----------
  var GROUND = '<line class="gr" x1="20" y1="205" x2="300" y2="205"/>';
  var FIGS = {
    // WEAK: hunched over a laptop, typing frantically, sweating, lost
    coder: GROUND +
      '<line class="st thin" x1="70" y1="165" x2="110" y2="165"/><line class="st thin" x1="90" y1="165" x2="90" y2="205"/>' +
      '<line class="st thin" x1="150" y1="150" x2="280" y2="150"/><line class="st thin" x1="268" y1="150" x2="268" y2="205"/>' +
      '<path class="st thin" d="M180 148 L232 148 L246 104"/>' +
      '<g class="a-tremble"><circle class="st" cx="136" cy="94" r="15"/><path class="st" d="M124 106 Q100 124 94 162"/>' +
      '<path class="st" d="M94 162 L136 166 L138 205"/><path class="st a-typing" d="M110 120 L150 140 L186 144"/></g>' +
      '<path class="cf a-drip" d="M158 68 q7 10 0 15 q-7 -5 0 -15z"/>' +
      '<text class="a-q" x="96" y="58" style="font-size:32px">?</text><text class="a-q a-q2" x="124" y="40" style="font-size:24px">?</text>',
    // STRONG: upright, holding up a glowing idea
    solver: GROUND +
      '<g class="a-bob"><circle class="st" cx="130" cy="72" r="16"/><line class="st" x1="130" y1="88" x2="130" y2="148"/>' +
      '<path class="st" d="M108 205 L130 148 L152 205"/><path class="st" d="M130 104 L106 122 L124 140"/>' +
      '<path class="st" d="M130 104 L160 82 L174 52"/>' +
      '<g class="a-rays"><path class="st thin amb" d="M184 -6 V-16 M156 22 H146 M212 22 H222 M164 2 L157 -5 M204 2 L211 -5"/></g>' +
      '<circle class="ambf a-pulse" cx="184" cy="22" r="16"/><line class="st thin" x1="178" y1="44" x2="190" y2="44"/></g>',
    // WEAK: knees buckling under a teetering pile of models
    collector: GROUND +
      '<g class="a-tremble"><circle class="st" cx="150" cy="100" r="15"/><line class="st" x1="150" y1="115" x2="150" y2="158"/>' +
      '<path class="st" d="M150 158 L130 180 L136 205 M150 158 L170 180 L164 205"/>' +
      '<path class="st" d="M150 124 L126 100 L128 78 M150 124 L174 100 L172 78"/></g>' +
      '<g class="a-teeter">' +
      '<rect class="st thin" x="112" y="54" width="76" height="22" rx="3"/><text x="150" y="70" text-anchor="middle">RF</text>' +
      '<rect class="st thin" x="124" y="32" width="56" height="22" rx="3"/><text x="152" y="48" text-anchor="middle">XGB</text>' +
      '<rect class="st thin" x="108" y="10" width="80" height="22" rx="3"/><text x="148" y="26" text-anchor="middle">LSTM</text>' +
      '<rect class="st thin" x="128" y="-12" width="48" height="22" rx="3"/><text x="152" y="4" text-anchor="middle">SVM</text></g>' +
      '<path class="cf a-drip" d="M178 92 q7 10 0 15 q-7 -5 0 -15z"/>',
    // STRONG: detective hat, magnifying glass sweeping the data, finds the anomaly
    detective: GROUND +
      '<circle class="tlf" cx="220" cy="150" r="5"/><circle class="tlf" cx="246" cy="122" r="5"/><circle class="tlf" cx="268" cy="168" r="5"/>' +
      '<circle class="tlf" cx="288" cy="138" r="5"/><circle class="tlf" cx="240" cy="182" r="5"/><circle class="ambf" cx="268" cy="96" r="8"/>' +
      '<text class="a-blink" x="282" y="80" style="font-size:30px;fill:var(--amber)">!</text>' +
      '<path class="cf" d="M90 55 L94 36 L108 36 L112 55 Z"/><line class="st thin" x1="80" y1="56" x2="122" y2="56"/>' +
      '<circle class="st" cx="100" cy="72" r="15"/><line class="st" x1="100" y1="87" x2="100" y2="148"/>' +
      '<path class="st" d="M80 205 L100 148 L120 205"/><path class="st" d="M100 104 L82 138"/>' +
      '<g class="a-scan"><path class="st" d="M100 104 L138 110 L160 100 L176 88"/><circle class="ambf" cx="192" cy="74" r="15" style="opacity:.15"/>' +
      '<circle class="st amb" cx="192" cy="74" r="18"/></g>',
    // WEAK: alone in a corner, hugging knees, under a rain cloud
    corner: '<path class="gr" d="M30 205 H290 V20"/>' +
      '<path class="cf" style="opacity:.3" d="M196 64 C180 64 182 42 198 42 C200 26 226 22 236 36 C246 28 266 34 264 50 C276 52 276 64 264 64 Z"/>' +
      '<line class="st thin a-rain" x1="210" y1="74" x2="206" y2="86"/><line class="st thin a-rain d2" x1="230" y1="74" x2="226" y2="86"/>' +
      '<line class="st thin a-rain d3" x1="250" y1="74" x2="246" y2="86"/>' +
      '<g class="a-tremble"><circle class="st" cx="238" cy="142" r="14"/><path class="st" d="M252 150 Q270 172 264 200"/>' +
      '<path class="st" d="M264 200 L232 176 L222 205"/><path class="st" d="M256 158 L230 178"/></g>',
    // STRONG: pointing at the chart, explaining to people
    translator: GROUND +
      '<rect class="st thin" x="150" y="30" width="140" height="100" rx="6"/><path class="st thin" d="M182 130 L172 205 M258 130 L268 205"/>' +
      '<rect class="tlf" x="168" y="98" width="22" height="22" rx="2"/><rect class="tlf" x="200" y="78" width="22" height="42" rx="2"/>' +
      '<rect class="ambf" x="232" y="52" width="22" height="68" rx="2"/>' +
      '<circle class="st" cx="80" cy="72" r="16"/><line class="st" x1="80" y1="88" x2="80" y2="148"/>' +
      '<path class="st" d="M58 205 L80 148 L102 205"/><path class="st" d="M80 104 L62 138"/>' +
      '<path class="st a-point" d="M80 104 L112 90 L144 78"/>' +
      '<g class="a-bob"><path class="st thin" d="M30 -12 H110 A10 10 0 0 1 120 -2 V18 A10 10 0 0 1 110 28 H78 L68 42 L66 28 H30 A10 10 0 0 1 20 18 V-2 A10 10 0 0 1 30 -12 Z"/>' +
      '<circle class="cf a-dots" cx="52" cy="8" r="4"/><circle class="cf a-dots d1" cx="70" cy="8" r="4"/><circle class="cf a-dots d2" cx="88" cy="8" r="4"/></g>',
    // WEAK: frozen at a fork, hands on head, looking left and right
    frozen: GROUND +
      '<path class="st thin" d="M230 30 V205 M228 40 H180 L168 52 L180 64 H228 M232 80 H280 L292 92 L280 104 H232"/>' +
      '<line class="st" x1="110" y1="86" x2="110" y2="148"/><path class="st" d="M90 205 L110 148 L130 205"/>' +
      '<path class="st" d="M110 102 L86 88 L96 64 M110 102 L134 88 L124 64"/>' +
      '<g class="a-look"><circle class="st" cx="110" cy="70" r="15"/></g>' +
      '<text class="a-q" x="74" y="40" style="font-size:30px">?</text><text class="a-q a-q2" x="138" y="30" style="font-size:26px">?</text>',
    // STRONG: calm on a tightrope, balancing probabilities
    balancer: '<path class="st thin" d="M10 150 H310 M14 150 V205 M306 150 V205"/>' + GROUND +
      '<g class="a-balance"><path class="st" d="M148 150 L160 108 L172 150"/><line class="st" x1="160" y1="108" x2="160" y2="58"/>' +
      '<circle class="st" cx="160" cy="42" r="14"/><path class="st" d="M125 76 L160 68 L195 76"/>' +
      '<path class="st thin amb" d="M70 84 Q160 62 250 84"/><circle class="ambf" cx="70" cy="84" r="9"/><circle class="ambf" cx="250" cy="84" r="9"/>' +
      '<text x="70" y="116" text-anchor="middle">70%</text><text x="250" y="116" text-anchor="middle">30%</text></g>',
    // WEAK: pushing a "99.9%" block uphill, sliding back
    grinder: '<g transform="rotate(-14 40 205)"><line class="gr" x1="0" y1="205" x2="330" y2="205"/>' +
      '<g class="a-slip"><rect class="st thin" x="180" y="125" width="84" height="80" rx="4"/>' +
      '<text x="222" y="172" text-anchor="middle" style="font-size:20px">99.9%</text>' +
      '<circle class="st" cx="156" cy="118" r="14"/><path class="st" d="M146 130 L126 168 M126 168 L100 205 M126 168 L136 205"/>' +
      '<path class="st" d="M142 138 L178 148 M142 138 L178 166"/><path class="cf a-drip" d="M168 96 q7 10 0 15 q-7 -5 0 -15z"/></g></g>',
    // STRONG: on the summit, arm raised, planting the flag
    summit: '<path class="st thin cf" style="fill-opacity:.08" d="M20 205 L170 120 L310 205 Z"/>' +
      '<g class="a-bob"><path class="st" d="M156 120 L170 86 L184 120"/><line class="st" x1="170" y1="86" x2="170" y2="44"/>' +
      '<circle class="st" cx="170" cy="28" r="14"/><path class="st" d="M170 56 L146 34 M170 56 L196 42"/>' +
      '<line class="st thin" x1="196" y1="54" x2="196" y2="-12"/><path class="ambf a-wave" d="M196 -12 L238 -2 L196 8 Z"/></g>'
  };
  var HEROS = {
    // Title: walking forward, leaving the list of skills behind, carrying an idea
    walker: { vb: "0 0 330 400", svg:
      '<line class="gr" x1="20" y1="360" x2="320" y2="360"/>' +
      '<g class="mut"><g class="a-drift"><rect class="st thin" x="40" y="232" width="100" height="34" rx="17"/><text x="90" y="254" text-anchor="middle">Python</text></g>' +
      '<g class="a-drift dd1"><rect class="st thin" x="24" y="282" width="80" height="34" rx="17"/><text x="64" y="304" text-anchor="middle">SQL</text></g>' +
      '<g class="a-drift dd2"><rect class="st thin" x="60" y="318" width="84" height="34" rx="17"/><text x="102" y="340" text-anchor="middle">Stats</text></g></g>' +
      '<g class="a-bob"><circle class="st" cx="210" cy="200" r="16"/><line class="st" x1="210" y1="216" x2="210" y2="282"/>' +
      '<line class="st a-swingA" x1="210" y1="232" x2="210" y2="278"/><line class="st a-swingB" x1="210" y1="232" x2="210" y2="278"/>' +
      '<line class="st a-swingB" x1="210" y1="282" x2="210" y2="356"/><line class="st a-swingA" x1="210" y1="282" x2="210" y2="356"/>' +
      '<circle class="cf" cx="230" cy="174" r="4"/><circle class="cf" cx="243" cy="154" r="6"/>' +
      '<g class="a-rays"><path class="st thin amb" d="M262 80 V70 M232 110 H222 M292 110 H302 M241 89 L234 82 M283 89 L290 82"/></g>' +
      '<circle class="ambf a-pulse" cx="262" cy="110" r="22"/><line class="st thin" x1="254" y1="140" x2="270" y2="140"/></g>' },
    // Close: looking in the mirror, the reflection is the data scientist (with the idea)
    mirror: { vb: "0 0 330 420", svg:
      '<defs><clipPath id="mirrorclip"><rect x="170" y="60" width="140" height="300" rx="70"/></clipPath></defs>' +
      '<line class="gr" x1="20" y1="380" x2="320" y2="380"/><path class="st thin amb" d="M240 360 V380 M214 380 H266"/>' +
      '<g clip-path="url(#mirrorclip)"><rect class="cf" x="170" y="60" width="140" height="300" style="opacity:.06"/>' +
      '<rect class="a-shine" x="130" y="40" width="34" height="340" style="fill:#F6F4EE;opacity:.12"/>' +
      '<g class="a-bob"><circle class="st" cx="240" cy="196" r="16"/><line class="st" x1="240" y1="212" x2="240" y2="282"/>' +
      '<path class="st" d="M222 352 L240 282 L258 352"/><path class="st" d="M240 228 L258 260"/>' +
      '<path class="st a-waveR" d="M240 228 L214 210 L204 186"/>' +
      '<g class="a-rays"><path class="st thin amb" d="M240 112 V104 M214 136 H206 M266 136 H274 M222 118 L216 112 M258 118 L264 112"/></g>' +
      '<circle class="ambf a-pulse" cx="240" cy="136" r="15"/></g></g>' +
      '<rect class="st thin amb" x="170" y="60" width="140" height="300" rx="70"/>' +
      '<circle class="st" cx="90" cy="196" r="16"/><line class="st" x1="90" y1="212" x2="90" y2="296"/>' +
      '<path class="st" d="M70 378 L90 296 L110 378"/><path class="st" d="M90 228 L72 262"/>' +
      '<path class="st a-waveL" d="M90 228 L116 210 L126 186"/>' +
      '<path class="st thin amb a-blink" d="M150 52 V68 M142 60 H158"/><path class="st thin amb a-blink d3" d="M318 140 V156 M310 148 H326"/>' +
      '<path class="st thin amb a-blink d1" d="M300 24 V38 M293 31 H307"/>' }
  };
  function hero(name, d) {
    var h = HEROS[name]; if (!h) return "";
    var svg = typeof h.svg === "function" ? h.svg(d || {}) : h.svg;
    var size = h.top != null ? "top:" + h.top + "px;height:" + h.h + "px;" : "";
    return '<svg class="fig hero hero-' + name + ' fade" data-step="0" style="' + size + 'transition-delay:.8s" viewBox="' + h.vb + '" aria-hidden="true">' + svg + "</svg>";
  }
  var PY = "M29 4 C20 4 18 8 18 12 V18 H30 V21 H12 C6 21 4 26 4 31 C4 38 7 42 12 42 H17 V35 C17 30 21 27 26 27 H36 C40 27 42 24 42 20 V12 C42 7 38 4 29 4 Z";
  function icon(name, cx, y, delay) {
    var k = String(name).toLowerCase(), x = cx - 32, g;
    if (k.indexOf("python") >= 0)
      g = '<g transform="translate(' + (cx - 30) + "," + (y + 2) + ')"><path fill="#3776AB" d="' + PY + '"/><circle cx="24" cy="10" r="2.6" fill="#fff"/>' +
        '<g transform="rotate(180 30 30)"><path fill="#FFD43B" d="' + PY + '"/><circle cx="24" cy="10" r="2.6" fill="#fff"/></g></g>';
    else if (k.indexOf("sql") >= 0)
      g = '<g transform="translate(' + x + "," + y + ')"><path fill="#0E7C86" d="M8 12 V52 A24 9 0 0 0 56 52 V12 Z"/>' +
        '<path d="M8 26 A24 9 0 0 0 56 26 M8 39 A24 9 0 0 0 56 39" stroke="#fff" stroke-width="2.5" fill="none" opacity=".75"/>' +
        '<ellipse cx="32" cy="12" rx="24" ry="9" fill="#14A7B2"/></g>';
    else if (k.indexOf("excel") >= 0)
      g = '<g transform="translate(' + x + "," + y + ')"><rect width="64" height="64" rx="12" fill="#1D6F42"/>' +
        '<path d="M21 19 L43 45 M43 19 L21 45" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>';
    else if (k.indexOf("spss") >= 0)
      g = '<g transform="translate(' + x + "," + y + ')"><rect width="64" height="64" rx="12" fill="#BE3A34"/>' +
        '<rect x="14" y="34" width="9" height="16" fill="#fff"/><rect x="27.5" y="24" width="9" height="26" fill="#fff"/><rect x="41" y="14" width="9" height="36" fill="#fff"/></g>';
    else if (k.indexOf("eviews") >= 0)
      g = '<g transform="translate(' + x + "," + y + ')"><rect width="64" height="64" rx="12" fill="#2B5797"/>' +
        '<path d="M12 46 L25 32 L35 39 L52 18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
    else
      g = '<g transform="translate(' + x + "," + y + ')"><rect width="64" height="64" rx="12" fill="#7E9396"/></g>';
    return '<g class="ipop" style="animation-delay:' + delay + 's">' + g +
      '<text x="' + cx + '" y="' + (y + 90) + '" text-anchor="middle">' + esc(name) + "</text></g>";
  }
  var FLAGS = {
    morocco: '<svg class="flag" viewBox="0 0 96 64" width="96" height="64"><g class="wv"><rect width="96" height="64" fill="#C1272D"/>' +
      '<path d="M48 16 L57.4 44.9 L32.8 27.1 L63.2 27.1 L38.6 44.9 Z" fill="none" stroke="#006233" stroke-width="2.8"/></g></svg>',
    canada: '<svg class="flag" viewBox="0 0 9600 4800" width="128" height="64"><g class="wv"><rect width="9600" height="4800" fill="#D52B1E"/>' +
      '<rect x="2400" width="4800" height="4800" fill="#fff"/><path fill="#D52B1E" d="m4890 4430-45-863a95 95 0 0 1 111-98l859 151-116-320a65 65 0 0 1 20-73l941-762-212-99a65 65 0 0 1-34-79l186-572-542 115a65 65 0 0 1-73-38l-105-247-423 454a65 65 0 0 1-111-57l204-1052-327 189a65 65 0 0 1-91-27l-332-652-332 652a65 65 0 0 1-91 27l-327-189 204 1052a65 65 0 0 1-111 57l-423-454-105 247a65 65 0 0 1-73 38l-542-115 186 572a65 65 0 0 1-34 79l-212 99 941 762a65 65 0 0 1 20 73l-116 320 859-151a95 95 0 0 1 111 98l-45 863z"/></g></svg>'
  };

  function figure(name, mood) {
    if (!name || !FIGS[name]) return "";
    return '<svg class="fig fig-' + mood + '" viewBox="0 -20 320 240" aria-hidden="true">' + FIGS[name] + "</svg>";
  }

  // ---------- render ----------
  var label = '<div class="label">' + esc(S.label || "") + "</div>";
  var R = {
    title: function (d) {
      var lines = (d.lines || []).map(function (l, i) {
        return '<span class="ln" data-step="0" style="transition-delay:' + (0.1 + i * 0.18) + 's">' + md(l) + "</span>";
      }).join("");
      return label + '<div class="area"><h1 class="title-big' + (d.size ? ' ' + d.size : '') + '">' + lines + '</h1>' +
        '<div class="rule" data-step="0" style="transform:none"></div>' +
        '<p class="sub" data-step="0" style="transition-delay:.7s">' + md(d.subtitle) + "</p>" + hero(d.hero || "walker", d) + "</div>";
    },
    columns: function (d) {
      var n = d.slots || 5, a = "", b = "";
      for (var i = 0; i < n; i++) {
        var dl = 'style="transition-delay:' + (0.5 + i * 0.12) + 's"';
        a += '<div class="slot" ' + dl + ">0" + (i + 1) + "</div>";
        b += '<div class="slot" ' + dl + "></div>";
      }
      return label + '<div class="area"><h2 class="title-md" data-step="0">' + md(d.title) + "</h2>" +
        '<div class="cols2" data-step="1"><div><div class="colhead is">' + esc(d.is) + "</div>" + a +
        '</div><div><div class="colhead not">' + esc(d.not) + "</div>" + b + "</div></div></div>";
    },
    pair: function (d, all) {
      var total = all.filter(function (s) { return s.kind === "pair"; }).length, dots = "";
      for (var i = 1; i <= total; i++) dots += "<i class=\"" + (i < d.n ? "done" : i === d.n ? "cur" : "") + "\"></i>";
      return label + '<div class="area">' +
        '<div class="pairhead" data-step="0"><span class="num">' + String(d.n).padStart(2, "0") + '</span><span class="dots">' + dots + "</span></div>" +
        '<div class="pair">' +
        '<div class="col-not fade" data-step="0"><div class="notdim">' + figure(d.figNot, "weak") +
        '<span class="tag not">IS NOT</span><div class="not-text"><span class="strike">' + esc(d.not) + "</span></div></div></div>" +
        '<div class="col-is fade" data-step="1">' + figure(d.figIs, "strong") +
        '<span class="tag is">IS</span><div class="is-text">' + md(d.is) + '</div><div class="uline"></div></div></div>' +
        '<p class="pairline">' + md(d.line) + "</p></div>";
    },
    journey: function (d) {
      function card(c, cls, base) {
        var tools = c.tools || [], n = tools.length, sc = "";
        // stick figure with the same glowing idea in both cards: the thinking didn't change
        sc += '<line class="gr" x1="10" y1="172" x2="82" y2="172"/>' +
          '<circle class="st" cx="45" cy="82" r="14"/><line class="st" x1="45" y1="96" x2="45" y2="140"/>' +
          '<path class="st" d="M30 172 L45 140 L60 172"/><path class="st" d="M45 108 L28 132"/><path class="st a-point" d="M45 108 L66 100 L84 88"/>' +
          '<circle class="ring st thin amb" cx="45" cy="36" r="22"/>' +
          '<g class="a-rays"><path class="st thin amb" d="M45 10 V3 M19 36 H12 M71 36 H78 M27 18 L22 13 M63 18 L68 13"/></g>' +
          '<circle class="ambf a-pulse" cx="45" cy="36" r="13"/>';
        var x0 = n >= 3 ? 150 : 175, dx = n >= 3 ? 85 : 125;
        tools.forEach(function (t, i) { sc += icon(t, x0 + i * dx, 46, base + .25 + i * .2); });
        return '<div class="card ' + cls + '"><div class="chead">' + (FLAGS[c.flag] || "") +
          '<div><div class="place">' + esc(c.place) + '</div><div class="role">' + esc(c.role) + "</div></div></div>" +
          '<svg class="fig cscene" viewBox="0 0 380 180" aria-hidden="true">' + sc + "</svg></div>";
      }
      return label + '<div class="area"><h2 class="title-md" data-step="0">' + md(d.title) + "</h2>" +
        '<div class="journey2"><div class="jcard" data-step="0" style="transition-delay:.15s">' + card(d.from, "then", .2) + "</div>" +
        '<div class="jgap"><svg class="arc fade" data-step="1"><path d="M10 182 Q70 30 122 182"/></svg>' +
        '<div class="plane fade" data-step="1"><svg viewBox="0 0 36 24" width="36" height="24"><path d="M2 12 H32 M20 12 L12 2 M20 12 L12 22 M7 12 L3 6 M7 12 L3 18" stroke="#E3A33B" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>' +
        '<div class="jcard" data-step="1" style="transition-delay:1.1s">' + card(d.to, "now", 1.2) + "</div></div>" +
        '<div class="constant fade" data-step="2"><div class="bar"></div><div class="ends"><i></i><i></i></div><p>' + md(d.line) + "</p></div></div>";
    },
    close: function (d) {
      return label + '<div class="area"><div class="quote1' + (d.size ? ' ' + d.size : '') + '" data-step="0">' + md(d.quote1) + "</div>" +
        '<div class="quote2" data-step="0" style="transition-delay:.5s">' + md(d.quote2) + "</div>" +
        '<div class="next" data-step="1"><span class="lbl">' + esc(d.nextLabel || "NEXT") + "</span><span>" + md(d.next) + '</span><span class="go">→</span></div>' + hero(d.hero || "mirror", d) + "</div>";
    }
  };

  (window.DECK_EXT || []).forEach(function (fn) { fn({ R: R, FIGS: FIGS, HEROS: HEROS, FLAGS: FLAGS, esc: esc, md: md, figure: figure, hero: hero, icon: icon, label: label, S: S }); });

  var slides = deck.slides.map(function (d, i) {
    var el = document.createElement("section");
    el.className = "slide";
    var fn = R[d.kind];
    el.innerHTML = fn ? fn(d, deck.slides) : label + '<div class="area"><h2 class="title-md">Unknown slide kind: ' + esc(d.kind) + "</h2></div>";
    slidesEl.appendChild(el);
    var steps = Array.prototype.slice.call(el.querySelectorAll("[data-step]"));
    var max = steps.reduce(function (m, s) { return Math.max(m, +s.dataset.step || 0); }, 0);
    return { el: el, data: d, steps: steps, max: max };
  });

  // ---------- scaling ----------
  function fit() {
    var sc = Math.min(innerWidth / W, innerHeight / H);
    stage.style.transform = "translate(" + (innerWidth - W * sc) / 2 + "px," + (innerHeight - H * sc) / 2 + "px) scale(" + sc + ")";
  }
  addEventListener("resize", fit); fit();

  // ---------- motion ----------
  var motion = !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  function applyMotion() { body.classList.toggle("nomotion", !motion); bgDirty = true; }
  if (S.showChrome) body.classList.add("chrome");
  var homeBtn = document.getElementById("homebtn"), homeT = null;
  homeBtn.href = S.home || "index.html";
  homeBtn.addEventListener("click", function (e) { e.stopPropagation(); });
  document.addEventListener("mousemove", function () {
    body.classList.add("showhome"); clearTimeout(homeT);
    homeT = setTimeout(function () { body.classList.remove("showhome"); }, 2200);
  });
  if (S.showStage === false) body.classList.add("nostage");

  // ---------- navigation ----------
  var cur = -1, step = 0, autoTimers = [];
  function clearAuto() { autoTimers.forEach(clearTimeout); autoTimers = []; }

  function show(i, s) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    var sl = slides[i];
    s = Math.max(0, Math.min(sl.max, s));
    var entering = i !== cur;
    clearAuto();
    if (entering) {
      if (cur >= 0) { slides[cur].el.className = "slide"; slides[cur].steps.forEach(function (e) { e.classList.remove("on"); }); }
      sl.el.classList.add("active");
      var light = sl.data.theme === "light";
      stage.classList.toggle("light", light);
      body.classList.toggle("light", light);
      void sl.el.offsetWidth; // restart transitions
      bgStart = performance.now(); bgDirty = true;
      var lbl = document.getElementById("stagelbl");
      lbl.innerHTML = sl.data.stage ? "DATA SCIENCE PIPELINE &nbsp;·&nbsp; <b>" + esc(sl.data.stage) + "</b>" : "";
    }
    cur = i; step = s;
    sl.steps.forEach(function (e) { e.classList.toggle("on", +e.dataset.step <= s); });
    for (var r = 1; r <= sl.max; r++) sl.el.classList.toggle("r" + r, s >= r);
    if (entering && S.autoBuild && s < sl.max) {
      for (var k = s + 1; k <= sl.max; k++) (function (k) {
        autoTimers.push(setTimeout(function () { if (cur === i) show(i, k); }, (k - s) * (S.autoBuildMs || 1600)));
      })(k);
    }
    try { history.replaceState(null, "", "#" + (i + 1) + "." + s); } catch (e) {}
    document.querySelector("#progress i").style.width = ((i + (sl.max ? s / (sl.max + 1) : 0)) / (slides.length - 1 || 1) * 100) + "%";
    document.getElementById("counter").textContent = (i + 1) + " / " + slides.length;
    updateNotes();
  }
  function next() {
    if (step < slides[cur].max && !(S.autoBuild && autoTimers.length)) show(cur, step + 1);
    else if (step < slides[cur].max) show(cur, slides[cur].max);
    else if (cur < slides.length - 1) show(cur + 1, 0);
  }
  function prev() {
    if (step > 0) show(cur, step - 1);
    else if (cur > 0) show(cur - 1, slides[cur - 1].max);
  }
  function fromHash() {
    var m = location.hash.match(/^#(\d+)(?:\.(\d+))?/);
    if (m) show(+m[1] - 1, +(m[2] || 0)); else show(0, 0);
  }

  // ---------- speaker notes (separate window so OBS doesn't capture them) ----------
  var notesWin = null;
  function notesHTML() {
    var d = slides[cur].data, nx = slides[cur + 1];
    return '<div style="font:600 13px/1 ' + "DM Sans,system-ui,sans-serif" + ';letter-spacing:.15em;color:#E3A33B;margin-bottom:14px">SLIDE ' + (cur + 1) + " / " + slides.length +
      " · STEP " + step + " / " + slides[cur].max + '</div><div style="font:400 22px/1.5 DM Sans,system-ui,sans-serif">' + esc(d.notes || "") +
      '</div>' + (nx ? '<div style="margin-top:22px;font:400 15px/1.5 DM Sans,system-ui,sans-serif;color:#7E9396">Next: ' + esc(nx.data.notes || "") + "</div>" : "");
  }
  function updateNotes() {
    if (notesWin && !notesWin.closed) { try { notesWin.document.getElementById("n").innerHTML = notesHTML(); } catch (e) {} }
    if (body.classList.contains("notes-inline")) document.getElementById("notesbox").innerHTML = notesHTML();
  }
  function toggleNotes() {
    if (notesWin && !notesWin.closed) { notesWin.close(); notesWin = null; return; }
    if (body.classList.contains("notes-inline")) { body.classList.remove("notes-inline"); return; }
    try { notesWin = window.open("", "speaker-notes", "width=560,height=420"); } catch (e) { notesWin = null; }
    if (notesWin) {
      notesWin.document.write('<!doctype html><title>Speaker notes</title><body style="margin:0;padding:28px;background:#10262B;color:#F6F4EE"><div id="n"></div></body>');
      notesWin.document.close();
      notesWin.document.addEventListener("keydown", onKey);
    } else body.classList.add("notes-inline");
    updateNotes();
  }

  // ---------- input ----------
  var jumpBuf = "", jumpEl = document.getElementById("jump");
  function setJump(v) { jumpBuf = v; jumpEl.textContent = "Go to slide " + v; jumpEl.style.display = v ? "block" : "none"; }
  function onKey(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key;
    if (/^\d$/.test(k)) { setJump(jumpBuf + k); return; }
    if (k === "Enter" && jumpBuf) { show(+jumpBuf - 1, 0); setJump(""); e.preventDefault(); return; }
    if (k === "Escape") { setJump(""); body.classList.remove("help", "black"); return; }
    switch (k) {
      case "ArrowRight": case "ArrowDown": case " ": case "PageDown": next(); break;
      case "ArrowLeft": case "ArrowUp": case "PageUp": case "Backspace": prev(); break;
      case "Home": show(0, 0); break;
      case "End": show(slides.length - 1, slides[slides.length - 1].max); break;
      case "f": case "F":
        if (!document.fullscreenElement) { var p = document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); if (p && p.catch) p.catch(function () {}); }
        else document.exitFullscreen();
        break;
      case "n": case "N": toggleNotes(); break;
      case "b": case "B": body.classList.toggle("black"); break;
      case "m": case "M": motion = !motion; applyMotion(); break;
      case "p": case "P": body.classList.toggle("chrome"); break;
      case "o": case "O": location.href = homeBtn.href; break;
      case "h": case "H": case "?": body.classList.toggle("help"); break;
      default: return;
    }
    e.preventDefault();
  }
  document.addEventListener("keydown", onKey);
  document.addEventListener("click", function (e) {
    if (body.classList.contains("help")) { body.classList.remove("help"); return; }
    if (e.clientX < innerWidth * 0.12) prev(); else next();
  });
  var tx = null, ty = null;
  document.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  document.addEventListener("touchend", function (e) {
    if (tx == null) return;
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? next() : prev(); e.preventDefault(); }
    tx = null;
  });
  addEventListener("hashchange", function () {
    var m = location.hash.match(/^#(\d+)(?:\.(\d+))?/);
    if (m && (+m[1] - 1 !== cur || +(m[2] || 0) !== step)) fromHash();
  });

  // ---------- background: one data-science stage per slide, drawn faintly in the text area ----------
  // Each slide's "bg" picks a stage. Everything fades out before x≈1200, so the webcam side stays empty.
  var cv = document.getElementById("bg"), cx = cv.getContext("2d");
  var bgStart = performance.now(), bgDirty = true, P;
  function rnd(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function gauss(i) { var u = Math.max(1e-6, rnd(i * 2 + 1)), v = rnd(i * 2 + 2); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); }
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function ln(x1, y1, x2, y2) { cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke(); }
  function dot(x, y, r) { cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill(); }
  function txt(str, x, y, size, align) { cx.font = "700 " + size + "px 'DM Sans', system-ui, sans-serif"; cx.textAlign = align || "left"; cx.fillText(str, x, y); }
  function mono(str, x, y, size) { cx.font = "500 " + size + "px ui-monospace, Menlo, monospace"; cx.textAlign = "left"; cx.fillText(str, x, y); }
  function rrect(x, y, w, h, r) { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); }
  function arrow(x1, y1, x2, y2, h) {
    ln(x1, y1, x2, y2); var a = Math.atan2(y2 - y1, x2 - x1);
    cx.beginPath(); cx.moveTo(x2 - h * Math.cos(a - .45), y2 - h * Math.sin(a - .45)); cx.lineTo(x2, y2); cx.lineTo(x2 - h * Math.cos(a + .45), y2 - h * Math.sin(a + .45)); cx.stroke();
  }
  function cyl(x, y, w, h, lev) {
    var rx = w / 2, ry = w * .14, top = y + h - h * lev;
    cx.fillStyle = P.amb(.09); cx.fillRect(x - rx, top, w, y + h - top);
    cx.beginPath(); cx.ellipse(x, y + h, rx, ry, 0, 0, Math.PI); cx.fill();
    cx.lineWidth = 2.5; cx.strokeStyle = P.amb(.22); cx.beginPath(); cx.ellipse(x, top, rx, ry, 0, 0, 6.2832); cx.stroke();
    cx.strokeStyle = P.c(.15); cx.beginPath(); cx.ellipse(x, y, rx, ry, 0, 0, 6.2832); cx.stroke();
    ln(x - rx, y, x - rx, y + h); ln(x + rx, y, x + rx, y + h);
    cx.beginPath(); cx.ellipse(x, y + h, rx, ry, 0, 0, Math.PI); cx.stroke();
  }
  function gear(x, y, r, ang) {
    cx.save(); cx.translate(x, y); cx.rotate(ang); cx.strokeStyle = P.amb(.3); cx.lineWidth = 3; cx.beginPath();
    for (var i = 0; i < 24; i++) { var a = i / 24 * 6.2832, rr = (i % 3 === 0) ? r : r + 13; cx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    cx.closePath(); cx.stroke(); cx.beginPath(); cx.arc(0, 0, r * .38, 0, 6.2832); cx.stroke(); cx.restore();
  }
  function bez(p, x1, y1, c1x, c1y, c2x, c2y, x2, y2) {
    var q = 1 - p; return [q*q*q*x1 + 3*q*q*p*c1x + 3*q*p*p*c2x + p*p*p*x2, q*q*q*y1 + 3*q*q*p*c1y + 3*q*p*p*c2y + p*p*p*y2];
  }
  function axes(x0, y0, w, h) { cx.strokeStyle = P.c(.13); cx.lineWidth = 2; ln(x0, y0, x0 + w, y0); ln(x0, y0, x0, y0 - h); }
  function miniTree(x, y, sc, hl) {
    var N = [[0, 0], [-90, 80], [90, 80], [-135, 160], [-45, 160], [45, 160], [135, 160]], E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
    cx.lineWidth = 2.5;
    E.forEach(function (e, i) { cx.strokeStyle = i < hl ? P.amb(.32) : P.c(.12); ln(x + N[e[0]][0] * sc, y + N[e[0]][1] * sc, x + N[e[1]][0] * sc, y + N[e[1]][1] * sc); });
    N.forEach(function (n, i) { cx.fillStyle = P.c(.12); dot(x + n[0] * sc, y + n[1] * sc, 13 * sc + 3); });
  }
  var MODELS = [
    function (p) { // linear regression
      axes(330, 850, 600, 440); cx.fillStyle = P.c(.18);
      for (var i = 0; i < 28; i++) { var x = 350 + i * 20 + rnd(i) * 10; dot(x, 820 - (x - 330) * .55 + gauss(i) * 34, 5); }
      cx.strokeStyle = P.amb(.35); cx.lineWidth = 4; ln(340, 815, 340 + 580 * p, 815 - 580 * p * .55);
    },
    function (p) { // logistic regression
      axes(330, 850, 600, 440);
      for (var i = 0; i < 28; i++) { var x = 350 + i * 20, one = x + gauss(i + 50) * 60 > 630; cx.fillStyle = one ? P.amb(.3) : P.tl(.3); dot(x, one ? 470 : 820, 6); }
      cx.strokeStyle = P.c(.25); cx.lineWidth = 4; cx.beginPath();
      for (var xx = 340; xx <= 340 + 580 * p; xx += 6) { var yy = 820 - 350 / (1 + Math.exp(-(xx - 630) / 40)); xx === 340 ? cx.moveTo(xx, yy) : cx.lineTo(xx, yy); }
      cx.stroke();
    },
    function (p) { // decision tree
      var N = [[620, 420], [460, 560], [780, 560], [380, 720], [540, 720], [700, 720], [860, 720]], E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
      var L = ["x1 < 3.2", "x2 < 0.7", "x3 < 5.0", "A", "B", "A", "B"], path = [1, 4], hl = Math.floor(p * 3);
      cx.lineWidth = 3; E.forEach(function (e, i) { cx.strokeStyle = path.indexOf(i) >= 0 && path.indexOf(i) < hl ? P.amb(.38) : P.c(.13); ln(N[e[0]][0], N[e[0]][1], N[e[1]][0], N[e[1]][1]); });
      N.forEach(function (n, i) { cx.fillStyle = P.c(.07); rrect(n[0] - 58, n[1] - 24, 116, 48, 12); cx.fill(); cx.strokeStyle = P.c(.15); cx.lineWidth = 2; cx.stroke(); cx.fillStyle = P.c(.2); txt(L[i], n[0], n[1] + 7, 18, "center"); });
    },
    function (p) { // random forest
      [400, 620, 840].forEach(function (x, i) { miniTree(x, 420, .7, Math.floor(p * 6) - i); });
      cx.strokeStyle = P.c(.13); cx.lineWidth = 2.5;
      [400, 620, 840].forEach(function (x) { arrow(x, 560, 620 + (x - 620) * .2, 760, 12); });
      cx.fillStyle = P.amb(.12 + .15 * p); rrect(540, 770, 160, 56, 14); cx.fill(); cx.fillStyle = P.c(.22); txt("VOTE", 620, 806, 20, "center");
    },
    function (p) { // gradient boosting
      [330, 520, 710, 900].forEach(function (x, i) { cx.globalAlpha *= 1; miniTree(x, 450, .5, p * 4 > i ? 6 : 0); if (i < 3) { cx.fillStyle = P.c(.2); txt("+", x + 95, 510, 34, "center"); } });
      cx.fillStyle = P.c(.16); txt("error", 330, 700, 18);
      [0, 1, 2, 3].forEach(function (i) { var h = 150 * Math.pow(.6, i) * (p * 4 > i ? 1 : 0); cx.fillStyle = P.amb(.22); cx.fillRect(310 + i * 190, 860 - h, 40, h); });
    },
    function (p, t) { // neural network
      var Ls = [3, 5, 5, 2], X = [400, 560, 720, 880], nodes = [];
      Ls.forEach(function (n, l) { nodes[l] = []; for (var i = 0; i < n; i++) nodes[l].push([X[l], 600 + (i - (n - 1) / 2) * 92]); });
      cx.lineWidth = 1.5; var e = 0;
      for (var l = 0; l < 3; l++) nodes[l].forEach(function (a) { nodes[l + 1].forEach(function (b) {
        cx.strokeStyle = P.c(.08); ln(a[0], a[1], b[0], b[1]);
        var q = (t * .9 + rnd(e++)) % 1; if (rnd(e + 99) < .35) { cx.fillStyle = P.amb(.4); dot(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, 4.5); }
      }); });
      nodes.forEach(function (L) { L.forEach(function (n) { cx.fillStyle = P.c(.1); dot(n[0], n[1], 17); cx.strokeStyle = P.c(.2); cx.lineWidth = 2; cx.beginPath(); cx.arc(n[0], n[1], 17, 0, 6.2832); cx.stroke(); }); });
    }
  ];
  var MODEL_NAMES = ["LINEAR REGRESSION", "LOGISTIC REGRESSION", "DECISION TREE", "RANDOM FOREST", "GRADIENT BOOSTING", "NEURAL NETWORK"];

  var BG = {
    statistics: { still: 18, draw: function (t) {
      var T = t % 22, N = 520, dt = .032, fall = 1.3, x0 = 160, nb = 36, w = (1120 - 160) / nb, base = 930, hU = 9;
      cx.globalAlpha = T > 20.5 ? 1 - (T - 20.5) / 1.5 : 1;
      var counts = [], b, i; for (b = 0; b < nb; b++) counts[b] = 0;
      cx.fillStyle = P.c(.16);
      for (i = 0; i < N; i++) {
        var st = i * dt; if (st > T) break;
        var x = 640 + 150 * gauss(i), bi = Math.floor((x - x0) / w), q = (T - st) / fall;
        if (q >= 1) { if (bi >= 0 && bi < nb) counts[bi]++; } else dot(x, 170 + q * q * (base - 170), 4);
      }
      cx.fillStyle = P.c(.075);
      for (b = 0; b < nb; b++) if (counts[b]) cx.fillRect(x0 + b * w + 2, base - counts[b] * hU, w - 4, counts[b] * hU);
      cx.strokeStyle = P.amb(.26); cx.lineWidth = 3; cx.beginPath();
      for (var xx = x0; xx <= 1120; xx += 8) { var z = (xx - 640) / 150, y = base - N * w / (150 * 2.5066) * Math.exp(-z * z / 2) * hU; xx === x0 ? cx.moveTo(xx, y) : cx.lineTo(xx, y); }
      cx.stroke();
      cx.strokeStyle = P.tl(.24); cx.setLineDash([8, 10]); ln(640, 330, 640, base); cx.setLineDash([]);
      cx.strokeStyle = P.c(.12); cx.lineWidth = 2; ln(x0, base, 1120, base);
      cx.fillStyle = P.c(.18); txt("μ", 652, 350, 28); txt("σ", 800, base - 170, 28);
      cx.globalAlpha = 1;
    } },
    linalg: { still: 5.71, draw: function (t) {
      var sv = (1 - Math.cos(t * .55)) / 2, m00 = 1 + .25 * sv, m01 = .65 * sv, m10 = -.35 * sv, m11 = 1 - .1 * sv, ox = 620, oy = 580, u = 62;
      function X(a, b) { return ox + u * (m00 * a + m01 * b); } function Y(a, b) { return oy - u * (m10 * a + m11 * b); }
      cx.lineWidth = 1.5;
      for (var k = -10; k <= 10; k++) { cx.strokeStyle = P.c(k === 0 ? .18 : .075); ln(X(k, -9), Y(k, -9), X(k, 9), Y(k, 9)); ln(X(-11, k), Y(-11, k), X(11, k), Y(11, k)); }
      cx.lineWidth = 5; cx.strokeStyle = P.amb(.36); arrow(ox, oy, X(1, 0), Y(1, 0), 16);
      cx.strokeStyle = P.tl(.36); arrow(ox, oy, X(0, 1), Y(0, 1), 16);
      cx.strokeStyle = P.c(.22); cx.lineWidth = 3.5; arrow(ox, oy, X(3, 2), Y(3, 2), 16);
      cx.fillStyle = P.c(.2); mono("A = [ " + m00.toFixed(2) + "  " + m01.toFixed(2) + " ]", 150, 950, 24); mono("    [ " + m10.toFixed(2) + "  " + m11.toFixed(2) + " ]", 150, 982, 24);
    } },
    collection: { still: 12, draw: function (t) {
      var T = t % 15, src = ["API", "WEB", "IoT", "FORMS"], sy = [300, 460, 620, 780], tx = 660, ty = 250, cw = 88, ch = 46, rows = 12, cols = 5, every = .17, travel = 1.5, i;
      cx.lineWidth = 2;
      for (i = 0; i < 4; i++) { cx.strokeStyle = P.c(.16); rrect(110, sy[i] - 26, 110, 52, 12); cx.stroke(); cx.fillStyle = P.c(.2); txt(src[i], 165, sy[i] + 7, 18, "center"); }
      cx.strokeStyle = P.c(.1);
      for (var r = 0; r <= rows; r++) ln(tx, ty + r * ch, tx + cols * cw, ty + r * ch);
      for (var c = 0; c <= cols; c++) ln(tx + c * cw, ty, tx + c * cw, ty + rows * ch);
      var fade = T > 13.8 ? 1 - (T - 13.8) / 1.2 : 1;
      for (var k = 0; k < rows * cols; k++) {
        var st = k * every; if (st > T) break;
        var row = Math.floor(k / cols), col = k % cols, si = k % 4, q = (T - st) / travel;
        var x2 = tx + col * cw + cw / 2, y2 = ty + row * ch + ch / 2;
        if (q >= 1) { cx.globalAlpha = fade; cx.fillStyle = P.c(.11); cx.fillRect(tx + col * cw + 12, ty + row * ch + 16, cw - 24 - rnd(k) * 30, ch - 32); cx.globalAlpha = 1; }
        else { var pt = bez(ease(q), 222, sy[si], 400, sy[si], 480, y2, x2, y2); cx.fillStyle = P.amb(.42); dot(pt[0], pt[1], 5.5); }
      }
    } },
    etl: { still: 5, draw: function (t) {
      var y = 580, E = 260, Tm = 620, Lx = 980;
      cx.lineWidth = 2.5; cx.strokeStyle = P.c(.15);
      rrect(E - 110, y - 85, 220, 170, 18); cx.stroke(); rrect(Tm - 110, y - 85, 220, 170, 18); cx.stroke();
      cyl(Lx, y - 110, 200, 210, .15 + .6 * ((t % 12) / 12));
      cx.fillStyle = P.c(.2); txt("EXTRACT", E, y - 108, 20, "center"); txt("TRANSFORM", Tm, y - 108, 20, "center"); txt("LOAD", Lx, y - 150, 20, "center");
      cx.strokeStyle = P.c(.12); cx.lineWidth = 2.5; arrow(E + 118, y, Tm - 118, y, 12); arrow(Tm + 118, y, Lx - 108, y, 12);
      gear(Tm, y, 40, t * 1.2);
      for (var k = 0; k < 26; k++) {
        var q = (t * .16 + k / 26) % 1, x = 60 + q * (Lx - 90);
        if (x < Tm) {
          var f = Math.min(1, (Tm - x) / 260), yy = y + (rnd(k) - .5) * 150 * f, sh = k % 3, sz = 9;
          cx.fillStyle = P.c(.22);
          if (sh === 0) cx.fillRect(x - sz, yy - sz, sz * 2, sz * 2);
          else if (sh === 1) { cx.beginPath(); cx.moveTo(x, yy - sz - 2); cx.lineTo(x + sz + 2, yy + sz); cx.lineTo(x - sz - 2, yy + sz); cx.closePath(); cx.fill(); }
          else dot(x, yy, sz * .8);
        } else { cx.fillStyle = P.amb(.42); dot(x, y + (k % 3 - 1) * 16, 6); }
      }
    } },
    ingestion: { still: 10, draw: function (t) {
      var jx = 600, jy = 580, ys = [250, 370, 490, 670, 790, 910];
      cx.lineWidth = 2;
      ys.forEach(function (sy, i) {
        cx.strokeStyle = P.c(.09); cx.beginPath(); cx.moveTo(80, sy); cx.bezierCurveTo(330, sy, 380, jy, jx, jy); cx.stroke();
        var sp = .14 + .06 * (i % 3);
        for (var k = 0; k < 5; k++) { var q = (t * sp + k / 5 + rnd(i)) % 1, pt = bez(q, 80, sy, 330, sy, 380, jy, jx, jy); cx.fillStyle = i % 2 ? P.amb(.38) : P.c(.24); dot(pt[0], pt[1], 5); }
      });
      cx.strokeStyle = P.c(.16); cx.lineWidth = 2.5; rrect(jx, jy - 30, 230, 60, 30); cx.stroke();
      for (var k = 0; k < 7; k++) { var q = (t * .55 + k / 7) % 1; cx.fillStyle = P.amb(.4); dot(jx + 22 + q * 186, jy, 7); }
      cyl(990, jy - 150, 220, 300, .1 + .75 * ((t % 18) / 18));
      cx.fillStyle = P.c(.2); txt("SOURCES", 80, 220, 18); txt("QUEUE", jx + 115, jy - 46, 18, "center"); txt("DATA LAKE", 990, jy + 200, 18, "center");
    } },
    features: { still: 6, draw: function (t) {
      var names = ["age", "income", "tenure", "visits", "region", "device", "clicks", "plan", "support calls", "last login", "discount", "referrals"];
      var cyc = Math.floor(t / 9), ph = t - cyc * 9;
      var imp = names.map(function (_, i) { var r = rnd(cyc * 37 + i * 7 + 3); return .15 + .85 * r * r; });
      var top = imp.map(function (v, i) { return i; }).sort(function (a, b) { return imp[b] - imp[a]; }).slice(0, 4);
      var grow = ease(ph / 2), sel = ease(ph - 3), fade = ph > 8.2 ? 1 - (ph - 8.2) / .8 : 1;
      cx.globalAlpha = fade;
      for (var i = 0; i < names.length; i++) {
        var y = 215 + i * 62, chosen = top.indexOf(i) >= 0, w = imp[i] * 540 * grow, a = chosen ? 1 : 1 - .6 * sel;
        cx.fillStyle = P.c(.18 * a); txt(names[i], 140, y + 7, 20);
        cx.fillStyle = chosen && sel > 0 ? P.amb(.12 + .18 * sel) : P.c(.09 * a); cx.fillRect(360, y - 12, w, 24);
        if (!chosen && sel > 0) { cx.strokeStyle = P.c(.16 * sel); cx.lineWidth = 2; ln(140, y, 140 + (220 + w) * sel, y); }
        if (chosen && sel > .5) { cx.fillStyle = P.amb(.4 * sel); txt("✓", 360 + w + 18, y + 8, 22); }
      }
      cx.globalAlpha = 1;
    } },
    models: { still: 24.7, draw: function (t) {
      var per = 4.5, m = Math.floor(t / per) % 6, ph = (t % per) / per;
      cx.globalAlpha = Math.max(0, Math.min(1, ph / .1, (1 - ph) / .1));
      cx.fillStyle = P.c(.22); txt(MODEL_NAMES[m], 620, 340, 24, "center");
      for (var i = 0; i < 6; i++) { cx.fillStyle = i === m ? P.amb(.5) : P.c(.12); dot(545 + i * 30, 372, 6); }
      MODELS[m](ease(ph / .6), t);
      cx.globalAlpha = 1;
    } },
    training: { still: 11, draw: function (t) {
      var T = t % 14, EP = 60, e = Math.min(EP, T / 10 * EP), x0 = 140, y0 = 830, w = 430, h = 380, k, v;
      cx.globalAlpha = T > 12.8 ? 1 - (T - 12.8) / 1.2 : 1;
      axes(x0, y0, w, h); cx.fillStyle = P.c(.2); txt("LOSS", x0, y0 - h - 18, 18); txt("epoch " + Math.floor(e) + " / " + EP, x0 + w, y0 - h - 18, 18, "right");
      function L(k, v) { return Math.min(1, .08 + .85 * Math.exp(-k / 11) + (v ? .05 + .0016 * k : 0) + .02 * gauss(k * 3 + (v ? 1 : 0))); }
      for (v = 0; v < 2; v++) {
        cx.strokeStyle = v ? P.tl(.36) : P.amb(.36); cx.lineWidth = 3.5; cx.beginPath();
        for (k = 0; k <= e; k++) { var X = x0 + k / EP * w, Y = y0 - L(k, v) * h * .95; k === 0 ? cx.moveTo(X, Y) : cx.lineTo(X, Y); }
        cx.stroke();
      }
      cx.fillStyle = P.amb(.3); txt("train", x0 + 20, y0 + 34, 16); cx.fillStyle = P.tl(.34); txt("validation", x0 + 90, y0 + 34, 16);
      var rx = 680, rw = 380, kk = 1 + 8 * ease(e / EP);
      axes(rx, y0, rw, h); cx.strokeStyle = P.c(.12); cx.setLineDash([6, 8]); ln(rx, y0, rx + rw, y0 - h); cx.setLineDash([]);
      cx.strokeStyle = P.amb(.38); cx.lineWidth = 4; cx.beginPath();
      for (var f = 0; f <= 1.0001; f += .02) { var X2 = rx + f * rw, Y2 = y0 - (1 - Math.pow(1 - f, kk)) * h; f === 0 ? cx.moveTo(X2, Y2) : cx.lineTo(X2, Y2); }
      cx.stroke();
      cx.fillStyle = P.c(.2); txt("ROC · AUC " + (1 - 1 / (kk + 1)).toFixed(2), rx, y0 - h - 18, 18);
      cx.globalAlpha = 1;
    } }
  };

  function drawBg(now) {
    var light = stage.classList.contains("light");
    var col = light ? "16,38,43" : "246,244,238", k = light ? .9 : 1;
    P = {
      c: function (a) { return "rgba(" + col + "," + (a * k) + ")"; },
      amb: function (a) { return "rgba(227,163,59," + (a * (light ? 1.15 : 1)) + ")"; },
      tl: function (a) { return "rgba(14,154,163," + (a * (light ? 1.1 : 1)) + ")"; }
    };
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.globalAlpha = 1; cx.clearRect(0, 0, W, H);
    var sl = slides[cur], bg = sl && BG[sl.data.bg];
    if (!bg) return;
    var t = motion ? (now - bgStart) / 1000 : bg.still;
    cx.save(); try { bg.draw(t); } catch (e) {} cx.restore();
    // fade out toward the webcam side
    cx.save(); cx.globalCompositeOperation = "destination-out";
    var g = cx.createLinearGradient(980, 0, 1210, 0);
    g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,1)");
    cx.fillStyle = g; cx.fillRect(980, 0, W - 980, H);
    cx.restore();
  }
  function loop(t) {
    if ((motion && !document.hidden) || bgDirty) { drawBg(t); bgDirty = false; }
    requestAnimationFrame(loop);
  }

  applyMotion();
  fromHash();
  requestAnimationFrame(loop);
})();
