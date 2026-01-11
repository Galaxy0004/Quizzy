/**
 * OverviewPanel.jsx
 *
 * Navigation panel for Quizzy. Shows progress and allows jumping between questions.
 *
 * Author: Team Quizzy
 */
import styles from "./OverviewPanel.module.css";

/**
 * OverviewPanel - Navigation grid for quiz questions.
 * @param {Object} props
 * @param {number} props.total - Total questions
 * @param {Object} props.visited - Visited questions
 * @param {Object} props.answers - User answers
 * @param {function} props.jump - Navigation callback
 * @returns {JSX.Element}
 */
function OverviewPanel({ total, visited, answers, jump }) {
  return (
    <div className={styles.panel}>
      {[...Array(total)].map((_, i) => {
        const isAnswered = answers[i] !== undefined;
        const isVisited = visited[i] === true;
        
        // Color Logic: Answered takes priority -> Green. Then Visited -> Purple. Else -> White.
        let bgColor = '#fffafd';
        let textColor = '#4b4b5e';
        
        if (isAnswered) {
          bgColor = '#b6e8d8'; // Pastel green
          textColor = '#4b4b5e';
        } else if (isVisited) {
          bgColor = '#b4e0fe'; // Pastel blue
          textColor = '#4b4b5e';
        }

        return (
          <button
            key={i}
            onClick={() => jump(i)}
            className={
              isAnswered
                ? `${styles.navBtn} ${styles.answered}`
                : isVisited
                ? `${styles.navBtn} ${styles.visited}`
                : styles.navBtn
            }
          >
            {i + 1}
          </button>
        )
      })}
    </div>
  )
}

export default OverviewPanel