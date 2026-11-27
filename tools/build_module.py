#!/usr/bin/env python3
"""Bundle every module's video decks into one self-contained HTML file with a sections menu.

Usage (from the project root):
    python3 tools/build_module.py

Reads  Data Science Career transition Blue Print/ModuleN/VideoN_Slides.html (listed in MODULES below)
Writes Data Science Career transition Blue Print/Blueprint_Slides.html

The separate VideoN_Slides.html files stay the editable sources: edit them, then rerun this script.
To add a video or a module, add an entry to MODULES.
"""
import html
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COURSE_DIR = os.path.join(ROOT, "Data Science Career transition Blue Print")
OUT = os.path.join(COURSE_DIR, "Blueprint_Slides.html")

COURSE = "Data Science Career Transition Blueprint"
M1_SECTIONS = [
    {"file": "Video1_Slides.html", "title": "The identity of a data scientist", "acc": "amber",
     "about": "Who are you becoming? Five “is / is not” pairs, and the Morocco → Canada story.", "len": "~5 min", "fig": "mirror"},
    {"file": "Video2_Slides.html", "title": "The data roles, and what they pay", "acc": "teal",
     "about": "Analyst, scientist, engineer: one online store, three jobs, and salaries by region.", "len": "~12 min", "fig": "sign"},
    {"file": "Video3_Slides.html", "title": "The three types of data scientist", "acc": "coral",
     "about": "Machine learning, experimentation, causality, and why ice cream doesn’t cause sunburns.", "len": "~8 min", "fig": "trio"},
    {"file": "Video4_Slides.html", "title": "Connecting the dots: one real problem", "acc": "teal",
     "about": "Customer lifetime value, from the first meeting to the final result, skill by skill.", "len": "~20–25 min", "fig": "dots"},
]
M2_SECTIONS = [
    {"file": "Video1_Slides.html", "title": "Welcome, and why SQL comes first", "acc": "teal",
     "about": "SQL, Python, statistics, machine learning. Why a 1970s language still runs today’s data.", "len": "~3 min", "fig": "steps", "num": 1},
    {"file": "Video3_Slides.html", "title": "Python, part 1: pandas essentials", "acc": "amber",
     "about": "AI writes code, you still read it. What to focus on in pandas, and what to skip for now.", "len": "Slides + VS Code", "fig": "check", "num": 3},
    {"file": "Video4_Slides.html", "title": "Python, part 2: your checklist", "acc": "amber",
     "about": "NumPy, dates, charts and scikit-learn, then the full Python checklist.", "len": "Slides + VS Code", "fig": "clipboard", "num": 4},
    {"file": "Video5_Slides.html", "title": "Statistics: making sense of data", "acc": "coral",
     "about": "Mean vs median, spread, outliers, shape, correlation, then p-values and confidence intervals.", "len": "Slides + VS Code", "fig": "bell", "num": 5},
    {"file": "Video6_Slides.html", "title": "Machine learning: the essentials", "acc": "cream",
     "about": "Supervised vs unsupervised, then the 4 things to watch: regression or classification, train/test split, leakage, metrics.", "len": "~18–20 min", "fig": "gear", "num": 6},
]
M3_SECTIONS = [
    {"file": "Video1_Slides.html", "title": "How to approach a real-world project", "acc": "teal",
     "about": "One process, 11 steps: from the business problem to a saved model that predicts on new data.", "len": "Slides only", "fig": "path", "num": 1},
    {"file": "Video2_Slides.html", "title": "3 projects for your portfolio", "acc": "coral",
     "about": "Fraud detection, house prices, customer segmentation: the data, how to tackle each, how to measure it, and the trap.", "len": "Slides only", "fig": "trio", "num": 2},
]
MODULES = [
    {"dir": "Module1", "name": "Module 1", "theme": "The data scientist", "sections": M1_SECTIONS},
    {"dir": "Module2", "name": "Module 2", "theme": "Foundations", "sections": M2_SECTIONS},
    {"dir": "Module3", "name": "Module 3", "theme": "Portfolio", "sections": M3_SECTIONS},
]

