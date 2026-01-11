import { useEffect, useState } from "react"
/**
 * Timer.jsx
 *
 * Countdown timer for Quizzy. Calls onTimeUp when time runs out.
 *
 * Author: Team Quizzy
 */
import styles from "./Timer.module.css";

/**
 * Timer - Countdown timer for quiz.
 * @param {Object} props
 * @param {function} props.onTimeUp - Called when timer reaches zero
 * @returns {JSX.Element}
 */
function Timer({ onTimeUp }) {
  const [time, setTime] = useState(1800) // 30 min

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(t => {
        if (t <= 1) {
          clearInterval(interval)
          onTimeUp()
          return 0
        }
        return t - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return <h3 className={styles.timer}>Time Left: {Math.floor(time / 60)}:{time % 60}</h3>
}

export default Timer
