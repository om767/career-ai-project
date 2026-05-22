import React, { useState } from 'react';
import '../../styles/design-system.css';

const initialJobs = [
  {
    id: 1,
    title: 'Associate Software Engineer',
    company: 'IBM India',
    location: 'Bangalore',
    salary: '₹8,50,000 - ₹12,00,000 / yr',
    type: 'Full-time',
    remote: false,
    skills: ['Java', 'Spring Boot', 'SQL', 'Docker'],
    desc: 'Join our cloud platform team to build containerized microservices and API gateways.'
  },
  {
    id: 2,
    title: 'React Front End Developer',
    company: 'Cognizant',
    location: 'Pune',
    salary: '₹6,00,000 - ₹9,00,000 / yr',
    type: 'Full-time',
    remote: true,
    skills: ['React', 'JavaScript', 'Tailwind CSS', 'Redux'],
    desc: 'Work on cutting-edge financial user portals with high focus on rendering efficiency and sleek UI designs.'
  },
  {
    id: 3,
    title: 'Backend Engineering Intern',
    company: 'Microsoft India',
    location: 'Hyderabad',
    salary: '₹45,000 / month',
    type: 'Internship',
    remote: false,
    skills: ['Python', 'FastAPI', 'Azure', 'C#'],
    desc: 'Collaborate with the Azure core developer division to build internal telemetry monitoring tools.'
  },
  {
    id: 4,
    title: 'Data Analyst Associate',
    company: 'Wipro Technologies',
    location: 'Noida',
    salary: '₹5,50,000 - ₹7,5,0000 / yr',
    type: 'Full-time',
    remote: false,
    skills: ['Python', 'SQL', 'Tableau', 'Excel'],
    desc: 'Extract, clean, and analyze enterprise-level marketing datasets to find key client growth trends.'
  },
  {
    id: 5,
    title: 'Machine Learning Research Co-op',
    company: 'IBM Research',
    location: 'Bangalore',
    salary: '₹60,000 / month',
    type: 'Co-op',
    remote: true,
    skills: ['Python', 'PyTorch', 'HuggingFace', 'NLP'],
    desc: 'Assist researchers in optimizing fine-tuning methods for enterprise LLM chat models.'
  }
];

const LocationJobs = () => {
  const [jobs] = useState(initialJobs);
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [appliedJobId, setAppliedJobId] = useState(null);

  const filteredJobs = jobs.filter(job => {
    const matchesLoc = selectedLocation === 'all' || job.location.toLowerCase() === selectedLocation.toLowerCase();
    const matchesType = selectedType === 'all' || job.type.toLowerCase() === selectedType.toLowerCase();
    const matchesRemote = !remoteOnly || job.remote;
    return matchesLoc && matchesType && matchesRemote;
  });

  const handleApply = (id) => {
    setAppliedJobId(id);
    setTimeout(() => {
      setAppliedJobId(null);
      alert('✅ Application Submitted Successfully! Our recruiting team will review your profile.');
    }, 1500);
  };

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Location Specific Opportunities 📍</h1>
          <p className="welcome-text">Find localized tech careers and internships in India's leading hubs</p>
        </div>
      </div>

      {/* Filter Row */}
      <div className="glass-card no-hover" style={{ padding: '20px', marginBottom: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 180px', gap: '20px', alignItems: 'center' }}>
          <div>
            <label className="form-label" style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Select City</label>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="form-input"
              style={{ width: '100%', background: '#111', color: '#fff' }}
            >
              <option value="all">All Cities</option>
              <option value="bangalore">Bangalore</option>
              <option value="pune">Pune</option>
              <option value="hyderabad">Hyderabad</option>
              <option value="noida">Noida</option>
            </select>
          </div>

          <div>
            <label className="form-label" style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Job Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="form-input"
              style={{ width: '100%', background: '#111', color: '#fff' }}
            >
              <option value="all">All Types</option>
              <option value="full-time">Full-time</option>
              <option value="internship">Internship</option>
              <option value="co-op">Co-op</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', height: '100%', paddingTop: '28px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--text-primary)', fontSize: '0.95rem' }}>
              <input
                type="checkbox"
                checked={remoteOnly}
                onChange={(e) => setRemoteOnly(e.target.checked)}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              Remote Only
            </label>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selectedJob ? '1fr 400px' : '1fr', gap: '24px' }}>
        {/* Listings List */}
        <div style={{ display: 'grid', gap: '16px' }}>
          {filteredJobs.length > 0 ? (
            filteredJobs.map(job => (
              <div
                key={job.id}
                onClick={() => setSelectedJob(job)}
                className={`glass-card ${selectedJob?.id === job.id ? 'active-border' : ''}`}
                style={{
                  padding: '20px',
                  cursor: 'pointer',
                  border: selectedJob?.id === job.id ? '1px solid #818cf8' : '',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '4px' }}>{job.title}</h3>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '10px' }}>
                    <span style={{ fontWeight: 600, color: '#818cf8', fontSize: '0.9rem' }}>{job.company}</span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>📍 {job.location} {job.remote ? '(Remote)' : ''}</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {job.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag" style={{ fontSize: '0.75rem', padding: '3px 8px' }}>{skill}</span>
                    ))}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#10b981', marginBottom: '8px' }}>{job.salary}</div>
                  <span className="badge" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-secondary)' }}>{job.type}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="glass-card no-hover" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              No opportunities found matching these criteria.
            </div>
          )}
        </div>

        {/* Detailed Pane */}
        {selectedJob && (
          <div className="glass-card no-hover" style={{ height: 'fit-content', border: '1px solid rgba(129, 140, 248, 0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '12px' }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Opportunity Details</h3>
              <button onClick={() => setSelectedJob(null)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '1.2rem' }}>
                ✕
              </button>
            </div>

            <h4 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '4px' }}>{selectedJob.title}</h4>
            <h5 style={{ color: '#818cf8', fontSize: '1rem', fontWeight: 600, marginBottom: '16px' }}>{selectedJob.company}</h5>

            <div style={{ display: 'grid', gap: '10px', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              <div>📍 <strong>Location:</strong> {selectedJob.location} {selectedJob.remote ? '(Remote-friendly)' : ''}</div>
              <div>💼 <strong>Employment Type:</strong> {selectedJob.type}</div>
              <div>💰 <strong>Compensation:</strong> {selectedJob.salary}</div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h5 style={{ color: 'var(--text-primary)', marginBottom: '6px', fontSize: '0.95rem' }}>Job Description:</h5>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.6' }}>{selectedJob.desc}</p>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <h5 style={{ color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.95rem' }}>Required Tech Stack:</h5>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {selectedJob.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag" style={{ fontSize: '0.8rem' }}>{skill}</span>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleApply(selectedJob.id)}
              disabled={appliedJobId === selectedJob.id}
              className="btn-portal btn-student"
              style={{ width: '100%', padding: '12px', fontSize: '0.95rem' }}
            >
              {appliedJobId === selectedJob.id ? '⚡ Applying...' : '🚀 Apply to Position'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationJobs;
