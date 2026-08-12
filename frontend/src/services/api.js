/**
 * Frontend API Service Module
 * Handles API calls to backend Express server
 */

const API_BASE_URL = '/api/resume';

export const uploadResumeFile = async (file) => {
  const formData = new FormData();
  formData.append('resume', file);

  const res = await fetch(`${API_BASE_URL}/upload-parse`, {
    method: 'POST',
    body: formData
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to parse resume file');
  }
  return await res.json();
};

export const uploadResumeText = async (text) => {
  const res = await fetch(`${API_BASE_URL}/upload-parse`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to process resume text');
  }
  return await res.json();
};

export const fetchSampleData = async () => {
  const res = await fetch(`${API_BASE_URL}/samples`);
  if (!res.ok) throw new Error('Failed to load sample resumes');
  return await res.json();
};

export const analyzeATS = async (parsedResume, apiKey = '') => {
  const res = await fetch(`${API_BASE_URL}/analyze-ats`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey
    },
    body: JSON.stringify({ parsedResume, apiKey })
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'ATS analysis failed');
  }
  return await res.json();
};

export const matchJobDescription = async (parsedResume, jobDescription, apiKey = '') => {
  const res = await fetch(`${API_BASE_URL}/match-job`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey
    },
    body: JSON.stringify({ parsedResume, jobDescription, apiKey })
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Job matching failed');
  }
  return await res.json();
};

export const summarizeAndRewrite = async (parsedResume, mode = 'summary', textToImprove = '', apiKey = '') => {
  const res = await fetch(`${API_BASE_URL}/summarize-rewrite`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey
    },
    body: JSON.stringify({ parsedResume, mode, textToImprove, apiKey })
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Summarization failed');
  }
  return await res.json();
};

export const sendAIChat = async (parsedResume, history = [], message = '', apiKey = '') => {
  const res = await fetch(`${API_BASE_URL}/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey
    },
    body: JSON.stringify({ parsedResume, history, message, apiKey })
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Chat request failed');
  }
  return await res.json();
};
