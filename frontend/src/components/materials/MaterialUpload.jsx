import React, { useState } from "react";
import "./MaterialUpload.css";

const MaterialUpload = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subject, setSubject] = useState("");
  const [file, setFile] = useState(null);
  const [isPublic, setIsPublic] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      // In a real app, this would upload to your backend
      // For now, we'll simulate the upload
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Reset form
      setTitle("");
      setDescription("");
      setSubject("");
      setFile(null);
      setIsPublic(false);

      setSuccess(true);
    } catch (err) {
      setError("Failed to upload material. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="material-upload">
      <h2>Upload Learning Material</h2>

      {success && (
        <div className="success-message">Material uploaded successfully!</div>
      )}

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="upload-form">
        <div className="form-group">
          <label htmlFor="title" className="form-label">
            Title
          </label>
          <input
            type="text"
            id="title"
            className="form-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter material title"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description" className="form-label">
            Description
          </label>
          <textarea
            id="description"
            className="form-input"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter material description"
            rows="4"
          />
        </div>

        <div className="form-group">
          <label htmlFor="subject" className="form-label">
            Subject
          </label>
          <select
            id="subject"
            className="form-input"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          >
            <option value="">Select a subject</option>
            <option value="mathematics">Mathematics</option>
            <option value="science">Science</option>
            <option value="english">English</option>
            <option value="history">History</option>
            <option value="programming">Programming</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="file" className="form-label">
            File
          </label>
          <input
            type="file"
            id="file"
            className="form-input"
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx,.txt,.ppt,.pptx"
            required
          />
          <p className="file-hint">
            Supported formats: PDF, DOC, DOCX, TXT, PPT, PPTX
          </p>
        </div>

        <div className="form-group checkbox-group">
          <input
            type="checkbox"
            id="isPublic"
            checked={isPublic}
            onChange={(e) => setIsPublic(e.target.checked)}
          />
          <label htmlFor="isPublic">
            Make this material publicly accessible
          </label>
        </div>

        <button
          type="submit"
          className="btn btn-primary upload-button"
          disabled={loading || !file}
        >
          {loading ? "Uploading..." : "Upload Material"}
        </button>
      </form>
    </div>
  );
};

export default MaterialUpload;
