import React from 'react';

const QuestionCard = ({ questionObj, index, total, selectedOption, onSelect, onNext }) => {
  const { question, options } = questionObj;

  return (
    <div className="quiz-card">
      <p className="meta">{`Question ${index + 1} / ${total}`}</p>
      <h2>{question}</h2>
      <div className="options">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            className={`opt-btn ${selectedOption === opt ? 'active' : ''}`}
            onClick={() => onSelect(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
      <button type="button" className="next-btn" disabled={!selectedOption} onClick={onNext}>
        {index + 1 === total ? 'Submit Quiz' : 'Next'}
      </button>
    </div>
  );
};

export default QuestionCard;
