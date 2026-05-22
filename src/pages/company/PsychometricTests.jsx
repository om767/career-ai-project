import React, { useState } from 'react';
import '../../styles/design-system.css';

const assessmentTemplates = [
  { id: 1, name: 'Technical Aptitude Assessment', questions: 25, duration: '45 min', type: 'MCQ + Coding', candidates: 128 },
  { id: 2, name: 'Leadership & Communication', questions: 15, duration: '20 min', type: 'Situational', candidates: 76 },
  { id: 3, name: 'Cultural Fit Evaluation', questions: 10, duration: '15 min', type: 'Personality', candidates: 54 },
];

const PsychometricTests = () => {
  const [templates, setTemplates] = useState(assessmentTemplates);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ name: '', questions: 10, duration: '20 min', type: 'MCQ + Coding' });
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.name) return;
    setTemplates(prev => [...prev, { ...form, id: Date.now(), candidates: 0 }]);
    setForm({ name: '', questions: 10, duration: '20 min', type: 'MCQ + Coding' });
    setShowCreate(false);
  };

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Psychometric Assessments 🧠</h1>
          <p className="welcome-text">Create custom candidate assessments and evaluate personality-job fit</p>
        </div>
        <button onClick={() => setShowCreate(!showCreate)} className="btn-portal btn-company" style={{ padding: '10px 20px' }}>
          {showCreate ? '✕ Cancel' : '+ Create Assessment'}
        </button>
      </div>

      {showCreate && (
        <div className="glass-card no-hover" style={{ marginBottom: '24px' }}>
          <h2 className="section-title">New Assessment Template</h2>
          <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Assessment Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm(p => ({ ...p, name: e.target.value }))} className="form-input" style={{ width: '100%' }} placeholder="Problem Solving Assessment" required />
            </div>
            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Question Count</label>
              <input type="number" value={form.questions} onChange={(e) => setForm(p => ({ ...p, questions: parseInt(e.target.value) || 10 }))} className="form-input" style={{ width: '100%' }} />
            </div>
            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Duration</label>
              <select value={form.duration} onChange={(e) => setForm(p => ({ ...p, duration: e.target.value }))} className="form-input" style={{ width: '100%', background: '#111', color: '#fff' }}>
                <option>15 min</option><option>20 min</option><option>30 min</option><option>45 min</option><option>60 min</option>
              </select>
            </div>
            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Assessment Type</label>
              <select value={form.type} onChange={(e) => setForm(p => ({ ...p, type: e.target.value }))} className="form-input" style={{ width: '100%', background: '#111', color: '#fff' }}>
                <option>MCQ + Coding</option><option>Situational</option><option>Personality</option><option>Technical Only</option>
              </select>
            </div>
            <div style={{ gridColumn: 'span 2' }}>
              <button type="submit" className="btn-portal btn-company" style={{ width: '100%', padding: '12px' }}>📝 Create Template</button>
            </div>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: selectedTemplate ? '1fr 360px' : '1fr 1fr 1fr', gap: '20px' }}>
        {templates.map(t => (
          <div key={t.id} className="glass-card" onClick={() => setSelectedTemplate(t)} style={{ cursor: 'pointer' }}>
            <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '8px' }}>{t.name}</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '16px' }}>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '8px', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontWeight: 700, color: '#818cf8' }}>{t.questions}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Questions</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '8px', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontWeight: 700, color: '#f59e0b' }}>{t.duration}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Duration</div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>📋 {t.type}</span>
              <span style={{ color: '#10b981', fontWeight: 600 }}>{t.candidates} taken</span>
            </div>
          </div>
        ))}

        {selectedTemplate && (
          <div className="glass-card no-hover" style={{ height: 'fit-content', border: '1px solid rgba(245,158,11,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '10px' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Template Details</h3>
              <button onClick={() => setSelectedTemplate(null)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>✕</button>
            </div>
            <h4 style={{ color: '#f59e0b', marginBottom: '12px' }}>{selectedTemplate.name}</h4>
            <div style={{ display: 'grid', gap: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              <div>📋 <strong>Type:</strong> {selectedTemplate.type}</div>
              <div>❓ <strong>Questions:</strong> {selectedTemplate.questions}</div>
              <div>⏱ <strong>Duration:</strong> {selectedTemplate.duration}</div>
              <div>👥 <strong>Candidates Evaluated:</strong> {selectedTemplate.candidates}</div>
            </div>
            <button className="btn-portal btn-company" style={{ width: '100%', padding: '10px' }}>📤 Share Assessment Link</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PsychometricTests;
