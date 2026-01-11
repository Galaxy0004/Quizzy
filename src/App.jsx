/**
 * App.jsx
 *
 * Main application entry point for Quizzy. Sets up routing for Start, Quiz, and Report pages.
 *
 * Author: Team Quizzy
 */
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Start from "./pages/Start"
import Quiz from "./pages/Quiz"
import Report from "./pages/Report"

/**
 * App - Root component that defines all main routes.
 * @returns {JSX.Element}
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/report" element={<Report />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
