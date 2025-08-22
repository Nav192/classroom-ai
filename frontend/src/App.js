import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./styles/global.css";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import TeacherDashboardPage from "./pages/TeacherDashboardPage";
import StudentDashboardPage from "./pages/StudentDashboardPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import MaterialUploadPage from "./pages/MaterialUploadPage";
import TakeQuizPage from "./pages/TakeQuizPage";
import MaterialExplanationPage from "./pages/MaterialExplanationPage";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/teacher/dashboard" element={<TeacherDashboardPage />} />
          <Route path="/student/dashboard" element={<StudentDashboardPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route
            path="/teacher/material-upload"
            element={<MaterialUploadPage />}
          />
          <Route path="/student/take-quiz" element={<TakeQuizPage />} />
          <Route
            path="/student/material-explanation"
            element={<MaterialExplanationPage />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
