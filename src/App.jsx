import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import PortalSidebar from './components/Sidebar/Sidebar';

// ============================================================
// PUBLIC PAGES
// ============================================================
import LoginPage from './pages/LoginPage';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

// ============================================================
// STUDENT PORTAL PAGES
// ============================================================
import StudentDashboard from './pages/student/StudentDashboard';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import MockInterview from './pages/MockInterview';
import JobMatching from './pages/JobMatching';
import SkillJobMatching from './pages/SkillJobMatching';
import ChatBot from './pages/ChatBot';
import CareerRoadmap from './pages/CareerRoadmap';
import JobMarketPage from './pages/JobMarketPage';
import ResumePage from './pages/ResumePage';

// ============================================================
// OTHER PORTAL DASHBOARDS
// ============================================================
import InstitutionDashboard from './pages/institution/InstitutionDashboard';
import CompanyDashboard from './pages/company/CompanyDashboard';
import PitchDashboard from './pages/pitch/PitchDashboard';

// ============================================================
// PLACEHOLDER COMPONENT for upcoming features
// ============================================================
import PortfolioGenerator from './pages/student/PortfolioGenerator';
import VoiceModulation from './pages/student/VoiceModulation';
import TutorialHub from './pages/student/TutorialHub';
import PsychometricTest from './pages/student/PsychometricTest';
import LocationJobs from './pages/student/LocationJobs';
import CompanyMonitor from './pages/student/CompanyMonitor';

import MentorManagement from './pages/institution/MentorManagement';
import MonetizationHub from './pages/institution/MonetizationHub';
import Customization from './pages/institution/Customization';
import TeacherPortfolios from './pages/institution/TeacherPortfolios';

import StudentMonitoring from './pages/company/StudentMonitoring';
import ResumeScanning from './pages/company/ResumeScanning';
import PsychometricTests from './pages/company/PsychometricTests';
import InternshipManager from './pages/company/InternshipManager';
import InstitutionDirectory from './pages/company/InstitutionDirectory.jsx';

import InvestorsAndFounders from './pages/pitch/InvestorsAndFounders';
import CompetitionsAndEvents from './pages/pitch/CompetitionsAndEvents';
import FundingOpportunities from './pages/pitch/FundingOpportunities';
import StartupShowcase from './pages/pitch/StartupShowcase';

const ComingSoon = ({ title, icon, portalColor }) => (
  <div className="portal-content animate-fade-in" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '4rem', marginBottom: '20px', animation: 'float 3s ease-in-out infinite' }}>{icon}</div>
      <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '8px' }}>{title}</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '400px' }}>
        This feature is being built with ❤️ and AI. Coming very soon!
      </p>
      <div style={{
        marginTop: '24px', padding: '8px 20px', borderRadius: '999px',
        background: 'rgba(99, 102, 241, 0.1)', color: '#818cf8',
        display: 'inline-block', fontSize: '0.85rem', fontWeight: 600
      }}>
        🚧 Under Construction
      </div>
    </div>
  </div>
);

import './styles/design-system.css';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

