import React, { useState } from 'react';
import { UploadCloud, FileText, Sparkles, CheckCircle2, ArrowRight, Zap, AlertCircle } from 'lucide-react';
import { uploadResumeFile, uploadResumeText } from '../services/api';

export default function FileUpload({ onParsedSuccess, sampleData, onLoadSample }) {
  const [activeInputMode, setActiveInputMode] = useState('upload'); // 'upload' | 'text'
  const [rawText, setRawText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFileChange = async (file) => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const res = await uploadResumeFile(file);
      onParsedSuccess(res.data, file.name);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleTextSubmit = async (e) => {
    e.preventDefault();
    if (!rawText.trim()) {
      setError('Please paste your resume text first.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await uploadResumeText(rawText);
      onParsedSuccess(res.data, 'Pasted Resume');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '2rem auto', padding: '0 1rem' }}>
      
      {/* Hero Section Banner */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div className="badge badge-indigo" style={{ marginBottom: '1rem', padding: '0.4rem 1rem' }}>
          <Sparkles size={14} /> Production-Grade AI Resume Evaluation & Job Matcher
        </div>
        <h1 style={{ fontSize: '2.8rem', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.2, marginBottom: '1rem' }}>
          Supercharge Your Resume with <br />
          <span className="gradient-text">Real-World AI & ATS Intelligence</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '680px', margin: '0 auto', lineHeight: 1.6 }}>
          Upload your CV to perform deep ATS formatting audit, skill-gap analysis against target job postings, STAR bullet rewriting, and interactive AI career coaching.
        </p>
      </div>

      {/* Input Selector Tabs */}
      <div className="glass-card" style={{ padding: '2rem', borderRadius: '24px' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <button
            onClick={() => setActiveInputMode('upload')}
            className={`btn-secondary ${activeInputMode === 'upload' ? 'btn-primary' : ''}`}
            style={{ borderRadius: '12px' }}
          >
            <UploadCloud size={18} /> Upload PDF / DOCX / TXT
          </button>
          <button
            onClick={() => setActiveInputMode('text')}
            className={`btn-secondary ${activeInputMode === 'text' ? 'btn-primary' : ''}`}
            style={{ borderRadius: '12px' }}
          >
            <FileText size={18} /> Paste Resume Text
          </button>
        </div>

        {error && (
          <div style={{ background: 'rgba(244, 63, 94, 0.12)', border: '1px solid rgba(244, 63, 94, 0.3)', padding: '1rem', borderRadius: '14px', color: '#fda4af', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {/* Upload Mode */}
        {activeInputMode === 'upload' && (
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                handleFileChange(e.dataTransfer.files[0]);
              }
            }}
            style={{
              border: `2px dashed ${dragOver ? 'var(--primary-light)' : 'var(--border-color)'}`,
              borderRadius: '20px',
              padding: '4rem 2rem',
              textAlign: 'center',
              background: dragOver ? 'rgba(99, 102, 241, 0.08)' : 'rgba(0, 0, 0, 0.2)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onClick={() => document.getElementById('file-input').click()}
          >
            <input
              id="file-input"
              type="file"
              accept=".pdf,.docx,.doc,.txt"
              style={{ display: 'none' }}
              onChange={(e) => e.target.files && handleFileChange(e.target.files[0])}
            />

            <div style={{
              width: '70px',
              height: '70px',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem',
              color: '#818cf8',
              boxShadow: 'var(--shadow-glow)'
            }}>
              <UploadCloud size={36} />
            </div>

            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              {loading ? 'Extracting & Parsing Resume Content...' : 'Drag & Drop your Resume here'}
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Supports PDF, Word (.docx), or TXT formats (Max size 10MB)
            </p>

            <button className="btn-primary" disabled={loading} style={{ margin: '0 auto' }}>
              {loading ? 'Processing File...' : 'Browse Computer'}
            </button>
          </div>
        )}

        {/* Text Mode */}
        {activeInputMode === 'text' && (
          <form onSubmit={handleTextSubmit}>
            <textarea
              rows={12}
              placeholder="Paste your complete resume text here (Contact info, Summary, Work Experience, Skills, Education)..."
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              style={{
                width: '100%',
                padding: '1.2rem',
                borderRadius: '16px',
                border: '1px solid var(--border-color)',
                background: 'rgba(0, 0, 0, 0.3)',
                color: 'var(--text-main)',
                fontSize: '0.95rem',
                fontFamily: 'var(--font-sans)',
                outline: 'none',
                resize: 'vertical',
                marginBottom: '1.5rem'
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Analyzing Text...' : 'Analyze Resume Text'} <ArrowRight size={16} />
              </button>
            </div>
          </form>
        )}

      </div>

      {/* Demo Quick-Load Profiles Section */}
      <div style={{ marginTop: '3rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <Zap size={18} color="#f59e0b" />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
            Instant Demo Mode — Try Pre-loaded Profiles in 1 Click
          </h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          
          {/* Card 1: Fullstack Engineer */}
          <div 
            className="glass-card glass-card-interactive" 
            style={{ padding: '1.5rem', cursor: 'pointer' }}
            onClick={() => onLoadSample('fullstack')}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <span className="badge badge-indigo" style={{ marginBottom: '0.5rem' }}>Fullstack Engineering</span>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Alex Mercer</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>6+ Yrs Exp • React, Node.js, AWS, Python</p>
              </div>
              <ArrowRight size={20} color="#818cf8" />
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '1rem' }}>
              Senior Full Stack resume optimized for cloud microservices, performance tuning, and LLM API integrations.
            </p>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', fontSize: '0.75rem' }}>React.js</span>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', fontSize: '0.75rem' }}>Node.js</span>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', fontSize: '0.75rem' }}>PostgreSQL</span>
            </div>
          </div>

          {/* Card 2: Data Scientist */}
          <div 
            className="glass-card glass-card-interactive" 
            style={{ padding: '1.5rem', cursor: 'pointer' }}
            onClick={() => onLoadSample('datascientist')}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <span className="badge badge-emerald" style={{ marginBottom: '0.5rem' }}>AI & Data Science</span>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Priya Sharma</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>4+ Yrs Exp • PyTorch, BERT, Transformers</p>
              </div>
              <ArrowRight size={20} color="#6ee7b7" />
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '1rem' }}>
              ML Engineer resume showcasing transformer fine-tuning, Hugging Face, vector search, and MLOps pipelines.
            </p>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', fontSize: '0.75rem' }}>PyTorch</span>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', fontSize: '0.75rem' }}>LangChain</span>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', fontSize: '0.75rem' }}>MLOps</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
