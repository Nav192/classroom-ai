import React from "react";
import Header from "../components/layout/Header";
import MaterialUpload from "../components/materials/MaterialUpload";
import "./MaterialPage.css";

const MaterialUploadPage = () => {
  const user = { email: "teacher@example.com", role: "teacher" };

  const handleLogout = () => {
    // Handle logout logic
    console.log("User logged out");
  };

  return (
    <div className="material-page">
      <Header user={user} onLogout={handleLogout} />

      <div className="container">
        <div className="page-header">
          <h2>Material Management</h2>
        </div>

        <div className="page-content">
          <MaterialUpload />
        </div>
      </div>
    </div>
  );
};

export default MaterialUploadPage;
