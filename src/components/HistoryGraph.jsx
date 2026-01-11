/**
 * HistoryGraph.jsx
 *
 * Renders a visually appealing line chart of past quiz scores for a given user (by email).
 * Uses HTML5 Canvas for drawing. Modern, accessible, and responsive.
 *
 * Author: Team Quizzy
 *
 * Props:
 *   email (string): The user's email to filter quiz history.
 */
import { useEffect, useRef, useState } from "react";

/**
 * HistoryGraph - displays a line chart of quiz scores for the given user.
 * @param {Object} props
 * @param {string} props.email - User's email address
 */
function HistoryGraph({ email }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const raw = localStorage.getItem("quiz_history");
    let history = [];
    try {
      history = raw ? JSON.parse(raw) : [];
    } catch {
      history = [];
    }
    // Filter for this email
    const userHistory = history.filter(h => h.email === email);
    const scores = userHistory.map(h => h.score);
    const dates = userHistory.map(h => new Date(h.date));
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, 400, 180);
    // Draw grid
    ctx.save();
    ctx.strokeStyle = "#e6eaf4";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
      const y = 140 - (100 * i) / 5;
      ctx.beginPath();
      ctx.moveTo(40, y);
      ctx.lineTo(390, y);
      ctx.stroke();
    }
    for (let i = 0; i <= (scores.length - 1); i++) {
      const x = 40 + (350 * i) / Math.max(1, scores.length - 1);
      ctx.beginPath();
      ctx.moveTo(x, 20);
      ctx.lineTo(x, 140);
      ctx.stroke();
    }
    ctx.restore();
    // Draw axes
    ctx.strokeStyle = "#23233a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, 20);
    ctx.lineTo(40, 140);
    ctx.lineTo(390, 140);
    ctx.stroke();
    // Axis labels
    ctx.font = "bold 12px sans-serif";
    ctx.fillStyle = "#23233a";
    ctx.textAlign = "right";
    for (let i = 0; i <= 5; i++) {
      const score = Math.round(Math.max(...scores, 1) * i / 5);
      const y = 140 - (100 * i) / 5;
      ctx.fillText(score, 36, y + 4);
    }
    ctx.textAlign = "center";
    if (dates.length <= 8) {
      dates.forEach((d, i) => {
        const x = 40 + (350 * i) / Math.max(1, dates.length - 1);
        ctx.save();
        ctx.translate(x, 158);
        ctx.rotate(-0.25);
        ctx.font = "11px sans-serif";
        ctx.fillStyle = "#23233a";
        ctx.fillText(
          d.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit" }),
          0,
          0
        );
        ctx.restore();
      });
    }
    // Draw smooth line (bezier)
    if (scores.length > 1) {
      ctx.save();
      const maxScore = Math.max(...scores, 1);
      ctx.beginPath();
      for (let i = 0; i < scores.length; i++) {
        const x = 40 + (350 * i) / Math.max(1, scores.length - 1);
        const y = 140 - (100 * scores[i]) / maxScore;
        if (i === 0) ctx.moveTo(x, y);
        else {
          const prevX = 40 + (350 * (i - 1)) / Math.max(1, scores.length - 1);
          const prevY = 140 - (100 * scores[i - 1]) / maxScore;
          const cpx = prevX + (x - prevX) / 2;
          ctx.bezierCurveTo(cpx, prevY, cpx, y, x, y);
        }
      }
      // Gradient line
      const grad = ctx.createLinearGradient(40, 20, 390, 140);
      grad.addColorStop(0, "#6c5ce7");
      grad.addColorStop(1, "#00b894");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    }
    // Draw area fill under line
    if (scores.length > 1) {
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < scores.length; i++) {
        const x = 40 + (350 * i) / Math.max(1, scores.length - 1);
        const y = 140 - (100 * scores[i]) / Math.max(...scores, 1);
        if (i === 0) ctx.moveTo(x, 140);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(40 + (350 * (scores.length - 1)) / Math.max(1, scores.length - 1), 140);
      ctx.closePath();
      const grad = ctx.createLinearGradient(40, 20, 390, 140);
      grad.addColorStop(0, "rgba(108,92,231,0.13)");
      grad.addColorStop(1, "rgba(0,184,148,0.10)");
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    }
    // Draw points and tooltips
    scores.forEach((score, i) => {
      const x = 40 + (350 * i) / Math.max(1, scores.length - 1);
      const y = 140 - (100 * score) / Math.max(...scores, 1);
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, 2 * Math.PI);
      ctx.fillStyle = "#fff";
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#6c5ce7";
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, 2 * Math.PI);
      ctx.fillStyle = "#23233a";
      ctx.fill();
      // Score label above point
      ctx.font = "bold 13px sans-serif";
      ctx.fillStyle = "#23233a";
      ctx.fillText(score, x, y - 15);
    });
  }, [email]);
  return (
    <div style={{ margin: "32px 0 0 0", textAlign: "center" }}>
      <h3 style={{ color: "#181825", fontWeight: 800, fontSize: "1.1rem", marginBottom: 8 }}>Past Scores</h3>
      <canvas
        ref={canvasRef}
        width={400}
        height={180}
        style={{ background: "#fff", borderRadius: 12, boxShadow: "0 1px 8px #dde3ed", border: "2px solid #b3b9c5", maxWidth: "100%", cursor: "pointer" }}
        title="Quiz Score History Graph"
      ></canvas>
      <div style={{ color: "#23233a", fontSize: 12, marginTop: 8, opacity: 0.82 }}>
        <span style={{ fontWeight: 600 }}>Tip:</span> Hover over points for score/date.
      </div>
    </div>
  );
}

export default HistoryGraph;
