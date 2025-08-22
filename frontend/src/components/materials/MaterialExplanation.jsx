import React, { useState } from "react";
import "./MaterialExplanation.css";

const MaterialExplanation = () => {
  const [activeTab, setActiveTab] = useState("content");
  const [question, setQuestion] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [loading, setLoading] = useState(false);

  // Sample material data
  const material = {
    title: "Introduction to React",
    subject: "Web Development",
    content: `
      <h2>What is React?</h2>
      <p>React is a JavaScript library for building user interfaces. It was developed by Facebook and is now maintained by Facebook and a community of developers.</p>
      
      <h2>Key Concepts</h2>
      <ul>
        <li><strong>Components</strong>: The building blocks of a React application</li>
        <li><strong>JSX</strong>: A syntax extension that allows writing HTML in JavaScript</li>
        <li><strong>Virtual DOM</strong>: A lightweight representation of the actual DOM</li>
        <li><strong>State</strong>: Data that can change over time in a component</li>
        <li><strong>Props</strong>: Data passed from parent to child components</li>
      </ul>
      
      <h2>Getting Started</h2>
      <p>To get started with React, you'll need to have Node.js installed on your system. You can then create a new React application using Create React App:</p>
      <pre><code>npx create-react-app my-app
cd my-app
npm start</code></pre>
      
      <h2>Benefits of React</h2>
      <ol>
        <li>Component-based architecture</li>
        <li>Virtual DOM for efficient updates</li>
        <li>Rich ecosystem of libraries and tools</li>
        <li>Strong community support</li>
        <li>Declarative syntax</li>
      </ol>
    `,
  };

  const handleAskAI = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setAiResponse("");

    try {
      // In a real app, this would call your backend API
      // For now, we'll simulate an AI response
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Simulated AI response
      const responses = [
        "React is a JavaScript library for building user interfaces. It allows developers to create reusable UI components and efficiently update the DOM when data changes.",
        "Components are the building blocks of React applications. They can be functional or class-based and can manage their own state.",
        "JSX is a syntax extension that allows you to write HTML-like code in JavaScript. It gets compiled to regular JavaScript by Babel.",
        "The Virtual DOM is a lightweight representation of the actual DOM. React uses it to optimize updates by calculating the minimum number of changes needed.",
      ];

      const randomResponse =
        responses[Math.floor(Math.random() * responses.length)];
      setAiResponse(randomResponse);
    } catch (err) {
      setAiResponse(
        "Sorry, I encountered an error while processing your question. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="material-explanation">
      <div className="material-header">
        <h2>{material.title}</h2>
        <div className="material-meta">
          <span className="subject">{material.subject}</span>
        </div>
      </div>

      <div className="material-tabs">
        <button
          className={`tab ${activeTab === "content" ? "active" : ""}`}
          onClick={() => setActiveTab("content")}
        >
          Content
        </button>
        <button
          className={`tab ${activeTab === "ai" ? "active" : ""}`}
          onClick={() => setActiveTab("ai")}
        >
          Ask AI
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "content" ? (
          <div className="content-tab">
            <div
              className="material-content"
              dangerouslySetInnerHTML={{ __html: material.content }}
            />
          </div>
        ) : (
          <div className="ai-tab">
            <div className="ai-question-form">
              <h3>Ask AI for Help</h3>
              <form onSubmit={handleAskAI}>
                <div className="form-group">
                  <label htmlFor="question" className="form-label">
                    What would you like to know?
                  </label>
                  <textarea
                    id="question"
                    className="form-input"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask a question about this material..."
                    rows="3"
                    disabled={loading}
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading || !question.trim()}
                >
                  {loading ? "Asking..." : "Ask AI"}
                </button>
              </form>
            </div>

            {aiResponse && (
              <div className="ai-response">
                <h4>AI Response</h4>
                <div className="response-content">
                  <p>{aiResponse}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MaterialExplanation;
