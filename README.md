# Quizzy

**Live Demo:** https://quizzy-neon-beta.vercel.app/

## 📋 Overview
Quizzy is a responsive, single-page application (SPA) built to evaluate user knowledge through a timed assessment. 

The application fetches data from the OpenTDB API, manages complex session state (timer, visited questions, attempted answers), and persists user progress using a custom storage engine. Beyond the core requirements, this project implements a custom visual analytics engine to track performance history.

### Key Features
* **User Identification:** Email-based entry to track unique user sessions.
* **Timed Assessment:** 30-minute strict countdown with auto-submission.
* **Smart Navigation:**
    * "Jump-to" functionality for any question.
    * **Overview Panel:** Visual indicators for *Visited* (Eye icon) vs. *Attempted* (Checkmark) questions.
* **Result Analysis:** Detailed report comparing user choices vs. correct answers.
* **Data Persistence:** Browser LocalStorage ensures progress isn't lost on refresh.
* **Performance Graph (Bonus):** A custom-built HTML5 Canvas graph to visualize past scores.

## Tech Stack
- **Frontend:** React (with hooks), Vite
- **Styling:** CSS Modules
- **Charting:** Custom Canvas-based graph
- **State:** React useState/useEffect
- **Data:** LocalStorage (browser)

## Setup & Usage
1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start development server:**
   ```bash
   npm run dev
   ```
3. **Build for production:**
   ```bash
   npm run build
   ```
4. **Preview production build:**
   ```bash
   npm run preview
   ```

## Project Structure
```
quizzy/
├── src/
│   ├── components/          # Reusable UI components (Timer, Question, OverviewPanel, HistoryGraph)
│   ├── pages/               # Main pages (Start, Quiz, Report)
│   ├── utils/               # Utility functions (API, storage)
│   ├── styles/              # Common styles (if any)
│   ├── App.jsx              # Main app entry
│   └── ...
├── public/                  # Static assets
├── README.md                # Project documentation
└── ...
```

## Key Files
- **src/pages/Start.jsx:** Email entry and validation
- **src/pages/Quiz.jsx:** Main quiz logic and navigation
- **src/pages/Report.jsx:** Results, analysis, and score graph
- **src/components/HistoryGraph.jsx:** Canvas-based score graph
- **src/components/Timer.jsx, Question.jsx, OverviewPanel.jsx:** Core quiz UI
- **src/utils/storage.js:** LocalStorage helpers


