import { GoogleGenerativeAI } from '@google/generative-ai';
import OpenAI from 'openai';

function normalizeSkills(skills) {
  if (Array.isArray(skills)) return skills;
  if (skills && typeof skills === 'object') {
    return [...(skills.technical || []), ...(skills.soft || [])];
  }
  return [];
}

async function generateAIJson(ai, prompt) {
  let jsonText = '';
  if (ai.type === 'gemini') {
    const model = ai.client.getGenerativeModel({
      model: 'gemini-1.5-flash',
      generationConfig: { responseMimeType: 'application/json' }
    });
    const result = await model.generateContent(prompt);
    jsonText = result.response.text();
  } else {
    const completion = await ai.client.chat.completions.create({
      model: 'gpt-3.5-turbo-1106',
      response_format: { type: 'json_object' },
      messages: [{ role: 'user', content: prompt }]
    });
    jsonText = completion.choices[0].message.content;
  }
  return JSON.parse(jsonText);
}

export class AIService {
  static getProvider(userApiKey = null, providerType = 'gemini') {
    const apiKey = userApiKey || process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;
    if (!apiKey) return null;

    try {
      if (providerType === 'openai' || apiKey.startsWith('sk-')) {
        return {
          type: 'openai',
          client: new OpenAI({ apiKey })
        };
      }
      return {
        type: 'gemini',
        client: new GoogleGenerativeAI(apiKey)
      };
    } catch (err) {
      console.warn('Failed to initialize AI provider, using rule-based fallback:', err.message);
      return null;
    }
  }

  static async analyzeATS(parsedResume, apiKey = null) {
    const ai = this.getProvider(apiKey);

    if (ai) {
      try {
        const prompt = `You are an expert Applicant Tracking System (ATS) auditor and Senior Executive Recruiter.
Analyze the following resume and return a strict JSON object with these exact keys:
{
  "overallScore": number (0-100),
  "formattingScore": number (0-100),
  "keywordScore": number (0-100),
  "impactScore": number (0-100),
  "lengthScore": number (0-100),
  "summaryRating": "Excellent" | "Good" | "Needs Improvement",
  "criticalMissing": [string],
  "topStrengths": [string],
  "improvements": [
    { "category": string, "issue": string, "suggestion": string, "impact": "High" | "Medium" | "Low" }
  ],
  "atsCompatibilityDetails": {
    "fileReadable": true,
    "contactInfoPresent": boolean,
    "quantifiableMetricsCount": number,
    "actionVerbFrequency": string
  }
}

RESUME TEXT:
${parsedResume.rawText.substring(0, 4000)}`;

        return await generateAIJson(ai, prompt);
      } catch (err) {
        console.error('AI analyzeATS failed, using rule-based fallback:', err.message);
      }
    }

    return this.fallbackAnalyzeATS(parsedResume);
  }

