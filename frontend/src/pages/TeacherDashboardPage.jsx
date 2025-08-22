import React, { useState, useEffect } from "react";
import Header from "../components/layout/Header";
import "./DashboardPage.css";
import { api } from "../services/api"; // Import API functions

const TeacherDashboardPage = () => {
  const [user, setUser] = useState({
    email: "teacher@example.com",
    role: "teacher",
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
          <h2 className="dashboard-title">Teacher Dashboard</h2>
          <button
            className="btn btn-primary"
            onClick={() => (window.location.href = "/teacher/material-upload")}
          >
            Upload Material
          </button>
        </div>

        <div className="dashboard-content">
          <div className="dashboard-section">
            <h3>Your Materials</h3>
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
                          <button
                            className="btn btn-secondary btn-small"
                            onClick={() => handleEditMaterial(material.id)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-error btn-small"
                            onClick={() => handleDeleteMaterial(material.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p>No materials uploaded yet.</p>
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
                      <th>Questions</th>
                      <th>Attempts</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quizzes.map((quiz) => (
                      <tr key={quiz.id}>
                        <td>{quiz.title}</td>
                        <td>{quiz.questions}</td>
                        <td>{quiz.attempts}</td>
                        <td>
                          <button
                            className="btn btn-secondary btn-small"
                            onClick={() => handleEditQuiz(quiz.id)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-error btn-small"
                            onClick={() => handleDeleteQuiz(quiz.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p>No quizzes created yet.</p>
              )}
            </div>
          </div>

          <div className="dashboard-section">
            <h3>AI Tools</h3>
            <div className="card">
              <div className="ai-tools">
                <div className="ai-tool">
                  <h4>Question Generator</h4>
                  <p>Generate quiz questions from your materials using AI</p>
                  <button className="btn btn-primary">
                    Generate Questions
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboardPage;
