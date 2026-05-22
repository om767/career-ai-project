import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase/config";
import { useAuth } from "../contexts/AuthContext";
import "../styles/design-system.css";

// ============================================================
// PORTAL ROLE DEFINITIONS
// ============================================================
const PORTALS = [
  {
    id: 'student', label: 'Student', emoji: '🎓',
    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    glow: 'rgba(99, 102, 241, 0.3)',
    desc: 'Resume builder, mock interviews, job matching, career roadmap & more',
    features: ['AI Resume Builder', 'Mock Interviews', 'Job Matching', 'Career Roadmap', 'Psychometric Tests']
  },
  {
    id: 'institution', label: 'Institution', emoji: '🏛️',
    gradient: 'linear-gradient(135deg, #10b981, #06b6d4)',
    glow: 'rgba(16, 185, 129, 0.3)',
    desc: 'Manage mentors, monetize placements, teacher portfolios & customization',
    features: ['Mentor Management', 'Monetization Hub', 'Teacher Portfolios', 'Custom Branding']
  },
  {
    id: 'company', label: 'Company', emoji: '🏢',
    gradient: 'linear-gradient(135deg, #f59e0b, #f97316)',
    glow: 'rgba(245, 158, 11, 0.3)',
    desc: 'Scan resumes, monitor students, post internships & psychometric tests',
    features: ['Resume Scanning', 'Student Monitoring', 'Internship Manager', 'Candidate Assessment']
  },
  {
    id: 'startup', label: 'Startup / Pitch', emoji: '🚀',
    gradient: 'linear-gradient(135deg, #ef4444, #ec4899)',
    glow: 'rgba(239, 68, 68, 0.3)',
    desc: 'Connect with investors, join competitions, track funding & showcase',
    features: ['Investor Network', 'Competitions', 'Funding Tracker', 'Startup Showcase']
  }
];

