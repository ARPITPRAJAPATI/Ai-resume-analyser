import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';

/**
 * Resume Parsing & Text Extraction Engine
 */

export class ResumeParser {
  /**
   * Parse uploaded buffer or raw text into structured resume sections
   */
  static async extractTextFromFile(file) {
    if (!file) throw new Error('No file provided');

    const mimeType = file.mimetype;
    const buffer = file.buffer;

    let rawText = '';

    if (mimeType === 'application/pdf') {
      const parsed = await pdfParse(buffer);
      rawText = parsed.text;
    } else if (
      mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      mimeType === 'application/msword'
    ) {
      const result = await mammoth.extractRawText({ buffer });
      rawText = result.value;
    } else {
      // Plain text or fallback
      rawText = buffer.toString('utf-8');
    }

    return this.cleanText(rawText);
  }

  /**
   * Clean raw text from PDF/DOCX glitches
   */
  static cleanText(text) {
    if (!text) return '';
    return text
      .replace(/\r\n/g, '\n')
      .replace(/\t/g, ' ')
      .replace(/[ \t]{2,}/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  /**
   * Structurally extract sections from raw text using rule-based NLP
   */
  static parseStructuredResume(rawText) {
    const lines = rawText.split('\n').map((l) => l.trim()).filter(Boolean);

    // Extract Contact Info using regex
    const emailMatch = rawText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    const phoneMatch = rawText.match(/(\+\d{1,3}[- ]?)?\(?\d{3}\)?[- ]?\d{3}[- ]?\d{4}/);
    const linkedinMatch = rawText.match(/(linkedin\.com\/in\/[a-zA-Z0-9_-]+)/i);
    const githubMatch = rawText.match(/(github\.com\/[a-zA-Z0-9_-]+)/i);

    // Guess candidate name from first few lines
    const nameLine = lines[0] && lines[0].length < 35 && !lines[0].includes('@') ? lines[0] : 'Candidate';

    // Skill dictionary for matching
    const commonSkills = [
      'JavaScript', 'TypeScript', 'React', 'React.js', 'Node.js', 'Express', 'Express.js',
      'Python', 'Java', 'C++', 'C#', 'SQL', 'PostgreSQL', 'MongoDB', 'MySQL', 'Redis',
      'HTML', 'HTML5', 'CSS', 'CSS3', 'Tailwind', 'TailwindCSS', 'Bootstrap', 'Git', 'GitHub',
      'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'REST API', 'GraphQL', 'Microservices',
      'CI/CD', 'Agile', 'Scrum', 'Jira', 'PyTorch', 'TensorFlow', 'Scikit-Learn', 'Pandas',
      'NumPy', 'OpenAI', 'LangChain', 'NLP', 'BERT', 'LLM', 'System Design', 'Linux'
    ];

    const detectedSkills = [];
    const lowerText = rawText.toLowerCase();

    commonSkills.forEach((skill) => {
      const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (regex.test(rawText)) {
        detectedSkills.push(skill);
      }
    });

    // Deduplicate skills
    const uniqueSkills = Array.from(new Set(detectedSkills));

    // Section extraction helpers
    const sections = {
      summary: '',
      experience: [],
      education: [],
      skills: uniqueSkills,
      rawText: rawText
    };

    // Extract Summary / Objective section
    const summaryRegex = /(?:PROFESSIONAL SUMMARY|SUMMARY|OBJECTIVE|ABOUT ME)\s*[\n:]([\s\S]*?)(?=(?:SKILLS|EXPERIENCE|WORK EXPERIENCE|EDUCATION|PROJECTS|$))/i;
    const summaryMatch = rawText.match(summaryRegex);
    if (summaryMatch && summaryMatch[1]) {
      sections.summary = summaryMatch[1].trim();
    } else {
      // Fallback first paragraph if long enough
      sections.summary = lines.slice(1, 4).join(' ');
    }

    return {
      name: nameLine,
      email: emailMatch ? emailMatch[0] : 'Not found',
      phone: phoneMatch ? phoneMatch[0] : 'Not found',
      linkedin: linkedinMatch ? linkedinMatch[0] : null,
      github: githubMatch ? githubMatch[0] : null,
      skills: uniqueSkills,
      summary: sections.summary,
      rawText: rawText,
      wordCount: rawText.split(/\s+/).length
    };
  }
}
