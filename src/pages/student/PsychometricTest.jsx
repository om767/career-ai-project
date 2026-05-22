import React, { useState } from 'react';
import '../../styles/design-system.css';

const questions = [
  {
    id: 1,
    question: 'When starting a new project, what is your primary focus?',
    options: [
      { text: 'Planning the database architecture and tech stack in detail.', trait: 'technical' },
      { text: 'Understanding the user experience and market demand.', trait: 'visionary' },
      { text: 'Setting up timelines and dividing tasks among team members.', trait: 'leadership' },
      { text: 'Conducting rapid brainstorming sessions for creative ideas.', trait: 'innovation' }
    ]
  },
  {
    id: 2,
    question: 'How do you handle disagreements on technical implementations in a team?',
    options: [
      { text: 'Presenting data-driven performance comparisons of the options.', trait: 'technical' },
      { text: 'Listening to all sides and finding a compromise to keep progress steady.', trait: 'leadership' },
      { text: 'Suggesting a completely novel, third alternative that combines ideas.', trait: 'innovation' },
      { text: 'Seeking input from target users or external mentors.', trait: 'visionary' }
    ]
  },
  {
    id: 3,
    question: 'What type of tasks do you enjoy the most?',
    options: [
      { text: 'Debugging a complex race condition or performance bottleneck.', trait: 'technical' },
      { text: 'Pitching a new product feature idea to stakeholders.', trait: 'visionary' },
      { text: 'Organizing daily standups and coordinating deliverables.', trait: 'leadership' },
      { text: 'Experimenting with a brand new framework or language.', trait: 'innovation' }
    ]
  },
  {
    id: 4,
    question: 'Which of the following describes your ideal workplace dynamic?',
    options: [
      { text: 'Quiet, uninterrupted time for core focused engineering work.', trait: 'technical' },
      { text: 'Collaborative product design workshops with visual whiteboards.', trait: 'visionary' },
      { text: 'Fast-paced agile environment with clear goals and metrics.', trait: 'leadership' },
      { text: 'A lab-like setup where failing fast is highly encouraged.', trait: 'innovation' }
    ]
  },
  {
    id: 5,
    question: 'How do you define project success?',
    options: [
      { text: 'Writing clean, test-covered code with 99.9% uptime.', trait: 'technical' },
      { text: 'Seeing high user adoption and positive review sentiments.', trait: 'visionary' },
      { text: 'Finishing ahead of schedule and within initial resource allocations.', trait: 'leadership' },
      { text: 'Filing patent ideas or creating reusable library components.', trait: 'innovation' }
    ]
  }
];

