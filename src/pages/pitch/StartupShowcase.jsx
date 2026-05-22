import React, { useState } from 'react';
import '../../styles/design-system.css';

const startupsData = [
  { id: 1, name: 'CareerBridge AI', tagline: 'AI-powered career matching for Tier 2/3 college students', sector: 'EdTech', stage: 'MVP', team: 4, views: 1200, likes: 89 },
  { id: 2, name: 'FarmStack', tagline: 'Smart agriculture supply chain powered by IoT sensors', sector: 'AgriTech', stage: 'Pre-Seed', team: 3, views: 870, likes: 65 },
  { id: 3, name: 'MediQuick', tagline: 'Instant telemedicine consultations for rural India', sector: 'HealthTech', stage: 'Seed', team: 6, views: 2100, likes: 142 },
];

const StartupShowcase = () => {
  const [startups, setStartups] = useState(startupsData);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', tagline: '', sector: 'EdTech', stage: 'Idea' });
  const [selectedStartup, setSelectedStartup] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.tagline) return;
    setStartups(prev => [...prev, { ...form, id: Date.now(), team: 1, views: 0, likes: 0 }]);
    setForm({ name: '', tagline: '', sector: 'EdTech', stage: 'Idea' });
    setShowForm(false);
  };

  const handleLike = (id) => {
    setStartups(prev => prev.map(s => s.id === id ? { ...s, likes: s.likes + 1 } : s));
    if (selectedStartup?.id === id) setSelectedStartup(prev => ({ ...prev, likes: prev.likes + 1 }));
  };

  const stageColors = { 'Idea': '#6366f1', 'MVP': '#f59e0b', 'Pre-Seed': '#10b981', 'Seed': '#ec4899' };

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Startup Showcase ✨</h1>
          <p className="welcome-text">Showcase your startup to investors, mentors, and the community</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-portal btn-startup" style={{ padding: '10px 20px' }}>
          {showForm ? '✕ Cancel' : '+ Showcase My Startup'}
        </button>
      </div>

      {showForm && (
        <div className="glass-card no-hover" style={{ marginBottom: '24px' }}>
          <h2 className="section-title">Create Startup Profile</h2>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Startup Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm(p => ({ ...p, name: e.target.value }))} className="form-input" style={{ width: '100%' }} placeholder="My Startup" required />
            </div>
            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Sector</label>
              <select value={form.sector} onChange={(e) => setForm(p => ({ ...p, sector: e.target.value }))} className="form-input" style={{ width: '100%', background: '#111', color: '#fff' }}>
                <option>EdTech</option><option>FinTech</option><option>HealthTech</option><option>AgriTech</option><option>SaaS</option><option>AI/ML</option>
              </select>
            </div>
            <div style={{ gridColumn: 'span 2' }}>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Tagline (1-liner pitch)</label>
              <input type="text" value={form.tagline} onChange={(e) => setForm(p => ({ ...p, tagline: e.target.value }))} className="form-input" style={{ width: '100%' }} placeholder="AI-powered career matching for students..." required />
            </div>
            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Stage</label>
              <select value={form.stage} onChange={(e) => setForm(p => ({ ...p, stage: e.target.value }))} className="form-input" style={{ width: '100%', background: '#111', color: '#fff' }}>
                <option>Idea</option><option>MVP</option><option>Pre-Seed</option><option>Seed</option>
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end' }}>
              <button type="submit" className="btn-portal btn-startup" style={{ width: '100%', padding: '12px' }}>🚀 Publish Showcase</button>
            </div>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: selectedStartup ? '1fr 380px' : '1fr 1fr 1fr', gap: '20px' }}>
        {startups.map(s => (
          <div key={s.id} className="glass-card" onClick={() => setSelectedStartup(s)} style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', margin: 0 }}>{s.name}</h3>
                <span style={{ background: `${stageColors[s.stage] || '#818cf8'}22`, color: stageColors[s.stage] || '#818cf8', padding: '2px 8px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 600 }}>{s.stage}</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.5', marginBottom: '16px' }}>"{s.tagline}"</p>
              <span style={{ fontSize: '0.78rem', color: '#f87171', fontWeight: 600 }}>🎯 {s.sector}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '12px' }}>
              <div style={{ display: 'flex', gap: '14px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <span>👁 {s.views}</span><span>👥 {s.team} team</span>
              </div>
              <button onClick={(e) => { e.stopPropagation(); handleLike(s.id); }} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', padding: '4px 10px', borderRadius: '6px', fontSize: '0.8rem', cursor: 'pointer' }}>
                ❤ {s.likes}
              </button>
            </div>
          </div>
        ))}

        {selectedStartup && (
          <div className="glass-card no-hover" style={{ height: 'fit-content', border: '1px solid rgba(239,68,68,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '10px' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Startup Detail</h3>
              <button onClick={() => setSelectedStartup(null)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(239,68,68,0.1)', margin: '0 auto 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>🚀</div>
              <h4 style={{ color: 'var(--text-primary)' }}>{selectedStartup.name}</h4>
              <p style={{ color: '#f87171', fontSize: '0.85rem' }}>{selectedStartup.sector} • {selectedStartup.stage}</p>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '14px', borderRadius: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '16px' }}>
              "{selectedStartup.tagline}"
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginBottom: '20px' }}>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '8px', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontWeight: 700, color: '#818cf8' }}>{selectedStartup.views}</div>
                <div style={{ fontSize: '0.68rem', color: 'var(--text-secondary)' }}>Views</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '8px', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontWeight: 700, color: '#f87171' }}>{selectedStartup.likes}</div>
                <div style={{ fontSize: '0.68rem', color: 'var(--text-secondary)' }}>Likes</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '8px', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontWeight: 700, color: '#10b981' }}>{selectedStartup.team}</div>
                <div style={{ fontSize: '0.68rem', color: 'var(--text-secondary)' }}>Team</div>
              </div>
            </div>
            <button className="btn-portal btn-startup" style={{ width: '100%', padding: '10px' }}>📩 Contact Founders</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default StartupShowcase;
