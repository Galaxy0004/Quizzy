# Quizzy

Quizzy is a modern, minimal, and visually appealing quiz application built with React and Vite. It provides a seamless quiz-taking experience, tracks user progress, and visualizes past scores with interactive graphs. The UI is designed for clarity, accessibility, and a professional look suitable for corporate or educational use.

## Features
- Email-based quiz access and progress tracking
- Timed quizzes with auto-submit on timeout
- Instant feedback and detailed analysis per question
- Past scores graph (per user/email) with smooth, modern visuals
- Responsive, accessible, and professional UI
- Data persistence via localStorage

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


