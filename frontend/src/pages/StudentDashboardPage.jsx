import React, { useState, useEffect } from "react";
import Header from "../components/layout/Header";
import "./DashboardPage.css";
import { api } from "../services/api";

const StudentDashboardPage = () => {
  const [user, setUser] = useState({
    email: "student@example.com",
    role: "student",
  });
  const [materials, setMaterials] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [isLoadingMaterials, setIsLoadingMaterials] = useState(false);
  const [isLoadingQuizzes, setIsLoadingQuizzes] = useState(false);
  const [errorMaterials, setErrorMaterials] = useState("");
  const [errorQuizzes, setErrorQuizzes] = useState("");

  useEffect(() => {
    setIsLoadingMaterials(true);
    setIsLoadingQuizzes(true);
    fetchMaterials();
    fetchQuizzes();
  }, []);

  const fetchMaterials = async () => {
    try {
      setIsLoadingMaterials(true);
      const response = await api.getMaterials();
      setMaterials(response.data || []);
    } catch (error) {
      setErrorMaterials(error.message);
      console.error("Error fetching materials:", error);
    } finally {
      setIsLoadingMaterials(false);
    }
  };

  const fetchQuizzes = async () => {
    try {
      setIsLoadingQuizzes(true);
      const response = await api.getQuizzes();
      setQuizzes(response.data || []);
    } catch (error) {
      setErrorQuizzes(error.message);
      console.error("Error fetching quizzes:", error);
    } finally {
      setIsLoadingQuizzes(false);
    }
  };

  const handleLogout = () => {
    console.log("User logged out");
  };

  return (
    <div className="dashboard-page">
      <Header user={user} onLogout={handleLogout} />

      <div className="container">
        <div className="dashboard-header">
          <h2 className="dashboard-title">Student Dashboard</h2>
        </div>

        <div className="dashboard-content">
          <div className="dashboard-section">
            <h3>Your Learning Materials</h3>
            <div className="card">
              {isLoadingMaterials ? (
                <p>Loading materials...</p>
              ) : errorMaterials ? (
                <p className="error-message">Error: {errorMaterials}</p>
              ) : materials.length > 0 ? (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Subject</th>
                      <th>Date</th>
                      <th>Progress</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {materials.map((material) => (
                      <tr key={material.id}>
                        <td>{material.title}</td>
                        <td>{material.subject}</td>
                        <td>{material.date}</td>
                        <td>
                          <div className="progress-bar">
                            <div
                              className="progress-fill"
                              style={{ width: `${material.progress}%` }}
                            ></div>
                            <span className="progress-text">
                              {material.progress}%
                            </span>
                          </div>
                        </td>
                        <td>
                          <button
                            className="btn btn-primary btn-small"
                            onClick={() =>
                              (window.location.href =
                                "/student/material-explanation")
                            }
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p>No materials available yet.</p>
              )}
            </div>
          </div>

          <div className="dashboard-section">
            <h3>Your Quizzes</h3>
            <div className="card">
              {isLoadingQuizzes ? (
                <p>Loading quizzes...</p>
              ) : errorQuizzes ? (
                <p className="error-message">Error: {errorQuizzes}</p>
              ) : quizzes.length > 0 ? (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Score</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quizzes.map((quiz) => (
                      <tr key={quiz.id}>
                        <td>{quiz.title}</td>
                        <td>
                          {quiz.score !== null ? `${quiz.score}%` : "Not taken"}
                        </td>
                        <td>{quiz.date || "-"}</td>
                        <td>
                          <button
                            className={`btn ${
                              quiz.score !== null
                                ? "btn-secondary"
                                : "btn-primary"
                            } btn-small`}
                            onClick={() =>
                              (window.location.href = "/student/take-quiz")
                            }
                            disabled={quiz.score !== null}
                          >
                            {quiz.score !== null ? "Review" : "Take Quiz"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p>No quizzes available yet.</p>
              )}
            </div>
          </div>

          <div className="dashboard-section">
            <h3>AI Learning Assistant</h3>
            <div className="card">
              <div className="ai-tools">
                <div className="ai-tool">
                  <h4>Ask AI</h4>
                  <p>Get explanations for concepts you're struggling with</p>
                  <button className="btn btn-primary">Ask a Question</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboardPage;
