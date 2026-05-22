import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/design-system.css';

const StudentDashboard = () => {
  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  const userName = currentUser?.displayName || localStorage.getItem('user_name') || 'Student';

  const stats = [
    { icon: '📝', value: '3', label: 'Resumes Built', change: '+1 this week', positive: true },
    { icon: '🎤', value: '12', label: 'Interviews Practiced', change: '+4 this week', positive: true },
    { icon: '🎯', value: '28', label: 'Jobs Matched', change: '+8 new matches', positive: true },
    { icon: '⚡', value: '7', label: 'Skills Tracked', change: '2 advanced', positive: true },
  ];

  const features = [
    { icon: '📝', title: 'Resume Builder', desc: 'Build professional ATS-friendly resumes with AI assistance', path: '/student/resume-builder' },
    { icon: '🔍', title: 'Resume Analyzer', desc: 'Get AI-powered feedback to optimize your resume', path: '/student/resume-analyze' },
    { icon: '💼', title: 'Portfolio Generator', desc: 'Create a stunning portfolio website in minutes', path: '/student/portfolio' },
    { icon: '🎤', title: 'Mock Interview', desc: 'Practice with AI interviewer and get real-time feedback', path: '/student/mock-interview' },
    { icon: '🎙️', title: 'Voice Coach', desc: 'Improve your speaking skills with AI voice analysis', path: '/student/voice-modulation' },
    { icon: '🎯', title: 'Job Matching', desc: 'Find your perfect job match based on skills & profile', path: '/student/job-matching' },
    { icon: '⚡', title: 'Skill Matching', desc: 'Discover which skills you need for your dream job', path: '/student/skill-matching' },
    { icon: '📚', title: 'Tutorial Hub', desc: 'Curated learning paths tailored to your career goals', path: '/student/tutorials' },
    { icon: '📍', title: 'Location Jobs', desc: 'Find opportunities near you or in your preferred city', path: '/student/location-jobs' },
    { icon: '🏢', title: 'Company Monitor', desc: 'Track companies and get alerts for new positions', path: '/student/companies' },
    { icon: '🧠', title: 'Psychometric Test', desc: 'Discover your strengths and ideal career path', path: '/student/psychometric' },
    { icon: '🗺️', title: 'Career Roadmap', desc: 'Get a personalized AI career roadmap', path: '/student/career-roadmap' },
    { icon: '🤖', title: 'AI Chatbot', desc: 'Ask anything about careers — your AI mentor is here', path: '/student/chatbot' },
    { icon: '📈', title: 'Job Market', desc: 'Explore real-time job market trends and insights', path: '/student/job-market' },
  ];

  const recentActivity = [
    { title: 'Resume uploaded for analysis', time: '2 hours ago' },
    { title: 'Completed Mock Interview — Data Analyst', time: '1 day ago' },
    { title: 'Added Python to skills', time: '2 days ago' },
    { title: 'Applied to 3 job matches', time: '3 days ago' },
    { title: 'Completed Career Roadmap for ML Engineer', time: '5 days ago' },
  ];

  return (
    <div className="portal-content animate-fade-in">
      {/* Header */}
      <div className="portal-header">
        <div>
          <h1>{greeting}, {userName} 👋</h1>
          <p className="welcome-text">Here's your career progress overview</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-portal btn-student" onClick={() => navigate('/student/chatbot')}>
            🤖 Ask AI
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid stagger-children">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card student animate-fade-in-up">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
            <div className={`stat-change ${stat.positive ? 'positive' : 'negative'}`}>
              {stat.positive ? '↑' : '↓'} {stat.change}
            </div>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px' }}>
        {/* Features Grid */}
        <div>
          <h2 className="section-title">Your Tools</h2>
          <p className="section-subtitle">Everything you need to supercharge your career</p>
          <div className="feature-grid stagger-children">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="feature-card-portal student animate-fade-in-up"
                onClick={() => navigate(feature.path)}
              >
                <div className="feature-icon-wrapper" style={{ background: 'rgba(99, 102, 241, 0.12)', color: '#818cf8' }}>
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
                <span className="feature-arrow">→</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Content */}
        <div>
          {/* Recent Activity */}
          <div className="glass-card no-hover" style={{ marginBottom: '20px' }}>
            <h3 className="section-title" style={{ marginBottom: '16px' }}>Recent Activity</h3>
            <div className="activity-timeline">
              {recentActivity.map((item, idx) => (
                <div key={idx} className="activity-item">
                  <div className="activity-dot student"></div>
                  <div className="activity-content">
                    <h4>{item.title}</h4>
                    <p>{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Tip */}
          <div className="glass-card no-hover" style={{
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.05))',
            border: '1px solid rgba(99, 102, 241, 0.2)'
          }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '8px' }}>💡 AI Career Tip</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.7' }}>
              Customize your resume for each job application. ATS systems score resumes based on keyword matching with the job description. Use our Resume Analyzer to check!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
