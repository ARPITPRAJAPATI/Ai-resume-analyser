import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import FileUpload from './components/FileUpload';
import ATSAnalysis from './components/ATSAnalysis';
import JobMatcher from './components/JobMatcher';
import TextSummarizer from './components/TextSummarizer';
import AIChatbot from './components/AIChatbot';
import APIModal from './components/APIModal';
import { fetchSampleData } from './services/api';

function EmptyResumeState({ message, onUploadClick }) {
  return (
    <div className="empty-state">
      <p className="empty-state-text">{message}</p>
      <button className="btn-primary" onClick={onUploadClick}>
        Upload or Select Sample Resume
      </button>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('upload');
  const [parsedResume, setParsedResume] = useState(null);
  const [currentResumeName, setCurrentResumeName] = useState(null);
  const [sampleData, setSampleData] = useState(null);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('ai_resume_api_key') || '');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    fetchSampleData()
      .then((res) => setSampleData(res))
      .catch((err) => console.log('Sample data fetch fallback:', err));
  }, []);

  const handleParsedSuccess = (data, fileName) => {
    setParsedResume(data);
    setCurrentResumeName(fileName || data.name || 'Parsed Resume');
    setActiveTab('ats');
  };

  const handleLoadSample = (sampleKey) => {
    if (sampleData?.resumes?.[sampleKey]) {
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
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        apiKey={apiKey}
        onOpenSettings={() => setIsSettingsOpen(true)}
        currentResumeName={currentResumeName}
        onResetResume={handleResetResume}
      />

      <main className="app-main">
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
            <EmptyResumeState
              message="No active resume uploaded yet."
              onUploadClick={() => setActiveTab('upload')}
            />
          )
        )}

        {activeTab === 'matcher' && (
          parsedResume ? (
            <JobMatcher
              parsedResume={parsedResume}
              apiKey={apiKey}
            />
          ) : (
            <EmptyResumeState
              message="Please upload a resume first to run job description matching."
              onUploadClick={() => setActiveTab('upload')}
            />
          )
        )}

        {activeTab === 'summarizer' && (
          parsedResume ? (
            <TextSummarizer
              parsedResume={parsedResume}
              apiKey={apiKey}
            />
          ) : (
            <EmptyResumeState
              message="Please upload a resume first to use the text optimizer."
              onUploadClick={() => setActiveTab('upload')}
            />
          )
        )}

        {activeTab === 'chat' && (
          <AIChatbot
            parsedResume={parsedResume || { name: 'Guest Candidate', skills: ['Software Development'] }}
            apiKey={apiKey}
          />
        )}
      </main>

      <APIModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        apiKey={apiKey}
        onSaveKey={handleSaveApiKey}
      />

      <footer className="app-footer">
        AI Resume Analyser & Career Assistant
      </footer>
    </div>
  );
}

