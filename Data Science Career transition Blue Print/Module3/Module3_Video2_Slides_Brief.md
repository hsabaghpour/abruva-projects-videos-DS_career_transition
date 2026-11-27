# Slides brief: Blueprint Module 3, Video 2 — 3 portfolio projects (12 slides)

## Context

- Same course, same setup as before: Salma records with **OBS**, the slides play **behind her**, and her webcam is a **round bubble in the bottom-right corner**.
- In Video 1, she explained the process for any project. **In this video, she presents 3 portfolio projects** students can build with that process: one **classification**, one **regression**, one **unsupervised**.
- For each project: the business problem, the type of problem, the data (and where to get it), how to tackle it, how to measure it, and the trap to avoid.
- **Slides only** (no VS Code).

## Animation (same rules as Video 1)

- Elements appear one by one, with simple fades or slide-ins.
- **The animations must play automatically, without clicking.** Every animation starts "After previous", about **2–3 seconds** apart. Salma only clicks to move to the next slide.
- Keep the whole build of a slide under about **15–20 seconds**.

## Layout and style (same as before)

- **Size:** 16:9, 1920 × 1080 px.
- **Text area:** the left ~65% of the slide (up to about x = 1230 px). The **right ~35% stays empty** for the webcam.
- **Colors:** dark teal background `#10262B`, cream text `#F6F4EE`, amber accent `#E3A33B`, teal accent `#0E9AA3`, coral `#D9775B`.
- **Fonts:** Libre Baskerville (titles), DM Sans (everything else).
- Small label at the top of every slide: `MODULE 3 · VIDEO 2`
- Same stick-figure illustration style.

### One color per project (use it on all of that project's slides)

- **Project 1, Fraud detection:** coral
- **Project 2, House prices:** amber
- **Project 3, Customer segmentation:** teal

Each project slide also shows a small tag at the top: `PROJECT 1 · CLASSIFICATION`, `PROJECT 2 · REGRESSION`, `PROJECT 3 · UNSUPERVISED`.

## The slides

### Slide 1 — Title
- Title: **3 projects for your portfolio**
- Three cards side by side, each in its project color:
  - **1. Fraud detection** · Classification
  - **2. House price prediction** · Regression
  - **3. Customer segmentation** · Unsupervised
- Build: title → card 1 → card 2 → card 3.

