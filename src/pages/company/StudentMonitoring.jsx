import React, { useState } from 'react';
import '../../styles/design-system.css';

const initialStudents = [
  { id: 1, name: 'Arjun Patel', college: 'IIT Bombay', skills: ['React', 'Node.js', 'Python'], gpa: 8.9, status: 'Shortlisted', matchScore: 94 },
  { id: 2, name: 'Sneha Reddy', college: 'NIT Warangal', skills: ['Python', 'SQL', 'Tableau'], gpa: 8.4, status: 'Screening', matchScore: 91 },
  { id: 3, name: 'Vikram Singh', college: 'BITS Pilani', skills: ['TensorFlow', 'PyTorch', 'Python'], gpa: 9.1, status: 'Applied', matchScore: 88 },
  { id: 4, name: 'Priya Menon', college: 'VIT Vellore', skills: ['FastAPI', 'Docker', 'AWS'], gpa: 8.7, status: 'Interview', matchScore: 86 },
  { id: 5, name: 'Rahul Joshi', college: 'IIIT Hyderabad', skills: ['Java', 'Spring Boot', 'Kubernetes'], gpa: 8.2, status: 'Applied', matchScore: 82 },
  { id: 6, name: 'Kavya Nair', college: 'DTU Delhi', skills: ['React', 'TypeScript', 'GraphQL'], gpa: 9.0, status: 'Offer', matchScore: 96 },
];

const StudentMonitoring = () => {
  const [students] = useState(initialStudents);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const filtered = students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
                        s.college.toLowerCase().includes(search.toLowerCase()) ||
                        s.skills.some(sk => sk.toLowerCase().includes(search.toLowerCase()));
    const matchStatus = filterStatus === 'all' || s.status.toLowerCase() === filterStatus.toLowerCase();
    return matchSearch && matchStatus;
  });

  const statusColors = {
    'Applied': '#6366f1',
    'Screening': '#f59e0b',
    'Shortlisted': '#3b82f6',
    'Interview': '#10b981',
    'Offer': '#ec4899'
  };

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Student Monitoring 👨‍🎓</h1>
          <p className="welcome-text">Search, filter, and track candidate profiles across your hiring pipeline</p>
        </div>
        <div className="badge company" style={{ padding: '10px 18px', fontSize: '0.9rem' }}>
          {filtered.length} Candidates Found
        </div>
      </div>

      {/* Search & Filters */}
      <div className="glass-card no-hover" style={{ padding: '16px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Search by name, college, or skill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input"
            style={{ flex: 1, minWidth: '250px' }}
          />
          <div style={{ display: 'flex', gap: '8px' }}>
            {['all', 'Applied', 'Screening', 'Interview', 'Offer'].map(s => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`btn-portal ${filterStatus === s ? 'btn-company' : ''}`}
                style={{ padding: '6px 14px', fontSize: '0.82rem', background: filterStatus !== s ? 'rgba(255,255,255,0.05)' : '' }}
              >
                {s === 'all' ? 'All' : s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selectedStudent ? '1fr 380px' : '1fr', gap: '24px' }}>
        {/* Student Table */}
        <div className="glass-card no-hover">
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-secondary)', textAlign: 'left' }}>
                <th style={{ padding: '12px' }}>Candidate</th>
                <th style={{ padding: '12px' }}>Institution</th>
                <th style={{ padding: '12px' }}>CGPA</th>
                <th style={{ padding: '12px' }}>Match</th>
                <th style={{ padding: '12px' }}>Stage</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', color: 'var(--text-primary)', cursor: 'pointer' }}
                    onClick={() => setSelectedStudent(s)}>
                  <td style={{ padding: '12px', fontWeight: 600 }}>{s.name}</td>
                  <td style={{ padding: '12px' }}>{s.college}</td>
                  <td style={{ padding: '12px' }}>{s.gpa}</td>
                  <td style={{ padding: '12px', color: '#10b981', fontWeight: 700 }}>{s.matchScore}%</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{ background: `${statusColors[s.status]}22`, color: statusColors[s.status], padding: '3px 10px', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 600 }}>
                      {s.status}
                    </span>
                  </td>
                  <td style={{ padding: '12px', textAlign: 'right' }}>
                    <button className="btn-portal" style={{ padding: '4px 10px', fontSize: '0.78rem', background: 'rgba(255,255,255,0.05)' }}>
                      View →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Detail Panel */}
        {selectedStudent && (
          <div className="glass-card no-hover" style={{ height: 'fit-content', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '10px' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Candidate Profile</h3>
              <button onClick={() => setSelectedStudent(null)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(245,158,11,0.1)', margin: '0 auto 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>👤</div>
              <h4 style={{ color: 'var(--text-primary)' }}>{selectedStudent.name}</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{selectedStudent.college}</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#10b981' }}>{selectedStudent.matchScore}%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>AI Match</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#818cf8' }}>{selectedStudent.gpa}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>CGPA</div>
              </div>
            </div>
            <h5 style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginBottom: '8px' }}>Core Skills</h5>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
              {selectedStudent.skills.map((sk, i) => (
                <span key={i} style={{ background: 'rgba(255,255,255,0.06)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{sk}</span>
              ))}
            </div>
            <button className="btn-portal btn-company" style={{ width: '100%', padding: '10px' }}>📩 Schedule Interview</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentMonitoring;