function AppContent() {
  const location = useLocation();
  const { currentUser, userRole } = useAuth();

  // Pages that don't need sidebar
  const publicPaths = ['/', '/login', '/home', '/about', '/contact'];
  const isPublicPage = publicPaths.includes(location.pathname);

  // Portal pages need sidebar
  const isPortalPage = ['/student', '/institution', '/company', '/pitch'].some(
    prefix => location.pathname.startsWith(prefix)
  );

  return (
    <div className="App" style={{ background: 'var(--bg-primary)', minHeight: '100vh' }}>
      {/* Show sidebar on portal pages */}
      {isPortalPage && <PortalSidebar />}


      <Routes>
        {/* ==================== PUBLIC ROUTES ==================== */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* ==================== STUDENT PORTAL ==================== */}
        <Route path="/student" element={
          <ProtectedRoute requiredRole="student"><StudentDashboard /></ProtectedRoute>
        } />
        <Route path="/student/resume-builder" element={
          <ProtectedRoute requiredRole="student">
            <div className="portal-content"><ResumePage /></div>
          </ProtectedRoute>
        } />
        <Route path="/student/resume-analyze" element={
          <ProtectedRoute requiredRole="student">
            <div className="portal-content"><ResumeAnalyzer /></div>
          </ProtectedRoute>
        } />
        <Route path="/student/mock-interview" element={
          <ProtectedRoute requiredRole="student">
            <div className="portal-content"><MockInterview /></div>
          </ProtectedRoute>
        } />
        <Route path="/student/job-matching" element={
          <ProtectedRoute requiredRole="student">
            <div className="portal-content"><JobMatching /></div>
          </ProtectedRoute>
        } />
        <Route path="/student/skill-matching" element={
          <ProtectedRoute requiredRole="student">
            <div className="portal-content"><SkillJobMatching /></div>
          </ProtectedRoute>
        } />
        <Route path="/student/chatbot" element={
          <ProtectedRoute requiredRole="student">
            <div className="portal-content"><ChatBot /></div>
          </ProtectedRoute>
        } />
        <Route path="/student/career-roadmap" element={
          <ProtectedRoute requiredRole="student">
            <div className="portal-content"><CareerRoadmap /></div>
          </ProtectedRoute>
        } />
        <Route path="/student/job-market" element={
          <ProtectedRoute requiredRole="student">
            <div className="portal-content"><JobMarketPage /></div>
          </ProtectedRoute>
        } />
        {/* Student - Coming Soon */}
        <Route path="/student/portfolio" element={
          <ProtectedRoute requiredRole="student"><PortfolioGenerator /></ProtectedRoute>
        } />
        <Route path="/student/voice-modulation" element={
          <ProtectedRoute requiredRole="student"><VoiceModulation /></ProtectedRoute>
        } />
        <Route path="/student/tutorials" element={
          <ProtectedRoute requiredRole="student"><TutorialHub /></ProtectedRoute>
        } />
        <Route path="/student/location-jobs" element={
          <ProtectedRoute requiredRole="student"><LocationJobs /></ProtectedRoute>
        } />
        <Route path="/student/companies" element={
          <ProtectedRoute requiredRole="student"><CompanyMonitor /></ProtectedRoute>
        } />
        <Route path="/student/psychometric" element={
          <ProtectedRoute requiredRole="student"><PsychometricTest /></ProtectedRoute>
        } />

        {/* ==================== INSTITUTION PORTAL ==================== */}
        <Route path="/institution" element={
          <ProtectedRoute requiredRole="institution"><InstitutionDashboard /></ProtectedRoute>
        } />
        <Route path="/institution/mentors" element={
          <ProtectedRoute requiredRole="institution"><MentorManagement /></ProtectedRoute>
        } />
        <Route path="/institution/monetization" element={
          <ProtectedRoute requiredRole="institution"><MonetizationHub /></ProtectedRoute>
        } />
        <Route path="/institution/customize" element={
          <ProtectedRoute requiredRole="institution"><Customization /></ProtectedRoute>
        } />
        <Route path="/institution/teachers" element={
          <ProtectedRoute requiredRole="institution"><TeacherPortfolios /></ProtectedRoute>
        } />

        {/* ==================== COMPANY PORTAL ==================== */}
        <Route path="/company" element={
          <ProtectedRoute requiredRole="company"><CompanyDashboard /></ProtectedRoute>
        } />
        <Route path="/company/students" element={
          <ProtectedRoute requiredRole="company"><StudentMonitoring /></ProtectedRoute>
        } />
        <Route path="/company/resume-scan" element={
          <ProtectedRoute requiredRole="company"><ResumeScanning /></ProtectedRoute>
        } />
        <Route path="/company/psychometric" element={
          <ProtectedRoute requiredRole="company"><PsychometricTests /></ProtectedRoute>
        } />
        <Route path="/company/internships" element={
          <ProtectedRoute requiredRole="company"><InternshipManager /></ProtectedRoute>
        } />
        <Route path="/company/institutions" element={
          <ProtectedRoute requiredRole="company"><InstitutionDirectory /></ProtectedRoute>
        } />

        {/* ==================== PITCH GALLERY PORTAL ==================== */}
        <Route path="/pitch" element={
          <ProtectedRoute requiredRole="startup"><PitchDashboard /></ProtectedRoute>
        } />
        <Route path="/pitch/investors" element={
            <ProtectedRoute requiredRole="startup"><InvestorsAndFounders /></ProtectedRoute>
        } />
        <Route path="/pitch/competitions" element={
            <ProtectedRoute requiredRole="startup"><CompetitionsAndEvents /></ProtectedRoute>
        } />
        <Route path="/pitch/funding" element={
          <ProtectedRoute requiredRole="startup"><FundingOpportunities /></ProtectedRoute>
        } />
        <Route path="/pitch/showcase" element={
          <ProtectedRoute requiredRole="startup"><StartupShowcase /></ProtectedRoute>
        } />

        {/* ==================== LEGACY REDIRECTS ==================== */}
        <Route path="/resume-analyze" element={<Navigate to="/student/resume-analyze" replace />} />
        <Route path="/mock-interview" element={<Navigate to="/student/mock-interview" replace />} />
        <Route path="/job-matching" element={<Navigate to="/student/job-matching" replace />} />
        <Route path="/skill-job-matching" element={<Navigate to="/student/skill-matching" replace />} />
        <Route path="/chatbot" element={<Navigate to="/student/chatbot" replace />} />
        <Route path="/career-roadmap" element={<Navigate to="/student/career-roadmap" replace />} />
        <Route path="/job-market" element={<Navigate to="/student/job-market" replace />} />
        <Route path="/resume-builder" element={<Navigate to="/student/resume-builder" replace />} />

        {/* 404 Fallback */}
        <Route path="*" element={
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'var(--bg-primary)' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '5rem', marginBottom: '16px' }}>🔍</div>
              <h1 style={{ color: 'var(--text-primary)', fontSize: '2rem', marginBottom: '8px' }}>Page Not Found</h1>
              <p style={{ color: 'var(--text-secondary)' }}>The page you're looking for doesn't exist.</p>
              <button onClick={() => window.location.href = '/login'}
                style={{
                  marginTop: '24px', padding: '12px 32px', background: 'var(--gradient-premium)',
                  color: 'white', border: 'none', borderRadius: '12px', fontWeight: 700,
                  cursor: 'pointer', fontSize: '0.95rem'
                }}>
                Go Home
              </button>
            </div>
          </div>
        } />
      </Routes>
    </div>
  );
}

export default App;
