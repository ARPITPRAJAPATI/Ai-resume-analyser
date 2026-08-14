import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle2, Award, Download, ArrowRight, RefreshCw, ShieldAlert } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { analyzeATS } from '../services/api';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const DEFAULT_OVERALL_SCORE = 80;

function getScoreColor(score) {
  if (score >= 80) return '#10b981';
  if (score >= 65) return '#f59e0b';
  return '#f43f5e';
}

export default function ATSAnalysis({ parsedResume, apiKey, onNavigateTab }) {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (parsedResume) {
      runAnalysis();
    }
  }, [parsedResume]);

  const runAnalysis = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await analyzeATS(parsedResume, apiKey);
      setAnalysis(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = () => {
    const input = document.getElementById('ats-report-content');
    if (!input) return;

    html2canvas(input, { scale: 2, backgroundColor: '#0b0f19' }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save(`ATS_Report_${parsedResume.name || 'Candidate'}.pdf`);
    });
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 1rem' }}>
        <RefreshCw size={48} className="pulse-glow" color="#818cf8" style={{ animation: 'spin 2s linear infinite', margin: '0 auto 1.5rem' }} />
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Running ATS Audit...</h2>
        <p style={{ color: 'var(--text-muted)' }}>Evaluating keyword density, formatting compliance, and impact metrics</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ maxWidth: '800px', margin: '3rem auto', textAlign: 'center' }}>
        <div className="glass-card" style={{ padding: '2.5rem', borderColor: 'rgba(244, 63, 94, 0.3)' }}>
          <AlertTriangle size={48} color="#f43f5e" style={{ margin: '0 auto 1rem' }} />
          <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}>Analysis Failed</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{error}</p>
          <button onClick={runAnalysis} className="btn-primary">Retry Analysis</button>
        </div>
      </div>
    );
  }

  if (!analysis) return null;

  const chartData = [
    { name: 'Formatting', score: analysis.formattingScore, fill: '#6366f1' },
    { name: 'Keywords', score: analysis.keywordScore, fill: '#06b6d4' },
    { name: 'Impact', score: analysis.impactScore, fill: '#10b981' },
    { name: 'Length', score: analysis.lengthScore, fill: '#a855f7' }
  ];

  const safeScore = analysis.overallScore ?? DEFAULT_OVERALL_SCORE;

  return (
    <div style={{ maxWidth: '1180px', margin: '2rem auto', padding: '0 1rem' }} id="ats-report-content">
      
      {/* Top Banner & Export Action */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <span className="badge badge-indigo" style={{ marginBottom: '0.5rem' }}>
            <Award size={14} /> ATS Compliance Audit
          </span>
          <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>
            ATS Evaluation for <span className="gradient-text">{parsedResume.name || 'Candidate'}</span>
          </h2>
        </div>
        
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={runAnalysis} className="btn-secondary">
            <RefreshCw size={16} /> Re-analyze
          </button>
          <button onClick={handleExportPDF} className="btn-primary">
            <Download size={16} /> Export PDF Report
          </button>
        </div>
      </div>

      {/* Main Score Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        
        {/* Overall Score Gauge Card */}
        <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            OVERALL ATS SCORE
          </h3>

          <div style={{ position: 'relative', width: '160px', height: '160px', marginBottom: '1rem' }}>
            <svg width="160" height="160" viewBox="0 0 160 160">
              <circle cx="80" cy="80" r="65" stroke="rgba(255,255,255,0.08)" strokeWidth="12" fill="transparent" />
              <circle
                cx="80"
                cy="80"
                r="65"
                stroke={getScoreColor(safeScore)}
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={408}
                strokeDashoffset={408 - (408 * safeScore) / 100}
                strokeLinecap="round"
                transform="rotate(-90 80 80)"
                style={{ transition: 'stroke-dashoffset 1.5s ease' }}
              />
            </svg>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '3rem', fontWeight: 800, color: getScoreColor(safeScore), lineHeight: 1 }}>
                {safeScore}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '0.2rem' }}>/ 100</span>
            </div>
          </div>

          <div className="badge" style={{ background: 'rgba(255,255,255,0.05)', fontSize: '0.9rem', padding: '0.4rem 1rem' }}>
            Rating: <strong style={{ color: getScoreColor(safeScore) }}>{analysis.summaryRating || (safeScore >= 80 ? 'Excellent' : 'Good')}</strong>
          </div>
        </div>

        {/* Subscore Chart Card */}
        <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            SUBSCORE BREAKDOWN
          </h3>

          <div style={{ height: '200px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={12} domain={[0, 100]} tickLine={false} />
                <Tooltip contentStyle={{ background: '#121a2c', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }} />
                <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Critical Missing Items & Key Strengths Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        
        {/* Critical Missing Card */}
        <div className="glass-card" style={{ padding: '1.75rem', borderLeft: '4px solid var(--accent-rose)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#fda4af', marginBottom: '1rem' }}>
            <ShieldAlert size={20} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Critical Missing Elements</h3>
          </div>
          {analysis.criticalMissing && analysis.criticalMissing.length > 0 ? (
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {analysis.criticalMissing.map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                  <span style={{ color: '#f43f5e', fontWeight: 700 }}>✕</span> {item}
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No critical formatting errors detected.</p>
          )}
        </div>

        {/* Top Strengths Card */}
        <div className="glass-card" style={{ padding: '1.75rem', borderLeft: '4px solid var(--accent-emerald)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#6ee7b7', marginBottom: '1rem' }}>
            <CheckCircle2 size={20} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Top Resume Strengths</h3>
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {analysis.topStrengths && analysis.topStrengths.map((str, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                <span style={{ color: '#10b981' }}>✓</span> {str}
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Detailed Actionable Recommendations */}
      <div className="glass-card" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1.5rem' }}>
          Actionable Improvement Plan ({analysis.improvements?.length || 0})
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {analysis.improvements && analysis.improvements.map((imp, idx) => (
            <div key={idx} style={{ background: 'rgba(0,0,0,0.25)', padding: '1.25rem', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary-light)' }}>
                  {imp.category}
                </span>
                <span className={`badge ${imp.impact === 'High' ? 'badge-rose' : 'badge-amber'}`}>
                  {imp.impact} Priority
                </span>
              </div>
              <p style={{ fontSize: '0.9rem', color: '#fda4af', marginBottom: '0.5rem' }}>
                <strong>Issue:</strong> {imp.issue}
              </p>
              <p style={{ fontSize: '0.9rem', color: '#6ee7b7', lineHeight: 1.5 }}>
                <strong>Action:</strong> {imp.suggestion}
              </p>
            </div>
          ))}
        </div>

        {/* Call to action footer */}
        <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(6,182,212,0.1) 100%)', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Want to match your resume with a Job Description?</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Compare skills and extract target job keywords</p>
          </div>
          <button className="btn-primary" onClick={() => onNavigateTab('matcher')}>
            Go to Job Matcher <ArrowRight size={16} />
          </button>
        </div>

      </div>

    </div>
  );
}

