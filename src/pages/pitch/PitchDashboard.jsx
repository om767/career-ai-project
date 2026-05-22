import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/design-system.css';

const PitchDashboard = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  const userName = currentUser?.displayName || localStorage.getItem('user_name') || 'Founder';

  const stats = [
    { icon: '🚀', value: '3', label: 'Active Pitches', change: '+1 this week', positive: true },
    { icon: '👁️', value: '1.2K', label: 'Total Views', change: '+340 this week', positive: true },
    { icon: '🏆', value: '5', label: 'Competitions', change: '2 upcoming', positive: true },
    { icon: '💎', value: '₹8L', label: 'Funding Raised', change: '32% of goal', positive: true },
  ];

  const features = [
    {
      icon: '👔', title: 'Investors & Founders',
      desc: 'Connect with angel investors, VCs, and experienced founders in your domain',
      path: '/pitch/investors'
    },
    {
      icon: '🏆', title: 'Competitions & Events',
      desc: 'Discover startup competitions, hackathons, and pitch events',
      path: '/pitch/competitions'
    },
    {
      icon: '💎', title: 'Funding Opportunities',
      desc: 'Explore grants, VC funding, angel investments, and government schemes',
      path: '/pitch/funding'
    },
    {
      icon: '✨', title: 'Startup Showcase',
      desc: 'Showcase your startup to the community and get visibility',
      path: '/pitch/showcase'
    },
  ];

  const upcomingEvents = [
    { title: 'Startup India Grand Challenge', date: 'May 15, 2026', prize: '₹50L', type: 'Competition' },
    { title: 'TechSparks Mumbai', date: 'Jun 2, 2026', prize: 'Networking', type: 'Event' },
    { title: 'YC India Demo Day', date: 'Jun 20, 2026', prize: 'Funding', type: 'Demo Day' },
    { title: 'AngelHack Bangalore', date: 'Jul 5, 2026', prize: '₹10L', type: 'Hackathon' },
  ];

  const fundingProgress = {
    raised: 800000,
    goal: 2500000,
    percentage: 32,
    investors: 4,
  };

  return (
    <div className="portal-content animate-fade-in">
      {/* Header */}
      <div className="portal-header">
        <div>
          <h1>{greeting}, {userName} 🚀</h1>
          <p className="welcome-text">Your startup growth dashboard</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-portal btn-startup" onClick={() => navigate('/pitch/showcase')}>
            + Create Pitch
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid stagger-children">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card startup animate-fade-in-up">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
            <div className={`stat-change ${stat.positive ? 'positive' : 'negative'}`}>
              {stat.positive ? '↑' : '↓'} {stat.change}
            </div>
          </div>
        ))}
      </div>

      {/* Funding Progress Bar */}
      <div className="glass-card no-hover" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 className="section-title" style={{ margin: 0 }}>💰 Funding Progress</h3>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            {fundingProgress.investors} investors • ₹{(fundingProgress.raised / 100000).toFixed(1)}L / ₹{(fundingProgress.goal / 100000).toFixed(1)}L
          </span>
        </div>
        <div style={{
          width: '100%', height: '12px', background: 'var(--bg-tertiary)',
          borderRadius: '999px', overflow: 'hidden', position: 'relative'
        }}>
          <div style={{
            width: `${fundingProgress.percentage}%`, height: '100%',
            background: 'var(--gradient-startup)', borderRadius: '999px',
            transition: 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: '0 0 20px rgba(239, 68, 68, 0.4)'
          }}></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
          <span style={{ color: 'var(--startup-light)', fontWeight: 700, fontSize: '0.9rem' }}>
            {fundingProgress.percentage}% funded
          </span>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
            ₹{((fundingProgress.goal - fundingProgress.raised) / 100000).toFixed(1)}L remaining
          </span>
        </div>
      </div>

      {/* Two Column */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '24px' }}>
        {/* Features */}
        <div>
          <h2 className="section-title">Startup Tools</h2>
          <p className="section-subtitle">Everything you need to grow and fund your startup</p>
          <div className="feature-grid stagger-children">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="feature-card-portal startup animate-fade-in-up"
                onClick={() => navigate(feature.path)}
              >
                <div className="feature-icon-wrapper" style={{ background: 'rgba(239, 68, 68, 0.12)', color: '#f87171' }}>
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
                <span className="feature-arrow">→</span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div>
          <div className="glass-card no-hover">
            <h3 className="section-title" style={{ marginBottom: '16px' }}>📅 Upcoming Events</h3>
            {upcomingEvents.map((event, idx) => (
              <div key={idx} style={{
                padding: '14px 0',
                borderBottom: idx < upcomingEvents.length - 1 ? '1px solid var(--border-subtle)' : 'none'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '4px' }}>{event.title}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{event.date}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className={`badge ${
                      event.type === 'Competition' ? 'badge-startup' :
                      event.type === 'Hackathon' ? 'badge-student' :
                      event.type === 'Demo Day' ? 'badge-success' :
                      'badge-company'
                    }`}>
                      {event.type}
                    </span>
                    <div style={{ color: '#fbbf24', fontSize: '0.8rem', marginTop: '4px', fontWeight: 600 }}>
                      {event.prize}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PitchDashboard;
