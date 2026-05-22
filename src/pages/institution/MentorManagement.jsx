import React, { useState } from 'react';
import '../../styles/design-system.css';

const initialMentors = [
  { id: 1, name: 'Dr. Priya Sharma', subject: 'Data Science & ML', rate: '₹1,500/hr', status: 'Active', sessions: 142, rating: 4.9 },
  { id: 2, name: 'Prof. Rahul Verma', subject: 'Full Stack Engineering', rate: '₹1,200/hr', status: 'Active', sessions: 98, rating: 4.8 },
  { id: 3, name: 'Dr. Anita Desai', subject: 'Cloud Computing & DevOps', rate: '₹1,800/hr', status: 'Active', sessions: 87, rating: 4.7 },
  { id: 4, name: 'Prof. Vikram Sen', subject: 'System Design & DSA', rate: '₹2,000/hr', status: 'Inactive', sessions: 112, rating: 4.6 }
];

const MentorManagement = () => {
  const [mentors, setMentors] = useState(initialMentors);
  const [search, setSearch] = useState('');
  const [newMentor, setNewMentor] = useState({
    name: '',
    subject: 'Data Science & ML',
    rate: '₹1,500/hr',
    status: 'Active'
  });

  const handleToggleStatus = (id) => {
    setMentors(prev => prev.map(m => {
      if (m.id === id) {
        return { ...m, status: m.status === 'Active' ? 'Inactive' : 'Active' };
      }
      return m;
    }));
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to remove this mentor?')) {
      setMentors(prev => prev.filter(m => m.id !== id));
    }
  };

  const handleAddMentor = (e) => {
    e.preventDefault();
    if (!newMentor.name.strip || !newMentor.name) return;

    const added = {
      id: Date.now(),
      name: newMentor.name,
      subject: newMentor.subject,
      rate: newMentor.rate,
      status: newMentor.status,
      sessions: 0,
      rating: 5.0
    };

    setMentors(prev => [...prev, added]);
    setNewMentor({ name: '', subject: 'Data Science & ML', rate: '₹1,500/hr', status: 'Active' });
    alert('✅ Mentor added successfully!');
  };

  const filtered = mentors.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Mentor Management 👨‍🏫</h1>
          <p className="welcome-text">Onboard professional mentors, configure pricing, and monitor session reviews</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '24px' }}>
        {/* Mentors Table list */}
        <div className="glass-card no-hover">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 className="section-title">Mentor Directory</h2>
            <input
              type="text"
              placeholder="Search mentors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-input"
              style={{ width: '200px', fontSize: '0.85rem', padding: '6px 12px' }}
            />
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-secondary)' }}>
                  <th style={{ padding: '12px' }}>Name</th>
                  <th style={{ padding: '12px' }}>Domain</th>
                  <th style={{ padding: '12px' }}>Session Cost</th>
                  <th style={{ padding: '12px' }}>Rating</th>
                  <th style={{ padding: '12px' }}>Sessions</th>
                  <th style={{ padding: '12px' }}>Status</th>
                  <th style={{ padding: '12px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(m => (
                  <tr key={m.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', color: 'var(--text-primary)' }}>
                    <td style={{ padding: '12px', fontWeight: 600 }}>{m.name}</td>
                    <td style={{ padding: '12px' }}>{m.subject}</td>
                    <td style={{ padding: '12px' }}>{m.rate}</td>
                    <td style={{ padding: '12px', color: '#fbbf24', fontWeight: 700 }}>★ {m.rating}</td>
                    <td style={{ padding: '12px' }}>{m.sessions}</td>
                    <td style={{ padding: '12px' }}>
                      <span className={`badge ${m.status === 'Active' ? 'success' : 'warning'}`} style={{ fontSize: '0.75rem' }}>
                        {m.status}
                      </span>
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                      <button
                        onClick={() => handleToggleStatus(m.id)}
                        className="btn-portal"
                        style={{ padding: '4px 8px', fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)' }}
                      >
                        Toggle Status
                      </button>
                      <button
                        onClick={() => handleDelete(m.id)}
                        className="btn-portal"
                        style={{ padding: '4px 8px', fontSize: '0.75rem', background: 'rgba(239,68,68,0.1)', color: '#ef4444' }}
                      >
                        ✕ Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Mentor Form */}
        <div className="glass-card no-hover">
          <h2 className="section-title">Onboard New Mentor</h2>
          <form onSubmit={handleAddMentor} style={{ display: 'grid', gap: '16px', marginTop: '20px' }}>
            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Full Name</label>
              <input
                type="text"
                placeholder="Dr. Rajesh Kumar"
                value={newMentor.name}
                onChange={(e) => setNewMentor(prev => ({ ...prev, name: e.target.value }))}
                className="form-input"
                style={{ width: '100%' }}
                required
              />
            </div>

            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Expertise Domain</label>
              <select
                value={newMentor.subject}
                onChange={(e) => setNewMentor(prev => ({ ...prev, subject: e.target.value }))}
                className="form-input"
                style={{ width: '100%', background: '#111', color: '#fff' }}
              >
                <option value="Data Science & ML">Data Science & ML</option>
                <option value="Full Stack Engineering">Full Stack Engineering</option>
                <option value="Cloud Computing & DevOps">Cloud Computing & DevOps</option>
                <option value="System Design & DSA">System Design & DSA</option>
              </select>
            </div>

            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Hourly Booking Cost</label>
              <input
                type="text"
                value={newMentor.rate}
                onChange={(e) => setNewMentor(prev => ({ ...prev, rate: e.target.value }))}
                className="form-input"
                style={{ width: '100%' }}
                required
              />
            </div>

            <button type="submit" className="btn-portal btn-institution" style={{ width: '100%', padding: '12px', fontSize: '0.95rem', marginTop: '10px' }}>
              ➕ Onboard Mentor
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MentorManagement;
