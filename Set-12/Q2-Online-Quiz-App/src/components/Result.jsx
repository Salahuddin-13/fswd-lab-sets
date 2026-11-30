import React from 'react';

const Result = ({ score, total, onRestart }) => (
  <div className="result-card">
    <h2>Quiz Complete</h2>
    <p>{`Final Score: ${score} out of ${total}`}</p>
    <button type="button" className="next-btn" onClick={onRestart}>
      Try Again
    </button>
  </div>
);

export default Result;
