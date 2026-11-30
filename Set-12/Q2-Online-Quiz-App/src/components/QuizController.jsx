import React, { Component } from 'react';
import QuestionCard from './QuestionCard.jsx';
import Result from './Result.jsx';

const QUIZ_DATA = [
  {
    question: 'Which method is used to update state in a React class component?',
    options: ['this.updateState()', 'this.setState()', 'this.changeState()', 'this.state()'],
    answer: 'this.setState()',
  },
  {
    question: 'Which ES6 feature allows embedding expressions inside strings?',
    options: ['Destructuring', 'Template Literals', 'Spread Operator', 'Promises'],
    answer: 'Template Literals',
  },
  {
    question: 'How are data values passed from a parent to a child component in React?',
    options: ['Props', 'Cookies', 'LocalStorage', 'Events'],
    answer: 'Props',
  },
];

class QuizController extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentQuestion: 0,
      score: 0,
      selectedOption: '',
      completed: false,
    };
  }

  handleSelect = (option) => {
    this.setState({ selectedOption: option });
  };

  handleNext = () => {
    const { currentQuestion, score, selectedOption } = this.state;
    const isCorrect = selectedOption === QUIZ_DATA[currentQuestion].answer;
    const updatedScore = isCorrect ? score + 1 : score;

    if (currentQuestion + 1 < QUIZ_DATA.length) {
      this.setState({
        currentQuestion: currentQuestion + 1,
        score: updatedScore,
        selectedOption: '',
      });
    } else {
      this.setState({
        score: updatedScore,
        completed: true,
      });
    }
  };

  handleRestart = () => {
    this.setState({
      currentQuestion: 0,
      score: 0,
      selectedOption: '',
      completed: false,
    });
  };

  render() {
    const { currentQuestion, score, selectedOption, completed } = this.state;

    return (
      <div className="quiz-container">
        <header className="quiz-header">
          <h1>Online Quiz</h1>
          <span>{`Score: ${score}`}</span>
        </header>
        {completed ? (
          <Result score={score} total={QUIZ_DATA.length} onRestart={this.handleRestart} />
        ) : (
          <QuestionCard
            questionObj={QUIZ_DATA[currentQuestion]}
            index={currentQuestion}
            total={QUIZ_DATA.length}
            selectedOption={selectedOption}
            onSelect={this.handleSelect}
            onNext={this.handleNext}
          />
        )}
      </div>
    );
  }
}

export default QuizController;
