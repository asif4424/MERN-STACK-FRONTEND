import React, { useState, useEffect } from 'react';
import Certificate from './Certificate';
import {useNavigate} from 'react-router-dom'

const questions = [
  {
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    answer: "Paris"
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Colorful Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets"],
    answer: "Cascading Style Sheets"
  }
];

const Assignments = () => {
    const navigate = useNavigate()
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes

  useEffect(() => {
    if (timeLeft === 0) {
      setShowScore(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleAnswer = (option) => {
    if (showScore) return;

    if (option === questions[current].answer) {
      setScore(score + 1);
    }

    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      setShowScore(true);
    }
  };

  const formatTime = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`;
  };

  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setShowScore(false);
    setTimeLeft(120);
  };

  return (
    <div className="quiz-container">
      <div className="timer">Time Left: {formatTime()}</div>

      {showScore ? (
        <div className="score-section">
          <p>Time's up or Quiz Submitted!</p>
          <p>You scored {score} out of {questions.length}</p>
          {score > 2 && (
            
              navigate('/certificate')
             
            
          )}
          <button className="retry-btn" onClick={restartQuiz}>Retry Quiz</button>
        </div>
      ) : (
        <div className="question-section">
          <h2>Question {current + 1}</h2>
          <p>{questions[current].question}</p>
          <div className="options">
            {questions[current].options.map((option, idx) => (
              <button key={idx} onClick={() => handleAnswer(option)}>
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Assignments;
