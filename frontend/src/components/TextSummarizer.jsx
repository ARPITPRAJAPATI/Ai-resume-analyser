import React, { useState } from 'react';
import { Sparkles, Copy, Check, ArrowRight, Zap, RefreshCw, Wand2 } from 'lucide-react';
import { summarizeAndRewrite } from '../services/api';

export default function TextSummarizer({ parsedResume, apiKey }) {
  const [activeTab, setActiveTab] = useState('summary'); // 'summary' | 'bullet'
  const [summaries, setSummaries] = useState(null);
  const [bulletInput, setBulletInput] = useState('Worked on backend server APIs and reduced database query response times.');
  const [improvedBullet, setImprovedBullet] = useState(null);
  
  const [loading, setLoading] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const handleGenerateSummaries = async () => {
    setLoading(true);
    try {
      const res = await summarizeAndRewrite(parsedResume, 'summary', '', apiKey);
      setSummaries(res.data);
    } catch (err) {
      alert('Error generating summaries: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRewriteBullet = async (e) => {
    e.preventDefault();
    if (!bulletInput.trim()) return;
    setLoading(true);
    try {
      const res = await summarizeAndRewrite(parsedResume, 'bullet', bulletInput, apiKey);
      setImprovedBullet(res.data);
    } catch (err) {
      alert('Error rewriting bullet: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '2rem auto', padding: '0 1rem' }}>
      
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <span className="badge badge-indigo" style={{ marginBottom: '0.5rem' }}>
          <Wand2 size={14} /> AI Text Optimization Engine
        </span>
        <h2 style={{ fontSize: '2.2rem', fontWeight: 800 }}>
          Executive Summaries & <span className="gradient-text">STAR Bullet Rewriter</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '600px', margin: '0.5rem auto 0' }}>
          Transform passive bullet points into quantifiable STAR metrics and generate executive summaries.
        </p>
      </div>

      {/* Mode Switcher */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
        <button
          onClick={() => setActiveTab('summary')}
          className={`btn-secondary ${activeTab === 'summary' ? 'btn-primary' : ''}`}
          style={{ padding: '0.8rem 1.8rem', borderRadius: '16px' }}
        >
          <Sparkles size={18} /> Professional Summaries
        </button>
        <button
          onClick={() => setActiveTab('bullet')}
          className={`btn-secondary ${activeTab === 'bullet' ? 'btn-primary' : ''}`}
          style={{ padding: '0.8rem 1.8rem', borderRadius: '16px' }}
        >
          <Zap size={18} /> STAR Bullet Rewriter
        </button>
      </div>

      {/* Tab 1: Summaries */}
      {activeTab === 'summary' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              Generate High-Impact Professional Summaries
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Our AI extracts your core tech stack, leadership traits, and achievements to craft executive summaries.
            </p>
            <button className="btn-primary" onClick={handleGenerateSummaries} disabled={loading} style={{ margin: '0 auto' }}>
              {loading ? 'Generating Summaries...' : 'Generate 3 AI Summaries'} <Wand2 size={16} />
            </button>
          </div>

          {summaries && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
              
              {/* Executive Option */}
              <div className="glass-card" style={{ padding: '1.75rem', borderTop: '4px solid #6366f1' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span className="badge badge-indigo">Executive / Leader</span>
                  <button onClick={() => handleCopy(summaries.executiveSummary, 'exec')} className="btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}>
                    {copiedKey === 'exec' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  </button>
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', lineHeight: 1.6 }}>
                  "{summaries.executiveSummary}"
                </p>
              </div>

              {/* Modern Option */}
              <div className="glass-card" style={{ padding: '1.75rem', borderTop: '4px solid #06b6d4' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span className="badge badge-cyan">Modern & Dynamic</span>
                  <button onClick={() => handleCopy(summaries.modernSummary, 'modern')} className="btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}>
                    {copiedKey === 'modern' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  </button>
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', lineHeight: 1.6 }}>
                  "{summaries.modernSummary}"
                </p>
              </div>

              {/* Technical Option */}
              <div className="glass-card" style={{ padding: '1.75rem', borderTop: '4px solid #10b981' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span className="badge badge-emerald">Technical Focus</span>
                  <button onClick={() => handleCopy(summaries.technicalSummary, 'tech')} className="btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}>
                    {copiedKey === 'tech' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  </button>
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', lineHeight: 1.6 }}>
                  "{summaries.technicalSummary}"
                </p>
              </div>

            </div>
          )}

        </div>
      )}

      {/* Tab 2: STAR Bullet Rewriter */}
      {activeTab === 'bullet' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              STAR Method Bullet Enhancer
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Convert weak phrasing into action-oriented STAR (Situation, Task, Action, Result) accomplishments with metric estimations.
            </p>

            <form onSubmit={handleRewriteBullet}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                Enter your original experience bullet point:
              </label>
              <textarea
                rows={4}
                value={bulletInput}
                onChange={(e) => setBulletInput(e.target.value)}
                style={{
                  width: '100%',
                  padding: '1rem',
                  borderRadius: '14px',
                  border: '1px solid var(--border-color)',
                  background: 'rgba(0, 0, 0, 0.3)',
                  color: 'var(--text-main)',
                  fontSize: '0.95rem',
                  outline: 'none',
                  marginBottom: '1rem'
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? 'Optimizing with STAR Method...' : 'Optimize Bullet Point'} <Zap size={16} />
                </button>
              </div>
            </form>
          </div>

          {/* Improved Output Display */}
          {improvedBullet && (
            <div className="glass-card" style={{ padding: '2rem', borderLeft: '4px solid var(--accent-emerald)' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <span className="badge badge-emerald" style={{ fontSize: '0.9rem', padding: '0.4rem 1rem' }}>
                  ✓ STAR Method Optimization Complete
                </span>
                <button 
                  onClick={() => handleCopy(improvedBullet.improvedSTAR, 'star')} 
                  className="btn-secondary"
                  style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                >
                  {copiedKey === 'star' ? <Check size={16} color="#10b981" /> : <Copy size={16} />}
                  <span>{copiedKey === 'star' ? 'Copied' : 'Copy STAR Bullet'}</span>
                </button>
              </div>

              <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1.25rem', borderRadius: '14px', marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '0.3rem' }}>ORIGINAL:</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem', textDecoration: 'line-through' }}>{improvedBullet.original}</div>
              </div>

              <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '1.5rem', borderRadius: '16px', marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '0.8rem', color: '#6ee7b7', fontWeight: 700, marginBottom: '0.4rem' }}>ENHANCED STAR BULLET:</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#ffffff', lineHeight: 1.6 }}>
                  • {improvedBullet.improvedSTAR}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', fontSize: '0.85rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px' }}>
                  <strong style={{ color: 'var(--primary-light)' }}>Action Verbs Used:</strong>
                  <div style={{ color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                    {improvedBullet.actionVerbsUsed ? improvedBullet.actionVerbsUsed.join(', ') : 'Spearheaded, Engineered'}
                  </div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '129px', borderRadius: '12px' }}>
                  <strong style={{ color: '#6ee7b7' }}>Metrics Added:</strong>
                  <div style={{ color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                    {improvedBullet.metricsAdded || 'Quantifiable % / latency metric'}
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
}
