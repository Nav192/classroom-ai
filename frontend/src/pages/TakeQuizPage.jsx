import React from "react";
import Header from "../components/layout/Header";
import TakeQuiz from "../components/quizzes/TakeQuiz";
import "./QuizPage.css";

const TakeQuizPage = () => {
  const user = { email: "student@example.com", role: "student" };

  const handleLogout = () => {
    // Handle logout logic
    console.log("User logged out");
  };

  return (
    <div className="quiz-page">
      <Header user={user} onLogout={handleLogout} />

      <div className="container">
        <div className="page-header">
          <h2>Take Quiz</h2>
        </div>

        <div className="page-content">
          <TakeQuiz />
        </div>
      </div>
    </div>
  );
};

export default TakeQuizPage;
