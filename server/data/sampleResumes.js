/**
 * Sample Resumes & Target Job Descriptions for Demo & Immediate Testing
 */

export const SAMPLE_RESUMES = {
  fullstack: {
    id: 'fullstack',
    title: 'Senior Full Stack Software Engineer',
    name: 'Alex Mercer',
    email: 'alex.mercer@devmail.com',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexmercer-dev',
    github: 'github.com/alexmercer',
    summary: 'Results-driven Senior Full Stack Developer with 6+ years of experience engineering scalable web applications, microservices architecture, and cloud solutions using React, Node.js, Python, PostgreSQL, and AWS. Proven track record of reducing API latency by 45% and leading cross-functional teams of 8 developers.',
    skills: {
      technical: ['JavaScript (ES6+)', 'TypeScript', 'React.js', 'Node.js', 'Express.js', 'Python', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'AWS (S3, EC2, Lambda)', 'GraphQL', 'REST APIs', 'Git', 'CI/CD'],
      soft: ['Team Leadership', 'Agile/Scrum', 'System Design', 'Code Review', 'Product Management Integration'],
    },
    experience: [
      {
        role: 'Senior Full Stack Engineer',
        company: 'CloudTech Solutions',
        duration: '2022 - Present',
        bullets: [
          'Architected and deployed a microservices-based SaaS platform handling 1.5M daily active users with 99.99% uptime.',
          'Optimized React frontend bundle size by 38% and implemented server-side rendering, improving Core Web Vitals LCP from 3.2s to 1.1s.',
          'Integrated OpenAI API for automated document summarization feature, driving 25% user retention increase.',
          'Mentored 5 junior engineers and established automated CI/CD pipeline using GitHub Actions and AWS EKS.'
        ]
      },
      {
        role: 'Software Engineer',
        company: 'Nexus Innovations',
        duration: '2019 - 2022',
        bullets: [
          'Developed responsive React UI components integrated with Express.js RESTful APIs and PostgreSQL databases.',
          'Refactored legacy monolith into Node.js microservices, cutting database server CPU load by 30%.',
          'Designed authentication system using JWT, OAuth2, and RBAC securing user data across 10+ internal services.'
        ]
      }
    ],
    education: [
      {
        degree: 'B.S. in Computer Science',
        institution: 'University of California, Berkeley',
        year: '2019',
        gpa: '3.8/4.0'
      }
    ],
    projects: [
      {
        name: 'AI Code Review Assistant',
        tech: ['Node.js', 'OpenAI API', 'React', 'Docker'],
        description: 'Built a CLI tool and web UI that performs static security analysis and LLM-powered code improvements.'
      }
    ],
    rawText: `Alex Mercer
alex.mercer@devmail.com | +1 (555) 234-5678 | San Francisco, CA
LinkedIn: linkedin.com/in/alexmercer-dev | GitHub: github.com/alexmercer

PROFESSIONAL SUMMARY
Results-driven Senior Full Stack Developer with 6+ years of experience engineering scalable web applications, microservices architecture, and cloud solutions using React, Node.js, Python, PostgreSQL, and AWS. Proven track record of reducing API latency by 45% and leading cross-functional teams of 8 developers.

SKILLS
Technical: JavaScript (ES6+), TypeScript, React.js, Node.js, Express.js, Python, PostgreSQL, MongoDB, Redis, Docker, AWS (S3, EC2, Lambda), GraphQL, REST APIs, Git, CI/CD
Soft: Team Leadership, Agile/Scrum, System Design, Code Review, Product Management Integration

WORK EXPERIENCE
Senior Full Stack Engineer | CloudTech Solutions | 2022 - Present
• Architected and deployed a microservices-based SaaS platform handling 1.5M daily active users with 99.99% uptime.
• Optimized React frontend bundle size by 38% and implemented server-side rendering, improving Core Web Vitals LCP from 3.2s to 1.1s.
• Integrated OpenAI API for automated document summarization feature, driving 25% user retention increase.
• Mentored 5 junior engineers and established automated CI/CD pipeline using GitHub Actions and AWS EKS.

Software Engineer | Nexus Innovations | 2019 - 2022
• Developed responsive React UI components integrated with Express.js RESTful APIs and PostgreSQL databases.
• Refactored legacy monolith into Node.js microservices, cutting database server CPU load by 30%.
• Designed authentication system using JWT, OAuth2, and RBAC securing user data across 10+ internal services.

EDUCATION
B.S. in Computer Science | University of California, Berkeley | 2019 | GPA: 3.8/4.0

PROJECTS
AI Code Review Assistant (Node.js, OpenAI API, React, Docker)
Built a CLI tool and web UI that performs static security analysis and LLM-powered code improvements.`
  },
  datascientist: {
    id: 'datascientist',
    title: 'Machine Learning & Data Scientist',
    name: 'Priya Sharma',
    email: 'priya.sharma@aimail.com',
    phone: '+1 (555) 876-5432',
    location: 'Boston, MA',
    linkedin: 'linkedin.com/in/priyasharma-ai',
    github: 'github.com/priyasharma-ml',
    summary: 'Detail-oriented ML Engineer & Data Scientist with 4+ years of experience training Deep Learning models, NLP algorithms, and predictive analytics using PyTorch, TensorFlow, Scikit-learn, and Hugging Face Transformers.',
    skills: {
      technical: ['Python', 'PyTorch', 'TensorFlow', 'Hugging Face', 'Scikit-Learn', 'Pandas', 'NumPy', 'SQL', 'FastAPI', 'MLflow', 'Docker', 'Kubeflow', 'BERT/LLMs'],
      soft: ['Cross-functional Collaboration', 'Data Visualization', 'Research & Analysis', 'Problem Solving']
    },
    experience: [
      {
        role: 'AI / Machine Learning Engineer',
        company: 'DataGenix Corp',
        duration: '2021 - Present',
        bullets: [
          'Trained custom NLP transformer model for sentiment classification achieving 94.2% F1 score.',
          'Built MLOps pipeline using MLflow and Docker, reducing model deployment time from 2 weeks to 2 hours.',
          'Integrated LLM embeddings using LangChain and Pinecone vector database for enterprise semantic search.'
        ]
      }
    ],
    education: [
      {
        degree: 'M.S. in Artificial Intelligence',
        institution: 'Carnegie Mellon University',
        year: '2021'
      }
    ],
    projects: [
      {
        name: 'Resume Ranking Engine',
        tech: ['Python', 'BERT', 'FastAPI', 'React'],
        description: 'Engineered a semantic similarity calculator comparing applicant CVs to job descriptions.'
      }
    ],
    rawText: `Priya Sharma
priya.sharma@aimail.com | +1 (555) 876-5432 | Boston, MA
LinkedIn: linkedin.com/in/priyasharma-ai | GitHub: github.com/priyasharma-ml

PROFESSIONAL SUMMARY
Detail-oriented ML Engineer & Data Scientist with 4+ years of experience training Deep Learning models, NLP algorithms, and predictive analytics using PyTorch, TensorFlow, Scikit-learn, and Hugging Face Transformers.

SKILLS
Technical: Python, PyTorch, TensorFlow, Hugging Face, Scikit-Learn, Pandas, NumPy, SQL, FastAPI, MLflow, Docker, Kubeflow, BERT/LLMs
Soft: Cross-functional Collaboration, Data Visualization, Research & Analysis, Problem Solving

WORK EXPERIENCE
AI / Machine Learning Engineer | DataGenix Corp | 2021 - Present
• Trained custom NLP transformer model for sentiment classification achieving 94.2% F1 score.
• Built MLOps pipeline using MLflow and Docker, reducing model deployment time from 2 weeks to 2 hours.
• Integrated LLM embeddings using LangChain and Pinecone vector database for enterprise semantic search.

EDUCATION
M.S. in Artificial Intelligence | Carnegie Mellon University | 2021

PROJECTS
Resume Ranking Engine (Python, BERT, FastAPI, React)
Engineered a semantic similarity calculator comparing applicant CVs to job descriptions.`
  }
};