const LoginPage = () => {
  const navigate = useNavigate();
  const { signup: authSignup } = useAuth();

  // State
  const [isRegister, setIsRegister] = useState(false);
  const [selectedRole, setSelectedRole] = useState('student');
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [step, setStep] = useState(1); // 1=role select, 2=form (for register)

  const portalPaths = {
    student: '/student',
    institution: '/institution',
    company: '/company',
    startup: '/pitch'
  };

  const toggleForm = () => {
    setIsRegister(!isRegister);
    setMessage("");
    setFullName("");
    setEmail("");
    setPassword("");
    setStep(1);
  };

  // ============================================================
  // REGISTER
  // ============================================================
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!fullName.trim()) { setMessage("❌ Please enter your full name"); return; }
    setLoading(true);
    setMessage("Creating your account...");

    try {
      // Firebase signup
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: fullName });

      // Backend registration
      try {
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ full_name: fullName, email, password, role: selectedRole })
        });
        if (response.ok) {
          // Auto login to get JWT
          const formData = new URLSearchParams();
          formData.append('username', email);
          formData.append('password', password);
          const loginRes = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: formData.toString()
          });
          if (loginRes.ok) {
            const data = await loginRes.json();
            localStorage.setItem('access_token', data.access_token);
            localStorage.setItem('user_role', data.role);
            localStorage.setItem('user_id', data.user_id);
            localStorage.setItem('user_name', data.full_name);
          }
        }
      } catch (backendErr) {
        console.warn('Backend registration note:', backendErr);
      }

      setMessage("✅ Account created! Redirecting...");
      setTimeout(() => navigate(portalPaths[selectedRole]), 1000);
    } catch (error) {
      let msg = "Registration failed. Please try again.";
      if (error.code === "auth/email-already-in-use") msg = "This email is already registered.";
      else if (error.code === "auth/weak-password") msg = "Password should be at least 6 characters.";
      else if (error.code === "auth/invalid-email") msg = "Please enter a valid email.";
      setMessage(`❌ ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // LOGIN
  // ============================================================
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await signInWithEmailAndPassword(auth, email, password);

      // Get JWT + role from backend
      try {
        const formData = new URLSearchParams();
        formData.append('username', email);
        formData.append('password', password);
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: formData.toString()
        });
        if (response.ok) {
          const data = await response.json();
          localStorage.setItem('access_token', data.access_token);
          localStorage.setItem('user_role', data.role);
          localStorage.setItem('user_id', data.user_id);
          localStorage.setItem('user_name', data.full_name);
          setMessage("✅ Login successful! Redirecting...");
          setTimeout(() => navigate(portalPaths[data.role] || '/student'), 1000);
          return;
        }
      } catch (backendErr) {
        console.warn('Backend login fallback:', backendErr);
      }

      // Fallback: redirect to student if backend is down
      setMessage("✅ Login successful! Redirecting...");
      setTimeout(() => navigate('/student'), 1000);
    } catch (error) {
      let msg = "Login failed. Please check your credentials.";
      if (error.code === "auth/invalid-credential") msg = "Invalid email or password.";
      else if (error.code === "auth/too-many-requests") msg = "Too many attempts. Try again later.";
      setMessage(`❌ ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <>
      <style>{`
        .login-page-v2 {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-primary);
          padding: 24px;
          position: relative;
          overflow: hidden;
        }

        /* Animated background orbs */
        .login-page-v2::before {
          content: '';
          position: absolute;
          width: 600px; height: 600px;
          background: radial-gradient(circle, rgba(99, 102, 241, 0.08), transparent 70%);
          top: -200px; right: -200px;
          border-radius: 50%;
          animation: float 8s ease-in-out infinite;
        }
        .login-page-v2::after {
          content: '';
          position: absolute;
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(239, 68, 68, 0.06), transparent 70%);
          bottom: -200px; left: -100px;
          border-radius: 50%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .login-container-v2 {
          width: 100%;
          max-width: ${isRegister && step === 1 ? '900px' : '520px'};
          background: var(--bg-secondary);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          overflow: hidden;
          position: relative;
          z-index: 1;
          box-shadow: 0 24px 64px rgba(0, 0, 0, 0.4);
          transition: max-width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .login-inner {
          padding: 48px 40px;
        }

        .login-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 32px;
        }

        .login-logo-icon {
          font-size: 2rem;
        }

        .login-logo-text {
          font-size: 1.4rem;
          font-weight: 800;
          background: var(--gradient-premium);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .login-title {
          font-size: 1.8rem;
          font-weight: 800;
          margin-bottom: 8px;
          letter-spacing: -0.03em;
        }

        .login-subtitle {
          color: var(--text-secondary);
          font-size: 0.95rem;
          margin-bottom: 32px;
        }

        /* Portal Selection Cards */
        .portal-select-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 28px;
        }

        .portal-select-card {
          padding: 20px;
          border-radius: var(--radius-lg);
          border: 2px solid var(--border-subtle);
          background: var(--bg-glass);
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .portal-select-card:hover {
          border-color: var(--border-strong);
          transform: translateY(-2px);
          background: var(--bg-glass-hover);
        }

        .portal-select-card.selected {
          border-color: currentColor;
          box-shadow: 0 0 0 1px currentColor;
        }

        .portal-select-card .portal-emoji {
          font-size: 2rem;
          margin-bottom: 10px;
          display: block;
        }

        .portal-select-card .portal-name {
          font-size: 1.05rem;
          font-weight: 700;
          margin-bottom: 6px;
        }

        .portal-select-card .portal-desc {
          color: var(--text-muted);
          font-size: 0.78rem;
          line-height: 1.5;
        }

        .portal-features {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 10px;
        }

        .portal-feature-tag {
          font-size: 0.65rem;
          padding: 2px 8px;
          border-radius: 999px;
          background: rgba(255,255,255,0.05);
          color: var(--text-secondary);
          font-weight: 500;
        }

        /* Form */
        .login-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .login-field {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .login-field label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .login-field input {
          background: var(--bg-tertiary);
          border: 1px solid var(--border-default);
          border-radius: var(--radius-md);
          padding: 13px 16px;
          color: var(--text-primary);
          font-size: 0.95rem;
          font-family: var(--font-primary);
          transition: all 150ms;
          width: 100%;
        }

        .login-field input:focus {
          outline: none;
          border-color: var(--student-primary);
          box-shadow: 0 0 0 3px var(--student-glow);
        }

        .login-field input::placeholder {
          color: var(--text-muted);
        }

        .login-submit {
          padding: 14px;
          border: none;
          border-radius: var(--radius-md);
          font-size: 1rem;
          font-weight: 700;
          color: white;
          cursor: pointer;
          transition: all 200ms;
          margin-top: 4px;
        }

        .login-submit:hover {
          filter: brightness(1.1);
          transform: translateY(-1px);
        }

        .login-submit:active {
          transform: scale(0.98);
        }

        .login-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .login-msg {
          padding: 12px 16px;
          border-radius: var(--radius-md);
          text-align: center;
          font-size: 0.88rem;
          font-weight: 500;
          margin-bottom: 16px;
        }

        .login-msg.success { background: rgba(16,185,129,0.1); color: #34d399; border: 1px solid rgba(16,185,129,0.2); }
        .login-msg.error { background: rgba(239,68,68,0.1); color: #f87171; border: 1px solid rgba(239,68,68,0.2); }
        .login-msg.info { background: rgba(99,102,241,0.1); color: #818cf8; border: 1px solid rgba(99,102,241,0.2); }

        .login-divider {
          display: flex;
          align-items: center;
          color: var(--text-muted);
          margin: 20px 0;
          font-size: 0.8rem;
        }
        .login-divider::before, .login-divider::after {
          content: '';
          flex: 1;
          border-bottom: 1px solid var(--border-subtle);
        }
        .login-divider span {
          padding: 0 16px;
          font-weight: 500;
        }

        .login-toggle {
          text-align: center;
          color: var(--text-secondary);
          font-size: 0.9rem;
          margin-top: 24px;
        }

        .login-toggle button {
          background: none;
          border: none;
          color: var(--student-light);
          font-weight: 700;
          font-size: inherit;
          cursor: pointer;
          font-family: inherit;
        }
        .login-toggle button:hover { text-decoration: underline; }

        .step-nav {
          display: flex;
          gap: 8px;
          margin-bottom: 24px;
        }

        .step-dot {
          width: 40px;
          height: 4px;
          border-radius: 4px;
          background: var(--border-subtle);
          transition: all 250ms;
        }
        .step-dot.active {
          background: var(--student-primary);
          width: 60px;
        }

        .back-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 0.88rem;
          cursor: pointer;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: inherit;
          font-weight: 500;
        }
        .back-btn:hover { color: var(--text-primary); }

        @media (max-width: 640px) {
          .portal-select-grid { grid-template-columns: 1fr; }
          .login-inner { padding: 32px 24px; }
          .login-title { font-size: 1.5rem; }
        }
      `}</style>

      <div className="login-page-v2">
        <div className="login-container-v2 animate-scale-in">
          <div className="login-inner">
            {/* Logo */}
            <div className="login-logo">
              <span className="login-logo-icon">⚡</span>
              <span className="login-logo-text">CareerBridge AI</span>
            </div>

            {/* Message */}
            {message && (
              <div className={`login-msg ${message.includes('✅') ? 'success' : message.includes('❌') ? 'error' : 'info'}`}>
                {message}
              </div>
            )}

            {/* ==================== LOGIN ==================== */}
            {!isRegister && (
              <>
                <h1 className="login-title">Welcome Back</h1>
                <p className="login-subtitle">Sign in to access your portal</p>

                <form onSubmit={handleLogin} className="login-form">
                  <div className="login-field">
                    <label>Email Address</label>
                    <input type="email" placeholder="you@example.com" value={email}
                      onChange={(e) => setEmail(e.target.value)} required />
                  </div>
                  <div className="login-field">
                    <label>Password</label>
                    <input type="password" placeholder="••••••••" value={password}
                      onChange={(e) => setPassword(e.target.value)} required />
                  </div>
                  <button type="submit" className="login-submit" disabled={loading}
                    style={{ background: 'var(--gradient-premium)' }}>
                    {loading ? '⏳ Signing In...' : '🔓 Sign In'}
                  </button>
                </form>

                <div className="login-toggle">
                  <p>Don't have an account? <button onClick={toggleForm}>Create Account</button></p>
                </div>
              </>
            )}

            {/* ==================== REGISTER ==================== */}
            {isRegister && (
              <>
                {/* Step Indicators */}
                <div className="step-nav">
                  <div className={`step-dot ${step >= 1 ? 'active' : ''}`}></div>
                  <div className={`step-dot ${step >= 2 ? 'active' : ''}`}></div>
                </div>

                {/* STEP 1: Portal Selection */}
                {step === 1 && (
                  <>
                    <h1 className="login-title">Choose Your Portal</h1>
                    <p className="login-subtitle">Select how you'll use CareerBridge AI</p>

                    <div className="portal-select-grid">
                      {PORTALS.map((portal) => (
                        <div
                          key={portal.id}
                          className={`portal-select-card ${selectedRole === portal.id ? 'selected' : ''}`}
                          style={{
                            color: selectedRole === portal.id ? portal.glow.replace('0.3', '1').replace('rgba', 'rgb').replace(', 1)', ')') : 'inherit',
                            borderColor: selectedRole === portal.id ? undefined : undefined,
                            boxShadow: selectedRole === portal.id ? `0 0 30px ${portal.glow}` : 'none'
                          }}
                          onClick={() => setSelectedRole(portal.id)}
                        >
                          <span className="portal-emoji">{portal.emoji}</span>
                          <div className="portal-name">{portal.label}</div>
                          <div className="portal-desc">{portal.desc}</div>
                          <div className="portal-features">
                            {portal.features.map((f, i) => (
                              <span key={i} className="portal-feature-tag">{f}</span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      className="login-submit"
                      style={{ background: PORTALS.find(p => p.id === selectedRole)?.gradient }}
                      onClick={() => setStep(2)}
                    >
                      Continue as {PORTALS.find(p => p.id === selectedRole)?.label} →
                    </button>

                    <div className="login-toggle">
                      <p>Already have an account? <button onClick={toggleForm}>Sign In</button></p>
                    </div>
                  </>
                )}

                {/* STEP 2: Details Form */}
                {step === 2 && (
                  <>
                    <button className="back-btn" onClick={() => setStep(1)}>
                      ← Back to portal selection
                    </button>

                    <h1 className="login-title">Create Your Account</h1>
                    <p className="login-subtitle">
                      Signing up as{' '}
                      <span style={{
                        fontWeight: 700,
                        background: PORTALS.find(p => p.id === selectedRole)?.gradient,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                      }}>
                        {PORTALS.find(p => p.id === selectedRole)?.emoji} {PORTALS.find(p => p.id === selectedRole)?.label}
                      </span>
                    </p>

                    <form onSubmit={handleRegister} className="login-form">
                      <div className="login-field">
                        <label>Full Name</label>
                        <input type="text" placeholder="e.g., Om Barge" value={fullName}
                          onChange={(e) => setFullName(e.target.value)} required />
                      </div>
                      <div className="login-field">
                        <label>Email Address</label>
                        <input type="email" placeholder="you@example.com" value={email}
                          onChange={(e) => setEmail(e.target.value)} required />
                      </div>
                      <div className="login-field">
                        <label>Password</label>
                        <input type="password" placeholder="Min 6 characters" value={password}
                          onChange={(e) => setPassword(e.target.value)} required minLength={6} />
                      </div>
                      <button type="submit" className="login-submit" disabled={loading}
                        style={{ background: PORTALS.find(p => p.id === selectedRole)?.gradient }}>
                        {loading ? '⏳ Creating Account...' : `🚀 Create ${PORTALS.find(p => p.id === selectedRole)?.label} Account`}
                      </button>
                    </form>

                    <div className="login-toggle">
                      <p>Already have an account? <button onClick={toggleForm}>Sign In</button></p>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;