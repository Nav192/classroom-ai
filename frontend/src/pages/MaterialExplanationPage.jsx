import React from "react";
import Header from "../components/layout/Header";
import MaterialExplanation from "../components/materials/MaterialExplanation";
import "./MaterialPage.css";

const MaterialExplanationPage = () => {
  const user = { email: "student@example.com", role: "student" };

  const handleLogout = () => {
    // Handle logout logic
    console.log("User logged out");
  };

  return (
    <div className="material-page">
      <Header user={user} onLogout={handleLogout} />

      <div className="container">
        <div className="page-header">
          <h2>Learning Material</h2>
        </div>

        <div className="page-content">
          <MaterialExplanation />
        </div>
      </div>
    </div>
  );
};

export default MaterialExplanationPage;
