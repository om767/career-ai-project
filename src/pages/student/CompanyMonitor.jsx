import React, { useState } from 'react';
import '../../styles/design-system.css';

const initialCompanies = [
  { id: 1, name: 'Google India', sector: 'Internet & Cloud Services', rating: 4.6, openJobs: 14, tracked: true, details: 'Active hiring for Cloud Devops and generative AI infrastructure engineers.' },
  { id: 2, name: 'Microsoft India', sector: 'Software Engineering', rating: 4.4, openJobs: 28, tracked: false, details: 'Expected hiring cycle starting next month for Azure developer team.' },
  { id: 3, name: 'IBM Corporation', sector: 'Cognitive Computing & Hybrid Cloud', rating: 4.2, openJobs: 45, tracked: true, details: 'Urgent openings for Backend (FastAPI/Python) & QA Engineers.' },
  { id: 4, name: 'Amazon Web Services', sector: 'Infrastructure & E-Commerce', rating: 4.3, openJobs: 33, tracked: false, details: 'Continuous rolling internship applications open for software interns.' },
  { id: 5, name: 'Tesla Energy', sector: 'Autonomous Systems & Energy', rating: 4.1, openJobs: 8, tracked: false, details: 'Recruiting for battery modeling and predictive software developers.' }
];

const CompanyMonitor = () => {
  const [companies, setCompanies] = useState(initialCompanies);
  const [search, setSearch] = useState('');
  const [activeAlert, setActiveAlert] = useState(null);

  const handleToggleTrack = (id) => {
    setCompanies(prev => prev.map(c => {
      if (c.id === id) {
        return { ...c, tracked: !c.tracked };
      }
      return c;
    }));
  };

  const handleTriggerAlert = (companyName, details) => {
    setActiveAlert({ companyName, details });
  };

  const filtered = companies.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
  const trackedCount = companies.filter(c => c.tracked).length;

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Company Monitor 🏢</h1>
          <p className="welcome-text">Track open job vacancies, interview trends, and hiring cycles</p>
        </div>
        <div className="badge student" style={{ padding: '10px 18px', fontSize: '0.9rem' }}>
          👁 Tracking: {trackedCount} Companies
        </div>
      </div>

      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
        <input
          type="text"
          placeholder="Search companies to track..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="form-input"
          style={{ maxWidth: '400px', width: '100%' }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: activeAlert ? '1fr 380px' : '1fr', gap: '24px' }}>
        {/* Grid List */}
        <div style={{ display: 'grid', gridTemplateColumns: activeAlert ? '1fr' : '1fr 1fr', gap: '20px' }}>
          {filtered.map(comp => (
            <div key={comp.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '4px' }}>{comp.name}</h3>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{comp.sector}</span>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.04)', padding: '6px 12px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 600, color: '#f59e0b' }}>
                    ★ {comp.rating}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', fontSize: '0.88rem' }}>
                  <span style={{ color: '#10b981' }}>💼 {comp.openJobs} Active Openings</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => handleToggleTrack(comp.id)}
                  className="btn-portal"
                  style={{
                    flex: 1,
                    background: comp.tracked ? 'rgba(239, 68, 68, 0.1)' : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${comp.tracked ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255,255,255,0.08)'}`,
                    color: comp.tracked ? '#ef4444' : 'var(--text-secondary)',
                    padding: '8px 14px'
                  }}
                >
                  {comp.tracked ? '👁 Stop Monitoring' : '👁 Monitor Hiring'}
                </button>

                <button
                  onClick={() => handleTriggerAlert(comp.name, comp.details)}
                  className="btn-portal btn-student"
                  style={{ padding: '8px 16px' }}
                >
                  ⚡ Get AI Intel
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar Intel Alert */}
        {activeAlert && (
          <div className="glass-card no-hover" style={{ height: 'fit-content', border: '1px solid rgba(129, 140, 248, 0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '10px' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>AI Hiring Intelligence</h3>
              <button onClick={() => setActiveAlert(null)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '1.2rem' }}>
                ✕
              </button>
            </div>

            <h4 style={{ color: '#818cf8', marginBottom: '10px' }}>{activeAlert.companyName}</h4>
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '12px', marginBottom: '16px', border: '1px solid rgba(255,255,255,0.05)', fontSize: '0.88rem', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
              {activeAlert.details}
            </div>

            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              💡 <strong>Interview Hint:</strong> This company focuses heavily on core coding structure (DSA) followed by system architecture modeling sessions.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyMonitor;
