import React, { useState } from 'react';
import '../../styles/design-system.css';

const initialTeachers = [
  { id: 1, name: 'Dr. Ramesh Adiga', designation: 'Senior Professor', department: 'Computer Science', papers: 14, rating: 4.8, bio: 'Researching neural networks and distributed databases.' },
  { id: 2, name: 'Dr. Sunita Murthy', designation: 'Associate Professor', department: 'Information Science', papers: 9, rating: 4.9, bio: 'Expertise in cybersecurity and database index optimizations.' },
  { id: 3, name: 'Prof. Alok Pandey', designation: 'Assistant Professor', department: 'Data Engineering', papers: 5, rating: 4.6, bio: 'Passionate educator focused on compiler construction and algorithms.' }
];

const TeacherPortfolios = () => {
  const [teachers, setTeachers] = useState(initialTeachers);
  const [newTeacher, setNewTeacher] = useState({ name: '', designation: 'Senior Professor', department: 'Computer Science', papers: 0, rating: 5.0, bio: '' });
  const [activePreview, setActivePreview] = useState(null);

  const handleAddTeacher = (e) => {
    e.preventDefault();
    if (!newTeacher.name) return;

    const added = {
      id: Date.now(),
      name: newTeacher.name,
      designation: newTeacher.designation,
      department: newTeacher.department,
      papers: parseInt(newTeacher.papers) || 0,
      rating: parseFloat(newTeacher.rating) || 5.0,
      bio: newTeacher.bio || 'Faculty member specializing in core computer sciences.'
    };

    setTeachers(prev => [...prev, added]);
    setNewTeacher({ name: '', designation: 'Senior Professor', department: 'Computer Science', papers: 0, rating: 5.0, bio: '' });
    alert('✅ Teacher profile registered successfully!');
  };

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Faculty Portfolios 📋</h1>
          <p className="welcome-text">Manage teacher profiles, academic publications, and rating benchmarks</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '24px' }}>
        {/* List of Teachers */}
        <div style={{ display: 'grid', gap: '16px' }}>
          {teachers.map(t => (
            <div key={t.id} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '4px' }}>{t.name}</h3>
                <div style={{ display: 'flex', gap: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  <span>💼 {t.designation}</span>
                  <span>•</span>
                  <span>🏛️ {t.department}</span>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', margin: '0 0 12px 0' }}>"{t.bio}"</p>
                <div style={{ display: 'flex', gap: '14px', fontSize: '0.82rem' }}>
                  <span style={{ color: '#818cf8', fontWeight: 600 }}>📝 {t.papers} Published Papers</span>
                  <span style={{ color: '#fbbf24', fontWeight: 600 }}>★ {t.rating} Student Rating</span>
                </div>
              </div>

              <button
                onClick={() => setActivePreview(t)}
                className="btn-portal btn-institution"
                style={{ padding: '8px 16px', fontSize: '0.85rem', whiteSpace: 'nowrap' }}
              >
                👁 Preview Portfolio
              </button>
            </div>
          ))}
        </div>

        {/* Add Teacher Form / Preview Panel */}
        <div>
          {activePreview ? (
            <div className="glass-card no-hover" style={{ border: '1px solid rgba(16, 185, 129, 0.3)', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '10px' }}>
                <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Teacher Showcase</h3>
                <button onClick={() => setActivePreview(null)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '1.2rem' }}>
                  ✕ Close Preview
                </button>
              </div>

              <div style={{ textAlign: 'center', padding: '16px 0' }}>
                <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', margin: '0 auto 12px auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
                  🎓
                </div>
                <h4 style={{ color: 'var(--text-primary)', fontSize: '1.2rem', marginBottom: '4px' }}>{activePreview.name}</h4>
                <div style={{ color: '#10b981', fontSize: '0.85rem', fontWeight: 600 }}>{activePreview.designation}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '2px' }}>Dept. of {activePreview.department}</div>
              </div>

              <div style={{ background: 'rgba(0,0,0,0.2)', padding: '14px', borderRadius: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '16px' }}>
                {activePreview.bio}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', textAlign: 'center' }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '8px' }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#818cf8' }}>{activePreview.papers}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Publications</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '8px' }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fbbf24' }}>★ {activePreview.rating}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Student Rating</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card no-hover">
              <h2 className="section-title">Register Teacher Profile</h2>
              <form onSubmit={handleAddTeacher} style={{ display: 'grid', gap: '16px', marginTop: '20px' }}>
                <div>
                  <label className="form-label" style={{ color: 'var(--text-primary)' }}>Full Name</label>
                  <input
                    type="text"
                    placeholder="Dr. Rajesh Murthy"
                    value={newTeacher.name}
                    onChange={(e) => setNewTeacher(prev => ({ ...prev, name: e.target.value }))}
                    className="form-input"
                    style={{ width: '100%' }}
                    required
                  />
                </div>

                <div>
                  <label className="form-label" style={{ color: 'var(--text-primary)' }}>Designation</label>
                  <select
                    value={newTeacher.designation}
                    onChange={(e) => setNewTeacher(prev => ({ ...prev, designation: e.target.value }))}
                    className="form-input"
                    style={{ width: '100%', background: '#111', color: '#fff' }}
                  >
                    <option value="Senior Professor">Senior Professor</option>
                    <option value="Associate Professor">Associate Professor</option>
                    <option value="Assistant Professor">Assistant Professor</option>
                  </select>
                </div>

                <div>
                  <label className="form-label" style={{ color: 'var(--text-primary)' }}>Department</label>
                  <input
                    type="text"
                    placeholder="Computer Science"
                    value={newTeacher.department}
                    onChange={(e) => setNewTeacher(prev => ({ ...prev, department: e.target.value }))}
                    className="form-input"
                    style={{ width: '100%' }}
                    required
                  />
                </div>

                <div>
                  <label className="form-label" style={{ color: 'var(--text-primary)' }}>Brief Bio Statement</label>
                  <textarea
                    rows={2}
                    placeholder="Focus areas and educational research interests..."
                    value={newTeacher.bio}
                    onChange={(e) => setNewTeacher(prev => ({ ...prev, bio: e.target.value }))}
                    className="form-input"
                    style={{ width: '100%', resize: 'none' }}
                  />
                </div>

                <button type="submit" className="btn-portal btn-institution" style={{ width: '100%', padding: '12px', fontSize: '0.95rem', marginTop: '10px' }}>
                  ➕ Save Faculty Profile
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherPortfolios;
