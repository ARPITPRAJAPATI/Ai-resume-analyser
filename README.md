# ⚡ AI-Powered Resume Analyser & Career Coach

A production-grade, visually stunning real-world application that integrates AI/ML models (Google Gemini API, OpenAI GPT, and structured LangChain prompt patterns) for deep ATS resume auditing, job description matching, STAR bullet re-writing, and interactive career coaching.

---

## 🎯 Key Features

1. **📄 Multi-Format Resume Parser**:
   - Drag & drop PDF, Word (`.docx`), or plain text resumes.
   - Rule-based & NLP metadata extraction (Contact Info, Technical Skills, Work Experience, Education).

2. **⚡ ATS Compliance & Scoring Dashboard**:
   - Comprehensive **ATS Score (0–100)** with category breakdown:
     - **Formatting Score** (Contact details, section headings, layout)
     - **Keyword Density** (Core technical skills & tool matches)
     - **Impact Metrics** (Quantifiable achievements: %, $, numbers)
     - **Document Structure & Length**
   - Interactive radar/bar charts using Recharts.
   - List of **Critical Missing Elements** and prioritized **Improvement Recommendations**.
   - **1-Click PDF Report Export**.

3. **🎯 Job Description Matcher & Recommendation Engine**:
   - Side-by-side comparison with target Job Descriptions (JDs).
   - Match Score percentage calculation.
   - **Skill Gap Matrix**: Visual breakdown of *Matched Skills* vs *Missing Keywords*.
   - **AI-Generated Tailored Bullet Suggestions** tailored to target job requirements.

4. **✨ AI Summarizer & STAR Bullet Rewriter**:
   - Generates 3 professional resume summaries (*Executive*, *Modern*, *Technical*).
   - **STAR Method Optimizer**: Converts weak, passive statements into high-impact **Situation-Task-Action-Result** bullet points with estimated performance metrics.

5. **🤖 Interactive AI Career Coach Chatbot**:
   - Context-aware chatbot linked directly to candidate resume data.
   - One-click prompt chips for mock technical interview questions, salary negotiation tips, and resume tweaks.

6. **🛡️ Dual AI Engine (Live LLM + Offline NLP Fallback)**:
   - Supports Google Gemini API & OpenAI API.
   - Built-in deterministic fallback engine ensures **100% offline functionality** even without an API key!

---

## 🏗️ Architecture & Project Structure

```
resume-analyser/
├── package.json               # Root scripts (starts client & server concurrently)
├── README.md                  # Detailed Project Guide
├── server/                    # Node.js + Express Backend API
│   ├── index.js               # Express server entry point
│   ├── package.json           # Server dependencies (pdf-parse, mammoth, @google/genai, openai)
│   ├── routes/
│   │   └── resumeRoutes.js    # REST API endpoints (/upload-parse, /analyze-ats, /match-job, etc.)
│   ├── services/
│   │   ├── aiService.js       # Core AI integration layer (Gemini, OpenAI & Fallback NLP)
│   │   └── resumeParser.js    # Text extraction & regex section parser
│   └── data/
│       └── sampleResumes.js   # Preloaded Senior Engineer & Data Scientist demo profiles
└── frontend/                  # React + Vite Frontend App
    ├── package.json           # Client dependencies (lucide-react, recharts, jspdf, html2canvas)
    ├── index.html
    └── src/
        ├── App.jsx            # Main app state manager & tab router
        ├── index.css          # Glassmorphism design system & CSS variables
        ├── services/
        │   └── api.js         # Client API request wrapper
        └── components/
            ├── Navbar.jsx         # Header & sample resume quick selector
            ├── FileUpload.jsx     # Dropzone & 1-click Demo mode selector
            ├── ATSAnalysis.jsx    # Visual score gauges & report charts
            ├── JobMatcher.jsx     # Side-by-side JD gap analysis
            ├── TextSummarizer.jsx # Executive summary & STAR rewriter
            ├── AIChatbot.jsx      # Conversational career coach
            └── APIModal.jsx       # Custom API key settings modal
```

---

## 🚀 Quick Start Guide

### 1. Install Dependencies
Run the command in the root folder:
```bash
npm run setup
```

### 2. Launch Application
Start both backend API server and frontend client concurrently:
```bash
npm start
```
- **Frontend App**: `http://localhost:3000`
- **Backend API**: `http://localhost:5000`

---

## 📊 REST API Endpoints

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/resume/upload-parse` | `POST` | Upload PDF/DOCX file or paste raw text -> extracts structured candidate JSON |
| `/api/resume/samples` | `GET` | Returns preloaded sample resumes & job descriptions for instant testing |
| `/api/resume/analyze-ats` | `POST` | Evaluates ATS formatting, keyword density, and overall score |
| `/api/resume/match-job` | `POST` | Compares candidate resume with a target Job Description |
| `/api/resume/summarize-rewrite` | `POST` | Generates executive summaries or STAR bullet point rewrites |
| `/api/resume/chat` | `POST` | Interactive conversational Career Coach chatbot endpoint |
