# 📚 Snow Past Q

![Version](https://img.shields.io/badge/version-0.0.1-blue) ![React](https://img.shields.io/badge/React-18-61DAFB?logo=react) ![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite) ![Netlify](https://img.shields.io/badge/Deployed-Netlify-00C7B7?logo=netlify) ![Status](https://img.shields.io/badge/status-Active-brightgreen)

> A UTME/JAMB past question practice app for Nigerian students — with session tracking, answer explanations, and optional AI-powered hints.

Snow Past Q lets students practice past exam questions from UTME/JAMB across six core subjects. Pick a subject, choose a year, set the number of questions, and start a timed practice session. Answers, progress, and session state are saved locally so you can resume at any time. An optional AI explanation feature (powered by a local Ollama model via a Netlify function) can suggest the correct answer with a confidence score and a plain-text explanation.

---

## ✨ Features

- 📖 **Multi-Subject Question Bank** — Covers Mathematics, Physics, Chemistry, English, Economics, and Literature-in-English
- 🎯 **Flexible Session Setup** — Filter by subject and year (or pick Random), set up to 50 questions per session
- 🗂️ **Question Palette** — Visual grid overview of all questions; jump to any question instantly
- 🔖 **Mark for Review** — Flag questions to revisit before ending a session
- 📊 **Live Score Tracking** — Real-time accuracy, correct/wrong counts, and answered count in the header
- 💾 **Session Persistence** — Resumable sessions via localStorage; progress survives page refresh
- 🤖 **AI Explanation (optional)** — Local Ollama LLM suggests the correct answer with confidence score and brief explanation
- 🔧 **Custom Question Bank** — Build your own question bank from `.txt` source files using the included scripts

---

## 🛠️ Tech Stack

| Layer          | Technology                          | Purpose                                      |
|----------------|-------------------------------------|----------------------------------------------|
| Framework      | React 18 + Vite 5                   | SPA with fast HMR development                |
| Language       | TypeScript 5                        | Type-safe components and data models         |
| Styling        | Tailwind CSS v3                     | Utility-first styling                        |
| UI Components  | shadcn/ui (Radix UI)                | Accessible, composable UI primitives         |
| State / Data   | TanStack Query v5                   | Question bank fetching and caching           |
| Routing        | React Router v6                     | Client-side navigation                       |
| AI (optional)  | Ollama (local LLM)                  | Answer explanation via Netlify function      |
| Deployment     | Netlify + Netlify Functions         | Static hosting + serverless AI endpoint      |
| Testing        | Vitest + Testing Library            | Unit and component tests                     |

---

## 📸 Screenshots

> Add screenshots to a `/screenshots` folder and update these paths.

```
screenshots/
├── setup-screen.png
├── question-card.png
└── results-screen.png
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- **Netlify CLI** (only needed to run the AI explanation feature locally)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/snow-past-q.git
cd snow-past-q

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Running with AI features locally

The AI explanation feature uses a Netlify serverless function. To run it locally:

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Set your environment variables in .env
cp .env.example .env
# Edit .env to point to your local Ollama instance

# Start the dev server via Netlify CLI (enables functions)
netlify dev
```

---

## 🔐 Environment Variables

Create a `.env` file in the project root for the AI explanation feature:

| Variable          | Required | Purpose                                      | Default                     |
|-------------------|----------|----------------------------------------------|-----------------------------|
| `OLLAMA_BASE_URL` | ⚠️ Optional | URL of your running Ollama instance        | `http://127.0.0.1:11434`   |
| `OLLAMA_MODEL`    | ⚠️ Optional | Ollama model to use for explanations       | `llama3.1:8b`              |

> The app works fully without these — the AI explanation feature is opt-in. Questions that have an official answer key are graded directly.

---

## 📜 Scripts

| Command                        | Description                                             |
|--------------------------------|---------------------------------------------------------|
| `npm run dev`                  | Start Vite dev server on port 5173                      |
| `npm run build`                | Production build to `/dist`                             |
| `npm run preview`              | Preview the production build locally                    |
| `npm run lint`                 | Run ESLint                                              |
| `npm run test`                 | Run unit tests once (Vitest)                            |
| `npm run test:watch`           | Run tests in watch mode                                 |
| `npm run build:question-bank`  | Regenerate `questionBank.json` from TXT source files    |

---

## 📁 Project Structure

```
snow-past-q/
│
├── netlify/
│   └── functions/
│       └── ai-explain.ts         → Serverless function: calls Ollama for AI explanations
│
├── public/
│   └── questionBank.json         → Generated question bank served at runtime
│
├── scripts/
│   ├── build-question-bank-from-txt.mjs  → Parses TXT files → questionBank.json
│   └── build-question-bank-from-pdf.mjs  → Parses PDF files → questionBank.json
│
├── src/
│   ├── components/
│   │   ├── menu/
│   │   │   ├── Header.tsx        → Top bar: subject/year label, stats, session controls
│   │   │   └── SideBar.tsx       → Left nav: Practice, Question Bank, Settings
│   │   ├── section/
│   │   │   ├── Practice.tsx      → Session setup form + active session shell
│   │   │   ├── QuestionCard.tsx  → Renders the current question + options + explanation
│   │   │   └── QuestionPalette.tsx → Grid overview of all questions in the session
│   │   ├── NavLink.tsx           → Sidebar navigation link component
│   │   └── ui/                   → Full shadcn/ui component library
│   │
│   ├── data/
│   │   ├── questionBank.ts       → Seed question bank (small fallback)
│   │   ├── questionBankService.ts → Fetch logic: public JSON → cache → seed fallback
│   │   └── aiExplainCache.ts     → localStorage cache for AI explanation results
│   │
│   ├── hooks/
│   │   ├── usePracticeSession.ts → Core session logic: start, answer, navigate, score
│   │   ├── useAiExplain.ts       → Calls the Netlify AI function and caches results
│   │   └── use-mobile.tsx        → Responsive breakpoint hook
│   │
│   ├── pages/
│   │   ├── Index.tsx             → Main page layout (sidebar + active section)
│   │   └── NotFound.tsx          → 404 page
│   │
│   ├── input/                    → Raw TXT/PDF source files per subject
│   │   ├── mathematics.txt
│   │   ├── physics.txt
│   │   ├── chemistry.txt
│   │   ├── economics.txt
│   │   ├── literature.txt
│   │   └── english.pdf
│   │
│   ├── App.tsx                   → App root: router, query client, toast providers
│   └── main.tsx                  → React entry point
│
├── netlify.toml                  → Netlify build + functions configuration
├── vite.config.ts                → Vite build configuration
├── tailwind.config.ts            → Tailwind CSS configuration
└── vitest.config.ts              → Vitest test configuration
```

---

## 📖 How to Update the Question Bank

The question bank is generated from plain `.txt` files in `src/input/`. To add or update questions:

1. Edit or add a `.txt` file in `src/input/` following the existing format
2. Run the build script:
   ```bash
   npm run build:question-bank
   ```
3. This overwrites both `questionBank.json` (root) and `public/questionBank.json`
4. In the running app, click **Clear Cached Question Bank** to force a reload of the latest bank

---

## ☁️ Deployment

This project is configured for **Netlify** out of the box.

### Deploy via Netlify CLI

```bash
# Build the project
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=dist
```

### Deploy via GitHub

1. Push your repo to GitHub
2. Connect the repo in the Netlify dashboard
3. Set build command to `npm run build` and publish directory to `dist`
4. Add `OLLAMA_BASE_URL` and `OLLAMA_MODEL` to Netlify's environment variables if using the AI feature

---

## 🎓 Supported Subjects

| Subject                  | Source Format |
|--------------------------|---------------|
| Mathematics              | TXT           |
| Physics                  | TXT           |
| Chemistry                | TXT           |
| Economics                | TXT           |
| Literature-in-English    | TXT           |
| Use of English           | PDF / TXT     |

---

## 🗺️ Roadmap

- [x] Practice sessions with subject + year filtering
- [x] Session persistence (localStorage)
- [x] Question palette with review marking
- [x] Live score and accuracy tracking
- [x] AI explanation via Ollama (optional)
- [ ] Question Bank browser page
- [ ] Settings page (timer, theme)
- [ ] Performance analytics dashboard
- [ ] Export session results as PDF

---

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run in watch mode
npm run test:watch
```

Tests are in `src/test/` and use **Vitest** with **Testing Library**.

---

## 📄 License

Private — all rights reserved.

---

## 📬 Contact

**Sowale Daniel** · [GitHub](https://github.com/your-username)