# Added to every embedded deck: tells the main page about mouse moves (to show the back button),
# the O key (back to sections) and F (fullscreen for the whole page, so the back button still works).
BRIDGE = """<script>
(function () {
  if (window.parent === window) return;
  var last = 0;
  document.addEventListener("mousemove", function () {
    var now = Date.now(); if (now - last > 150) { last = now; parent.postMessage({ deck: "mousemove" }, "*"); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "o" || e.key === "O") { e.stopImmediatePropagation(); e.preventDefault(); parent.postMessage({ deck: "home" }, "*"); }
    else if (e.key === "f" || e.key === "F") { e.stopImmediatePropagation(); e.preventDefault(); parent.postMessage({ deck: "fullscreen" }, "*"); }
  }, true);
})();
</script>
"""

FIGS = {
    "mirror": '<circle cx="40" cy="40" r="12"/><path d="M40 52 V86 M26 116 L40 86 L54 116 M40 64 L62 50 L70 30"/><circle class="f" cx="78" cy="20" r="10"/><rect class="a" x="100" y="20" width="44" height="90" rx="22"/>',
    "sign": '<circle cx="40" cy="40" r="12"/><path d="M40 52 V86 M26 116 L40 86 L54 116 M40 64 L62 54 L76 40"/><path d="M110 10 V116"/><path class="a" d="M108 22 H82 L74 30 L82 38 H108 M112 50 H138 L146 58 L138 66 H112 M108 78 H82 L74 86 L82 94 H108"/>',
    "trio": '<circle cx="24" cy="44" r="10"/><path d="M24 54 V84 M14 114 L24 84 L34 114"/><circle cx="80" cy="44" r="10"/><path d="M80 54 V84 M70 114 L80 84 L90 114"/><circle cx="136" cy="44" r="10"/><path d="M136 54 V84 M126 114 L136 84 L146 114"/><path class="a" d="M30 62 L52 46"/><rect class="a" x="64" y="10" width="32" height="20" rx="4"/><circle class="a" cx="150" cy="24" r="9"/>',
    "steps": '<path class="a" d="M8 112 H58 V92 H8 Z"/><path d="M58 112 V72 H92 V52 H126 V32 H156 V112 Z"/><circle cx="33" cy="34" r="10"/><path d="M33 44 V68 M24 90 L33 68 L42 90 M33 54 L50 44 L60 26"/>',
    "check": '<circle cx="34" cy="44" r="11"/><path d="M34 55 V84 M22 114 L34 84 L46 114 M34 66 L58 58 L72 50"/><rect x="78" y="22" width="70" height="60" rx="8"/><path d="M90 40 H120 M90 54 H134 M90 68 H112"/><path class="a" d="M118 92 L128 102 L148 78"/>',
    "clipboard": '<circle cx="34" cy="44" r="11"/><path d="M34 55 V84 M22 114 L34 84 L46 114 M34 66 L62 72 M34 66 L66 56"/><rect x="74" y="20" width="64" height="88" rx="8"/><path class="a" d="M84 44 L90 50 L100 38 M84 68 L90 74 L100 62 M84 92 L90 98 L100 86"/><path d="M108 44 H128 M108 68 H128 M108 92 H124"/>',
    "bell": '<path class="a" d="M62 112 C92 112 96 30 112 30 C128 30 132 112 158 112"/><circle cx="30" cy="40" r="11"/><path d="M30 51 V82 M18 112 L30 82 L42 112 M30 62 L52 52 L68 46 M30 62 L16 82"/>',
    "gear": '<circle cx="30" cy="40" r="11"/><path d="M30 51 V82 M18 112 L30 82 L42 112 M30 62 L54 56 L72 52 M30 62 L16 82"/><circle class="a" cx="118" cy="62" r="28"/><circle cx="118" cy="62" r="9"/><path class="a" d="M118 26 V34 M118 90 V98 M82 62 H90 M146 62 H154 M93 37 L99 43 M137 81 L143 87 M93 87 L99 81 M137 43 L143 37"/>',
    "path": '<circle cx="22" cy="58" r="10"/><path d="M22 68 V92 M12 116 L22 92 L32 116 M22 76 L38 84"/><path class="a" d="M40 112 C60 112 56 84 76 84 C96 84 92 40 112 40 C132 40 128 70 150 70"/><circle class="f" cx="76" cy="84" r="6"/><circle class="f" cx="112" cy="40" r="6"/><circle class="f" cx="150" cy="70" r="7"/>',
    "dots":'<circle cx="30" cy="50" r="12"/><path d="M30 62 V90 M18 118 L30 90 L42 118 M30 72 L52 56 L66 34"/><path class="a" d="M82 30 L118 14 L150 50 L114 80 L80 66 Z"/><circle class="f" cx="82" cy="30" r="6"/><circle class="f" cx="150" cy="50" r="6"/><circle class="f" cx="80" cy="66" r="6"/>',
}


