# Brain Boost Deck (Offline Past Questions Practice App)

Brain Boost Deck is a premium dark-mode Past Questions practice app built with **Vite + React + TypeScript**.  
It supports **offline practice**, **local caching**, and a **script-based question bank builder** that converts your TXT (and optional English OCR text) into a single `questionBank.json`.

---

## Features

- Offline-first Past Questions practice (no login, no backend)
- Practice setup:
  - Subject selection (or Random)
  - Year selection (or Random)
  - Number of questions (max **50**) with repeats if a paper has fewer unique questions
- Session player:
  - A–D options
  - Correct/Wrong highlighting **only when answer keys exist**
  - Mark for review
  - Jump-to question palette
  - Explanation panel
- Persistence:
  - Practice session saved in `localStorage` as `pq-session`
- Question bank caching:
  - Cached in `localStorage` (keys used by app):
    - `pq-question-bank-cache`
    - `pq-question-bank-cache-meta`
- Clear Cache button:
  - Clears cached question bank + session so updates reflect immediately

---

## Tech Stack

- Vite + React + TypeScript
- Tailwind CSS (premium dark theme)
- lucide-react icons
- @tanstack/react-query (loading + caching patterns)
- Local storage persistence

---

## Project Structure (Key Files)
brain-boost-deck/
scripts/
build-question-bank-from-txt.mjs
public/
questionBank.json # Generated output used by the app
src/
input/ # Your raw sources (TXT, optional OCR)
data/
questionBank.ts # seed fallback + types
questionBankService.ts # loads /questionBank.json + cache + seed fallback
hooks/
usePracticeSession.ts # session logic + localStorage persistence
components/section/
Practice.tsx # setup + session player controller (includes Clear Cache)
QuestionCard.tsx # question UI + explanation
QuestionPalette.tsx # jump-to palette

text


---

## Input Format Supported

The builder supports “UTME style” blocks per year per subject.

### Headers Supported (examples)

- **Mathematics**
  - `2004 UTME MATHEMATICS`
  - `UTME 2004 MATHEMATICS`

- **Economics**
  - `2018 UTME ECONOMICS`
  - `UTME 2018 ECONOMICS`

- **Physics**
  - `2003 UTME PHYSICS`
  - `UTME 2003 PHYSICS`

- **Chemistry**
  - `2003 UTME CHEMISTRY`
  - `UTME 2003 CHEMISTRY`

- **Literature in English**
  - `2010 UTME LITERATURE-IN-ENGLISH`
  - `UTME 2010 LITERATURE-IN-ENGLISH`

### Questions Format (example)
Question text...
A. Option A
B. Option B
C. Option C
D. Option D

text


### Answers Format (example)
2004 ANSWERS
Q A Q A
1 C 2 D
3 B 4 A
...

text


The builder extracts these answer keys and assigns `correctOptionId`.

> If a year has no answer keys, the question is tagged as **Answer key missing**.

---

## How to Build / Update the Question Bank

### 1) Put your sources in `src/input/`

Recommended filenames:
src/input/mathematics.txt
src/input/economics.txt
src/input/physics.txt
src/input/chemistry.txt
src/input/literature.txt

text


Optional (if English is ready/clean):
src/input/english-ocr.txt

text


### 2) Run the build script

From the project root:

```bash
node scripts/build-question-bank-from-txt.mjs
This generates:

questionBank.json (project root)
public/questionBank.json (used by the app)
3) Reload inside the app
Open the app and click:

Clear Cached Question Bank

This ensures the latest generated public/questionBank.json is used immediately.

Development
Install dependencies:

Bash

npm install
Start dev server:

Bash

npm run dev
Open:

http://localhost:8080
Caching Notes
The app caches the question bank for offline use:

pq-question-bank-cache
pq-question-bank-cache-meta
If you update the question bank and the UI still shows old data, use:

Clear Cached Question Bank (recommended)
or manually clear localStorage in DevTools.

Publishing (Netlify / Static Hosting)
This is a static React app. The generated question bank is served from:

/questionBank.json (from public/questionBank.json)
When you run npm run build, Vite copies everything in public/ into dist/, so hosting platforms like Netlify will serve the generated bank automatically.

Typical Netlify settings:

Build command: npm run build
Publish directory: dist
Roadmap Ideas
Timer / exam mode
Results page + review wrong answers
Topic search & filters
Progress analytics (accuracy by subject/year/topic)
Better year picker UI (scrollable year cards)
License / Content Notice
This app is for educational practice. Ensure you have the right to distribute any past questions and answer keys you include.

text


If you want, I can also add:
- a “How to add a new subject” section,
- and a “Common build errors” section (missing headers, missing answers, etc.).