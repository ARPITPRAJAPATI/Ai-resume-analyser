import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import FileUpload from './components/FileUpload';
import ATSAnalysis from './components/ATSAnalysis';
import JobMatcher from './components/JobMatcher';
import TextSummarizer from './components/TextSummarizer';
import AIChatbot from './components/AIChatbot';
import APIModal from './components/APIModal';
import { fetchSampleData } from './services/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('upload'); // 'upload' | 'ats' | 'matcher' | 'summarizer' | 'chat'
  const [parsedResume, setParsedResume] = useState(null);
  const [currentResumeName, setCurrentResumeName] = useState(null);
  const [sampleData, setSampleData] = useState(null);
  const [apiKey, setApiKey] = useState(localStorage.getItem('ai_resume_api_key') || '');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    // Fetch preloaded samples for demo mode
    fetchSampleData()
      .then((res) => setSampleData(res))
      .catch((err) => console.log('Sample data fetch fallback:', err));
  }, []);

  const handleParsedSuccess = (data, fileName) => {
    setParsedResume(data);
    setCurrentResumeName(fileName || data.name || 'Parsed Resume');
    setActiveTab('ats'); // Automatically transition to ATS audit tab on successful parse!
  };

  const handleLoadSample = (sampleKey) => {
    if (sampleData && sampleData.resumes && sampleData.resumes[sampleKey]) {
      const sample = sampleData.resumes[sampleKey];
      setParsedResume(sample);
      setCurrentResumeName(`${sample.name} (${sample.title})`);
      setActiveTab('ats');
    }
  };

  const handleResetResume = () => {
    setParsedResume(null);
    setCurrentResumeName(null);
    setActiveTab('upload');
  };

  const handleSaveApiKey = (newKey) => {
    setApiKey(newKey);
    localStorage.setItem('ai_resume_api_key', newKey);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        apiKey={apiKey}
        onOpenSettings={() => setIsSettingsOpen(true)}
        currentResumeName={currentResumeName}
        onResetResume={handleResetResume}
      />

      {/* Main Content View Switcher */}
      <main style={{ flex: 1, paddingBottom: '4rem' }}>
        {activeTab === 'upload' && (
          <FileUpload
            onParsedSuccess={handleParsedSuccess}
            sampleData={sampleData}
            onLoadSample={handleLoadSample}
          />
        )}

        {activeTab === 'ats' && (
          parsedResume ? (
            <ATSAnalysis
              parsedResume={parsedResume}
              apiKey={apiKey}
              onNavigateTab={setActiveTab}
            />
          ) : (
            <div style={{ textAlign: 'center', margin: '5rem auto' }}>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>No active resume uploaded yet.</p>
              <button className="btn-primary" onClick={() => setActiveTab('upload')}>Upload or Select Sample Resume</button>
            </div>
          )
        )}

        {activeTab === 'matcher' && (
          parsedResume ? (
            <JobMatcher
              parsedResume={parsedResume}
              apiKey={apiKey}
            />
          ) : (
            <div style={{ textAlign: 'center', margin: '5rem auto' }}>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Please upload a resume first to run job description matching.</p>
              <button className="btn-primary" onClick={() => setActiveTab('upload')}>Upload or Select Sample Resume</button>
            </div>
          )
        )}

        {activeTab === 'summarizer' && (
          parsedResume ? (
            <TextSummarizer
              parsedResume={parsedResume}
              apiKey={apiKey}
            />
          ) : (
            <div style={{ textAlign: 'center', margin: '5rem auto' }}>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Please upload a resume first to use the AI Text Optimizer.</p>
              <button className="btn-primary" onClick={() => setActiveTab('upload')}>Upload or Select Sample Resume</button>
            </div>
          )
        )}

        {activeTab === 'chat' && (
          <AIChatbot
            parsedResume={parsedResume || { name: 'Guest Candidate', skills: ['Software Development'] }}
            apiKey={apiKey}
          />
        )}
      </main>

      {/* Settings Modal */}
      <APIModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        apiKey={apiKey}
        onSaveKey={handleSaveApiKey}
      />

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '1.5rem 0', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-dim)' }}>
        AI-Powered Resume Analyser & Career Assistant • Built with React, Node.js & Gemini/OpenAI Integrations
      </footer>

    </div>
  );
}