def count_slides(src):
    start = src.index('id="deck">') + len('id="deck">')
    data = json.loads(src[start:src.index("</script>", start)])
    return len(data["slides"])


def main():
    decks, titles, groups = [], [], []
    for m in MODULES:
        cards = []
        for j, s in enumerate(m["sections"], 1):
            j = s.get("num", j)  # number by video, so gaps (a video with no slides) stay visible
            src = open(os.path.join(COURSE_DIR, m["dir"], s["file"]), encoding="utf-8").read()
            n = count_slides(src)
            # Insert before the page's real (last) </body>; the deck code itself contains "</body>" inside a string.
            cut = src.rindex("</body>")
            decks.append(src[:cut] + BRIDGE + src[cut:])
            titles.append(f"{m['name']} · Section {j}: {s['title']}")
            cards.append(f'''      <button class="card" data-i="{len(decks) - 1}" style="--acc: var(--{s["acc"]})">
        <span class="go" aria-hidden="true">→</span>
        <svg class="fig" viewBox="0 0 160 120" aria-hidden="true">{FIGS[s["fig"]]}</svg>
        <span class="num">{html.escape(m["name"]).upper()} · SECTION {j}</span>
        <span class="h">{html.escape(s["title"])}</span>
        <span class="p">{html.escape(s["about"])}</span>
        <span class="meta"><span class="pill amb">{html.escape(s["len"])}</span><span class="pill">{n} slide{"s" if n != 1 else ""}</span></span>
      </button>''')
        count = len(m["sections"])
        groups.append(f'''    <section class="module">
      <h2 class="mhead"><span class="mname">{html.escape(m["name"])}</span><span class="mtheme">{html.escape(m["theme"])}</span>
        <span class="mcount">{count} section{"s" if count != 1 else ""}</span></h2>
      <div class="grid">
{chr(10).join(cards)}
      </div>
    </section>''')

    # JSON-encode the decks; "</" is escaped so a deck's own </script> can't end this script early.
    decks_js = json.dumps(decks, ensure_ascii=False).replace("</", "<\\/")
    titles_js = json.dumps(titles, ensure_ascii=False)
    total = len(decks)
    keys = f"<kbd>1</kbd>–<kbd>{min(total, 9)}</kbd>"

    page = PAGE.replace("{{COURSE}}", html.escape(COURSE)) \
               .replace("{{MODULES}}", "\n".join(groups)).replace("{{DECKS}}", decks_js).replace("{{TITLES}}", titles_js) \
               .replace("{{KEYS}}", keys).replace("{{NMOD}}", str(len(MODULES)))
    open(OUT, "w", encoding="utf-8").write(page)
    print(f"Wrote {os.path.relpath(OUT, ROOT)} ({len(MODULES)} modules, {total} sections, {len(page) // 1024} KB)")


