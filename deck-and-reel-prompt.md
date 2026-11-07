# Prompt: turn a script into an animated HTML deck (and optionally an Instagram reel)

How to use this file:
- **Slides only** (for example, slides playing behind you while you record with OBS): copy **Parts A and D**.
- **Slides and reel:** copy **Parts A, B and D**.
- **AI-generated footage** (Runway, Sora, Veo, Kling): use **Part C** on its own. It's a separate prompt.

Fill in the `[brackets]` first. If you have a slides brief for the video (for example `Module1/Video1_Slides_Brief.md`), paste it as the script. Where the brief and this prompt disagree, the brief wins.

---

## Part A: the HTML deck

### Your task
Turn my script or slides brief into **one self-contained HTML file** that I present by clicking through, or that plays behind me while I record.

### My inputs
- **Script or slides brief:** [paste it]
- **Audience:** [for example: people switching careers into data science]
- **Length:** [for example: about 5 minutes, about 8 slides]
- **Presenter name:** [name]
- **Tone:** [for example: warm, confident, plain English]
- **Recording setup:** [for example: OBS, webcam as a round bubble in the bottom-right corner]
- **Brand:** [colours and fonts, or "use the defaults below"]
- **Facts I can stand behind:** [real numbers, roles, places, tools. Use only these. Never invent statistics, quotes, customers or results.]

### Step 1: plan before coding
Unless I say "just build it", reply first with:
- The **slide list**: each slide's layout, title, and the one idea it carries.
- For every animated slide: what the animation **shows happening**, and what each click reveals.

Wait for my approval, then build.

### File and structure
- One `.html` file. All code inline, no libraries, no images from the web.
- **Fonts:** use the brand fonts from Google Fonts if the brief names them, with system fallbacks (for example Georgia for serif) so it still works offline. Otherwise use system font stacks.
- All slide text lives in **one JSON block**, `<script type="application/json" id="deck">`, so I can edit text without touching code. Include a `_help` key that explains every field and setting.
- A fixed **1920 × 1080 stage**, scaled with `transform: scale()` to fit any window and centred. Design in stage pixels.
- If the JSON has a syntax error, show a readable message with the approximate line, never a blank page.

### Webcam-safe layout (when I record with a webcam bubble)
- All text and visuals stay in the **left ~65%** of the stage (x ≤ 1230). The **right ~35% stays empty**, plain background.
- Background animations also **fade out before x ≈ 1200**.
- Nothing important in the bottom-right corner.

### Look
- **One background colour for every slide.** Don't alternate light and dark slides unless I ask.
- Defaults if no brand is given: dark teal `#10262B` background, cream text `#F6F4EE`, amber accent `#E3A33B` (labels, numbers, highlights), teal accent `#0E9AA3`, muted grey `#7E9396` (weak or rejected ideas). Titles in Libre Baskerville, everything else in DM Sans.
- Cards on the dark background use a slightly lighter teal (for example `#15333A`) with a subtle border.
- A small label at the top of every slide, for example `MODULE 1 · VIDEO 1`.
- **One idea per slide.** Few words, big text, no paragraphs. Titles 76–112px, main statements about 58px, supporting lines 31–36px.
- Use colour for meaning, consistently: amber for emphasis, teal for the "right" idea, grey for the "wrong" idea.

### Text markup inside the JSON
- `*word*` = amber, `_word_` = teal, `~word~` = muted grey, `\n` = line break. Escape HTML before applying the markup.
- These marks clash with code identifiers such as `user_id` or `a*b`. If the script contains code, use `[[amber:word]]`-style markup instead.

