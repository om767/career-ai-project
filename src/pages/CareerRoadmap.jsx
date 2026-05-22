import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function CareerRoadmap() {
  const { apiCall } = useAuth();
  const [jobTitle, setJobTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [roadmap, setRoadmap] = useState("");
  const [error, setError] = useState("");

  // ── Format markdown-ish text to HTML ──────────────────────
  const formatResponse = (text) => {
    if (!text) return "";
    const lines = text.split("\n");
    let html = [];
    let inList = false;

    const closeList = () => {
      if (inList) { html.push("</ul>"); inList = false; }
    };

    const inline = (s) =>
      s.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
       .replace(/\*(.*?)\*/g, "<em>$1</em>");

    for (const raw of lines) {
      const line = raw.trimEnd();
      if (/^#{1,6}\s+/.test(line)) {
        closeList();
        const t = line.replace(/^#{1,6}\s+/, "");
        html.push(`<h3 style="color:#818cf8;font-size:1.1rem;font-weight:700;margin:16px 0 6px">${inline(t)}</h3>`);
      } else if (/^[-*]\s+/.test(line)) {
        if (!inList) { html.push('<ul style="padding-left:20px;margin:6px 0">'); inList = true; }
        html.push(`<li style="margin:4px 0;color:#d1d5db">${inline(line.replace(/^[-*]\s+/, ""))}</li>`);
      } else if (line.trim() === "") {
        closeList();
        html.push("<br>");
      } else {
        closeList();
        html.push(`<p style="margin:6px 0;color:#d1d5db">${inline(line)}</p>`);
      }
    }
    closeList();
    return html.join("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const value = jobTitle.trim();
    if (!value) { setError("Please enter a job title."); return; }

    setLoading(true);
    setError("");
    setRoadmap("");

    try {
      const response = await apiCall("/career/generate-roadmap", {
        method: "POST",
        body: JSON.stringify({ job_title: value }),
      });

      if (!response.ok) throw new Error(`Server error ${response.status}`);
      const data = await response.json();
      setRoadmap(formatResponse(data.roadmap));
    } catch (err) {
      console.error("Career Roadmap error:", err);
      setError("Failed to generate roadmap. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "860px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ marginBottom: "28px" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "6px" }}>
          🗺️ Career Roadmap
        </h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Get a personalized AI-generated step-by-step roadmap for any career.
        </p>
      </div>

      {/* Input Card */}
      <div className="glass-card no-hover" style={{ marginBottom: "24px" }}>
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Machine Learning Engineer, Product Manager, Data Scientist..."
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            style={{ flex: 1, minWidth: "240px" }}
          />
          <button
            type="submit"
            className="btn-portal btn-student"
            disabled={loading}
            style={{ padding: "12px 28px" }}
          >
            {loading ? "⏳ Generating..." : "🚀 Generate Roadmap"}
          </button>
        </form>
      </div>

      {/* Error */}
      {error && (
        <div style={{
          background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
          borderRadius: "12px", padding: "14px 18px", color: "#f87171",
          marginBottom: "20px"
        }}>
          ❌ {error}
        </div>
      )}

      {/* Loading Skeleton */}
      {loading && (
        <div className="glass-card no-hover">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton" style={{ height: "18px", marginBottom: "12px", borderRadius: "6px" }} />
          ))}
        </div>
      )}

      {/* Roadmap Output */}
      {roadmap && !loading && (
        <div className="glass-card no-hover animate-fade-in-up">
          <div
            style={{ lineHeight: "1.8" }}
            dangerouslySetInnerHTML={{ __html: roadmap }}
          />
        </div>
      )}

      {/* Empty state */}
      {!roadmap && !loading && !error && (
        <div className="glass-card no-hover" style={{ textAlign: "center", padding: "48px" }}>
          <div style={{ fontSize: "3.5rem", marginBottom: "16px" }}>🗺️</div>
          <p style={{ color: "var(--text-secondary)" }}>
            Enter any job title above to get your personalized AI career roadmap.
          </p>
        </div>
      )}
    </div>
  );
}
