import React, { useState } from 'react';
import '../../styles/design-system.css';

const fundingData = [
  { id: 1, name: 'Startup India Seed Fund', provider: 'Government of India', amount: '₹25L - ₹50L', type: 'Grant', stage: 'Idea / MVP', deadline: 'Rolling', desc: 'Equity-free seed funding for early-stage startups registered under DPIIT.' },
  { id: 2, name: 'YC S26 Batch', provider: 'Y Combinator', amount: '$500K', type: 'Accelerator', stage: 'Pre-Seed', deadline: 'Jun 30, 2026', desc: 'Join the world\'s most prestigious accelerator. 3-month program in San Francisco.' },
  { id: 3, name: 'Sequoia Surge India', provider: 'Sequoia Capital', amount: '$1M - $2M', type: 'Venture Capital', stage: 'Seed', deadline: 'Jul 15, 2026', desc: 'Surge is Sequoia India\'s rapid scale-up program for seed-stage startups.' },
  { id: 4, name: 'ATAL Innovation Grant', provider: 'NITI Aayog', amount: '₹10L', type: 'Government Grant', stage: 'Prototype', deadline: 'Aug 1, 2026', desc: 'Support for hardware/software prototypes from student-led ventures.' },
  { id: 5, name: 'AngelList India Syndicate', provider: 'AngelList', amount: '₹50L - ₹2Cr', type: 'Angel Network', stage: 'Pre-Seed / Seed', deadline: 'Rolling', desc: 'Raise from a curated syndicate of 200+ Indian angel investors.' },
];

const FundingOpportunities = () => {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [selectedFunding, setSelectedFunding] = useState(null);
  const [appliedIds, setAppliedIds] = useState(new Set());

  const filtered = fundingData.filter(f => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.provider.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === 'all' || f.type.toLowerCase().includes(filterType.toLowerCase());
    return matchSearch && matchType;
  });

  const handleApply = (id) => {
    setAppliedIds(prev => new Set([...prev, id]));
    alert('✅ Application submitted successfully! Track your status in the dashboard.');
  };

  const typeColors = {
    'Grant': '#10b981', 'Government Grant': '#10b981',
    'Accelerator': '#6366f1', 'Venture Capital': '#f59e0b',
    'Angel Network': '#ec4899'
  };

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Funding Opportunities 💎</h1>
          <p className="welcome-text">Explore grants, VC funding, angel investments, and government schemes</p>
        </div>
      </div>

      <div className="glass-card no-hover" style={{ padding: '16px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          <input type="text" placeholder="Search funding sources..." value={search} onChange={(e) => setSearch(e.target.value)} className="form-input" style={{ flex: 1, minWidth: '220px' }} />
          <div style={{ display: 'flex', gap: '8px' }}>
            {['all', 'Grant', 'Accelerator', 'Venture', 'Angel'].map(t => (
              <button key={t} onClick={() => setFilterType(t)} className={`btn-portal ${filterType === t ? 'btn-startup' : ''}`} style={{ padding: '6px 14px', fontSize: '0.82rem', background: filterType !== t ? 'rgba(255,255,255,0.05)' : '' }}>
                {t === 'all' ? 'All' : t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selectedFunding ? '1fr 380px' : '1fr', gap: '24px' }}>
        <div style={{ display: 'grid', gap: '16px' }}>
          {filtered.map(f => (
            <div key={f.id} className="glass-card" onClick={() => setSelectedFunding(f)} style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: selectedFunding?.id === f.id ? '1px solid rgba(239,68,68,0.3)' : '' }}>
              <div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
                  <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', margin: 0 }}>{f.name}</h3>
                  <span style={{ background: `${typeColors[f.type] || '#818cf8'}22`, color: typeColors[f.type] || '#818cf8', padding: '2px 8px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 600 }}>{f.type}</span>
                </div>
                <div style={{ display: 'flex', gap: '14px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <span>🏢 {f.provider}</span><span>🎯 {f.stage}</span><span>📅 {f.deadline}</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#10b981' }}>{f.amount}</div>
                {appliedIds.has(f.id) && <span style={{ fontSize: '0.75rem', color: '#818cf8' }}>✓ Applied</span>}
              </div>
            </div>
          ))}
        </div>

        {selectedFunding && (
          <div className="glass-card no-hover" style={{ height: 'fit-content', border: '1px solid rgba(239,68,68,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '10px' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Funding Details</h3>
              <button onClick={() => setSelectedFunding(null)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>✕</button>
            </div>
            <h4 style={{ color: '#f87171', marginBottom: '12px' }}>{selectedFunding.name}</h4>
            <div style={{ display: 'grid', gap: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              <div>🏢 <strong>Provider:</strong> {selectedFunding.provider}</div>
              <div>💰 <strong>Amount:</strong> {selectedFunding.amount}</div>
              <div>🎯 <strong>Eligible Stage:</strong> {selectedFunding.stage}</div>
              <div>📅 <strong>Deadline:</strong> {selectedFunding.deadline}</div>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '14px', borderRadius: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '20px' }}>
              {selectedFunding.desc}
            </div>
            <button
              onClick={() => handleApply(selectedFunding.id)}
              disabled={appliedIds.has(selectedFunding.id)}
              className="btn-portal btn-startup"
              style={{ width: '100%', padding: '10px', opacity: appliedIds.has(selectedFunding.id) ? 0.5 : 1 }}
            >
              {appliedIds.has(selectedFunding.id) ? '✅ Application Submitted' : '📝 Apply for Funding'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FundingOpportunities;