### Slide layouts (`kind`)
| kind | Use for | Content |
|---|---|---|
| `title` | Opening | Label, big two-line title (each line rises in with a stagger), amber rule, subtitle, plus a **stick-figure hero scene** on the right side of the text area |
| `pair` | A contrast: "X is… / is not…" | Number (01–05) and progress dots. **IS NOT first, on the left; IS on click, on the right.** One supporting line under both. See "Contrast slides" below. |
| `journey` | A before → after story | Two cards, for example a place and role before and after, with **flags**, a stick figure and **tool icons**. A plane flies between them. A line under both says what stayed the same. |
| `close` | Ending | Big quote, second line, "Next: …" with a nudging arrow, plus a stick-figure hero scene |
| `statement` | A big claim | Question first; the next click shrinks it and reveals the answer |
| `split` / `full` | Idea + picture, or a process | Bullets revealed per click, or a full-width animated visual with one caption that changes per click |

### Contrast slides (`pair`): weak first, strong second
- **On arrival:** the IS NOT side appears. The text is muted grey and **flickers in weakly**. Above it, a **struggling stick figure** shakes, sweats, has "?" marks, gets rained on or slides back.
- **On one click:** the IS side lands. The text **slams in** (scale down from big with a blur-to-sharp effect), an amber underline draws under it, and a **strong stick figure pops in**: upright, confident, glowing accents.
- **At the same moment,** the IS NOT text gets **crossed out** and its whole column fades to grey.
- The **supporting line under the pair is static.** No small nudge or slide-up animation on it.
- Choose the figure scenes from the meaning of each pair. Examples:

| IS NOT (struggling) | IS (strong) |
|---|---|
| Hunched over a laptop, typing in a panic | Standing tall, holding up a glowing lightbulb |
| Knees shaking under a wobbling stack of models | Detective hat, magnifying glass sweeping data, "!" on the anomaly |
| Curled up alone in a corner under a rain cloud | Pointing at a rising chart, with a speech bubble |
| Frozen at a two-way signpost, hands on head | Calm on a tightrope, balancing 70% / 30% |
| Pushing a "99.9%" block uphill, sliding back | On a summit, planting a waving flag |

- In the JSON, each pair names its scenes (`figNot`, `figIs`) so I can swap them.

### Stick figures
- Draw them as **inline SVG** with round line caps: a head circle, body and limb strokes, simple props.
- Weak figures are muted grey; strong figures are cream with amber and teal accents.
- Animate them with CSS keyframes (shake, sway, sweat drips, rain, pop-in, bob, wave). Pause the animations when their slide isn't showing.
- With motion off, each figure must still read correctly as a still pose. For example, give walking legs a slightly open base angle so they don't collapse into one line.

### Journey slides: flags and tool icons
- Flags as inline SVG with a gentle wave (for example Morocco: red with a green pentagram; Canada: red-white-red with the maple leaf).
- Tool icons as **simple inline SVG tiles in the brand's colour**, popping in one by one, with the name underneath: Python (blue and yellow snakes), SQL (a database cylinder, since SQL has no company logo), Excel (green "X" tile), SPSS (red bar-chart tile), EViews (blue line-chart tile).
- Use one element that **stays identical in both cards**, for example the same glowing lightbulb above the stick figure, to show what didn't change. On the last click it glows brighter in both cards at once.
- Keep role names on one line (`white-space: nowrap`) so both cards stay the same height.

### Animation rules
- **Every animation must carry meaning:** a mechanism, a contrast, a change. If an animation only moves something a little, leave it out.
- Build visuals with inline SVG, CSS keyframes and small `requestAnimationFrame` loops. No libraries.
- Each slide's loops and timers stop when the slide is left.
- **Background animation: use it sparingly.** The default is a faint, topic-related animation on the **title slide only** (for example a statistics bell curve that builds from falling data points), with a small bottom-left label such as `DATA SCIENCE PIPELINE · 01 STATISTICS`. The other slides keep a plain background. You can include optional background stages (linear algebra grid, data collection, ETL, ingestion, feature selection, model selection, training and evaluation) and switch them on per slide with a `bg` field, but leave them off unless I ask.
- Respect `prefers-reduced-motion`. **M** toggles motion. With motion off, every slide shows its final state, never a blank or half-drawn one.