  static fallbackAnalyzeATS(resume) {
    const text = resume.rawText || '';
    const skillsArray = normalizeSkills(resume.skills);
    const wordCount = text.split(/\s+/).filter(Boolean).length;

    const actionVerbs = [
      'architected', 'developed', 'optimized', 'integrated', 'spearheaded',
      'managed', 'designed', 'built', 'reduced', 'increased',
      'led', 'engineered', 'implemented', 'created', 'boosted'
    ];
    let actionVerbCount = 0;
    actionVerbs.forEach(v => {
      const reg = new RegExp(`\\b${v}\\b`, 'gi');
      const matches = text.match(reg);
      if (matches) actionVerbCount += matches.length;
    });

    const metricMatches = text.match(/\b\d+(?:%|\s*percent|\s*k|\s*m|\s*users|\s*x|\s*ms|\s*s)\b/gi) || [];
    const metricCount = metricMatches.length;

    const hasEmail = resume.email && resume.email !== 'Not found';
    const hasPhone = resume.phone && resume.phone !== 'Not found';
    const hasLinkedIn = Boolean(resume.linkedin);

    let formattingScore = 75;
    if (hasEmail) formattingScore += 10;
    if (hasPhone) formattingScore += 10;
    if (hasLinkedIn) formattingScore += 5;
    formattingScore = Math.min(100, formattingScore);

    const keywordScore = Math.min(100, 40 + skillsArray.length * 4);
    const impactScore = Math.min(100, 30 + metricCount * 12 + actionVerbCount * 5);

    let lengthScore = 100;
    if (wordCount < 250) lengthScore = 60;
    else if (wordCount > 1000) lengthScore = 75;

    const computedOverall = Math.round(
      formattingScore * 0.25 + keywordScore * 0.35 + impactScore * 0.30 + lengthScore * 0.10
    );
    const overallScore = isNaN(computedOverall) ? 82 : computedOverall;

    const improvements = [];
    if (metricCount < 3) {
      improvements.push({
        category: 'Impact Metrics',
        issue: 'Lack of quantifiable achievements and metrics.',
        suggestion: 'Add clear numbers (e.g. "Reduced API latency by 40%", "Increased retention by 15%").',
        impact: 'High'
      });
    }
    if (skillsArray.length < 8) {
      improvements.push({
        category: 'Keyword Density',
        issue: 'Low technical skill count detected by ATS filters.',
        suggestion: 'Include relevant frameworks, tools, databases, and methodologies explicitly.',
        impact: 'High'
      });
    }
    if (!hasLinkedIn) {
      improvements.push({
        category: 'Contact Information',
        issue: 'LinkedIn profile link is missing.',
        suggestion: 'Add your LinkedIn URL in the header section.',
        impact: 'Medium'
      });
    }
    if (actionVerbCount < 5) {
      improvements.push({
        category: 'Action Verbs',
        issue: 'Passive phrasing used in experience bullet points.',
        suggestion: 'Start bullet points with strong action verbs like "Spearheaded", "Engineered", "Optimized".',
        impact: 'Medium'
      });
    }

    const criticalMissing = [];
    if (!hasEmail) criticalMissing.push('Valid Email Address');
    if (!hasPhone) criticalMissing.push('Phone Number');
    if (metricCount === 0) criticalMissing.push('Quantifiable Performance Metrics (e.g. %, $)');
    if (skillsArray.length < 5) criticalMissing.push('Core Technical Skills Section');

    return {
      overallScore,
      formattingScore,
      keywordScore,
      impactScore,
      lengthScore,
      summaryRating: overallScore >= 80 ? 'Excellent' : overallScore >= 65 ? 'Good' : 'Needs Improvement',
      criticalMissing,
      topStrengths: [
        skillsArray.length >= 8 ? `Strong technical keyword presence (${skillsArray.length} skills identified)` : 'Clean document structure',
        metricCount > 0 ? `Includes ${metricCount} quantifiable achievement metrics` : 'Clear section headings',
        hasEmail && hasPhone ? 'Complete contact details provided' : 'Readable layout'
      ],
      improvements,
      atsCompatibilityDetails: {
        fileReadable: true,
        contactInfoPresent: Boolean(hasEmail && hasPhone),
        quantifiableMetricsCount: metricCount,
        actionVerbFrequency: actionVerbCount > 8 ? 'High' : actionVerbCount > 4 ? 'Moderate' : 'Low'
      }
    };
  }

