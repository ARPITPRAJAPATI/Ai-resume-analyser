const API_BASE_URL = '/api/resume';

async function handleResponse(res, fallbackMessage) {
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || fallbackMessage);
  }
  return res.json();
}

export const uploadResumeFile = async (file) => {
  const formData = new FormData();
  formData.append('resume', file);

  const res = await fetch(`${API_BASE_URL}/upload-parse`, {
    method: 'POST',
    body: formData
  });
  return handleResponse(res, 'Failed to parse resume file');
};

export const uploadResumeText = async (text) => {
  const res = await fetch(`${API_BASE_URL}/upload-parse`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });
  return handleResponse(res, 'Failed to process resume text');
};

export const fetchSampleData = async () => {
  const res = await fetch(`${API_BASE_URL}/samples`);
  return handleResponse(res, 'Failed to load sample resumes');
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
  return handleResponse(res, 'ATS analysis failed');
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
  return handleResponse(res, 'Job matching failed');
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
  return handleResponse(res, 'Summarization failed');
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
  return handleResponse(res, 'Chat request failed');
};

