import React, { useState } from 'react';
import '../../styles/design-system.css';

const Customization = () => {
  const [branding, setBranding] = useState({
    title: 'CareerBridge Global Portal',
    logoText: 'CareerBridge College',
    accentColor: '#10b981',
    footerText: '© 2026 CareerBridge College Placement Division. All rights reserved.'
  });

  const [savedSettings, setSavedSettings] = useState({ ...branding });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBranding(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSavedSettings({ ...branding });
    alert('✅ Branding settings saved successfully! Custom portal theme applied.');
  };

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>White-Label Customization 🎨</h1>
          <p className="welcome-text">Style, brand, and white-label CareerBridge to match your institution</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Settings Panel */}
        <div className="glass-card no-hover">
          <h2 className="section-title">Branding Configuration</h2>
          <form onSubmit={handleSave} style={{ display: 'grid', gap: '16px', marginTop: '16px' }}>
            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Institution Logo Text</label>
              <input
                type="text"
                name="logoText"
                value={branding.logoText}
                onChange={handleInputChange}
                className="form-input"
                style={{ width: '100%' }}
                required
              />
            </div>

            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Portal Main Headline</label>
              <input
                type="text"
                name="title"
                value={branding.title}
                onChange={handleInputChange}
                className="form-input"
                style={{ width: '100%' }}
                required
              />
            </div>

            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Select Branding Primary Accent Color</label>
              <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                {['#10b981', '#6366f1', '#3b82f6', '#f59e0b', '#ec4899'].map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setBranding(prev => ({ ...prev, accentColor: c }))}
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: c,
                      border: branding.accentColor === c ? '3px solid #fff' : 'none',
                      cursor: 'pointer'
                    }}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Footer Copyright Text</label>
              <input
                type="text"
                name="footerText"
                value={branding.footerText}
                onChange={handleInputChange}
                className="form-input"
                style={{ width: '100%' }}
              />
            </div>

            <button type="submit" className="btn-portal btn-institution" style={{ padding: '12px', fontSize: '1rem', marginTop: '10px' }}>
              💾 Apply Theme Settings
            </button>
          </form>
        </div>

        {/* Live White-Labeled Mock Preview */}
        <div className="glass-card no-hover" style={{ display: 'flex', flexDirection: 'column' }}>
          <h2 className="section-title">Branded Live Preview</h2>
          <div style={{
            flexGrow: 1,
            background: '#0f172a',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '12px',
            padding: '24px',
            marginTop: '16px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: '300px'
          }}>
            {/* Mock Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '12px' }}>
              <span style={{ fontWeight: 700, color: savedSettings.accentColor }}>🏫 {savedSettings.logoText}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Placement Cell</span>
            </div>

            {/* Mock Hero */}
            <div style={{ textAlign: 'center', margin: '30px 0' }}>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '10px' }}>{savedSettings.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: '350px', margin: '0 auto' }}>
                Connecting students with recruiters from top corporations using AI matching tools.
              </p>
              <button style={{ background: savedSettings.accentColor, color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', marginTop: '16px', fontWeight: 600 }}>
                Explore Open Positions
              </button>
            </div>

            {/* Mock Footer */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '10px', fontSize: '0.75rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
              {savedSettings.footerText}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Customization;
