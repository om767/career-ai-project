import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/design-system.css';

const InstitutionDashboard = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  const userName = currentUser?.displayName || localStorage.getItem('user_name') || 'Admin';

  const stats = [
    { icon: '👨‍🎓', value: '2,450', label: 'Total Students', change: '+120 this semester', positive: true },
    { icon: '👨‍🏫', value: '48', label: 'Active Mentors', change: '+5 this month', positive: true },
    { icon: '📊', value: '87%', label: 'Placement Rate', change: '+3% from last year', positive: true },
    { icon: '💰', value: '₹4.2L', label: 'Revenue This Month', change: '+18% growth', positive: true },
  ];

  const features = [
    {
      icon: '👨‍🏫', title: 'Mentor Management',
      desc: 'Add, manage, and track your institution\'s mentors and their sessions',
      path: '/institution/mentors'
    },
    {
      icon: '💰', title: 'Monetization Hub',
      desc: 'Track revenue from placements, training programs, and company partnerships',
      path: '/institution/monetization'
    },
    {
      icon: '🎨', title: 'Customization',
      desc: 'White-label branding, custom themes, and personalized landing pages',
      path: '/institution/customize'
    },
    {
      icon: '📋', title: 'Teacher Portfolios',
      desc: 'Manage teacher profiles, expertise mapping, and public showcases',
      path: '/institution/teachers'
    },
  ];

  const recentActivity = [
    { title: 'New mentor "Dr. Sharma" onboarded', time: '3 hours ago' },
    { title: '15 students placed at TCS', time: '1 day ago' },
    { title: 'Company partnership with Infosys renewed', time: '2 days ago' },
    { title: 'Monthly revenue report generated', time: '3 days ago' },
    { title: 'New training batch started — AI/ML', time: '5 days ago' },
  ];

  const topMentors = [
    { name: 'Dr. Priya Sharma', subject: 'Data Science', rating: 4.9, sessions: 142 },
    { name: 'Prof. Rahul Verma', subject: 'Web Development', rating: 4.8, sessions: 98 },
    { name: 'Dr. Anita Desai', subject: 'Cloud Computing', rating: 4.7, sessions: 87 },
  ];

  return (
    <div className="portal-content animate-fade-in">
      {/* Header */}
      <div className="portal-header">
        <div>
          <h1>{greeting}, {userName} 🏛️</h1>
          <p className="welcome-text">Your institution analytics overview</p>
        </div>
        <button className="btn-portal btn-institution" onClick={() => navigate('/institution/mentors')}>
          + Add Mentor
        </button>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid stagger-children">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card institution animate-fade-in-up">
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
        {/* Features */}
        <div>
          <h2 className="section-title">Management Tools</h2>
          <p className="section-subtitle">Run your institution efficiently with AI-powered tools</p>
          <div className="feature-grid stagger-children">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="feature-card-portal institution animate-fade-in-up"
                onClick={() => navigate(feature.path)}
              >
                <div className="feature-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.12)', color: '#34d399' }}>
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
                <span className="feature-arrow">→</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          {/* Top Mentors */}
          <div className="glass-card no-hover" style={{ marginBottom: '20px' }}>
            <h3 className="section-title" style={{ marginBottom: '16px' }}>⭐ Top Mentors</h3>
            {topMentors.map((mentor, idx) => (
              <div key={idx} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '12px 0', borderBottom: idx < topMentors.length - 1 ? '1px solid var(--border-subtle)' : 'none'
              }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{mentor.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{mentor.subject}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: '#fbbf24', fontWeight: 700, fontSize: '0.85rem' }}>⭐ {mentor.rating}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{mentor.sessions} sessions</div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="glass-card no-hover">
            <h3 className="section-title" style={{ marginBottom: '16px' }}>Recent Activity</h3>
            <div className="activity-timeline">
              {recentActivity.map((item, idx) => (
                <div key={idx} className="activity-item">
                  <div className="activity-dot institution"></div>
                  <div className="activity-content">
                    <h4>{item.title}</h4>
                    <p>{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstitutionDashboard;
