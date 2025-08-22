import React, { useState, useEffect } from "react";
import Header from "../components/layout/Header";
import "./DashboardPage.css";
import { api } from "../services/api";

const AdminDashboardPage = () => {
  const [user, setUser] = useState({
    email: "admin@example.com",
    role: "admin",
  });
  const [stats, setStats] = useState({
    totalUsers: 142,
    totalMaterials: 56,
    totalQuizzes: 32,
    activeUsers: 87,
    totalClasses: 0, // New stat
  });
  const [users, setUsers] = useState([
    {
      id: "1",
      name: "John Teacher",
      email: "john@example.com",
      role: "teacher",
      status: "active",
    },
    {
      id: "2",
      name: "Jane Student",
      email: "jane@example.com",
      role: "student",
      status: "active",
    },
    {
      id: "3",
      name: "Bob Teacher",
      email: "bob@example.com",
      role: "teacher",
      status: "inactive",
    },
  ]);
  const [classes, setClasses] = useState([]);
  const [newClassName, setNewClassName] = useState("");
  const [newClassDescription, setNewClassDescription] = useState("");
  const [showCreateClassModal, setShowCreateClassModal] = useState(false);

  const handleLogout = () => {
    // Handle logout logic
    console.log("User logged out");
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await api.getClasses();
      setClasses(response.data);
      setStats((prevStats) => ({
        ...prevStats,
        totalClasses: response.data.length,
      }));
    } catch (error) {
      console.error("Error fetching classes:", error);
    }
  };

  const handleCreateClass = async () => {
    try {
      const response = await api.createClass({
        name: newClassName,
        description: newClassDescription,
      });
      setClasses([...classes, response.data]);
      setNewClassName("");
      setNewClassDescription("");
      setShowCreateClassModal(false);
      fetchClasses(); // Refresh classes and stats
    } catch (error) {
      console.error("Error creating class:", error);
    }
  };

  const handleDeleteClass = async (classId) => {
    if (
      window.confirm(
        "Are you sure you want to delete this class? This action cannot be undone."
      )
    ) {
      try {
        await api.deleteClass(classId);
        setClasses(classes.filter((cls) => cls.id !== classId));
        fetchClasses(); // Refresh classes and stats
      } catch (error) {
        console.error("Error deleting class:", error);
      }
    }
  };

  const handleArchiveClass = async (classId) => {
    if (window.confirm("Are you sure you want to archive this class?")) {
      try {
        await api.archiveClass(classId);
        fetchClasses(); // Refresh classes to show updated status
      } catch (error) {
        console.error("Error archiving class:", error);
      }
    }
  };

  const handleUnarchiveClass = async (classId) => {
    if (window.confirm("Are you sure you want to unarchive this class?")) {
      try {
        await api.unarchiveClass(classId);
        fetchClasses(); // Refresh classes to show updated status
      } catch (error) {
        console.error("Error unarchiving class:", error);
      }
    }
  };

  return (
    <div className="dashboard-page">
      <Header user={user} onLogout={handleLogout} />

      <div className="container">
        <div className="dashboard-header">
          <h2 className="dashboard-title">Admin Dashboard</h2>
        </div>

        <div className="dashboard-content">
          <div className="dashboard-section">
            <h3>System Statistics</h3>
            <div className="stats-grid">
              <div className="stat-card">
                <h4>Total Users</h4>
                <p className="stat-value">{stats.totalUsers}</p>
              </div>
              <div className="stat-card">
                <h4>Total Materials</h4>
                <p className="stat-value">{stats.totalMaterials}</p>
              </div>
              <div className="stat-card">
                <h4>Total Quizzes</h4>
                <p className="stat-value">{stats.totalQuizzes}</p>
              </div>
              <div className="stat-card">
                <h4>Active Users</h4>
                <p className="stat-value">{stats.activeUsers}</p>
              </div>
              <div className="stat-card">
                <h4>Total Classes</h4>
                <p className="stat-value">{stats.totalClasses}</p>
              </div>
            </div>
          </div>

          <div className="dashboard-section">
            <h3>User Management</h3>
            <div className="card">
              <div className="table-actions">
                <button className="btn btn-primary">Add User</button>
              </div>

              {users.length > 0 ? (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.role}</td>
                        <td>
                          <span className={`status ${user.status}`}>
                            {user.status}
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-secondary btn-small">
                            Edit
                          </button>
                          <button className="btn btn-error btn-small">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p>No users found.</p>
              )}
            </div>
          </div>

          <div className="dashboard-section">
            <h3>Class Management</h3>
            <div className="card">
              <div className="table-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => setShowCreateClassModal(true)}
                >
                  Create Class
                </button>
              </div>

              {classes.length > 0 ? (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Code</th>
                      <th>Description</th>
                      <th>Teacher ID</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {classes.map((cls) => (
                      <tr key={cls.id}>
                        <td>{cls.name}</td>
                        <td>{cls.code}</td>
                        <td>{cls.description}</td>
                        <td>{cls.teacher_id}</td>
                        <td>
                          <span
                            className={`status ${
                              cls.is_archived ? "inactive" : "active"
                            }`}
                          >
                            {cls.is_archived ? "Archived" : "Active"}
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-secondary btn-small">
                            Edit
                          </button>
                          {cls.is_archived ? (
                            <button
                              className="btn btn-primary btn-small"
                              onClick={() => handleUnarchiveClass(cls.id)}
                            >
                              Unarchive
                            </button>
                          ) : (
                            <button
                              className="btn btn-warning btn-small"
                              onClick={() => handleArchiveClass(cls.id)}
                            >
                              Archive
                            </button>
                          )}
                          <button
                            className="btn btn-error btn-small"
                            onClick={() => handleDeleteClass(cls.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p>No classes found.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {showCreateClassModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Create New Class</h3>
            <div className="form-group">
              <label htmlFor="className">Class Name</label>
              <input
                type="text"
                id="className"
                value={newClassName}
                onChange={(e) => setNewClassName(e.target.value)}
                placeholder="e.g., Mathematics 101"
              />
            </div>
            <div className="form-group">
              <label htmlFor="classDescription">Description</label>
              <textarea
                id="classDescription"
                value={newClassDescription}
                onChange={(e) => setNewClassDescription(e.target.value)}
                placeholder="Optional description for the class"
              ></textarea>
            </div>
            <div className="modal-actions">
              <button className="btn btn-primary" onClick={handleCreateClass}>
                Create
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setShowCreateClassModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;
