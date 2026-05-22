import React, { useState } from 'react';
import '../../styles/design-system.css';

const ResumeScanning = () => {
  const [jdText, setJdText] = useState('');
  const [resumes, setResumes] = useState([]);
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    if (!jdText.trim()) return;
    setIsScanning(true);

    // Simulate AI scanning
    setTimeout(() => {
      setResumes([
        { id: 1, name: 'Arjun_Patel_Resume.pdf', score: 94, keywords: 12, gaps: 1, status: 'Strong Match' },
        { id: 2, name: 'Sneha_Reddy_CV.pdf', score: 87, keywords: 9, gaps: 3, status: 'Good Match' },
        { id: 3, name: 'Vikram_Singh_Resume.pdf', score: 72, keywords: 7, gaps: 5, status: 'Partial Match' },
        { id: 4, name: 'Priya_Menon_CV.pdf', score: 65, keywords: 5, gaps: 6, status: 'Weak Match' },
        { id: 5, name: 'Kavya_Nair_Resume.pdf', score: 91, keywords: 11, gaps: 2, status: 'Strong Match' },
      ]);
      setIsScanning(false);
    }, 2000);
  };

  const getScoreColor = (score) => {
    if (score >= 85) return '#10b981';
    if (score >= 70) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>AI Resume Scanner 📄</h1>
          <p className="welcome-text">Bulk-scan candidate resumes against your job description using AI matching</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* JD Input */}
        <div className="glass-card no-hover">
          <h2 className="section-title">Job Description</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '12px' }}>
            Paste the JD text below — our AI will score all resumes against it.
          </p>
          <textarea
            rows={12}
            placeholder="Paste your job description here...&#10;&#10;Example: We are looking for a Full Stack Developer with 2+ years experience in React, Node.js, and PostgreSQL..."
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            className="form-input"
            style={{ width: '100%', resize: 'none', marginBottom: '16px' }}
          />
          <button
            onClick={handleScan}
            disabled={isScanning || !jdText.trim()}
            className="btn-portal btn-company"
            style={{ width: '100%', padding: '12px', fontSize: '0.95rem', opacity: !jdText.trim() ? 0.5 : 1 }}
          >
            {isScanning ? '⏳ Scanning Resumes...' : '🔍 Run AI Resume Scan'}
          </button>
        </div>

        {/* Results */}
        <div className="glass-card no-hover">
          <h2 className="section-title">Scan Results</h2>
          {resumes.length === 0 ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'var(--text-secondary)' }}>
              <p>Paste a JD and run scan to see results</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '12px', marginTop: '16px' }}>
              {resumes.map(r => (
                <div key={r.id} style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '12px',
                  padding: '14px 16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.92rem', marginBottom: '4px' }}>📎 {r.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      {r.keywords} keywords matched · {r.gaps} gaps detected
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.3rem', fontWeight: 700, color: getScoreColor(r.score) }}>{r.score}%</div>
                    <span style={{ fontSize: '0.72rem', color: getScoreColor(r.score) }}>{r.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumeScanning;
