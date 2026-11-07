# Slides brief: Blueprint Module 1, Video 4 — "Connecting the dots: one real problem"

## Context: how and why these slides are used

- The course is the **Data Science Career Transition Blueprint**, for people switching into data science.
- Salma records with **OBS**. These slides play **behind her** as the background, while she talks on camera.
- Her webcam is a **round bubble in the bottom-right corner** of the screen. Keep the **right side empty** so nothing gets hidden behind her.
- The slides **don't replace what she says**. They show the key words, options and tables, so viewers can follow and remember.
- Video length: about 20–25 minutes, 17 slides. This is the longest video of the module.
- Same example company as Videos 2 and 3: **an online store.** The video follows **one real problem, from the first meeting to the final result**: predicting **Customer Lifetime Value (CLV)**.

## Layout and style (same as Videos 1–3)

- **Size:** 16:9, 1920 × 1080 px.
- **Text area:** the left ~65% of the slide (up to about x = 1230 px). The **right ~35% stays empty** for the webcam.
- **One idea per slide.** Few words, big text.
- **Colors:** dark teal background `#10262B`, cream text `#F6F4EE`, amber accent `#E3A33B`, teal accent `#0E9AA3`. Light slides: cream background `#F6F4EE`, dark text `#10262B`.
- **Fonts:** Libre Baskerville (titles), DM Sans (everything else).
- Small label at the top of every slide: `MODULE 1 · VIDEO 4`
- **Tables:** the two big tables (slides 9 and 14) have a lot of content. Use light slides, keep the font at least 24px, and shorten cell text if needed rather than shrinking it. If a table doesn't fit in the left 65%, split it across two slides.
- **The 3 options (slides 6–8) use the same layout every time**: letter, name, what it does, needs, limit, "used by."

## The slides

### Slide 1 — Title
- Title: **One real problem, start to finish**
- Subtitle: How the skills connect

### Slide 2 — The problem with how we learn
- Four separate boxes, not connected: `Python` `SQL` `Statistics` `Machine learning`
- Line under it: **Learned one by one. Never connected.**

### Slide 3 — The business problem
- A speech bubble from **"Marketing VP"**:
  > "We spend a lot to get new customers. Many buy once… and disappear. We want to grow profit, not just sales."
- Small line: **Nobody said "build a model."**

### Slide 4 — Ask before you code
- Title: **Your first job: ask questions**
- List:
  - What decision will this help you make?
  - Who will use the result?
  - How far ahead do you need to see?
  - What data do we have?
  - By when?

### Slide 5 — The reframed problem
- Big text: **Estimate how much each customer will be worth over the next 12 months.**
- Subtitle: So marketing can spend more on high-value customers, and less on low-value ones.
- Label: **= Customer Lifetime Value (CLV)**
- Small tag at the bottom: Skills used so far: `Business understanding` `Communication` · **Zero code**

### Slide 6 — Option A: RFM
- Letter: **A**
- Name: **Look at the past: RFM segments**
- Three small cards: **R**ecency (how recently?) · **F**requency (how often?) · **M**onetary (how much?)
- Needs: the order table · Limit: **describes the past, doesn't predict**

### Slide 7 — Option B: probabilistic model
- Letter: **B**
- Name: **Predict with statistics: BG/NBD + Gamma-Gamma**
- Two parts:
  - **BG/NBD** → how many future orders? Still active?
  - **Gamma-Gamma** → how much per order?
  - **Combined → CLV per customer**
- Needs: **order history only** (who, when, how much)
- Limit: for stores where customers leave silently. **Not for subscriptions.**
- Small line: Used by: Wharton & London Business School research, tested on an online music store

### Slide 8 — Option C: machine learning
- Letter: **C**
- Name: **Predict with machine learning**
- Inputs (as small tags): `Purchases` `Returns` `Website visits` `Profile`
- Needs: **2+ years of data** (1 year to learn from + 1 year to predict)
- Limit: needs the most data and the most work
- Small line: Used by: ASOS, online fashion retailer (130+ features)

### Slide 9 — Options side by side (light slide, table)

| Option | Data needed | Gives you | Limit |
|---|---|---|---|
| **A. RFM** | Order table | Segments, fast | Past only |
| **B. BG/NBD + Gamma-Gamma** | Order history only | CLV per customer | Not for subscriptions |
| **C. Machine learning** | 2+ years, many data types | Most flexible | Most data and work |

### Slide 10 — Tip: ranking
- Big text: **Marketing often needs the ranking, not the exact dollar amount.**
- Subtitle: Who's in the top group?

### Slide 11 — Our reality
- Title: **The constraints**
- Three tags:
  - `18 months of data`
  - `No profile data`
  - `Results in 4 weeks`
- Option C crossed out or greyed: **C ✗ not enough history**

### Slide 12 — The plan
- A simple timeline, left to right:
  - **Week 1:** Option A → marketing uses it right away
  - **Then:** Option B → the real prediction
  - **Phase 2:** Option C → once there's more data
- Line under it: *With 3 years of data and profile data, C would be the answer.*

### Slide 13 — Key sentence
- Big statement slide (accent background):
  **The best solution isn't the fanciest one. It's the one that fits the data, the deadline, and the decision.**

### Slide 14 — Doing the work, skill by skill (light slide, table)

| Stage | What happens | Skill |
|---|---|---|
| 1. Understand | Questions, reframing | Business, communication |
| 2. Choose | Options A–C, decision | Judgment |
| 3. Get the data | Join tables, remove cancellations | **SQL** |
| 4. Explore | Spending is very uneven | **Python, statistics** |
| 5. Model | Fit the model | **Statistics, ML** |
| 6. Evaluate | Learn on the past, test on later months | **Statistics, judgment** |
| 7. Communicate | One table + one chart | **Storytelling** |
| 8. Production | Score monthly, monitor | **ML engineering** |

(If it's too tall, split it into two slides: stages 1–4 and 5–8.)

### Slide 15 — Reading the result
- Left, crossed out: ~~"The model has a good error metric."~~
- Right, highlighted: **"These 2,000 customers are expected to bring 60% of next year's profit. Here's where we should spend."**
- Small label: example only
- Line at the bottom: **Always say the limits.** For brand-new customers, we don't have enough history yet.

### Slide 16 — Other problems, other tools
- Title: **Different problem → different approach**
- Four cards:
  - **Forecasting**: how many orders next month?
  - **Anomaly detection**: is something strange happening?
  - **Simple rules + alerts**: value outside the range → alert
  - **Causal analysis**: did our action cause the result?
- Line at the bottom: **First question, always: what data do we have, and what can't it tell us?**

### Slide 17 — Close
- The four boxes from slide 2 again, **now connected with arrows**: `SQL` → `Python` → `Statistics` → `ML` → `Communication`
- Title: **Not separate subjects. Steps in one story.**
- Small line: Next: Module 2, the foundations →
