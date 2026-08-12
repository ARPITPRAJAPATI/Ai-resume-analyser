import express from 'express';
import multer from 'multer';
import { ResumeParser } from '../services/resumeParser.js';
import { AIService } from '../services/aiService.js';
import { SAMPLE_RESUMES, SAMPLE_JOB_DESCRIPTIONS } from '../data/sampleResumes.js';

const router = express.Router();

// Memory storage for multer file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

/**
 * Route: Upload & Parse Resume File (PDF, DOCX, TXT)
 */
router.post('/upload-parse', upload.single('resume'), async (req, res) => {
  try {
    let rawText = '';

    if (req.file) {
      rawText = await ResumeParser.extractTextFromFile(req.file);
    } else if (req.body.text) {
      rawText = req.body.text;
    } else {
      return res.status(400).json({ error: 'Please upload a PDF/DOCX file or paste raw resume text.' });
    }

    const parsedResume = ResumeParser.parseStructuredResume(rawText);
    res.json({
      success: true,
      data: parsedResume
    });
  } catch (err) {
    console.error('Error parsing resume upload:', err);
    res.status(500).json({ error: 'Failed to process resume file: ' + err.message });
  }
});

/**
 * Route: Load Sample Resume & Job Description for Instant Demo
 */
router.get('/samples', (req, res) => {
  res.json({
    success: true,
    resumes: SAMPLE_RESUMES,
    jobDescriptions: SAMPLE_JOB_DESCRIPTIONS
  });
});

/**
 * Route: Analyze ATS Score & Resume Recommendations
 */
router.post('/analyze-ats', async (req, res) => {
  try {
    const { parsedResume, apiKey } = req.body;
    if (!parsedResume || !parsedResume.rawText) {
      return res.status(400).json({ error: 'Parsed resume data is required.' });
    }

    const userApiKey = apiKey || req.headers['x-api-key'];
    const analysis = await AIService.analyzeATS(parsedResume, userApiKey);

    res.json({
      success: true,
      data: analysis
    });
  } catch (err) {
    console.error('Error in ATS analysis route:', err);
    res.status(500).json({ error: 'ATS Analysis failed: ' + err.message });
  }
});

/**
 * Route: Match Resume against Job Description
 */
router.post('/match-job', async (req, res) => {
  try {
    const { parsedResume, jobDescription, apiKey } = req.body;
    if (!parsedResume || !jobDescription) {
      return res.status(400).json({ error: 'Both parsed resume and job description are required.' });
    }

    const userApiKey = apiKey || req.headers['x-api-key'];
    const matchResults = await AIService.matchJob(parsedResume, jobDescription, userApiKey);

    res.json({
      success: true,
      data: matchResults
    });
  } catch (err) {
    console.error('Error in Job Match route:', err);
    res.status(500).json({ error: 'Job Matching failed: ' + err.message });
  }
});

/**
 * Route: AI Summarizer & STAR Bullet Rewriter
 */
router.post('/summarize-rewrite', async (req, res) => {
  try {
    const { parsedResume, mode, textToImprove, apiKey } = req.body;
    if (!parsedResume) {
      return res.status(400).json({ error: 'Parsed resume data is required.' });
    }

    const userApiKey = apiKey || req.headers['x-api-key'];
    const result = await AIService.summarizeAndRewrite(parsedResume, mode, textToImprove, userApiKey);

    res.json({
      success: true,
      data: result
    });
  } catch (err) {
    console.error('Error in Summarize/Rewrite route:', err);
    res.status(500).json({ error: 'Summarization failed: ' + err.message });
  }
});

/**
 * Route: AI Career Coach Chatbot Endpoint
 */
router.post('/chat', async (req, res) => {
  try {
    const { parsedResume, history, message, apiKey } = req.body;
    if (!userMessage && !message) {
      return res.status(400).json({ error: 'User message is required.' });
    }

    const userMsg = message || req.body.userMessage;
    const userApiKey = apiKey || req.headers['x-api-key'];

    const reply = await AIService.chatWithCoach(parsedResume || {}, history || [], userMsg, userApiKey);

    res.json({
      success: true,
      reply
    });
  } catch (err) {
    console.error('Error in AI Chat route:', err);
    res.status(500).json({ error: 'AI Chat failed: ' + err.message });
  }
});

export default router;
