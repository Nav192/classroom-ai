import React, { useState } from "react";
import "./TakeQuiz.css";

const TakeQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes in seconds

  // Sample quiz data
  const quiz = {
    title: "React Fundamentals Quiz",
    description: "Test your knowledge of React basics",
    timeLimit: 1800, // 30 minutes
    questions: [
      {
        id: 1,
        text: "What is React?",
        type: "multiple_choice",
        options: [
          "A JavaScript library for building user interfaces",
          "A CSS framework",
          "A database management system",
          "A programming language",
        ],
        correctAnswer: 0,
      },
      {
        id: 2,
        text: "Which hook is used for managing state in functional components?",
        type: "multiple_choice",
        options: ["useEffect", "useState", "useContext", "useReducer"],
        correctAnswer: 1,
      },
      {
        id: 3,
        text: "Explain the concept of virtual DOM in React.",
        type: "written",
        placeholder: "Enter your explanation here...",
      },
    ],
  };

  // Timer effect
  React.useEffect(() => {
    if (timeLeft > 0 && !quizCompleted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      handleSubmit();
    }
  }, [timeLeft, quizCompleted]);

  const handleAnswerChange = (questionId, answer) => {
    setAnswers({
      ...answers,
      [questionId]: answer,
    });
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    setQuizCompleted(true);
    // In a real app, you would send the answers to the backend
    console.log("Quiz submitted with answers:", answers);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  if (quizCompleted) {
    return (
      <div className="quiz-completed">
        <h2>Quiz Completed!</h2>
        <p>
          Thank you for completing the quiz. Your answers have been submitted.
        </p>
        <button
          className="btn btn-primary"
          onClick={() => (window.location.href = "/student/dashboard")}
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];

  return (
    <div className="take-quiz">
      <div className="quiz-header">
        <h2>{quiz.title}</h2>
        <div className="quiz-timer">
          Time Remaining: <span className="timer">{formatTime(timeLeft)}</span>
        </div>
      </div>

      <div className="quiz-description">
        <p>{quiz.description}</p>
      </div>

      <div className="quiz-progress">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${
                ((currentQuestion + 1) / quiz.questions.length) * 100
              }%`,
            }}
          ></div>
        </div>
        <p>
          Question {currentQuestion + 1} of {quiz.questions.length}
        </p>
      </div>

      <div className="question-card">
        <h3>Question {currentQuestion + 1}</h3>
        <p className="question-text">{question.text}</p>

        {question.type === "multiple_choice" ? (
          <div className="options">
            {question.options.map((option, index) => (
              <div key={index} className="option">
                <input
                  type="radio"
                  id={`option-${index}`}
                  name={`question-${question.id}`}
                  checked={answers[question.id] === index}
                  onChange={() => handleAnswerChange(question.id, index)}
                />
                <label htmlFor={`option-${index}`}>{option}</label>
              </div>
            ))}
          </div>
        ) : (
          <div className="written-answer">
            <textarea
              className="form-input"
              placeholder={question.placeholder}
              value={answers[question.id] || ""}
              onChange={(e) => handleAnswerChange(question.id, e.target.value)}
              rows="5"
            />
          </div>
        )}
      </div>

      <div className="quiz-navigation">
        <button
          className="btn btn-secondary"
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
        >
          Previous
        </button>

        {currentQuestion < quiz.questions.length - 1 ? (
          <button className="btn btn-primary" onClick={handleNext}>
            Next
          </button>
        ) : (
          <button className="btn btn-success" onClick={handleSubmit}>
            Submit Quiz
          </button>
        )}
      </div>
    </div>
  );
};

export default TakeQuiz;
