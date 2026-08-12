import React from 'react';
import { Sparkles, Key, FileText, Bot, Target, Settings, CheckCircle2, Zap } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, apiKey, onOpenSettings, currentResumeName, onResetResume }) {
  return (
    <header style={{ borderBottom: '1px solid var(--border-color)', backdropFilter: 'blur(20px)', sticky: 'top', top: 0, zIndex: 100 }} className="glass-card">
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer' }} onClick={() => setActiveTab('upload')}>
          <div style={{
            background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)'
          }}>
            <Sparkles size={24} color="#ffffff" />
          </div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: '800', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>Career<span className="gradient-text">AI</span></span>
              <span className="badge badge-indigo" style={{ fontSize: '0.7rem' }}>PRO</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>AI Resume Analyser & Assistant</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav style={{ display: 'flex', gap: '0.35rem', background: 'rgba(0,0,0,0.3)', padding: '0.35rem', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
          <button className={`nav-tab ${activeTab === 'upload' ? 'active' : ''}`} onClick={() => setActiveTab('upload')}>
            <FileText size={16} /> Resume Upload
          </button>
          <button className={`nav-tab ${activeTab === 'ats' ? 'active' : ''}`} onClick={() => setActiveTab('ats')}>
            <Zap size={16} /> ATS Analysis
          </button>
          <button className={`nav-tab ${activeTab === 'matcher' ? 'active' : ''}`} onClick={() => setActiveTab('matcher')}>
            <Target size={16} /> Job Matcher
          </button>
          <button className={`nav-tab ${activeTab === 'summarizer' ? 'active' : ''}`} onClick={() => setActiveTab('summarizer')}>
            <Sparkles size={16} /> AI Rewriter
          </button>
          <button className={`nav-tab ${activeTab === 'chat' ? 'active' : ''}`} onClick={() => setActiveTab('chat')}>
            <Bot size={16} /> AI Coach
          </button>
        </nav>

        {/* Right Action Items */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {currentResumeName && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(99,102,241,0.1)', padding: '0.4rem 0.8rem', borderRadius: '20px', border: '1px solid rgba(99,102,241,0.2)' }}>
              <CheckCircle2 size={14} color="#818cf8" />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#a5b4fc' }}>{currentResumeName}</span>
              <button 
                onClick={onResetResume} 
                style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', fontSize: '0.75rem', paddingLeft: '0.3rem' }}
                title="Change Resume"
              >
                ✕
              </button>
            </div>
          )}

          <button 
            onClick={onOpenSettings}
            className="btn-secondary"
            style={{ padding: '0.5rem 0.9rem', fontSize: '0.85rem' }}
          >
            <Key size={16} color={apiKey ? '#10b981' : 'var(--text-muted)'} />
            <span>{apiKey ? 'API Active' : 'API Settings'}</span>
          </button>
        </div>

      </div>
    </header>
  );
}
