import React, { useState } from 'react';
import { Target, CheckCircle2, XCircle, Sparkles, ArrowRight, RefreshCw, AlertCircle } from 'lucide-react';
import { matchJobDescription } from '../services/api';
import { SAMPLE_JOB_DESCRIPTIONS } from '../../../server/data/sampleResumes.js';

export default function JobMatcher({ parsedResume, apiKey }) {
  const [jobDescription, setJobDescription] = useState(SAMPLE_JOB_DESCRIPTIONS.fullstack);
  const [matchResults, setMatchResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleRunMatch = async (e) => {
    if (e) e.preventDefault();
    if (!jobDescription.trim()) {
      setError('Please paste a job description to compare.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await matchJobDescription(parsedResume, jobDescription, apiKey);
      setMatchResults(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1180px', margin: '2rem auto', padding: '0 1rem' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <span className="badge badge-indigo" style={{ marginBottom: '0.5rem' }}>
          <Target size={14} /> AI Job Matcher & Gap Analysis
        </span>
        <h2 style={{ fontSize: '2.2rem', fontWeight: 800 }}>
          Compare Resume with <span className="gradient-text-cyan">Target Job Description</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '600px', margin: '0.5rem auto 0' }}>
          Identify missing keywords, required qualifications gap, and generate custom tailored bullet points.
        </p>
      </div>

      {/* Input Area */}
      <div className="glass-card" style={{ padding: '2rem', marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <label style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)' }}>
            Paste Target Job Description (JD)
          </label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button 
              className="btn-secondary" 
              style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
              onClick={() => setJobDescription(SAMPLE_JOB_DESCRIPTIONS.fullstack)}
            >
              Load Fullstack JD
            </button>
            <button 
              className="btn-secondary" 
              style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
              onClick={() => setJobDescription(SAMPLE_JOB_DESCRIPTIONS.datascientist)}
            >
              Load AI/ML JD
            </button>
          </div>
        </div>

        {error && (
          <div style={{ background: 'rgba(244, 63, 94, 0.12)', border: '1px solid rgba(244, 63, 94, 0.3)', padding: '1rem', borderRadius: '14px', color: '#fda4af', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <textarea
          rows={8}
          placeholder="Paste requirements, responsibilities, and skill stack from LinkedIn, Indeed, or company careers page..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          style={{
            width: '100%',
            padding: '1.2rem',
            borderRadius: '16px',
            border: '1px solid var(--border-color)',
            background: 'rgba(0, 0, 0, 0.3)',
            color: 'var(--text-main)',
            fontSize: '0.95rem',
            outline: 'none',
            resize: 'vertical',
            marginBottom: '1.5rem'
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button className="btn-primary" onClick={handleRunMatch} disabled={loading}>
            {loading ? 'Analyzing Match & Skill Gaps...' : 'Calculate Job Match Score'} <Sparkles size={16} />
          </button>
        </div>
      </div>

      {/* Match Results Display */}
      {matchResults && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Top Score Banner */}
          <div className="glass-card" style={{ padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', background: 'linear-gradient(135deg, rgba(18,26,44,0.8) 0%, rgba(6,182,212,0.12) 100%)' }}>
            <div>
              <span className="badge badge-emerald" style={{ marginBottom: '0.5rem' }}>
                Match Calculation Complete
              </span>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 800 }}>
                Target Match Alignment: <span style={{ color: matchResults.matchScore > 75 ? '#10b981' : '#f59e0b' }}>{matchResults.matchScore}%</span>
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '650px', marginTop: '0.3rem' }}>
                {matchResults.strengthSummary}
              </p>
            </div>

            <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(0,0,0,0.4)', border: `4px solid ${matchResults.matchScore > 75 ? '#10b981' : '#f59e0b'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 800, boxShadow: 'var(--shadow-glow)' }}>
              {matchResults.matchScore}%
            </div>
          </div>

          {/* Skill Gap Matrix Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            
            {/* Matched Skills */}
            <div className="glass-card" style={{ padding: '1.75rem', borderLeft: '4px solid var(--accent-emerald)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6ee7b7', marginBottom: '1rem' }}>
                <CheckCircle2 size={20} />
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Matched Skills ({matchResults.matchedSkills?.length || 0})</h4>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {matchResults.matchedSkills && matchResults.matchedSkills.map((sk, idx) => (
                  <span key={idx} className="badge badge-emerald" style={{ fontSize: '0.85rem' }}>
                    ✓ {sk}
                  </span>
                ))}
              </div>
            </div>

            {/* Missing Skills */}
            <div className="glass-card" style={{ padding: '1.75rem', borderLeft: '4px solid var(--accent-rose)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fda4af', marginBottom: '1rem' }}>
                <XCircle size={20} />
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Missing JD Keywords ({matchResults.missingSkills?.length || 0})</h4>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {matchResults.missingSkills && matchResults.missingSkills.length > 0 ? (
                  matchResults.missingSkills.map((sk, idx) => (
                    <span key={idx} className="badge badge-rose" style={{ fontSize: '0.85rem' }}>
                      + Add {sk}
                    </span>
                  ))
                ) : (
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>All major JD tech terms are present in resume!</span>
                )}
              </div>
            </div>

          </div>

          {/* Tailored Bullet Point Suggestions */}
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={20} color="#818cf8" /> AI-Generated Tailored Bullet Suggestions for this Job
            </h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Insert these custom bullets into your experience section to dramatically boost keyword matching for this specific posting:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {matchResults.tailoredBulletSuggestions && matchResults.tailoredBulletSuggestions.map((bullet, i) => (
                <div key={i} style={{ background: 'rgba(99, 102, 241, 0.08)', border: '1px solid rgba(99, 102, 241, 0.2)', padding: '1.2rem', borderRadius: '14px', fontSize: '0.95rem', color: '#e0e7ff', lineHeight: 1.6 }}>
                  • {bullet}
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
