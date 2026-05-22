import React, { useState } from "react";
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import { useAuth } from "../contexts/AuthContext";
import '../styles/main.css';

export default function SkillJobMatching() {
  const { apiCall } = useAuth();
  // 1. State Management
  const [jobDescription, setJobDescription] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [matchResult, setMatchResult] = useState(""); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 2. The AI Logic (Directly calls Gemini from Browser)
  const handleMatchRequest = async (e) => {
    e.preventDefault();
    
    // Basic Validation
    if (!jobDescription || !resumeText) {
      setError("Please provide both a Job Description and Resume text.");
      return;
    }

    setLoading(true);
    setError(null);
    setMatchResult("");

    try {
      // Send the request to backend
      const res = await apiCall("/job-matching/analyze", {
        method: "POST",
        body: JSON.stringify({ 
            jobDescription, 
            resumeText,
            collegeTier: "Tier 2/3",
            characterProfileKey: "Explorer",
            skills: []
        })
      });

      if (!res.ok) {
        throw new Error(`Server returned error ${res.status}`);
      }

      const data = await res.json();
      setMatchResult(data.analysis);

    } catch (err) {
      console.error("AI Error:", err);
      setError("Failed to analyze. Check your API Key or Internet Connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      
      <div className="container my-5 grow">
        <h1 className="fw-bold mb-3 text-white">AI Job Matching</h1>
        <p className="text-light mb-4">
          Paste a job description and your resume to get a detailed compatibility
          analysis and actionable advice.
        </p>
        
        <div className="row g-4 grow">
          {/* Input Area */}
          <div className="col-md-6">
            <div className="card bg-secondary text-white shadow-sm h-100">
              <div className="card-body">
                <label className="form-label fw-bold">Job Description</label>
                <textarea
                  className="form-control mb-3 bg-dark text-white border-light"
                  rows="6"
                  placeholder="Paste the job description here..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                />
                
                <label className="form-label fw-bold">Your Resume</label>
                <textarea
                  className="form-control mb-3 bg-dark text-white border-light"
                  rows="6"
                  placeholder="Paste your resume text here..."
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                />

                {error && <div className="alert alert-danger">{error}</div>}
                
                <button
                  onClick={handleMatchRequest}
                  disabled={loading}
                  className="btn btn-primary w-100 fw-bold mt-2"
                >
                  {loading ? (
                    <span>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Analyzing...
                    </span>
                  ) : "🔍 Analyze Match"}
                </button>
              </div>
            </div>
          </div>

          {/* Analysis Display Area */}
          <div className="col-md-6">
            <div className="card bg-secondary text-white shadow-sm h-100">
              <div className="card-body">
                <h4 className="fw-bold mb-3 text-white border-bottom pb-2">Analysis Result</h4>
                
                {loading && (
                   <div className="text-center py-5">
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                      <p className="mt-2">Consulting Gemini AI...</p>
                   </div>
                )}

                {!loading && matchResult && (
                  <div className="analysis-content p-3 bg-dark rounded border border-light" style={{whiteSpace: 'pre-wrap', lineHeight: '1.6'}}>
                    {matchResult}
                  </div>
                )}

                {!loading && !matchResult && (
                  <div className="text-center py-5 text-white-50">
                    <p>Results will appear here after analysis.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}