/**
 * Start.jsx
 *
 * Entry page for Quizzy. Collects and validates the user's email before starting the quiz.
 *
 * Author: Team Quizzy
 */
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import styles from "./Start.module.css";

/**
 * Start page component.
 *
 * Handles user email input, validation, and navigation to the quiz page.
 *
 * @returns {JSX.Element} The Start page component.
 */
function Start() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  // Add missing formContainer class for container styling
  // Add import for Start.module.css as styles
  const isValidEmail = (value) => {
    if (!value) return false
    const v = value.trim()
    // Basic sanity check for typical email structure
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!re.test(v)) return false
    // Disallow consecutive dots
    if (v.includes("..")) return false
    // local and domain part reasonable lengths
    const [local, domain] = v.split("@")
    if (!local || !domain) return false
    if (local.length > 64 || domain.length > 255) return false
    return true
  }

  const startQuiz = (e) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) {
      setError("Please enter your email to continue.")
      return
    }
    if (!isValidEmail(trimmed)) {
      setError("Please enter a valid email address.")
      return
    }
    setError("")
    localStorage.setItem("quiz_email", trimmed)
    navigate("/quiz")
  }

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.quizCard}>
        {/* 1. The Clean Header Section */}
        <div className={styles.header}>
          <div className={styles.headerIcon}>
            📝
          </div>
          <h1 className={styles.title}>
            Quizzy
          </h1>
          <p className={styles.subtitle}>
            Please verify your identity
          </p>
        </div>
        {/* 2. The Form Section */}
        <div className={styles.formSection}>
          <form onSubmit={startQuiz} className={styles.form}>
            <div className={styles.formContainer} style={{ textAlign: 'left' }}>
              <label className={styles.label}>
                Email Address
              </label>
              <input
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  // live validation feedback
                  if (!e.target.value) setError("")
                  else if (!isValidEmail(e.target.value)) setError("Please enter a valid email address.")
                  else setError("")
                }}
                required
                autoFocus
                aria-invalid={error ? "true" : "false"}
                className={error ? `${styles.input} ${styles.inputError}` : styles.input}
              />
              {error && (
                <div className={styles.error}>{error}</div>
              )}
            </div>
            <button
              type="submit"
              disabled={!isValidEmail(email)}
              className={styles.button}
            >
              Start Quiz →
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Start