import React from "react";
import { useNavigate } from "react-router-dom";
import SignupForm from "../components/auth/SignupForm";
import "./LoginPage.css";

const SignupPage = () => {
  const navigate = useNavigate();

  const handleSignup = (userData) => {
    // In a real app, you would store the user data in context or state
    console.log("User signed up:", userData);

    // Redirect based on user role
    switch (userData.role) {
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
      <SignupForm onSignup={handleSignup} />
    </div>
  );
};

export default SignupPage;
