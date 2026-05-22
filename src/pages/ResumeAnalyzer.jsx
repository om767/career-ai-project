import React, { useState } from "react";
import { Spinner } from "react-bootstrap";
import { useAuth } from "../contexts/AuthContext";
import "../styles/design-system.css";

// Loading animation
const LoadingSpinner = () => (
  <div
    className="d-flex justify-content-center align-items-center"
    style={{ height: "100%", minHeight: "150px" }}
  >
    <Spinner
      animation="border"
      role="status"
      variant="info"
      style={{ width: "2.5rem", height: "2.5rem" }}
    >
      <span className="visually-hidden">Loading...</span>
    </Spinner>
  </div>
);

// Simple Markdown Renderer
const SimpleMarkdownRenderer = ({ text }) => {
  return (
    <div className="text-start text-white leading-relaxed">
      {text.split("\n").map((line, index) => {
        if (line.startsWith("### ")) {
          return (
            <h5 key={index} className="fw-bold mt-4 mb-2" style={{ color: "var(--student-light)" }}>
              {line.substring(4)}
            </h5>
          );
        }
        if (line.startsWith("## ")) {
          return (
            <h4 key={index} className="fw-bold mt-4 mb-2" style={{ color: "var(--student-light)" }}>
              {line.substring(3)}
            </h4>
          );
        }
        if (line.startsWith("# ")) {
          return (
            <h3 key={index} className="fw-bold mt-4 mb-3" style={{ color: "var(--student-light)" }}>
              {line.substring(2)}
            </h3>
          );
        }
        if (line.match(/^\s*[-*]\s/)) {
          return (
            <li key={index} className="ms-3 text-light mb-1">
              {line.replace(/^\s*[-*]\s/, "")}
            </li>
          );
        }
        if (line.trim() === "") {
          return <br key={index} />;
        }
        return <p key={index} className="text-white mb-2" style={{ opacity: 0.9 }}>{line}</p>;
      })}
    </div>
  );
};

const characterProfiles = {
  Explorer: { name: "The Explorer" },
  Captain: { name: "The Captain" },
  Connector: { name: "The Connector" },
  Challenger: { name: "The Challenger" },
  DeepDiver: { name: "The Deep Diver" },
};

export default function ResumeReviewPage({ studentProfile }) {
  const { apiCall } = useAuth();
  const [resumeText, setResumeText] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  const handleReviewRequest = async () => {
    if (!resumeText.trim()) {
      setError("Please paste your resume text into the box.");
      return;
    }
    setIsGenerating(true);
    setError("");
    setFeedback("");

    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error("Request timed out")), 30000);
    });

    try {
      const payloadText = `Student Profile:
- College Tier: ${studentProfile?.collegeTier || "Tier 2/3"}
- Character Profile: ${characterProfiles[studentProfile?.characterProfileKey]?.name || "Not specified"}
- Target Skills: ${studentProfile?.skills?.join(", ") || "Not specified"}

Resume Text:
---
${resumeText}
---`;

      const reqPromise = apiCall("/resume/review", {
        method: "POST",
        body: JSON.stringify({ resume_text: payloadText })
      }).then(async res => {
         if (!res.ok) throw new Error(`Server error: ${res.status}`);
         return res.json();
      });

      const data = await Promise.race([
        reqPromise,
        timeoutPromise,
      ]);

      const generatedText = data.review;

      if (generatedText && generatedText.trim()) {
        setFeedback(generatedText);
      } else {
        setError("Could not get feedback. The model returned an empty response.");
      }
    } catch (err) {
      console.error("Gemini API error:", err);
      if (err.message === "Request timed out") {
        setError("Request timed out. Please try again with a shorter resume.");
      } else {
        setError("An error occurred while generating feedback. Please try again.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>AI Resume Review 📄</h1>
          <p className="welcome-text">Get instant, professional, and actionable feedback tailored for ATS performance</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        {/* Resume Input Area */}
        <div className="glass-card no-hover">
          <h2 className="section-title">Paste Resume</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginBottom: "16px" }}>
            Paste the raw text of your resume below. Our AI will analyze formatting, ATS score, and action verbs.
          </p>
          <textarea
            className="form-input mb-3"
            rows="16"
            placeholder="Paste your full resume text here..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            style={{ width: "100%", fontFamily: "monospace", fontSize: "0.85rem", resize: "none" }}
          />
          {error && <p style={{ color: "#ef4444", fontSize: "0.85rem", marginBottom: "12px" }}>⚠️ {error}</p>}
          <button
            onClick={handleReviewRequest}
            disabled={isGenerating}
            className="btn-portal btn-student"
            style={{ width: "100%", padding: "12px", fontSize: "0.95rem" }}
          >
            {isGenerating ? "Analyzing Resume..." : "✨ Get AI Feedback"}
          </button>
        </div>

        {/* AI Feedback Display Area */}
        <div className="glass-card no-hover" style={{ display: "flex", flexDirection: "column" }}>
          <h2 className="section-title">Analysis & Feedback</h2>
          <div style={{ flex: 1, overflowY: "auto", minHeight: "350px" }}>
            {isGenerating && <LoadingSpinner />}
            {feedback ? (
              <SimpleMarkdownRenderer text={feedback} />
            ) : (
              !isGenerating && (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "var(--text-secondary)", minHeight: "300px" }}>
                  <p>Your instant ATS feedback will appear here once analyzed.</p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

