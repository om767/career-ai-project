import React, { useState } from 'react';
import '../../styles/design-system.css';

const tutorialsData = [
  {
    id: 1,
    category: 'engineering',
    title: 'FastAPI Production Architecture',
    desc: 'Build scalable REST APIs, structure routers, implement security dependencies, and use SQLAlchemy ORM.',
    duration: '2.5 hrs',
    difficulty: 'Intermediate',
    progress: 40,
    modules: [
      { title: '1. Router Structures & Prefix setup', content: 'Organize routes under separate files inside routers/ directory and use APIRouter prefixes.' },
      { title: '2. Dependency Injection & get_db', content: 'Use FastAPI Depends() to inject Database sessions and custom user auth verify steps.' },
      { title: '3. Production Deployment with Docker', content: 'Containerize FastAPI app, setup uvicorn, and map local ports.' }
    ]
  },
  {
    id: 2,
    category: 'engineering',
    title: 'Advanced React 18 & Vite',
    desc: 'Master state management, Vite build optimization, Axios interceptors, and lazy loading strategies.',
    duration: '3 hrs',
    difficulty: 'Intermediate',
    progress: 75,
    modules: [
      { title: '1. Vite Configurations & Dev Proxy', content: 'Setup local dev server proxy inside vite.config.js to bypass CORS issues.' },
      { title: '2. Custom Hooks & Global Contexts', useState: 'Implement global contexts (e.g. AuthContext) and reuse fetch logic.' }
    ]
  },
  {
    id: 3,
    category: 'design',
    title: 'System Design: Scaling to Millions',
    desc: 'Learn load balancing, database sharding, caching strategies, and CDN networks for high scalability.',
    duration: '4 hrs',
    difficulty: 'Advanced',
    progress: 10,
    modules: [
      { title: '1. Horizontal vs Vertical Scaling', content: 'Add more machines (horizontal) vs upgrading server resources (vertical).' },
      { title: '2. Redis Caching strategies', content: 'Implement read-through and write-through cache patterns to reduce database loads.' }
    ]
  },
  {
    id: 4,
    category: 'behavioral',
    title: 'Behavioral Interviews: STAR Method',
    desc: 'Structure your answers using Situation, Task, Action, and Result to crack leadership and HR questions.',
    duration: '1.5 hrs',
    difficulty: 'Beginner',
    progress: 90,
    modules: [
      { title: '1. The STAR framework', content: 'Structure situations clearly, highlight actions you personally took, and supply metrics.' }
    ]
  }
];

const TutorialHub = () => {
  const [tutorials, setTutorials] = useState(tutorialsData);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCourse, setActiveCourse] = useState(null);
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);

  const filteredTutorials = tutorials.filter(t => {
    const matchesFilter = filter === 'all' || t.category === filter;
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleModuleClick = (course, idx) => {
    setActiveCourse(course);
    setActiveModuleIdx(idx);
  };

  const handleMarkComplete = () => {
    if (!activeCourse) return;
    
    // Update progress in state
    setTutorials(prev => prev.map(t => {
      if (t.id === activeCourse.id) {
        const newProgress = Math.min(100, t.progress + Math.round(100 / t.modules.length));
        return { ...t, progress: newProgress };
      }
      return t;
    }));

    // Go to next module or close
    if (activeModuleIdx < activeCourse.modules.length - 1) {
      setActiveModuleIdx(prev => prev + 1);
    } else {
      setActiveCourse(null);
    }
  };

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Curated Tutorial Hub 📚</h1>
          <p className="welcome-text">Upgrade your tech stack with structured, self-paced learning paths</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          {['all', 'engineering', 'design', 'behavioral'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`btn-portal ${filter === cat ? 'btn-student' : ''}`}
              style={{
                background: filter === cat ? '' : 'rgba(255,255,255,0.05)',
                padding: '8px 16px',
                borderRadius: '8px',
                textTransform: 'capitalize'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Search tutorials..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="form-input"
          style={{ width: '300px' }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: activeCourse ? '1fr 380px' : '1fr', gap: '24px' }}>
        {/* Tutorials Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: activeCourse ? '1fr' : '1fr 1fr', gap: '20px' }}>
          {filteredTutorials.map((t) => (
            <div key={t.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span className="badge" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#818cf8', textTransform: 'uppercase', fontSize: '0.75rem', padding: '4px 10px' }}>
                    {t.category}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    ⏱ {t.duration} | {t.difficulty}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '8px' }}>{t.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '20px' }}>{t.desc}</p>
              </div>

              <div>
                {/* Progress Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px', color: 'var(--text-secondary)' }}>
                  <span>Course Progress</span>
                  <span>{t.progress}%</span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '99px', overflow: 'hidden', marginBottom: '16px' }}>
                  <div style={{ width: `${t.progress}%`, height: '100%', background: '#818cf8', borderRadius: '99px' }}></div>
                </div>

                <button
                  onClick={() => handleModuleClick(t, 0)}
                  className="btn-portal btn-student"
                  style={{ width: '100%', padding: '10px' }}
                >
                  ⚡ Start Learning
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Active Learning Drawer */}
        {activeCourse && (
          <div className="glass-card no-hover" style={{ height: 'fit-content' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '10px' }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Active Session</h3>
              <button onClick={() => setActiveCourse(null)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '1.2rem' }}>
                ✕
              </button>
            </div>
            
            <h4 style={{ color: '#818cf8', marginBottom: '10px' }}>{activeCourse.title}</h4>
            <div style={{ display: 'grid', gap: '8px', marginBottom: '20px' }}>
              {activeCourse.modules.map((mod, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveModuleIdx(idx)}
                  style={{
                    background: activeModuleIdx === idx ? 'rgba(99,102,241,0.1)' : 'rgba(255,255,255,0.02)',
                    border: `1px solid ${activeModuleIdx === idx ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.05)'}`,
                    padding: '10px 14px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.88rem',
                    color: activeModuleIdx === idx ? 'var(--text-primary)' : 'var(--text-secondary)'
                  }}
                >
                  {mod.title}
                </div>
              ))}
            </div>

            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '12px', marginBottom: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <h5 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Module Material:</h5>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.6' }}>
                {activeCourse.modules[activeModuleIdx]?.content}
              </p>
            </div>

            <button onClick={handleMarkComplete} className="btn-portal btn-student" style={{ width: '100%', padding: '12px' }}>
              ✓ Complete & Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TutorialHub;
