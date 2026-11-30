import React, { Component } from 'react';
import QuestionCard from './QuestionCard.jsx';
import Result from './Result.jsx';

const QUESTIONS = [
  {
    question: 'Which hook is used to manage state in a functional React component?',
    options: ['useEffect', 'useState', 'useRef', 'useMemo'],
    answer: 'useState',
  },
  {
    question: 'What does JSX stand for?',
    options: ['JavaScript XML', 'Java Syntax Extension', 'JSON XML', 'JavaScript XHR'],
    answer: 'JavaScript XML',
  },
  {
    question: 'Which ES6 keyword declares a block-scoped constant?',
    options: ['var', 'let', 'const', 'static'],
    answer: 'const',
  },
];

// Class-based QuizController component
class QuizController extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentIndex: 0,
      score: 0,
      selectedOption: '',
      isFinished: false,
    };
  }

  handleSelectOption = (option) => {
    this.setState({ selectedOption: option });
  };

  handleNext = () => {
    const { currentIndex, selectedOption, score } = this.state;
    const isCorrect = selectedOption === QUESTIONS[currentIndex].answer;
    const nextScore = isCorrect ? score + 1 : score;

    if (currentIndex + 1 < QUESTIONS.length) {
      this.setState({
        currentIndex: currentIndex + 1,
        score: nextScore,
        selectedOption: '',
      });
    } else {
      this.setState({
        score: nextScore,
        isFinished: true,
      });
    }
  };

  handleRestart = () => {
    this.setState({
      currentIndex: 0,
      score: 0,
      selectedOption: '',
      isFinished: false,
    });
  };

  render() {
    const { currentIndex, score, selectedOption, isFinished } = this.state;

    return (
      <div className="quiz-wrapper">
        <header className="quiz-header">
          <h1>React &amp; ES6 Online Quiz</h1>
          <p>{`Current Score: ${score}`}</p>
        </header>
        {isFinished ? (
          <Result score={score} total={QUESTIONS.length} onRestart={this.handleRestart} />
        ) : (
          <QuestionCard
            questionData={QUESTIONS[currentIndex]}
            currentIndex={currentIndex}
            totalQuestions={QUESTIONS.length}
            selectedOption={selectedOption}
            onSelectOption={this.handleSelectOption}
            onNext={this.handleNext}
          />
        )}
      </div>
    );
  }
}

export default QuizController;