export const SAMPLE_JOB_DESCRIPTIONS = {
  fullstack: `Senior Full Stack Engineer (React & Node.js) - TechCorp Inc.
We are looking for a Senior Full Stack Engineer with expertise in building scalable cloud-native web applications.

Responsibilities:
- Build high-performance React user interfaces connected to Node.js / Express microservices.
- Design database models using PostgreSQL and MongoDB.
- Integrate AI services (OpenAI, LLMs) and external APIs.
- Optimize web performance, Core Web Vitals, and API throughput.
- Set up Docker containerization and CI/CD deployment pipelines on AWS (EKS/Lambda).

Requirements:
- 5+ years of experience with JavaScript, TypeScript, React.js, Node.js.
- Strong knowledge of REST APIs, GraphQL, SQL, and NoSQL databases.
- Hands-on experience with Docker, Kubernetes, AWS, and Cloud Architecture.
- Experience with AI model integration or OpenAI APIs is a huge plus.
- B.S. in Computer Science or equivalent experience.`,
  
  datascientist: `Lead AI / ML Engineer - AI Systems Group
Seeking an experienced AI Engineer to develop state-of-the-art NLP models and LLM integrations.

Requirements:
- 3+ years experience with PyTorch, TensorFlow, and Hugging Face Transformers.
- Proficiency in Python, SQL, Vector Databases (Pinecone/Weaviate), and LangChain.
- Experience building production MLOps pipelines using MLflow, Docker, and Kubernetes.
- Master's degree in Computer Science, Data Science, or AI.`
};
