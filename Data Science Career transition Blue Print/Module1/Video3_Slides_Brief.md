# Slides brief: Blueprint Module 1, Video 3 — "The three types of data scientist"

## Context: how and why these slides are used

- The course is the **Data Science Career Transition Blueprint**, for people switching into data science.
- Salma records with **OBS**. These slides play **behind her** as the background, while she talks on camera.
- Her webcam is a **round bubble in the bottom-right corner** of the screen. Keep the **right side empty** so nothing gets hidden behind her.
- The slides **don't replace what she says**. They show the key words and examples, so viewers can follow and remember.
- Video length: about 8 minutes, 10 slides.
- Same example company as Video 2: **an online store.**

## Layout and style (same as Videos 1 and 2)

- **Size:** 16:9, 1920 × 1080 px.
- **Text area:** the left ~65% of the slide (up to about x = 1230 px). The **right ~35% stays empty** for the webcam.
- **One idea per slide.** Few words, big text.
- **Colors:** dark teal background `#10262B`, cream text `#F6F4EE`, amber accent `#E3A33B`, teal accent `#0E9AA3`. Light slides: cream background `#F6F4EE`, dark text `#10262B`.
- **Fonts:** Libre Baskerville (titles), DM Sans (everything else).
- Small label at the top of every slide: `MODULE 1 · VIDEO 3`
- **Slides 3, 4 and 5 (the three types) use the same layout every time**, so they look like a set: number, type name, main question, an online-store example, skills as small tags.
- Optional: give each type its own accent color and reuse it on the summary slide (e.g. ML = teal, Experimentation = amber, Causality = a third color like soft coral `#D9775B`).

## The slides

### Slide 1 — Title
- Title: **"Data scientist" isn't one job**
- Subtitle: The 3 types of data scientist

### Slide 2 — Overview
- Title: **Three types**
- Three cards in a row:
  - **01 · Machine learning**
  - **02 · Experimentation**
  - **03 · Causality**

### Slide 3 — Type 1: Machine learning
- Number: **01**
- Type: **Machine Learning Data Scientist**
- Main question: **What will happen?**
- What they do: builds models that learn patterns from data, to predict
- Online-store examples:
  - Which customers will leave next month?
  - Is this transaction fraud?
  - How much will this customer spend next year?
- Skills: `Python` `Machine learning` `Feature engineering` `Model evaluation`

### Slide 4 — Type 2: Experimentation
- Number: **02**
- Type: **Experimentation Data Scientist**
- Main question: **Did this change really work?**
- What they do: designs and analyzes experiments, like A/B tests
- Visual: a simple A/B split:
  - **A:** old checkout page (50% of customers)
  - **B:** new checkout page (50% of customers)
  - → Did sales really go up? **Or was it just luck?**
- Skills: `Statistics` `A/B testing` `Hypothesis testing` `Sample size`

### Slide 5 — Type 3: Causality
- Number: **03**
- Type: **Causal Inference Data Scientist**
- Main question: **Why did it happen?**
- What they do: finds the real cause behind a signal, not just what moves together
- Skills: `Deep statistics` `Causal inference methods`

### Slide 6 — Correlation is not causation
- Big text: **Moving together ≠ one causes the other**

### Slide 7 — The ice cream example
- Title: **Does ice cream cause sunburns?**
- Visual:
  - 🍦 Ice cream sales ↑ and 🔥 Sunburns ↑ (they rise together)
  - Then reveal the real cause above both: ☀️ **Hot, sunny weather**, with arrows pointing down to **both** ice cream and sunburns
- Small label: **The hidden cause = a "confounder"**
- (Simple icons or emoji are fine. If possible, show the weather arrow as a second step, so the "aha" lands.)

### Slide 8 — The business example: loyalty program
- Title: **Does the loyalty program make customers spend more?**
- Two options side by side:
  - **A:** The program makes people spend more
  - **B:** People who already spend a lot are the ones who join
- Small line at the bottom: You can't force customers to quit the program, so you can't just run an A/B test.

### Slide 9 — Summary table

| | Main question | Online-store example | Core skills |
|---|---|---|---|
| **Machine learning** | What will happen? | Which customers will leave next month? | Python, ML, model evaluation |
| **Experimentation** | Did this change work? | Did the new checkout page increase sales? | Statistics, A/B testing |
| **Causality** | Why did it happen? | Does the loyalty program cause higher spending? | Deep statistics, causal methods |

### Slide 10 — Close
- Title: **Predict? Test? Or find the real cause?**
- Subtitle: Many jobs mix two of them.
- Small line: Next: one real problem, from the first meeting to the final result →