### Clicks and steps
- Any element with `data-step="n"` fades in on click `n`; text also slides up a little. Step 0 is visible on arrival.
- A slide's number of clicks is its highest step. Keep it low: **one click per contrast slide, two on the journey slide.**
- The slide also gets classes `r1`, `r2`… as steps are reached, so earlier elements can react (for example, strike out IS NOT when IS lands).
- Going back from the first step of a slide opens the previous slide fully built.
- Setting `autoBuild: true` plays each slide's steps by itself, so I click only once per slide.

### Presenter controls
- → ↓ Space PgDn = next. ← ↑ PgUp Backspace = previous. Click = next; the left edge goes back. Swipe on touch screens.
- Home / End, number + Enter to jump, **F** fullscreen, **B** black screen, **M** motion, **H** help.
- **N** opens speaker notes in a **separate window**, so OBS doesn't record them.
- **P** toggles the progress bar and slide counter. They are **hidden by default**, because they would show in the recording.
- A URL hash such as `#5.1` (slide 5, step 1), so any state can be opened directly.
- Every slide has `notes`: what to say, in my voice, 1 to 3 sentences, **in the same order as the reveals**.

---

## Part B: the Instagram reel (optional)

### Reel mode in the same file
- Opening the file with `?reel` switches to a **1080 × 1920 vertical stage** that plays on its own timeline. No clicks.
- Reuse the same visuals, rearranged for portrait: title on top, visual in the middle, caption below.
- **Safe zones:** nothing important in the top 250px or bottom 400px.
- **Hook in the first 2 seconds.** Scenes of 3 to 6 seconds, one on-screen line of 8 words or fewer each, very large type, readable with the sound off.
- End with a call to action. Show a small progress line at the top. Total length: [seconds].
- Drive every animation from one timeline clock and expose **`window.__seek(ms)`**, so any frame can be rendered exactly.

### Exporting the MP4
Write `export-reel.mjs`, a Node script that:
1. Opens the file with `?reel` in headless Chrome (Puppeteer) at 1080 × 1920, with the same fonts as the browser.
2. Steps through the timeline with `__seek`, 1/30 s at a time, taking a screenshot of each frame. Don't record in real time, or the video will stutter.
3. Encodes the frames with ffmpeg to H.264 MP4 (`-r 30 -pix_fmt yuv420p -movflags +faststart`).

Include the exact install and run commands, and a **voiceover script with timestamps** that matches the scenes.

---

## Part C: a prompt for AI video generators

Use this only if you want AI-generated footage instead of recording the HTML. These tools are poor at readable text, so generate visuals without text and add the words afterwards in CapCut or Instagram's editor.

> Create a 9:16 vertical video, [length] seconds, for Instagram Reels, explaining [topic] to [audience].
> Style: minimal motion graphics on a deep teal background (#10262B), cream line-art stick figures (#F6F4EE) with amber (#E3A33B) and teal (#0E9AA3) accents, smooth motion, no logos, **no text or letters anywhere in the frame**.
> Scenes:
> 1. (0–3 s) [hook visual, for example: a grey stick figure hunched over a laptop, shaking]
> 2. (3–7 s) [for example: a cream stick figure pops up beside it, holding a glowing amber lightbulb]
> 3. … [one line per scene, describing only what moves]
> Camera: slow push-ins, no cuts faster than 2 seconds. Leave the top 15% and bottom 20% of the frame visually calm for captions.

Then add, in your editor, one caption of 8 words or fewer per scene, your voiceover, and music.

---

## Part D: testing before you hand it over
- Check that the JSON parses, and run `node --check` on the extracted JavaScript.
- Take headless Chrome screenshots of **every slide**, at step 0 and at its final step (`#n.s`, `--force-prefers-reduced-motion`). Look at each one for:
  - overlaps, cut-off text, and long words wrapping onto their own line;
  - anything reaching into the webcam zone (x > 1230);
  - unequal card heights;
  - figures that look broken as a still frame;
  - background animations competing with the text.
- Fix what you find and take the screenshots again.
- Report what you checked, and anything you couldn't check, such as smooth playback.
