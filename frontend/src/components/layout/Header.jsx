import React from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css";

const Header = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // In a real app, you would call your logout API
    onLogout();
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="header-logo" onClick={() => navigate("/")}>
            <h1>EduPlatform</h1>
          </div>

          <nav className="header-nav">
            <ul>
              <li>
                <a
                  href="#dashboard"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/${user?.role}/dashboard`);
                  }}
                >
                  Dashboard
                </a>
              </li>
              {user?.role === "teacher" && (
                <li>
                  <a
                    href="#materials"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate("/teacher/material-upload");
                    }}
                  >
                    Materials
                  </a>
                </li>
              )}
              {user?.role === "student" && (
                <li>
                  <a
                    href="#quizzes"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate("/student/take-quiz");
                    }}
                  >
                    Quizzes
                  </a>
                </li>
              )}
            </ul>
          </nav>

          <div className="header-user">
            {user ? (
              <div className="user-info">
                <span className="user-name">{user.email}</span>
                <span className="user-role">({user.role})</span>
                <button className="btn btn-secondary" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            ) : (
              <button
                className="btn btn-primary"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
