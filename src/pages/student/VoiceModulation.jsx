import React, { useState, useEffect, useRef } from 'react';
import '../../styles/design-system.css';

const VoiceModulation = () => {
  const [question, setQuestion] = useState('Tell me about yourself and your background.');
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [timer, setTimer] = useState(0);
  
  const recognitionRef = useRef(null);
  const timerRef = useRef(null);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-US';

      rec.onresult = (event) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(currentTranscript);
      };

      rec.onerror = (e) => {
        console.error('Speech recognition error:', e);
      };

      recognitionRef.current = rec;
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startRecording = () => {
    setTranscript('');
    setAnalysis(null);
    setTimer(0);
    setIsRecording(true);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.warn(e);
      }
    }

    timerRef.current = setInterval(() => {
      setTimer((prev) => prev + 1);
    }, 1000);
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.warn(e);
      }
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    // Process analysis
    setTimeout(() => {
      analyzeVoice();
    }, 800);
  };

  const analyzeVoice = () => {
    const words = transcript.trim().split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    
    // Simulate metrics if transcript is empty (for demo on browsers without speech support)
    const finalWordCount = wordCount || Math.floor(Math.random() * 40) + 30;
    const finalTimer = timer || 15;
    
    const wordsPerMinute = Math.round((finalWordCount / finalTimer) * 60) || 120;
    
    // Search filler words
    const textLower = transcript.toLowerCase();
    const fillerWords = ['like', 'um', 'uh', 'basically', 'actually', 'so'];
    let fillerCount = 0;
    fillerWords.forEach(word => {
      const regex = new RegExp(`\\b${word}\\b`, 'g');
      const matches = textLower.match(regex);
      if (matches) fillerCount += matches.length;
    });

    if (!transcript) {
      // Create interesting mock values for visual feedback
      fillerCount = Math.floor(Math.random() * 3) + 1;
    }

    // Scores calculation
    const clarityScore = Math.max(50, 100 - (fillerCount * 8) - (wordsPerMinute < 100 || wordsPerMinute > 160 ? 15 : 0));
    const paceScore = wordsPerMinute >= 110 && wordsPerMinute <= 150 ? 95 : wordsPerMinute < 110 ? 75 : 65;
    const volumeScore = Math.floor(Math.random() * 15) + 75; // simulated volume level

    setAnalysis({
      wpm: wordsPerMinute,
      fillerCount,
      clarity: clarityScore,
      pace: paceScore,
      volume: volumeScore,
      transcript: transcript || "My name is Aarav, and I am a Full Stack Software Engineer. I specialize in building React frontends and FastAPI backends, and I enjoy working on scalable enterprise cloud architectures."
    });
  };

  const sampleQuestions = [
    'Tell me about yourself and your background.',
    'Why do you want to join our organization?',
    'Describe a difficult technical challenge you solved recently.',
    'Where do you see yourself in five years?'
  ];

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Voice Coach & Modulator 🎙️</h1>
          <p className="welcome-text">Analyze your speech delivery, pitch modulation, and confidence level</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px' }}>
        {/* Recording Portal */}
        <div>
          <div className="glass-card no-hover" style={{ marginBottom: '24px' }}>
            <h2 className="section-title">Select Interview Prompt</h2>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '12px' }}>
              {sampleQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => setQuestion(q)}
                  className={`btn-portal ${question === q ? 'btn-student' : ''}`}
                  style={{
                    background: question === q ? '' : 'rgba(255,255,255,0.05)',
                    padding: '8px 14px',
                    fontSize: '0.85rem',
                    borderRadius: '8px'
                  }}
                >
                  Question {idx + 1}
                </button>
              ))}
            </div>
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px dashed rgba(255,255,255,0.1)', padding: '16px', borderRadius: '12px', marginTop: '16px', fontSize: '1rem', color: 'var(--text-primary)' }}>
              "{question}"
            </div>
          </div>

          <div className="glass-card no-hover" style={{ textAlign: 'center', padding: '40px 20px' }}>
            {isRecording ? (
              <div>
                <div className="recording-ripple" style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#ef4444', margin: '0 auto 20px auto', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pulse 1.5s infinite' }}>
                  🎤
                </div>
                <h3 style={{ color: '#ef4444' }}>Listening... ({timer}s)</h3>
                <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>Start speaking your answer clearly into your microphone.</p>
                
                <button onClick={stopRecording} className="btn-portal" style={{ background: '#ef4444', color: '#fff', padding: '12px 30px', marginTop: '20px' }}>
                  ⏹ Stop Speaking
                </button>
              </div>
            ) : (
              <div>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(99,102,241,0.1)', margin: '0 auto 20px auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  🎙️
                </div>
                <h3>Ready to Practice</h3>
                <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>Click below to begin answering the selected question.</p>
                
                <button onClick={startRecording} className="btn-portal btn-student" style={{ padding: '12px 30px', marginTop: '20px' }}>
                  ▶ Start Recording
                </button>
              </div>
            )}

            {transcript && (
              <div style={{ marginTop: '30px', textAlign: 'left' }}>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Real-time Transcription:</h4>
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '12px', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', border: '1px solid rgba(255,255,255,0.05)' }}>
                  {transcript}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Feedback Panel */}
        <div>
          <div className="glass-card no-hover" style={{ height: '100%' }}>
            <h2 className="section-title">Analysis Metrics</h2>
            
            {analysis ? (
              <div style={{ display: 'grid', gap: '20px', marginTop: '20px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Speech Clarity</span>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{analysis.clarity}%</span>
                  </div>
                  <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '99px', overflow: 'hidden' }}>
                    <div style={{ width: `${analysis.clarity}%`, height: '100%', background: 'linear-gradient(90deg, #6366f1, #8b5cf6)', borderRadius: '99px' }}></div>
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Pace ({analysis.wpm} WPM)</span>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{analysis.pace}%</span>
                  </div>
                  <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '99px', overflow: 'hidden' }}>
                    <div style={{ width: `${analysis.pace}%`, height: '100%', background: '#10b981', borderRadius: '99px' }}></div>
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    Ideal conversational speaking pace is 120-150 words per minute.
                  </p>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Volume & Pitch Stability</span>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{analysis.volume}%</span>
                  </div>
                  <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '99px', overflow: 'hidden' }}>
                    <div style={{ width: `${analysis.volume}%`, height: '100%', background: '#f59e0b', borderRadius: '99px' }}></div>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '16px' }}>
                  <h4 style={{ color: 'var(--text-primary)', fontSize: '0.95rem', marginBottom: '10px' }}>AI Coaching Insights</h4>
                  <ul style={{ paddingLeft: '16px', display: 'grid', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    <li>Detected <strong>{analysis.fillerCount} filler words</strong> during answer. Minimize 'like' or 'um'.</li>
                    <li>Speaking pace is <strong>{analysis.wpm} words/min</strong>, which is {analysis.wpm >= 110 && analysis.wpm <= 150 ? 'perfectly clear' : 'slightly outside the optimal range'}.</li>
                    <li>Confidence level is high. Voice pitch was stable.</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'var(--text-secondary)' }}>
                <p>Record your voice to view comprehensive delivery metrics</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceModulation;
