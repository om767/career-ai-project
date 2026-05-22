import React, { useState } from 'react';
import '../../styles/design-system.css';

const investorsList = [
  { id: 1, name: 'Rajesh Sawhney', type: 'Angel Investor', sector: 'SaaS & EdTech', deals: 42, portfolio: '₹12Cr+', status: 'Active', bio: 'Founder of GSF Accelerator. Backed 40+ startups across India.' },
  { id: 2, name: 'Anu Hariharan', type: 'VC Partner', sector: 'Fintech & AI', deals: 28, portfolio: '₹85Cr+', status: 'Active', bio: 'Partner at Y Combinator Continuity Fund. Deep expertise in scaling.' },
  { id: 3, name: 'Kunal Shah', type: 'Founder & Investor', sector: 'Consumer Tech', deals: 65, portfolio: '₹20Cr+', status: 'Active', bio: 'Founder of CRED. Active angel investor in Indian startup ecosystem.' },
  { id: 4, name: 'Vani Kola', type: 'VC Partner', sector: 'Healthcare & Deep Tech', deals: 55, portfolio: '₹200Cr+', status: 'Selective', bio: 'Founder of Kalaari Capital. Pioneer in Indian venture capital.' },
];

const InvestorsAndFounders = () => {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [selectedInvestor, setSelectedInvestor] = useState(null);

  const filtered = investorsList.filter(inv => {
    const matchSearch = inv.name.toLowerCase().includes(search.toLowerCase()) || inv.sector.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === 'all' || inv.type.toLowerCase().includes(filterType.toLowerCase());
    return matchSearch && matchType;
  });

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Investors & Founders Network 👔</h1>
          <p className="welcome-text">Connect with angel investors, VCs, and experienced founders in your domain</p>
        </div>
      </div>

      <div className="glass-card no-hover" style={{ padding: '16px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          <input type="text" placeholder="Search investors by name or sector..." value={search} onChange={(e) => setSearch(e.target.value)} className="form-input" style={{ flex: 1, minWidth: '220px' }} />
          <div style={{ display: 'flex', gap: '8px' }}>
            {['all', 'Angel', 'VC', 'Founder'].map(t => (
              <button key={t} onClick={() => setFilterType(t)} className={`btn-portal ${filterType === t ? 'btn-startup' : ''}`} style={{ padding: '6px 14px', fontSize: '0.82rem', background: filterType !== t ? 'rgba(255,255,255,0.05)' : '' }}>
                {t === 'all' ? 'All' : t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selectedInvestor ? '1fr 380px' : '1fr', gap: '24px' }}>
        <div style={{ display: 'grid', gap: '16px' }}>
          {filtered.map(inv => (
            <div key={inv.id} className="glass-card" onClick={() => setSelectedInvestor(inv)} style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: selectedInvestor?.id === inv.id ? '1px solid rgba(239,68,68,0.3)' : '' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '4px' }}>{inv.name}</h3>
                <div style={{ display: 'flex', gap: '12px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <span>{inv.type}</span><span>•</span><span>🎯 {inv.sector}</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#10b981' }}>{inv.portfolio}</div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{inv.deals} deals</span>
              </div>
            </div>
          ))}
        </div>

        {selectedInvestor && (
          <div className="glass-card no-hover" style={{ height: 'fit-content', border: '1px solid rgba(239,68,68,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '10px' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Investor Profile</h3>
              <button onClick={() => setSelectedInvestor(null)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(239,68,68,0.1)', margin: '0 auto 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>💎</div>
              <h4 style={{ color: 'var(--text-primary)' }}>{selectedInvestor.name}</h4>
              <p style={{ color: '#f87171', fontSize: '0.85rem' }}>{selectedInvestor.type}</p>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '14px', borderRadius: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '16px' }}>
              {selectedInvestor.bio}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontWeight: 700, color: '#10b981' }}>{selectedInvestor.portfolio}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Portfolio Size</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontWeight: 700, color: '#818cf8' }}>{selectedInvestor.deals}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Total Deals</div>
              </div>
            </div>
            <button className="btn-portal btn-startup" style={{ width: '100%', padding: '10px' }}>📩 Send Pitch Deck</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default InvestorsAndFounders;
