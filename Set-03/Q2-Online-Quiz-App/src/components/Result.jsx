import React from 'react';

// Stateless Result component
const Result = ({ score, total, onRestart }) => {
  const percentage = Math.round((score / total) * 100);

  return (
    <div className="result-card">
      <h2>Quiz Completed!</h2>
      <p className="score-text">{`Your Score: ${score} / ${total} (${percentage}%)`}</p>
      <button type="button" className="next-btn" onClick={onRestart}>
        Restart Quiz
      </button>
    </div>
  );
};

export default Result;
