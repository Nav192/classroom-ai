import React from "react";
import { useNavigate } from "react-router-dom";
import Login from "../components/auth/Login";
import "./LoginPage.css";

const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = (userData) => {
    // In a real app, you would store the user data in context or state
    console.log("User logged in:", userData);

    // Redirect based on user role
    switch (userData?.role) {
      case "teacher":
        navigate("/teacher/dashboard");
        break;
      case "student":
        navigate("/student/dashboard");
        break;
      case "admin":
        navigate("/admin/dashboard");
        break;
      default:
        navigate("/student/dashboard");
    }
  };

  return (
    <div className="login-page">
      <Login onLogin={handleLogin} />
    </div>
  );
};

export default LoginPage;
