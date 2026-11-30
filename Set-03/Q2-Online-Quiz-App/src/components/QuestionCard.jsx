import React from 'react';

// Functional QuestionCard component using arrow function & template literals
const QuestionCard = ({
  questionData,
  currentIndex,
  totalQuestions,
  selectedOption,
  onSelectOption,
  onNext,
}) => {
  const { question, options } = questionData;

  return (
    <div className="quiz-card">
      <div className="quiz-meta">{`Question ${currentIndex + 1} of ${totalQuestions}`}</div>
      <h2>{question}</h2>
      <div className="options-list">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            className={`option-btn ${selectedOption === opt ? 'selected' : ''}`}
            onClick={() => onSelectOption(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="next-btn"
        disabled={!selectedOption}
        onClick={onNext}
      >
        {currentIndex + 1 === totalQuestions ? 'Finish Quiz' : 'Next Question'}
      </button>
    </div>
  );
};

export default QuestionCard;
