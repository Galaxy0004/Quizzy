/**
 * api.js
 *
 * API utility for Quizzy. Handles fetching quiz questions from external source.
 *
 * Author: Team Quizzy
 */
import axios from "axios"

/**
 * fetchQuestions - Fetches quiz questions from Open Trivia DB.
 * @returns {Promise<Array>} List of questions
 */
export const fetchQuestions = async () => {
  const res = await axios.get(
    "https://opentdb.com/api.php?amount=15"
  )
  return res.data.results
}
