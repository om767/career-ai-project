import React, { useState } from 'react';
import '../../styles/design-system.css';

const eventsData = [
  { id: 1, name: 'Startup India Grand Challenge 2026', date: 'May 28, 2026', location: 'New Delhi', prize: '₹50,00,000', type: 'Competition', registered: false, desc: 'National-level startup pitch competition backed by DPIIT and NITI Aayog.' },
  { id: 2, name: 'TechSparks Mumbai', date: 'Jun 5, 2026', location: 'Mumbai', prize: 'Networking + Mentoring', type: 'Conference', registered: true, desc: 'India\'s largest tech startup conference with 5000+ attendees and 200+ investors.' },
  { id: 3, name: 'AngelHack Bangalore', date: 'Jul 12, 2026', location: 'Bangalore', prize: '₹10,00,000', type: 'Hackathon', registered: false, desc: '48-hour startup hackathon focused on building MVPs and pitching to judges.' },
  { id: 4, name: 'YC India Demo Day', date: 'Aug 1, 2026', location: 'Virtual', prize: 'Funding Opportunity', type: 'Demo Day', registered: false, desc: 'Present your startup to Y Combinator partners and 500+ global investors.' },
  { id: 5, name: 'Google for Startups Accelerator', date: 'Sep 15, 2026', location: 'Bangalore', prize: '₹50L equity-free + Mentoring', type: 'Accelerator', registered: false, desc: '3-month mentorship program with Google engineers and product leads.' },
];

const CompetitionsAndEvents = () => {
  const [events, setEvents] = useState(eventsData);
  const [filterType, setFilterType] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleRegister = (id) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, registered: true } : e));
    if (selectedEvent?.id === id) setSelectedEvent(prev => ({ ...prev, registered: true }));
    alert('✅ Successfully registered! You will receive a confirmation email shortly.');
  };

  const filtered = events.filter(e => filterType === 'all' || e.type.toLowerCase() === filterType.toLowerCase());

  const typeColors = {
    'Competition': '#ef4444',
    'Conference': '#6366f1',
    'Hackathon': '#10b981',
    'Demo Day': '#f59e0b',
    'Accelerator': '#ec4899',
  };

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Competitions & Events 🏆</h1>
          <p className="welcome-text">Discover startup competitions, hackathons, accelerators, and pitch events</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {['all', 'Competition', 'Conference', 'Hackathon', 'Demo Day', 'Accelerator'].map(t => (
          <button key={t} onClick={() => setFilterType(t)} className={`btn-portal ${filterType === t ? 'btn-startup' : ''}`} style={{ padding: '6px 14px', fontSize: '0.82rem', background: filterType !== t ? 'rgba(255,255,255,0.05)' : '' }}>
            {t === 'all' ? 'All Events' : t}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selectedEvent ? '1fr 380px' : '1fr', gap: '24px' }}>
        <div style={{ display: 'grid', gap: '16px' }}>
          {filtered.map(evt => (
            <div key={evt.id} className="glass-card" onClick={() => setSelectedEvent(evt)} style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: selectedEvent?.id === evt.id ? '1px solid rgba(239,68,68,0.3)' : '' }}>
              <div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '6px' }}>
                  <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', margin: 0 }}>{evt.name}</h3>
                  <span style={{ background: `${typeColors[evt.type]}22`, color: typeColors[evt.type], padding: '2px 8px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 600 }}>{evt.type}</span>
                </div>
                <div style={{ display: 'flex', gap: '14px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <span>📅 {evt.date}</span><span>📍 {evt.location}</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#fbbf24', marginBottom: '4px' }}>{evt.prize}</div>
                {evt.registered && <span style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 600 }}>✓ Registered</span>}
              </div>
            </div>
          ))}
        </div>

        {selectedEvent && (
          <div className="glass-card no-hover" style={{ height: 'fit-content', border: '1px solid rgba(239,68,68,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '10px' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Event Details</h3>
              <button onClick={() => setSelectedEvent(null)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>✕</button>
            </div>
            <h4 style={{ color: '#f87171', marginBottom: '6px' }}>{selectedEvent.name}</h4>
            <span style={{ background: `${typeColors[selectedEvent.type]}22`, color: typeColors[selectedEvent.type], padding: '3px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>{selectedEvent.type}</span>
            <div style={{ display: 'grid', gap: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)', margin: '16px 0' }}>
              <div>📅 <strong>Date:</strong> {selectedEvent.date}</div>
              <div>📍 <strong>Location:</strong> {selectedEvent.location}</div>
              <div>🏆 <strong>Prize:</strong> {selectedEvent.prize}</div>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '14px', borderRadius: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '20px' }}>
              {selectedEvent.desc}
            </div>
            <button
              onClick={() => handleRegister(selectedEvent.id)}
              disabled={selectedEvent.registered}
              className="btn-portal btn-startup"
              style={{ width: '100%', padding: '10px', opacity: selectedEvent.registered ? 0.5 : 1 }}
            >
              {selectedEvent.registered ? '✅ Already Registered' : '🚀 Register Now'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompetitionsAndEvents;
