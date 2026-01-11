/**
 * Report.jsx
 *
 * The results page for Quizzy. Shows the user's quiz results, detailed analysis,
 * and a graph of past scores associated with their email. Modern, accessible, and visually clear.
 *
 * Author: Team Quizzy
 */

/**
 * Report Page Component
 *
 * Calculates and displays the user's quiz score, accuracy, and detailed analysis.
 * Also renders a graph of past scores associated with the user's email.
 *
 * @returns {JSX.Element} The Report page component
 */
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import styles from "./Report.module.css";
import HistoryGraph from "../components/HistoryGraph";

/**
 * Report - Results and analysis page for Quizzy.
 * @returns {JSX.Element}
 */
function Report() {
  const questions = JSON.parse(localStorage.getItem("quiz_questions")) || []
  const answers = JSON.parse(localStorage.getItem("quiz_answers")) || {}
  const email = localStorage.getItem("quiz_email")
  const navigate = useNavigate()

  // Calculate Score
  const score = questions.reduce(
    (acc, q, i) => acc + (answers[i] === q.correct_answer ? 1 : 0),
    0
  )
  const percentage = Math.round((score / questions.length) * 100)

  // Save History
  useEffect(() => {
    if (questions.length > 0) {
      const history = JSON.parse(localStorage.getItem("quiz_history")) || []
      history.push({ email, score, date: new Date().toISOString() })
      localStorage.setItem("quiz_history", JSON.stringify(history))
    }
  }, [])

  return (
    <div className={styles.quizCard}>

      {/* 1. Score Summary Header */}
      <div className={styles.summaryHeader}>
        <h1 className={styles.title}>Results</h1>
        <div className={styles.scoreRow}>
          <div>
            <span className={styles.scoreLabel}>SCORE</span>
            <span className={styles.scoreValue}>{score}/{questions.length}</span>
          </div>
          <div className={styles.divider}></div>
          <div>
            <span className={styles.scoreLabel}>ACCURACY</span>
            <span className={styles.scoreValue} style={{ color: percentage >= 50 ? "#6fd6ad" : "#f7a3a3" }}>
              {percentage}%
            </span>
          </div>
        </div>
      </div>

      <HistoryGraph email={email} />

      <h2 className={styles.analysisTitle}>
        Detailed Analysis
      </h2>

      {/* 2. Question Loop */}
      <div className={styles.questions}>
        {questions.map((q, i) => {
          const userAnswer = answers[i]
          const isCorrect = userAnswer === q.correct_answer
          const isSkipped = userAnswer === undefined || userAnswer === null || userAnswer === ""

          return (
            <div key={i} className={styles.questionBox}>
              {/* Question Header */}
              <div className={styles.questionHeader}>
                <span className={styles.questionNumber}>
                  Q{i + 1}.
                </span>
                <span className={styles.questionText}>{q.question}</span>
              </div>

              {/* Answer Comparison Area */}
              <div className={styles.answerArea}>
                
                {/* User Answer Box */}
                <div className={isCorrect ? styles.userAnswer : `${styles.userAnswer} ${styles.incorrect}`}>
                  <div className={styles.answerLabel}>
                    Your Answer
                  </div>
                  <div className={isCorrect ? styles.answerValue : `${styles.answerValue} ${styles.incorrect}`}>
                    {isSkipped ? "(Skipped)" : (
                      <>
                        {userAnswer} {isCorrect ? "✅" : "❌"}
                      </>
                    )}
                  </div>
                </div>

                {/* Correct Answer Box */}
                <div className={styles.correctAnswer}>
                  <div className={styles.answerLabel}>
                    Correct Answer
                  </div>
                  <div className={styles.correctValue}>
                    {q.correct_answer}
                  </div>
                </div>

              </div>
            </div>
          )
        })}
      </div>

      <button
        onClick={() => { localStorage.removeItem("quiz_answers"); navigate("/") }}
        className={styles.retakeBtn}
      >
        Retake Quiz
      </button>
    </div>
  )
}

export default Report