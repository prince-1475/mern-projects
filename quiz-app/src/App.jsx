
import { useState } from "react";
import questions from "./components/data/questions";
import "./App.css";

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  const question = questions[currentQuestion];

  function handleAnswer(option) {
    if (!isChecked) {
      setSelectedAnswer(option);
    }
  }

  function checkAnswer() {
    if (selectedAnswer === "") {
      alert("Please select an answer!");
      return;
    }

    if (selectedAnswer === question.answer) {
      setScore(score + 1);
    }

    setIsChecked(true);
  }

  function handleNext() {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer("");
      setIsChecked(false);
    } else {
      setShowResult(true);
    }
  }

  function restartQuiz() {
    setCurrentQuestion(0);
    setSelectedAnswer("");
    setScore(0);
    setShowResult(false);
    setIsChecked(false);
  }

  if (showResult) {
    return (
      <div className="quiz-container">
        <h1>Quiz Completed!</h1>
        <h2>Your Score: {score} / {questions.length}</h2>

        <button onClick={restartQuiz}>
          Restart Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <h1>My Quiz App</h1>

      <p>
        Question {currentQuestion + 1} of {questions.length}
      </p>

      <h2>{question.question}</h2>

      <div className="options">
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => handleAnswer(option)}
            className={
              selectedAnswer === option ? "selected" : ""
            }
            disabled={isChecked}
          >
            {option}
          </button>
        ))}
      </div>

      {isChecked && (
        <p className="feedback">
          {selectedAnswer === question.answer
            ? "Correct Answer!"
            : `Wrong Answer! Correct answer: ${question.answer}`}
        </p>
      )}

      <div className="quiz-actions">
        {!isChecked ? (
          <button onClick={checkAnswer}>
            Check Answer
          </button>
        ) : (
          <button onClick={handleNext}>
            {currentQuestion === questions.length - 1
              ? "Show Result"
              : "Next Question"}
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