PAGE = r'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Blueprint Slides</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
<!-- Built by tools/build_module.py from the VideoN_Slides.html files. Edit those, then rebuild. -->
<style>
  :root {
    --bg: #10262B; --card: #15333A; --line: #23434A; --line2: #2D5059;
    --cream: #F6F4EE; --amber: #E3A33B; --teal: #0E9AA3; --coral: #D9775B; --muted: #8FA3A6;
    --serif: "Libre Baskerville", Georgia, "Times New Roman", serif;
    --sans: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { height: 100%; }
  body { background: var(--bg); color: var(--cream); font-family: var(--sans); -webkit-font-smoothing: antialiased; }

  /* ---------- sections page ---------- */
  #menu { min-height: 100%; }
  body.playing #menu { display: none; }
  .wrap { max-width: 1120px; margin: 0 auto; padding: 64px 24px 80px; }
  @media (max-width: 600px) { .wrap { padding: 36px 16px 56px; } }
  .kicker { font: 700 14px/1 var(--sans); letter-spacing: .22em; color: var(--amber); margin-bottom: 18px; text-transform: uppercase; }
  h1 { font: 700 clamp(40px, 6vw, 68px)/1.1 var(--serif); }
  h1 em { font-style: normal; color: var(--amber); }
  .lead { font: 400 clamp(17px, 2vw, 21px)/1.55 var(--sans); color: #C9D3D3; max-width: 640px; margin-top: 18px; }
  .rule { width: 120px; height: 4px; background: var(--amber); border-radius: 2px; margin: 32px 0 44px; }
  .module + .module { margin-top: 60px; }
  .mhead { display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px 16px; margin-bottom: 22px; padding-bottom: 14px; border-bottom: 1px solid var(--line); }
  .mname { font: 700 30px/1.2 var(--serif); }
  .mtheme { font: italic 400 24px/1.2 var(--serif); color: var(--amber); }
  .mcount { font: 600 14px/1 var(--sans); letter-spacing: .12em; text-transform: uppercase; color: var(--muted); margin-left: auto; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 22px; }
  .card { all: unset; box-sizing: border-box; cursor: pointer; position: relative; display: flex; flex-direction: column; background: var(--card);
    border: 1px solid var(--line); border-top: 5px solid var(--acc); border-radius: 18px; padding: 26px 26px 24px;
    transition: transform .2s, border-color .2s, box-shadow .2s; }
  .card:hover, .card:focus-visible { transform: translateY(-3px); border-color: var(--acc); box-shadow: 0 16px 40px rgba(0,0,0,.25); }
  .card:focus-visible { outline: 2px solid var(--acc); outline-offset: 3px; }
  .card .num { font: 700 13px/1 var(--sans); letter-spacing: .2em; color: var(--acc); margin-bottom: 14px; }
  .card .h { font: 700 24px/1.25 var(--serif); }
  .card .p { font: 400 15px/1.55 var(--sans); color: #C9D3D3; margin-top: 10px; }
  .card .meta { display: flex; gap: 8px; flex-wrap: wrap; margin-top: auto; padding-top: 20px; }
  .card .go { position: absolute; right: 22px; top: 22px; color: var(--acc); font: 700 22px var(--sans); transition: transform .2s; }
  .card:hover .go { transform: translateX(4px); }
  .fig { width: 120px; height: 90px; margin: -4px 0 12px -6px; color: var(--cream); }
  .fig * { fill: none; stroke: currentColor; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
  .fig .a { stroke: var(--acc); }
  .fig .f { fill: var(--acc); stroke: none; }
  .pill { font: 600 13px/1 var(--sans); padding: 7px 11px; border-radius: 20px; background: rgba(14,154,163,.16); color: #8FD8DC; border: 1px solid rgba(14,154,163,.4); }
  .pill.amb { background: rgba(227,163,59,.14); color: #F0C27A; border-color: rgba(227,163,59,.4); }
  .tips { margin-top: 48px; border-top: 1px solid var(--line); padding-top: 28px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 18px; }
  .tips div { font: 400 14px/1.6 var(--sans); color: var(--muted); }
  kbd { font: 600 12px ui-monospace, Menlo, monospace; color: var(--amber); border: 1px solid var(--line2); border-radius: 5px; padding: 2px 6px; }

  /* ---------- slides view ---------- */
  #player { position: fixed; inset: 0; display: none; background: var(--bg); }
  body.playing #player { display: block; }
  #player iframe { width: 100%; height: 100%; border: 0; display: block; }
  #back { position: fixed; left: 16px; top: 16px; z-index: 5; font: 600 15px/1 var(--sans); color: var(--cream); background: rgba(8,20,23,.88);
    border: 1px solid var(--line2); border-radius: 30px; padding: 10px 16px; cursor: pointer; opacity: 0; pointer-events: none; transition: opacity .3s; }
  body.showback #back { opacity: 1; pointer-events: auto; }
  #back:hover, #back:focus-visible { border-color: var(--amber); color: var(--amber); outline: none; }
</style>
</head>
<body>
<main id="menu">
  <div class="wrap">
    <div class="kicker">{{COURSE}}</div>
    <h1>Course slides: <em>choose a section</em></h1>
    <p class="lead">{{NMOD}} modules. Open a section's slides, press <b>F</b> for fullscreen, and click through while you record.</p>
    <div class="rule"></div>
{{MODULES}}
    <div class="tips">
      <div>Press {{KEYS}} to open a section, counting across modules.</div>
      <div>In the slides: <kbd>→</kbd> / click next, <kbd>←</kbd> back, <kbd>F</kbd> fullscreen, <kbd>N</kbd> notes, <kbd>H</kbd> help.</div>
      <div>Move the mouse to show <b>← Sections</b>, or press <kbd>O</kbd>. The button hides itself, so it stays out of recordings.</div>
    </div>
  </div>
</main>

<div id="player"></div>
<button id="back" type="button">← Sections</button>

<script>
(function () {
  "use strict";
  var DECKS = {{DECKS}};
  var TITLES = {{TITLES}};
  var body = document.body, player = document.getElementById("player"), back = document.getElementById("back");
  var baseTitle = document.title, hideT = null, current = -1;

  function showBack() {
    body.classList.add("showback"); clearTimeout(hideT);
    hideT = setTimeout(function () { body.classList.remove("showback"); }, 2200);
  }
  function open(i, fromHash) {
    if (!DECKS[i]) return;
    close(true);
    var f = document.createElement("iframe");
    f.setAttribute("aria-label", TITLES[i]); // aria-label, not title: a title shows a hover tooltip in recordings
    f.setAttribute("allow", "fullscreen"); f.setAttribute("allowfullscreen", "");
    f.srcdoc = DECKS[i];
    player.appendChild(f);
    current = i; body.classList.add("playing"); document.title = TITLES[i];
    f.addEventListener("load", function () { try { f.contentWindow.focus(); } catch (e) {} });
    if (!fromHash) history.pushState({ s: i }, "", "#section-" + (i + 1));
    showBack();
  }
  function close(keepHistory) {
    player.innerHTML = ""; // unloading the deck stops its animations
    if (current < 0) return;
    current = -1; body.classList.remove("playing", "showback"); document.title = baseTitle;
    if (!keepHistory) history.pushState({}, "", location.pathname + location.search);
    var card = document.querySelector('.card[data-i="0"]'); if (card) card.focus({ preventScroll: true });
  }
  function fromHash() {
    var m = location.hash.match(/^#section-(\d+)/);
    if (m) open(+m[1] - 1, true); else close(true);
  }

  document.querySelectorAll(".card").forEach(function (c) { c.addEventListener("click", function () { open(+c.dataset.i); }); });
  back.addEventListener("click", function () { close(); });
  document.addEventListener("mousemove", function () { if (current >= 0) showBack(); });
  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (current < 0 && /^[1-9]$/.test(e.key)) open(+e.key - 1);
    else if (current >= 0 && (e.key === "o" || e.key === "O")) close();
  });
  window.addEventListener("message", function (e) {
    var d = e.data || {};
    if (d.deck === "mousemove") showBack();
    else if (d.deck === "home") close();
    else if (d.deck === "fullscreen") {
      if (!document.fullscreenElement) { var p = document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); if (p && p.catch) p.catch(function () {}); }
      else document.exitFullscreen();
    }
  });
  window.addEventListener("popstate", fromHash);
  fromHash();
})();
</script>
</body>
</html>
'''

if __name__ == "__main__":
    main()
