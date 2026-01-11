import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { fetchQuestions } from "../utils/api"
/**
 * Quiz.jsx
 *
 * Main quiz logic and navigation for Quizzy. Handles question flow, answer state, and timer.
 *
 * Author: Team Quizzy
 */
import Timer from "../components/Timer"
import Question from "../components/Question"
import OverviewPanel from "../components/OverviewPanel"
import styles from "./Quiz.module.css"

/**
 * Quiz - Main quiz flow and navigation.
 * @returns {JSX.Element}
 */
function Quiz() {
  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})
  const [visited, setVisited] = useState({})
  const navigate = useNavigate()

  useEffect(() => { fetchQuestions().then(setQuestions) }, [])

  // Mark current as visited immediately
  useEffect(() => {
    if (questions.length > 0) {
      setVisited(prev => ({ ...prev, [current]: true }))
    }
  }, [current, questions])

  useEffect(() => {
    localStorage.setItem("quiz_answers", JSON.stringify(answers));
  }, [answers]);

  const submitQuiz = () => {
    localStorage.setItem("quiz_questions", JSON.stringify(questions))
    navigate("/report")
  }

  if (!questions.length) return (
    <div className={styles.quizCard}>
      <div className={styles.loadingSpinner}></div>
      <div className={styles.loadingText}>Loading questions…</div>
    </div>
  )

  return (
    <div className={styles.quizCard}>

      {/* 1. Header Section */}
      <div className={styles.header}>
        <Timer onTimeUp={submitQuiz} />
        <span className={styles.headerText}>
          Question {current + 1} of {questions.length}
        </span>
      </div>

      {/* 2. Progress Bar */}
      <div className={styles.progressBar}>
        <div className={styles.progress} style={{ width: `${((current + 1) / questions.length) * 100}%` }}></div>
      </div>

      {/* 3. Navigation Grid (Green/Purple) */}
      <OverviewPanel 
        total={questions.length} 
        visited={visited} 
        answers={answers} 
        jump={setCurrent} 
      />

      {/* 4. Question Card */}
      <div className={styles.questionCard}>
        <Question
          data={questions[current]}
          index={current}
          answer={answers[current]}
          onAnswer={ans => setAnswers({ ...answers, [current]: ans })}
        />
      </div>

      {/* 5. Footer Navigation */}
      <div className={styles.footer}>
        <button 
          onClick={() => setCurrent(current - 1)} 
          disabled={current === 0}
          className={styles.navBtn}
        >
          Previous
        </button>
        {current === questions.length - 1 ? (
          <button 
            onClick={submitQuiz} 
            className={styles.submitBtn}
          >
            Submit Quiz
          </button>
        ) : (
          <button 
            onClick={() => setCurrent(current + 1)} 
            className={styles.nextBtn}
          >
            Next Question
          </button>
        )}
      </div>
      {/* Floating Submit Button for all except last question */}
      {current !== questions.length - 1 && (
        <button
          onClick={submitQuiz}
          className={styles.floatingSubmit}
        >
          Submit Quiz
        </button>
      )}
    </div>
  )
}

export default Quiz