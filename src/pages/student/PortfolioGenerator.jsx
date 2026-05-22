import React, { useState } from 'react';
import '../../styles/design-system.css';

const PortfolioGenerator = () => {
  const [formData, setFormData] = useState({
    name: localStorage.getItem('user_name') || 'Aarav Sharma',
    role: 'Full Stack Software Engineer',
    skills: 'React, Node.js, FastAPI, Python, Docker, AWS',
    about: 'Passionate builder creating scalable cloud applications and beautiful user interfaces.',
    project1Title: 'E-Commerce Platform',
    project1Desc: 'A high-performance serverless e-commerce platform built with React, FastAPI, and Postgres.',
    project2Title: 'AI Resume Analyzer',
    project2Desc: 'An intelligent parsing tool that rates resumes against job descriptions using LLMs.'
  });

  const [theme, setTheme] = useState('neon');
  const [generatedHtml, setGeneratedHtml] = useState('');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerate = () => {
    const skillsList = formData.skills.split(',').map(s => s.trim()).filter(Boolean);
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${formData.name} - Portfolio</title>
  <style>
    body {
      font-family: 'Inter', sans-serif;
      margin: 0;
      padding: 0;
      background: ${theme === 'neon' ? '#0f172a' : '#1e1b4b'};
      color: #f8fafc;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
    }
    .card {
      background: rgba(255, 255, 255, 0.03);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 20px;
      padding: 40px;
      max-width: 600px;
      width: 90%;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
      text-align: center;
    }
    h1 {
      font-size: 2.5rem;
      margin-bottom: 5px;
      color: ${theme === 'neon' ? '#818cf8' : '#10b981'};
    }
    .role {
      font-size: 1.1rem;
      color: #94a3b8;
      margin-bottom: 20px;
      font-weight: 500;
    }
    .about {
      font-size: 1rem;
      line-height: 1.6;
      color: #cbd5e1;
      margin-bottom: 30px;
    }
    .skills-container {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      margin-bottom: 30px;
    }
    .skill-tag {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.1);
      padding: 6px 14px;
      border-radius: 99px;
      font-size: 0.85rem;
      color: #e2e8f0;
    }
    .projects {
      text-align: left;
    }
    .project-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.05);
      border-radius: 12px;
      padding: 16px;
      margin-bottom: 12px;
    }
    .project-card h3 {
      margin: 0 0 6px 0;
      color: #f1f5f9;
    }
    .project-card p {
      margin: 0;
      font-size: 0.9rem;
      color: #94a3b8;
      line-height: 1.4;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>${formData.name}</h1>
    <div class="role">${formData.role}</div>
    <p class="about">${formData.about}</p>
    
    <div class="skills-container">
      ${skillsList.map(s => `<span class="skill-tag">${s}</span>`).join('')}
    </div>

    <div class="projects">
      <h2 style="font-size: 1.2rem; color: #f1f5f9; margin-bottom: 15px; border-bottom: 1px solid rgba(255, 255, 255, 0.1); padding-bottom: 8px;">Projects</h2>
      <div class="project-card">
        <h3>${formData.project1Title}</h3>
        <p>${formData.project1Desc}</p>
      </div>
      <div class="project-card">
        <h3>${formData.project2Title}</h3>
        <p>${formData.project2Desc}</p>
      </div>
    </div>
  </div>
</body>
</html>
    `;
    setGeneratedHtml(html);
    setIsPreviewOpen(true);
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([generatedHtml], { type: 'text/html' });
    element.href = URL.createObjectURL(file);
    element.download = `${formData.name.toLowerCase().replace(/\s+/g, '-')}-portfolio.html`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Portfolio Generator 💼</h1>
          <p className="welcome-text">Create and export your hosting-ready developer portfolio website</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isPreviewOpen ? '1fr 1fr' : '1fr', gap: '24px' }}>
        {/* Editor Form */}
        <div className="glass-card no-hover">
          <h2 className="section-title">Portfolio Editor</h2>
          <div style={{ display: 'grid', gap: '16px', marginTop: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label className="form-label" style={{ color: 'var(--text-primary)' }}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input"
                  style={{ width: '100%' }}
                />
              </div>
              <div>
                <label className="form-label" style={{ color: 'var(--text-primary)' }}>Role Title</label>
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  className="form-input"
                  style={{ width: '100%' }}
                />
              </div>
            </div>

            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Skills (comma separated)</label>
              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleInputChange}
                className="form-input"
                style={{ width: '100%' }}
              />
            </div>

            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>About Bio</label>
              <textarea
                name="about"
                value={formData.about}
                onChange={handleInputChange}
                className="form-input"
                rows={3}
                style={{ width: '100%', resize: 'none' }}
              />
            </div>

            <div>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '10px' }}>Project 1</h3>
              <input
                type="text"
                name="project1Title"
                value={formData.project1Title}
                onChange={handleInputChange}
                placeholder="Title"
                className="form-input"
                style={{ width: '100%', marginBottom: '8px' }}
              />
              <textarea
                name="project1Desc"
                value={formData.project1Desc}
                onChange={handleInputChange}
                placeholder="Description"
                className="form-input"
                rows={2}
                style={{ width: '100%', resize: 'none' }}
              />
            </div>

            <div>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '10px' }}>Project 2</h3>
              <input
                type="text"
                name="project2Title"
                value={formData.project2Title}
                onChange={handleInputChange}
                placeholder="Title"
                className="form-input"
                style={{ width: '100%', marginBottom: '8px' }}
              />
              <textarea
                name="project2Desc"
                value={formData.project2Desc}
                onChange={handleInputChange}
                placeholder="Description"
                className="form-input"
                rows={2}
                style={{ width: '100%', resize: 'none' }}
              />
            </div>

            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Select Color Accent</label>
              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <button
                  type="button"
                  className={`btn-portal ${theme === 'neon' ? 'btn-student' : ''}`}
                  onClick={() => setTheme('neon')}
                  style={{ flex: 1, padding: '10px', background: theme !== 'neon' ? 'rgba(255,255,255,0.05)' : '' }}
                >
                  Indigo Neon
                </button>
                <button
                  type="button"
                  className={`btn-portal ${theme === 'emerald' ? 'btn-student' : ''}`}
                  onClick={() => setTheme('emerald')}
                  style={{ flex: 1, padding: '10px', background: theme !== 'emerald' ? 'rgba(255,255,255,0.05)' : '' }}
                >
                  Emerald Cyber
                </button>
              </div>
            </div>

            <button onClick={handleGenerate} className="btn-portal btn-student" style={{ padding: '12px', fontSize: '1rem' }}>
              ⚡ Generate Website
            </button>
          </div>
        </div>

        {/* Live Preview Panel */}
        {isPreviewOpen && (
          <div className="glass-card no-hover" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 className="section-title">Live Preview</h2>
              <button onClick={handleDownload} className="btn-portal btn-student" style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
                📥 Download HTML
              </button>
            </div>
            <div style={{ flexGrow: 1, background: '#111', borderRadius: '12px', overflow: 'hidden', minHeight: '400px' }}>
              <iframe
                title="Portfolio Live Preview"
                srcDoc={generatedHtml}
                style={{ width: '100%', height: '100%', border: 'none' }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PortfolioGenerator;
