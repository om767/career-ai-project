import React, { useState } from 'react';
import '../../styles/design-system.css';

const initialInternships = [
  { id: 1, title: 'Frontend Engineering Intern', department: 'Product', duration: '6 months', stipend: '₹25,000/mo', applicants: 45, status: 'Open' },
  { id: 2, title: 'Data Science Research Intern', department: 'AI/ML', duration: '3 months', stipend: '₹30,000/mo', applicants: 32, status: 'Open' },
  { id: 3, title: 'DevOps & Cloud Intern', department: 'Infrastructure', duration: '6 months', stipend: '₹20,000/mo', applicants: 18, status: 'Closed' },
];

const InternshipManager = () => {
  const [internships, setInternships] = useState(initialInternships);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', department: '', duration: '3 months', stipend: '' });

  const handlePost = (e) => {
    e.preventDefault();
    if (!form.title || !form.stipend) return;
    const added = {
      id: Date.now(),
      title: form.title,
      department: form.department || 'General',
      duration: form.duration,
      stipend: form.stipend,
      applicants: 0,
      status: 'Open'
    };
    setInternships(prev => [added, ...prev]);
    setForm({ title: '', department: '', duration: '3 months', stipend: '' });
    setShowForm(false);
  };

  const handleToggle = (id) => {
    setInternships(prev => prev.map(i => i.id === id ? { ...i, status: i.status === 'Open' ? 'Closed' : 'Open' } : i));
  };

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Internship Manager 🎒</h1>
          <p className="welcome-text">Post internship openings, manage applications, and track intern pipelines</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-portal btn-company" style={{ padding: '10px 20px' }}>
          {showForm ? '✕ Cancel' : '+ Post New Internship'}
        </button>
      </div>

      {showForm && (
        <div className="glass-card no-hover" style={{ marginBottom: '24px' }}>
          <h2 className="section-title">Create Internship Posting</h2>
          <form onSubmit={handlePost} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Position Title</label>
              <input type="text" value={form.title} onChange={(e) => setForm(p => ({ ...p, title: e.target.value }))} className="form-input" style={{ width: '100%' }} placeholder="Backend Engineering Intern" required />
            </div>
            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Department</label>
              <input type="text" value={form.department} onChange={(e) => setForm(p => ({ ...p, department: e.target.value }))} className="form-input" style={{ width: '100%' }} placeholder="Engineering" />
            </div>
            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Duration</label>
              <select value={form.duration} onChange={(e) => setForm(p => ({ ...p, duration: e.target.value }))} className="form-input" style={{ width: '100%', background: '#111', color: '#fff' }}>
                <option>3 months</option><option>6 months</option><option>12 months</option>
              </select>
            </div>
            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Monthly Stipend</label>
              <input type="text" value={form.stipend} onChange={(e) => setForm(p => ({ ...p, stipend: e.target.value }))} className="form-input" style={{ width: '100%' }} placeholder="₹25,000/mo" required />
            </div>
            <div style={{ gridColumn: 'span 2' }}>
              <button type="submit" className="btn-portal btn-company" style={{ width: '100%', padding: '12px' }}>🚀 Publish Internship</button>
            </div>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gap: '16px' }}>
        {internships.map(i => (
          <div key={i.id} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '4px' }}>{i.title}</h3>
              <div style={{ display: 'flex', gap: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <span>🏢 {i.department}</span>
                <span>⏱ {i.duration}</span>
                <span>💰 {i.stipend}</span>
                <span>👥 {i.applicants} applicants</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span style={{
                background: i.status === 'Open' ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)',
                color: i.status === 'Open' ? '#10b981' : '#ef4444',
                padding: '4px 12px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600
              }}>{i.status}</span>
              <button onClick={() => handleToggle(i.id)} className="btn-portal" style={{ padding: '6px 12px', fontSize: '0.78rem', background: 'rgba(255,255,255,0.05)' }}>
                {i.status === 'Open' ? 'Close' : 'Reopen'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InternshipManager;
