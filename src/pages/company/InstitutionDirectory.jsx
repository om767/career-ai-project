import React, { useState } from 'react';
import '../../styles/design-system.css';

const institutions = [
  { id: 1, name: 'IIT Bombay', city: 'Mumbai', tier: 'Tier 1', students: 12000, placementRate: '96%', mou: true },
  { id: 2, name: 'NIT Warangal', city: 'Warangal', tier: 'Tier 1', students: 6500, placementRate: '91%', mou: true },
  { id: 3, name: 'VIT Vellore', city: 'Vellore', tier: 'Tier 2', students: 18000, placementRate: '85%', mou: false },
  { id: 4, name: 'BITS Pilani', city: 'Pilani', tier: 'Tier 1', students: 9000, placementRate: '93%', mou: true },
  { id: 5, name: 'SRM University', city: 'Chennai', tier: 'Tier 2', students: 22000, placementRate: '78%', mou: false },
  { id: 6, name: 'DTU Delhi', city: 'New Delhi', tier: 'Tier 1', students: 8000, placementRate: '90%', mou: false },
];

const InstitutionDirectory = () => {
  const [search, setSearch] = useState('');
  const [filterTier, setFilterTier] = useState('all');
  const [mouFilter, setMouFilter] = useState(false);

  const filtered = institutions.filter(inst => {
    const matchSearch = inst.name.toLowerCase().includes(search.toLowerCase()) || inst.city.toLowerCase().includes(search.toLowerCase());
    const matchTier = filterTier === 'all' || inst.tier === filterTier;
    const matchMou = !mouFilter || inst.mou;
    return matchSearch && matchTier && matchMou;
  });

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Institution Directory 🏫</h1>
          <p className="welcome-text">Browse, compare, and manage MoUs with partner educational institutions</p>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card no-hover" style={{ padding: '16px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          <input type="text" placeholder="Search institutions..." value={search} onChange={(e) => setSearch(e.target.value)} className="form-input" style={{ flex: 1, minWidth: '200px' }} />
          <div style={{ display: 'flex', gap: '8px' }}>
            {['all', 'Tier 1', 'Tier 2'].map(t => (
              <button key={t} onClick={() => setFilterTier(t)} className={`btn-portal ${filterTier === t ? 'btn-company' : ''}`} style={{ padding: '6px 14px', fontSize: '0.82rem', background: filterTier !== t ? 'rgba(255,255,255,0.05)' : '' }}>
                {t === 'all' ? 'All Tiers' : t}
              </button>
            ))}
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-primary)', fontSize: '0.88rem', cursor: 'pointer' }}>
            <input type="checkbox" checked={mouFilter} onChange={(e) => setMouFilter(e.target.checked)} style={{ width: '16px', height: '16px' }} />
            MoU Partners Only
          </label>
        </div>
      </div>

      {/* Institution Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {filtered.map(inst => (
          <div key={inst.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <div>
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '4px' }}>{inst.name}</h3>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>📍 {inst.city}</span>
                </div>
                <span style={{ background: inst.tier === 'Tier 1' ? 'rgba(99,102,241,0.12)' : 'rgba(245,158,11,0.12)', color: inst.tier === 'Tier 1' ? '#818cf8' : '#f59e0b', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>
                  {inst.tier}
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '8px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#818cf8' }}>{inst.students.toLocaleString()}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Students</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '8px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#10b981' }}>{inst.placementRate}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Placement Rate</div>
                </div>
              </div>
            </div>
            <button className="btn-portal btn-company" style={{ width: '100%', padding: '10px', fontSize: '0.88rem' }}>
              {inst.mou ? '✅ Active MoU — View' : '📩 Request Partnership'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InstitutionDirectory;
