import React, { useMemo } from 'react'
/**
 * Question.jsx
 *
 * Renders a quiz question and answer options. Handles user selection and highlighting.
 *
 * Author: Team Quizzy
 */
import styles from "./Question.module.css";

/**
 * Question - Displays a single quiz question and answers.
 * @param {Object} props
 * @param {Object} props.data - Question data
 * @param {string} props.answer - User's selected answer
 * @param {function} props.onAnswer - Callback for answer selection
 * @returns {JSX.Element}
 */
function Question({ data, answer, onAnswer }) {
  const options = useMemo(() => 
    [...data.incorrect_answers, data.correct_answer].sort(), 
    [data]
  )

  return (
    <div>
      <h3 className={styles.question}>{data.question}</h3>
      <div className={styles.options}>
        {options.map((opt, i) => {
          const isSelected = answer === opt;
          return (
            <div
              key={i}
              onClick={() => onAnswer(opt)}
              className={isSelected ? `${styles.option} ${styles.selected}` : styles.option}
            >
              {opt}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Question