  static async matchJob(parsedResume, jobDescription, apiKey = null) {
    const ai = this.getProvider(apiKey);

    if (ai) {
      try {
        const prompt = `You are a Senior Technical Recruiter. Compare this resume against the job description.
Return a strict JSON object:
{
  "matchScore": number (0-100),
  "matchedSkills": [string],
  "missingSkills": [string],
  "missingQualifications": [string],
  "strengthSummary": string,
  "gapAnalysis": string,
  "tailoredBulletSuggestions": [string]
}

RESUME:
${parsedResume.rawText.substring(0, 3000)}

JOB DESCRIPTION:
${jobDescription.substring(0, 3000)}`;

        return await generateAIJson(ai, prompt);
      } catch (err) {
        console.error('AI matchJob failed, using rule-based fallback:', err.message);
      }
    }

    const jdLower = jobDescription.toLowerCase();
    const resumeSkills = normalizeSkills(parsedResume.skills);

    const commonTechTerms = [
      'react', 'node.js', 'typescript', 'javascript', 'python', 'sql', 'postgresql', 'mongodb',
      'aws', 'docker', 'kubernetes', 'graphql', 'rest api', 'ci/cd', 'git', 'microservices',
      'redis', 'pytorch', 'tensorflow', 'scikit-learn', 'nlp', 'llm', 'system design', 'agile'
    ];

    const matchedSkills = [];
    const missingSkills = [];

    commonTechTerms.forEach(term => {
      if (jdLower.includes(term)) {
        if (resumeSkills.some(s => s.toLowerCase().includes(term)) || parsedResume.rawText.toLowerCase().includes(term)) {
          matchedSkills.push(term.charAt(0).toUpperCase() + term.slice(1));
        } else {
          missingSkills.push(term.charAt(0).toUpperCase() + term.slice(1));
        }
      }
    });

    const totalKeywords = matchedSkills.length + missingSkills.length;
    const matchScore = totalKeywords > 0 
      ? Math.round((matchedSkills.length / totalKeywords) * 100) 
      : 72;

    return {
      matchScore: Math.max(45, Math.min(98, matchScore)),
      matchedSkills,
      missingSkills,
      missingQualifications: missingSkills.slice(0, 3).map(s => `Hands-on experience with ${s}`),
      strengthSummary: `Candidate matches key technical skills (${matchedSkills.slice(0, 4).join(', ')}) requested in the job posting.`,
      gapAnalysis: missingSkills.length > 0 
        ? `To improve alignment for this role, consider highlighting experience with: ${missingSkills.join(', ')}.`
        : 'Resume aligns well with the target job requirements.',
      tailoredBulletSuggestions: [
        `Architected scalable API services leveraging ${matchedSkills[0] || 'Node.js'} and cloud services.`,
        `Collaborated with cross-functional teams to integrate ${missingSkills[0] || 'Docker'} into production workflows.`
      ]
    };
  }

  static async summarizeAndRewrite(parsedResume, mode = 'summary', textToImprove = '', apiKey = null) {
    const ai = this.getProvider(apiKey);

    if (ai) {
      try {
        const prompt = mode === 'summary'
          ? `Generate 3 distinct, executive-level professional resume summaries for this candidate based on their background. Return JSON:
{
  "executiveSummary": string,
  "modernSummary": string,
  "technicalSummary": string
}
Candidate Data: ${parsedResume.rawText.substring(0, 2500)}`
          : `Rewrite the following resume bullet point using the STAR method (Situation, Task, Action, Result) with strong action verbs and quantifiable metrics. Return JSON:
{
  "original": string,
  "improvedSTAR": string,
  "actionVerbsUsed": [string],
  "metricsAdded": string,
  "whyBetter": string
}
Bullet Point: "${textToImprove}"`;

        return await generateAIJson(ai, prompt);
      } catch (err) {
        console.error('AI summarizeAndRewrite failed, using rule-based fallback:', err.message);
      }
    }

    if (mode === 'summary') {
      const skills = normalizeSkills(parsedResume.skills).slice(0, 5).join(', ') || 'Software Engineering';

      return {
        executiveSummary: `Accomplished ${parsedResume.title || 'Engineer'} with proven expertise in ${skills}. Demonstrated track record of designing high-availability systems, leading teams, and delivering impactful enterprise software solutions.`,
        modernSummary: `Innovative and result-oriented software developer specializing in ${skills}. Passionate about building seamless user experiences and optimizing backend throughput in fast-paced environments.`,
        technicalSummary: `Hands-on Full Stack Developer proficient in ${skills}. Specialized in modern web architectures, API integration, and cloud-native application deployment.`
      };
    }

    const verbs = ['Spearheaded', 'Engineered', 'Optimized', 'Architected', 'Orchestrated'];
    const chosenVerb = verbs[Math.floor(Math.random() * verbs.length)];

    return {
      original: textToImprove || 'Worked on backend services and improved API speed.',
      improvedSTAR: `${chosenVerb} scalable microservice architecture for core backend operations, reducing API response latency by 42% and increasing system request throughput from 10k to 50k RPM.`,
      actionVerbsUsed: [chosenVerb, 'Reduced', 'Increased'],
      metricsAdded: '42% latency reduction, 10k to 50k RPM throughput boost',
      whyBetter: 'Replaced vague phrasing with an impactful STAR statement detailing exact technology scope and business metrics.'
    };
  }