const PsychometricTest = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);

  const handleSelectOption = (trait) => {
    setAnswers(prev => ({ ...prev, [currentIdx]: trait }));
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    // Count traits
    const counts = { technical: 0, visionary: 0, leadership: 0, innovation: 0 };
    Object.values(answers).forEach(trait => {
      if (counts[trait] !== undefined) counts[trait] += 1;
    });

    // Determine archetype
    let archetype = 'The Balanced Strategist';
    let desc = 'You show balanced traits across leadership, innovation, and technical skills.';
    
    const maxVal = Math.max(...Object.values(counts));
    const dominant = Object.keys(counts).find(k => counts[k] === maxVal);

    if (dominant === 'technical') {
      archetype = 'The Tech Architect 💻';
      desc = 'You thrive in solving complex technical problems, optimization, and creating robust architectures.';
    } else if (dominant === 'visionary') {
      archetype = 'The Product Visionary 🎨';
      desc = 'You prioritize product-market fit, beautiful user journeys, and building things people love.';
    } else if (dominant === 'leadership') {
      archetype = 'The Project Commander 🚀';
      desc = 'You are natural at organizing workflows, removing roadblocks, and driving team success.';
    } else if (dominant === 'innovation') {
      archetype = 'The Creative Catalyst 💡';
      desc = 'You love experimenting with cutting-edge tech, thinking outside the box, and brainstorming novel ideas.';
    }

    setResults({
      archetype,
      desc,
      scores: {
        technical: Math.round((counts.technical / questions.length) * 100),
        visionary: Math.round((counts.visionary / questions.length) * 100),
        leadership: Math.round((counts.leadership / questions.length) * 100),
        innovation: Math.round((counts.innovation / questions.length) * 100)
      }
    });
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setAnswers({});
    setResults(null);
  };

  const currentQuestion = questions[currentIdx];
  const isQuestionAnswered = answers[currentIdx] !== undefined;
  const isAllAnswered = Object.keys(answers).length === questions.length;

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Cognitive & Psychometric Assessment 🧠</h1>
          <p className="welcome-text">Discover your career archetype and workplace behavioral traits</p>
        </div>
      </div>

      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        {!results ? (
          <div className="glass-card no-hover" style={{ padding: '30px' }}>
            {/* Progress */}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              <span>Question {currentIdx + 1} of {questions.length}</span>
              <span>{Math.round(((currentIdx + 1) / questions.length) * 100)}% Complete</span>
            </div>
            <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '99px', overflow: 'hidden', marginBottom: '24px' }}>
              <div style={{ width: `${((currentIdx + 1) / questions.length) * 100}%`, height: '100%', background: '#818cf8', borderRadius: '99px' }}></div>
            </div>

            {/* Question Text */}
            <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '20px', lineHeight: '1.5' }}>
              {currentQuestion.question}
            </h3>

            {/* Options List */}
            <div style={{ display: 'grid', gap: '12px', marginBottom: '30px' }}>
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = answers[currentIdx] === opt.trait;
                return (
                  <div
                    key={idx}
                    onClick={() => handleSelectOption(opt.trait)}
                    style={{
                      background: isSelected ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255,255,255,0.02)',
                      border: `1px solid ${isSelected ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.06)'}`,
                      padding: '16px',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      transition: 'all 0.2s ease-grow'
                    }}
                  >
                    <div style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      border: `2px solid ${isSelected ? '#818cf8' : 'rgba(255,255,255,0.2)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: isSelected ? '#818cf8' : 'transparent'
                    }}>
                      {isSelected && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fff' }}></div>}
                    </div>
                    <span style={{ fontSize: '0.95rem', color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                      {opt.text}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button
                disabled={currentIdx === 0}
                onClick={handlePrev}
                className="btn-portal"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  padding: '10px 20px',
                  borderRadius: '8px',
                  opacity: currentIdx === 0 ? 0.4 : 1,
                  cursor: currentIdx === 0 ? 'not-allowed' : 'pointer'
                }}
              >
                ← Back
              </button>

              {currentIdx < questions.length - 1 ? (
                <button
                  disabled={!isQuestionAnswered}
                  onClick={handleNext}
                  className="btn-portal btn-student"
                  style={{
                    padding: '10px 20px',
                    borderRadius: '8px',
                    opacity: !isQuestionAnswered ? 0.5 : 1,
                    cursor: !isQuestionAnswered ? 'not-allowed' : 'pointer'
                  }}
                >
                  Next →
                </button>
              ) : (
                <button
                  disabled={!isAllAnswered}
                  onClick={handleSubmit}
                  className="btn-portal btn-student"
                  style={{
                    padding: '10px 24px',
                    borderRadius: '8px',
                    opacity: !isAllAnswered ? 0.5 : 1,
                    cursor: !isAllAnswered ? 'not-allowed' : 'pointer'
                  }}
                >
                  🎯 Submit Answers
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="glass-card no-hover" style={{ padding: '40px 30px', textAlign: 'center' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', margin: '0 auto 20px auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>
              🌟
            </div>
            <h2 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', marginBottom: '8px' }}>{results.archetype}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '30px', maxWidth: '500px', margin: '0 auto 30px auto' }}>
              {results.desc}
            </p>

            {/* Scores breakdown */}
            <div style={{ textAlign: 'left', display: 'grid', gap: '16px', maxWidth: '450px', margin: '0 auto 30px auto', background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '10px' }}>Trait Analysis:</h3>
              
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '4px', color: 'var(--text-secondary)' }}>
                  <span>Technical Aptitude</span>
                  <span>{results.scores.technical}%</span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '99px', overflow: 'hidden' }}>
                  <div style={{ width: `${results.scores.technical}%`, height: '100%', background: '#6366f1', borderRadius: '99px' }}></div>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '4px', color: 'var(--text-secondary)' }}>
                  <span>Product Vision</span>
                  <span>{results.scores.visionary}%</span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '99px', overflow: 'hidden' }}>
                  <div style={{ width: `${results.scores.visionary}%`, height: '100%', background: '#10b981', borderRadius: '99px' }}></div>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '4px', color: 'var(--text-secondary)' }}>
                  <span>Leadership Coordination</span>
                  <span>{results.scores.leadership}%</span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '99px', overflow: 'hidden' }}>
                  <div style={{ width: `${results.scores.leadership}%`, height: '100%', background: '#f59e0b', borderRadius: '99px' }}></div>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '4px', color: 'var(--text-secondary)' }}>
                  <span>Creative Innovation</span>
                  <span>{results.scores.innovation}%</span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '99px', overflow: 'hidden' }}>
                  <div style={{ width: `${results.scores.innovation}%`, height: '100%', background: '#ec4899', borderRadius: '99px' }}></div>
                </div>
              </div>
            </div>

            <button onClick={handleReset} className="btn-portal btn-student" style={{ padding: '12px 30px', fontSize: '1rem' }}>
              🔄 Retake Test
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PsychometricTest;