### Slide 2 — Same process, every project
- Title: **Same process, every project**
- The 11 steps from Video 1 as a small flow (same design as Video 1's last slide): `Problem · Data · Method · EDA · Features · Split · Baseline · Stronger model · Compare · Tune · Save`
- Line at the bottom: **For each project: the problem, the data, how to tackle it, how to measure it, and the trap to avoid.**
- Build: the flow draws from left to right → bottom line.

---

### Slide 3 — Project 1: Fraud detection (problem and data)
- Tag: `PROJECT 1 · CLASSIFICATION`
- Title: **Is this transaction fraud?**
- Visual: a phone with a money transfer, and a small "Fraud? Yes / No" label.
- Data box:
  - **PaySim** (Kaggle): synthetic mobile money transactions
  - **~6.3 million transactions**
  - Link: `kaggle.com/datasets/ealaxi/paysim1`
- Build: title → visual → data box.

### Slide 4 — Project 1: How to tackle it
- Tag: `PROJECT 1 · CLASSIFICATION`
- Title: **How to tackle it**
- Four short points, one by one:
  1. **Fraud is very rare** → handle the imbalance
  2. **Split by time**
  3. **Baseline:** logistic regression → **then** boosting
  4. **Tune the decision threshold** based on the business cost
- Small visual: a tiny bar chart with a huge "normal" bar and a very small "fraud" bar.
- Build: title → visual → points 1 to 4.

### Slide 5 — Project 1: Metrics and the trap
- Tag: `PROJECT 1 · CLASSIFICATION`
- Title: **How to measure it**
- Metrics: **Precision · Recall · PR-AUC**, with **"Accuracy"** crossed out in coral.
- Trap box (coral): **The accuracy trap, and leakage from information known only after the transaction.**
- Line at the bottom (amber): **Want to build it step by step with me? → my Fraud Detection course**
- Build: title → metrics → accuracy gets crossed out → trap box → bottom line.

---

### Slide 6 — Project 2: House price prediction (problem and data)
- Tag: `PROJECT 2 · REGRESSION`
- Title: **How much will this house sell for?**
- Visual: a simple house drawing with a price tag ($).
- Data box:
  - **Ames Housing**, by Dean De Cock (Journal of Statistics Education)
  - **2,930 houses · about 80 features**
  - Target: **SalePrice** ($)
  - Link: `jse.amstat.org/v19n3/decock/AmesHousing.xls`
- Build: title → visual → data box.

### Slide 7 — Project 2: How to tackle it
- Tag: `PROJECT 2 · REGRESSION`
- Title: **Start with the columns that make sense**
- A grid of small "chips" with the suggested columns: `Overall Qual` · `Gr Liv Area` · `Total Bsmt SF` · `Lot Area` · `Year Built` · `Year Remod/Add` · `Full Bath` · `TotRms AbvGrd` · `Garage Cars` · `Fireplaces` · `Kitchen Qual` · `Neighborhood`
- Three short tips under it:
  - **Remove ID columns** (Order, PID)
  - **Remove houses over 4,000 sq ft** (the author's own advice)
  - **Baseline:** the average price → linear regression → **then** boosting
- Build: title → chips appear in small groups → tips one by one.

### Slide 8 — Project 2: Metrics and the trap
- Tag: `PROJECT 2 · REGRESSION`
- Title: **How to measure it**
- Metrics: **MAE · RMSE · R² · Adjusted R²**
- Trap box (amber): **"NA" isn't always missing. It can mean "no pool" or "no garage". Read the documentation first.**
- Small visual: a "Pool QC: NA" cell with an arrow → **"No pool"**
- Build: title → metrics → trap box → visual.

---

### Slide 9 — Project 3: Customer segmentation (problem and data)
- Tag: `PROJECT 3 · UNSUPERVISED`
- Title: **What types of customers do we have?**
- Visual: dots forming 3 colored groups (same style as the clustering slide in Module 2).
- Data box:
  - **Online Retail II** (UCI): a UK online retailer
  - **~1 million transactions · Dec 2009 to Dec 2011**
  - License: CC BY 4.0
  - Link: `archive.ics.uci.edu/dataset/502/online+retail+ii`
- Build: title → visual → data box.

### Slide 10 — Project 3: How to tackle it
- Tag: `PROJECT 3 · UNSUPERVISED`
- Title: **How to tackle it**
- A simple flow, step by step:
  1. **Clean:** remove cancellations (invoices starting with "C") and rows with no customer ID
  2. **One row per customer:** **Recency · Frequency · Monetary** (how recently, how often, how much)
  3. **Scale the features**
  4. **k-means:** choose the number of groups
  5. **Name the groups**, with the business
- Small visual: a transactions table → arrow → a customer table with 3 columns R, F, M.
- Build: title → visual → steps 1 to 5.

### Slide 11 — Project 3: How to evaluate it, and the trap
- Tag: `PROJECT 3 · UNSUPERVISED`
- Title: **No label, so how do we judge it?**
- Three short points:
  - **No train/test split:** there's no answer to test against
  - **Inertia:** how compact the groups are
  - **Silhouette:** how well separated they are
  - **And the business:** do the groups make sense, and can marketing act on them?
- Trap box (teal): **Forgot to scale? One feature takes over, and your groups are meaningless.**
- Build: title → points one by one → trap box.

---

### Slide 12 — Your 3 projects
- Title: **Your 3 portfolio projects**
- A summary table:

| | Type | Data | Key metrics |
|---|---|---|---|
| **1. Fraud detection** | Classification | PaySim (Kaggle) | Precision, recall, PR-AUC |
| **2. House prices** | Regression | Ames Housing | MAE, RMSE, R² |
| **3. Customer segmentation** | Unsupervised | Online Retail II (UCI) | Inertia, silhouette, business sense |

- Line at the bottom (amber): **Next: Module 4, landing the job**
- Build: table rows one by one → bottom line.
