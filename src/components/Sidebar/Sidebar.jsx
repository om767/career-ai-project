import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Sidebar.css';

// ============================================================
// MENU CONFIGURATIONS PER PORTAL
// ============================================================

const MENUS = {
  student: {
    title: 'Student Portal',
    emoji: '🎓',
    accentClass: 'student',
    items: [
      { path: '/student', label: 'Dashboard', icon: '📊', exact: true },
      { path: '/student/resume-builder', label: 'Resume Builder', icon: '📝' },
      { path: '/student/resume-analyze', label: 'Resume Analyzer', icon: '🔍' },
      { path: '/student/portfolio', label: 'Portfolio Generator', icon: '💼' },
      { path: '/student/mock-interview', label: 'Mock Interview', icon: '🎤' },
      { path: '/student/voice-modulation', label: 'Voice Coach', icon: '🎙️' },
      { path: '/student/job-matching', label: 'Job Matching', icon: '🎯' },
      { path: '/student/skill-matching', label: 'Skill Matching', icon: '⚡' },
      { path: '/student/tutorials', label: 'Tutorial Hub', icon: '📚' },
      { path: '/student/location-jobs', label: 'Location Jobs', icon: '📍' },
      { path: '/student/companies', label: 'Company Monitor', icon: '🏢' },
      { path: '/student/psychometric', label: 'Psychometric Test', icon: '🧠' },
      { path: '/student/career-roadmap', label: 'Career Roadmap', icon: '🗺️' },
      { path: '/student/chatbot', label: 'AI Chatbot', icon: '🤖' },
      { path: '/student/job-market', label: 'Job Market', icon: '📈' },
    ]
  },
  institution: {
    title: 'Institution Portal',
    emoji: '🏛️',
    accentClass: 'institution',
    items: [
      { path: '/institution', label: 'Dashboard', icon: '📊', exact: true },
      { path: '/institution/mentors', label: 'Mentor Management', icon: '👨‍🏫' },
      { path: '/institution/monetization', label: 'Monetization', icon: '💰' },
      { path: '/institution/customize', label: 'Customization', icon: '🎨' },
      { path: '/institution/teachers', label: 'Teacher Portfolios', icon: '📋' },
    ]
  },
  company: {
    title: 'Company Portal',
    emoji: '🏢',
    accentClass: 'company',
    items: [
      { path: '/company', label: 'Dashboard', icon: '📊', exact: true },
      { path: '/company/students', label: 'Student Monitoring', icon: '👨‍🎓' },
      { path: '/company/resume-scan', label: 'Resume Scanning', icon: '📄' },
      { path: '/company/psychometric', label: 'Psychometric Test', icon: '🧠' },
      { path: '/company/internships', label: 'Internships', icon: '🎒' },
      { path: '/company/institutions', label: 'Institutions', icon: '🏫' },
    ]
  },
  startup: {
    title: 'Pitch Gallery',
    emoji: '🚀',
    accentClass: 'startup',
    items: [
      { path: '/pitch', label: 'Dashboard', icon: '📊', exact: true },
      { path: '/pitch/investors', label: 'Investors & Founders', icon: '👔' },
      { path: '/pitch/competitions', label: 'Competitions', icon: '🏆' },
      { path: '/pitch/funding', label: 'Funding', icon: '💎' },
      { path: '/pitch/showcase', label: 'Startup Showcase', icon: '✨' },
    ]
  }
};

const PortalSidebar = () => {
  const { userRole, currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  // Prefer routing-based structure so the sidebar matches the current portal
  const location = useLocation();
  const path = location.pathname;

  const menuByPath = (() => {
    if (path.startsWith('/institution')) return MENUS.institution;
    if (path.startsWith('/company')) return MENUS.company;
    if (path.startsWith('/pitch')) return MENUS.startup;
    if (path.startsWith('/student')) return MENUS.student;
    return null;
  })();

  const menu = menuByPath || MENUS[userRole] || MENUS.student;

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  return (
    <aside className={`portal-sidebar ${menu.accentClass} ${collapsed ? 'collapsed' : ''}`}>
      {/* Logo Area */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="logo-icon">{menu.emoji}</span>
          {!collapsed && <span className="logo-text">CareerBridge</span>}
        </div>
        <button
          className="sidebar-toggle"
          onClick={() => setCollapsed(!collapsed)}
          aria-label="Toggle sidebar"
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      {/* Portal Title */}
      {!collapsed && (
        <div className="sidebar-portal-badge">
          <span className={`portal-badge badge-${menu.accentClass}`}>
            {menu.title}
          </span>
        </div>
      )}

      {/* Navigation */}
      <nav className="sidebar-nav">
        {menu.items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.exact}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
            title={collapsed ? item.label : ''}
          >
            <span className="sidebar-link-icon">{item.icon}</span>
            {!collapsed && <span className="sidebar-link-label">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User Section */}
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="user-avatar">
            {currentUser?.displayName?.[0]?.toUpperCase() || currentUser?.email?.[0]?.toUpperCase() || '?'}
          </div>
          {!collapsed && (
            <div className="user-info">
              <span className="user-name">{currentUser?.displayName || localStorage.getItem('user_name') || 'User'}</span>
              <span className="user-email">{currentUser?.email || ''}</span>
            </div>
          )}
        </div>
        <button className="sidebar-logout" onClick={handleLogout} title="Logout">
          {collapsed ? '🚪' : '🚪 Logout'}
        </button>
      </div>
    </aside>
  );
};

export default PortalSidebar;
