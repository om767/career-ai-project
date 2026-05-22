import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/design-system.css';

const CompanyDashboard = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  const userName = currentUser?.displayName || localStorage.getItem('user_name') || 'Recruiter';

  const stats = [
    { icon: '📄', value: '340', label: 'Resumes Scanned', change: '+45 this week', positive: true },
    { icon: '👨‍🎓', value: '89', label: 'Shortlisted', change: '+12 new fits', positive: true },
    { icon: '🎒', value: '6', label: 'Active Internships', change: '2 filling soon', positive: false },
    { icon: '🏫', value: '14', label: 'Partner Institutions', change: '+2 new MoUs', positive: true },
  ];

  const features = [
    {
      icon: '👨‍🎓', title: 'Student Monitoring',
      desc: 'Search, filter, and track students across skills, universities, and locations',
      path: '/company/students'
    },
    {
      icon: '📄', title: 'Resume Scanning',
      desc: 'Bulk upload resumes and get AI-powered scoring against your JDs',
      path: '/company/resume-scan'
    },
    {
      icon: '🧠', title: 'Psychometric Tests',
      desc: 'Create custom assessments and evaluate candidate personality fits',
      path: '/company/psychometric'
    },
    {
      icon: '🎒', title: 'Internship Manager',
      desc: 'Post internships, manage applications, and track intern progress',
      path: '/company/internships'
    },
    {
      icon: '🏫', title: 'Institution Directory',
      desc: 'Browse partner institutions, placement stats, and manage MoUs',
      path: '/company/institutions'
    },
  ];

  const pipeline = [
    { stage: 'Applied', count: 156, color: '#6366f1' },
    { stage: 'Screening', count: 89, color: '#f59e0b' },
    { stage: 'Interview', count: 34, color: '#10b981' },
    { stage: 'Offer', count: 12, color: '#ec4899' },
    { stage: 'Hired', count: 8, color: '#06b6d4' },
  ];

  const recentApplicants = [
    { name: 'Arjun Patel', role: 'Frontend Developer', match: '94%', status: 'Interview' },
    { name: 'Sneha Reddy', role: 'Data Analyst', match: '91%', status: 'Screening' },
    { name: 'Vikram Singh', role: 'ML Engineer', match: '88%', status: 'Applied' },
    { name: 'Priya Menon', role: 'Backend Developer', match: '86%', status: 'Offer' },
  ];

  return (
    <div className="portal-content animate-fade-in">
      {/* Header */}
      <div className="portal-header">
        <div>
          <h1>{greeting}, {userName} 🏢</h1>
          <p className="welcome-text">Your hiring pipeline overview</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-portal btn-company" onClick={() => navigate('/company/internships')}>
            + Post Internship
          </button>
          <button className="btn-portal btn-outline" onClick={() => navigate('/company/resume-scan')}>
            📄 Scan Resumes
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid stagger-children">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card company animate-fade-in-up">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
            <div className={`stat-change ${stat.positive ? 'positive' : 'negative'}`}>
              {stat.positive ? '↑' : '↓'} {stat.change}
            </div>
          </div>
        ))}
      </div>

      {/* Hiring Pipeline */}
      <div className="glass-card no-hover" style={{ marginBottom: '24px' }}>
        <h3 className="section-title" style={{ marginBottom: '20px' }}>Hiring Pipeline</h3>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', height: '120px' }}>
          {pipeline.map((stage, idx) => (
            <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '100%', borderRadius: '8px 8px 0 0',
                background: stage.color, height: `${(stage.count / 156) * 100}%`,
                minHeight: '20px', transition: 'height 1s ease',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', fontWeight: 700, fontSize: '0.85rem'
              }}>
                {stage.count}
              </div>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 600 }}>
                {stage.stage}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Two Column */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '24px' }}>
        {/* Features */}
        <div>
          <h2 className="section-title">Recruitment Tools</h2>
          <p className="section-subtitle">Streamline your hiring with AI-powered tools</p>
          <div className="feature-grid stagger-children">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="feature-card-portal company animate-fade-in-up"
                onClick={() => navigate(feature.path)}
              >
                <div className="feature-icon-wrapper" style={{ background: 'rgba(245, 158, 11, 0.12)', color: '#fbbf24' }}>
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
                <span className="feature-arrow">→</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Applicants */}
        <div>
          <div className="glass-card no-hover">
            <h3 className="section-title" style={{ marginBottom: '16px' }}>🔥 Top Matches</h3>
            {recentApplicants.map((applicant, idx) => (
              <div key={idx} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '14px 0',
                borderBottom: idx < recentApplicants.length - 1 ? '1px solid var(--border-subtle)' : 'none'
              }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{applicant.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{applicant.role}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: '#34d399', fontWeight: 700, fontSize: '0.9rem' }}>{applicant.match}</div>
                  <span className={`badge ${
                    applicant.status === 'Offer' ? 'badge-success' :
                    applicant.status === 'Interview' ? 'badge-company' :
                    'badge-student'
                  }`}>
                    {applicant.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDashboard;
