# Slides brief: Blueprint Module 3, Video 1 — How to approach a real-world data science project (13 slides)

## Context

- Same course, same setup as Modules 1 and 2: Salma records with **OBS**, the slides play **behind her**, and her webcam is a **round bubble in the bottom-right corner**.
- **Module 3 is "Portfolio."** This first video shows the **process** a data scientist follows on a real project, from the business problem to a saved model. The next video will introduce the 3 portfolio projects, so **no specific project appears here**.
- This video is **slides only** (no VS Code). The slides carry the whole video.
- This time the slides are **animated**: elements appear one by one. Each slide below lists its **build order** (what appears first, second, and so on). Simple fades or slide-ins are enough; nothing flashy.
- **The animations must play automatically, without clicking.** As soon as a slide appears, its elements build one after the other on their own (in PowerPoint/Keynote: set every animation to start "After previous", with a delay of about **2–3 seconds** between elements). Salma only clicks to move to the next slide.
- Keep the whole build of a slide under about **15–20 seconds**, so everything is on screen while she's still talking about it.

## Layout and style (same as Modules 1 and 2)

- **Size:** 16:9, 1920 × 1080 px.
- **Text area:** the left ~65% of the slide (up to about x = 1230 px). The **right ~35% stays empty** for the webcam.
- **Colors:** dark teal background `#10262B`, cream text `#F6F4EE`, amber accent `#E3A33B`, teal accent `#0E9AA3`, coral `#D9775B` (use coral for warnings).
- **Fonts:** Libre Baskerville (titles), DM Sans (everything else).
- Small label at the top of every slide: `MODULE 3 · VIDEO 1`
- Same stick-figure illustration style as the Module 2 slides.

### A visual thread through the video

Show a small **progress bar of the steps** at the bottom of slides 2 to 12, with the current step highlighted in amber, so viewers always know where they are:

`Problem · Data · Method · EDA · Features · Split · Baseline · Stronger model · Compare · Tune · Save`

## The slides

### Slide 1 — Title
- Title: **How to approach a real-world data science project**
- Subtitle: **One process. Every project.**
- Visual: the 11 steps as small connected dots on a winding path, with a stick figure at the start.
- Build: title → subtitle → path draws itself from left to right.

### Slide 2 — Start with the problem
- Title: **Start with the problem, not the data**
- Three short questions, one by one:
  1. **What decision will this help the business make?**
  2. **Who will use the result?**
  3. **What does a mistake cost?**
- Visual: a stick figure talking with a "business" figure (speech bubbles).
- Build: title → visual → question 1 → 2 → 3.

### Slide 3 — Understand your data
- Title: **What data do you have?**
- Three short lines:
  - **Where does it come from?**
  - **How much history do you have?**
  - **Do you have the answer (the label)?**
- Visual: a few table icons connected to a magnifying glass.
- Build: title → table icons → each line one by one. The last line ("the label") is highlighted in amber, because it leads to the next slide.

### Slide 4 — Choose the method
- Title: **Choose the right method**
- Visual: a simple decision tree:
  - Top box: **Do you have a label?**
    - **Yes → Supervised**
      - **Predicting a number? → Regression**
      - **Predicting a category? → Classification**
    - **No → Unsupervised** (e.g. finding groups: clustering)
- Build: title → top box → "Yes / No" branches → regression and classification boxes last.

### Slide 5 — Deeper EDA
- Title: **Explore before you model**
- Subtitle in amber: **Goal: understand your data, and find what can help predict the target**
- Four small icon cards, appearing one by one:
  - **Missing values** (empty cell icon)
  - **Outliers** (a dot far from the others)
  - **Distributions** (small histogram)
  - **Relationships with the target** (small scatter plot)
- Build: title → subtitle → the 4 cards one by one.

### Slide 6 — Prepare the features
- Title: **Prepare your features**
- Visual: raw table → arrow → clean table ready for the model.
- Three short lines: **Clean** · **Transform** · **Create new features**
- Small example under it (grey): *e.g. the month from a date, a ratio between two columns*
- Build: title → raw table → arrow → clean table → 3 lines → example.

### Slide 7 — Train/test split
- Title: **Split your data: train and test**
- Visual: one long bar split into **Train ~75%** (teal, "the model learns here") and **Test ~25%** (amber, "kept aside for the final check").
- Second line under it: **Predicting the future? Split by time** (past → train, later period → test), with a small clock icon.
- Warning box (coral): **Averages, scaling, filling missing values… learn them from the training set only, or you create leakage.**
- Small grey note at the bottom: *Some projects also use a validation set.*
- Build: title → bar → time split line → warning box → note.

### Slide 8 — Start with a baseline
- Title: **Start simple: the baseline**
- Two steps, like stairs:
  1. **The simplest guess:** always predict the average, or the most common answer
  2. **A simple model:** linear regression (numbers) or logistic regression (categories)
- Line at the bottom, in amber: **Does well? The relationship is probably mostly linear.**
- Visual: a straight line through a cloud of dots.
- Build: title → step 1 → step 2 → straight-line visual → bottom line.

### Slide 9 — Try a stronger model
- Title: **Not enough? Try a stronger model**
- Visual side by side: the **straight line** missing a curved cloud of dots (left), and a **curved line** following it (right).
- Labels under the right visual: **Tree-based models · Boosting** (e.g. random forest, XGBoost)
- Line at the bottom: **They can capture non-linear relationships.**
- Build: title → left visual → right visual → labels → bottom line.

### Slide 10 — Compare and choose
- Title: **Is the stronger model worth it?**
- Visual: a small comparison table with 3 rows (Simplest guess · Logistic regression · Boosting) and one column "Score", with the scores going up, plus a small "simple ↔ complex" scale.
- Line at the bottom: **Choose the simplest model that does the job.**
- Build: title → table rows one by one → scale → bottom line.

### Slide 11 — Tune the model
- Title: **Tune it to get the best of it**
- Visual: a stick figure turning knobs on a box labelled **hyperparameters** (e.g. "number of trees", "depth").
- Note box: **Tune on the training data (cross-validation). Keep the test set for one final check.**
- Build: title → visual → note box.

### Slide 12 — Save the model
- Title: **Save it, and use it on new data**
- Visual flow: **Final model** → **saved artifact** (a box/package icon labelled "model") → **new observations** → **predictions**
- Build: the flow appears step by step, left to right.

### Slide 13 — The full process
- Title: **One process for every project**
- Visual: all 11 steps in one clean flow (two rows if needed), each with a check mark.
- Small note under it: **Unsupervised projects: no train/test split, we judge the groups instead.**
- Line at the bottom, in amber: **Next: the 3 projects for your portfolio**
- Build: the steps tick one by one → note → bottom line.