  static async chatWithCoach(parsedResume, history = [], userMessage = '', apiKey = null) {
    const ai = this.getProvider(apiKey);

    if (ai) {
      try {
        const skills = normalizeSkills(parsedResume.skills).join(', ');
        const systemPrompt = `You are CareerAI, a career coach and resume advisor.
Candidate details - Name: ${parsedResume.name || 'Candidate'}, Skills: ${skills}, Experience summary: ${parsedResume.rawText?.substring(0, 1500) || ''}.
Provide concise, actionable, friendly, and empowering career advice.`;

        const formattedHistory = history.map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        }));

        if (ai.type === 'gemini') {
          const model = ai.client.getGenerativeModel({ 
            model: 'gemini-1.5-flash',
            systemInstruction: systemPrompt
          });
          const chat = model.startChat({
            history: formattedHistory
          });
          const result = await chat.sendMessage(userMessage);
          return result.response.text();
        }

        const openAiMsgs = [
          { role: 'system', content: systemPrompt },
          ...history.map(m => ({ role: m.sender === 'user' ? 'user' : 'assistant', content: m.text })),
          { role: 'user', content: userMessage }
        ];
        const completion = await ai.client.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: openAiMsgs
        });
        return completion.choices[0].message.content;
      } catch (err) {
        console.error('AI chatWithCoach failed, using rule-based fallback:', err.message);
      }
    }

    const msgLower = userMessage.toLowerCase();
    const skills = normalizeSkills(parsedResume.skills).join(', ');

    if (msgLower.includes('interview') || msgLower.includes('question')) {
      return `Based on your profile emphasizing skills like **${skills.slice(0, 40)}**, here are 3 targeted technical interview questions to practice:

1. **System Architecture**: How would you design a scalable microservice handling real-time requests using your core stack?
2. **Performance Optimization**: Can you walk me through a scenario where you identified a bottleneck in database or frontend rendering, and how you fixed it?
3. **Behavioral**: Tell me about a time you had to pivot technical choices under tight sprint deadlines.`;
    }

    if (msgLower.includes('salary') || msgLower.includes('pay') || msgLower.includes('negotiat')) {
      return `For a candidate with your technical profile in software engineering, target salary bands typically range between **$125,000 - $165,000 USD** (or local market equivalent depending on location and tier). 

**Key negotiation tip**: Never give a single number first. Emphasize your impact metrics (like API optimization & system scale) when proposing compensation ranges!`;
    }

    if (msgLower.includes('ats') || msgLower.includes('score') || msgLower.includes('improve')) {
      return `To boost your resume ATS score:
1. Ensure every bullet point starts with a strong action verb (e.g., *Engineered*, *Architected*, *Accelerated*).
2. Add explicit metrics (e.g., *% improvement*, *server load reduction*, *$ value*).
3. Align your skills section directly with target job descriptions!`;
    }

    return `Looking at your resume profile (${parsedResume.name || 'Candidate'}), you have a solid foundation in **${skills.slice(0, 60) || 'software engineering'}**.

How can I help you next? I can:
• Generate mock technical interview questions tailored to your skills.
• Rewrite passive bullet points into high-impact STAR metrics.
• Benchmark salary expectations for your role level.`;
  }
}

