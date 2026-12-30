const jobSkills = {
  'web developer': ['HTML', 'CSS', 'JavaScript', 'React', 'Vue', 'Angular', 'Node.js', 'Express', 'MongoDB', 'SQL', 'Git', 'REST API', 'TypeScript', 'Responsive Design'],
  'software developer': ['JavaScript', 'Python', 'Java', 'C#', 'C++', 'SQL', 'Git', 'Docker', 'AWS', 'Linux', 'Testing', 'Data Structures', 'Algorithms', 'CI/CD'],
  'ai engineer': ['Python', 'Machine Learning', 'TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn', 'NLP', 'Computer Vision', 'Deep Learning', 'LLM', 'RAG', 'MLOps'],
  'data analyst': ['Python', 'R', 'SQL', 'Excel', 'Tableau', 'Power BI', 'Statistics', 'Pandas', 'NumPy', 'Data Visualization', 'ETL', 'A/B Testing'],
  'data scientist': ['Python', 'R', 'Machine Learning', 'TensorFlow', 'PyTorch', 'Pandas', 'NumPy', 'SQL', 'Statistics', 'Deep Learning', 'Scikit-learn', 'Feature Engineering'],
  'project manager': ['Agile', 'Scrum', 'Kanban', 'JIRA', 'Risk Management', 'Stakeholder Management', 'Budget Planning', 'Team Leadership', 'Roadmap', 'Delivery'],
  'ux designer': ['Figma', 'Sketch', 'Adobe XD', 'Wireframing', 'Prototyping', 'User Research', 'Usability Testing', 'Design Systems', 'Accessibility', 'Information Architecture'],
  'backend developer': ['Node.js', 'Python', 'Java', 'C#', 'Database', 'SQL', 'MongoDB', 'PostgreSQL', 'Redis', 'REST API', 'Microservices', 'Docker'],
  'frontend developer': ['HTML', 'CSS', 'JavaScript', 'React', 'Vue', 'Angular', 'TypeScript', 'SASS', 'Webpack', 'Responsive Design', 'Accessibility', 'REST API'],
  'devops engineer': ['Docker', 'Kubernetes', 'AWS', 'Azure', 'CI/CD', 'Jenkins', 'Git', 'Linux', 'Monitoring', 'Terraform', 'Ansible', 'Prometheus'],
  'qa engineer': ['Testing', 'Automation', 'Selenium', 'Cypress', 'Playwright', 'JIRA', 'Test Cases', 'Bug Tracking', 'Quality Assurance', 'Performance Testing', 'API Testing'],
  'product manager': ['Product Strategy', 'Roadmap', 'Stakeholders', 'User Research', 'MVP', 'Agile', 'Scrum', 'Prioritization', 'KPIs', 'Go-to-Market', 'Analytics'],
  'business analyst': ['Requirements Gathering', 'Process Improvement', 'Stakeholder Management', 'Data Analysis', 'UAT', 'Business Process', 'SQL', 'Documentation', 'Agile'],
  'system administrator': ['Linux', 'Windows Server', 'Networking', 'Security', 'Active Directory', 'AWS', 'Azure', 'Backups', 'Monitoring', 'Shell Scripting'],
  'ios developer': ['Swift', 'Objective-C', 'iOS', 'Xcode', 'UIKit', 'SwiftUI', 'Mobile Development', 'Git', 'REST API', 'Core Data'],
  'android developer': ['Java', 'Kotlin', 'Android', 'Android Studio', 'Mobile Development', 'XML', 'REST API', 'Firebase', 'Git', 'Jetpack Compose'],
  'mobile developer': ['Swift', 'Kotlin', 'React Native', 'Flutter', 'Mobile Development', 'iOS', 'Android', 'Firebase', 'REST API', 'Git']
};

const SKILL_ALIASES = {
  'javascript': ['javascript', 'js', 'es6', 'ecmascript'],
  'typescript': ['typescript', 'ts'],
  'node.js': ['node.js', 'nodejs', 'node js'],
  'react': ['react', 'reactjs', 'react.js'],
  'vue': ['vue', 'vuejs', 'vue.js'],
  'angular': ['angular', 'angularjs'],
  'rest api': ['rest api', 'restful', 'rest apis', 'restful api'],
  'ci/cd': ['ci/cd', 'cicd', 'continuous integration', 'continuous deployment'],
  'machine learning': ['machine learning', 'ml'],
  'deep learning': ['deep learning', 'dl'],
  'nlp': ['nlp', 'natural language processing'],
  'aws': ['aws', 'amazon web services'],
  'azure': ['azure', 'microsoft azure'],
  'c#': ['c#', 'csharp', 'c sharp'],
  'c++': ['c++', 'cpp'],
  'r': ['\\br\\b', 'r programming', 'rstudio'],
  'java': ['\\bjava\\b'],
  'ux': ['ux', 'user experience'],
  'ui/ux': ['ui/ux', 'ux/ui'],
  'a/b testing': ['a/b testing', 'ab testing', 'split testing']
};

const ACTION_VERBS = [
  'architected', 'accelerated', 'achieved', 'automated', 'built', 'created',
  'delivered', 'designed', 'developed', 'engineered', 'established', 'executed',
  'implemented', 'improved', 'increased', 'launched', 'led', 'managed',
  'mentored', 'migrated', 'optimized', 'orchestrated', 'reduced', 'refactored',
  'scaled', 'spearheaded', 'streamlined'
];

const WEAK_PHRASES = [
  'responsible for', 'worked on', 'helped with', 'assisted in', 'duties included',
  'tasked with', 'involved in', 'participated in'
];

const CLICHE_PHRASES = [
  'hardworking', 'team player', 'go-getter', 'detail-oriented', 'synergy',
  'think outside the box', 'self-starter', 'results-driven'
];

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'has', 'have',
  'in', 'is', 'it', 'its', 'of', 'on', 'or', 'our', 'that', 'the', 'their', 'this',
  'to', 'we', 'will', 'with', 'you', 'your', 'about', 'all', 'also', 'any', 'but',
  'can', 'could', 'do', 'does', 'each', 'etc', 'get', 'if', 'into', 'just', 'like',
  'make', 'may', 'more', 'most', 'must', 'new', 'no', 'not', 'now', 'only', 'other',
  'out', 'over', 'per', 'should', 'so', 'some', 'such', 'than', 'then', 'there',
  'these', 'they', 'those', 'through', 'up', 'use', 'used', 'using', 'very', 'was',
  'were', 'what', 'when', 'where', 'which', 'while', 'who', 'why', 'work', 'working',
  'years', 'year', 'experience', 'role', 'team', 'ability', 'strong', 'good', 'well',
  'looking', 'join', 'required', 'preferred', 'skills', 'knowledge', 'understanding'
]);

const LEVEL_CONFIG = {
  entry: { minWords: 150, idealWords: 300, minYears: 0, minMetrics: 1, minVerbs: 3 },
  mid: { minWords: 220, idealWords: 450, minYears: 2, minMetrics: 2, minVerbs: 5 },
  senior: { minWords: 300, idealWords: 600, minYears: 3, minMetrics: 4, minVerbs: 7 },
  executive: { minWords: 350, idealWords: 700, minYears: 4, minMetrics: 5, minVerbs: 8 }
};

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasSkillInText(resumeLower, skill) {
  const key = skill.toLowerCase();
  const aliases = SKILL_ALIASES[key] || [key];
  return aliases.some((alias) => {
    if (alias.startsWith('\\b')) {
      return new RegExp(alias, 'i').test(resumeLower);
    }
    if (/[^a-z0-9\s]/i.test(alias)) {
      return resumeLower.includes(alias);
    }
    return new RegExp(`\\b${escapeRegex(alias)}\\b`, 'i').test(resumeLower);
  });
}

function getSkillsForJob(jobTitle) {
  if (!jobTitle) return jobSkills['web developer'];
  const titleLower = jobTitle.toLowerCase().trim();
  if (jobSkills[titleLower]) return jobSkills[titleLower];
  for (const job of Object.keys(jobSkills)) {
    if (titleLower.includes(job) || job.includes(titleLower)) {
      return jobSkills[job];
    }
  }
  return jobSkills['software developer'];
}

function analyzeContactInfo(resume) {
  return {
    email: /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(resume),
    phone: /(\+?\d{1,3}[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/.test(resume),
    linkedin: /linkedin\.com\/in\/|linkedin\.com/i.test(resume),
    github: /github\.com|gitlab\.com|portfolio|behance\.net|dribbble\.com/i.test(resume)
  };
}

function analyzeJobDescription(resumeLower, jobDescription) {
  if (!jobDescription || !jobDescription.trim()) {
    return {
      provided: false,
      matchPercent: null,
      matchedTerms: [],
      missingTerms: []
    };
  }

  const jdTokens = jobDescription
    .toLowerCase()
    .replace(/[^a-z0-9+#./-\s]/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^[.-]+|[.-]+$/g, ''))
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));

  const freq = new Map();
  for (const token of jdTokens) {
    freq.set(token, (freq.get(token) || 0) + 1);
  }

  // Prioritize technical / repeated terms (up to 20 key terms)
  const topTerms = [...freq.entries()]
    .sort((a, b) => b[1] - a[1] || b[0].length - a[0].length)
    .slice(0, 20)
    .map(([term]) => term);

  const matchedTerms = topTerms.filter((term) => hasSkillInText(resumeLower, term));
  const missingTerms = topTerms.filter((term) => !hasSkillInText(resumeLower, term));
  const matchPercent = topTerms.length > 0 ? Math.round((matchedTerms.length / topTerms.length) * 100) : 0;

  return {
    provided: true,
    matchPercent,
    matchedTerms,
    missingTerms
  };
}

function analyzeImpactAndVerbs(resume) {
  const resumeLower = resume.toLowerCase();
  const lines = resume.split('\n').map((l) => l.trim()).filter(Boolean);
  const bulletLines = lines.filter((l) => /^[-•*]\s+/.test(l));
  const metricPattern = /\d+%|\$\d+[kKmMbB]?|\d+\+|\b\d+x\b|\b(increased|improved|achieved|reduced|grew|boosted|saved|cut|accelerated)\b/i;

  const quantifiedBullets = bulletLines.filter((l) => metricPattern.test(l)).length;
  const totalMetrics = (resume.match(/\d+%|\$\d+[kKmMbB]?|\d+\+|\b\d+x\b/g) || []).length;
  const actionVerbsFound = ACTION_VERBS.filter((v) => new RegExp(`\\b${v}\\b`, 'i').test(resumeLower));
  const weakPhrasesFound = WEAK_PHRASES.filter((p) => resumeLower.includes(p));
  const clichesFound = CLICHE_PHRASES.filter((c) => resumeLower.includes(c));

  return {
    totalBullets: bulletLines.length,
    quantifiedBullets,
    totalMetrics,
    actionVerbsFound,
    weakPhrasesFound,
    clichesFound
  };
}

function calculateATSScore(resume, jobRole, experienceLevel = 'mid') {
  const cfg = LEVEL_CONFIG[experienceLevel] || LEVEL_CONFIG.mid;
  let score = 0;
  const resumeLower = resume.toLowerCase();
  const wordCount = resume.split(/\s+/).filter(Boolean).length;
  const contact = analyzeContactInfo(resume);

  if (wordCount < 80) return 15;
  if (wordCount >= cfg.minWords) score += 20;
  else score += 10;

  if (contact.email) score += 12;
  if (contact.phone) score += 8;
  if (contact.linkedin || contact.github) score += 10;

  const requiredSections = ['experience', 'education', 'skills'];
  const foundRequired = requiredSections.filter((s) => resumeLower.includes(s)).length;
  score += foundRequired * 10;

  const impact = analyzeImpactAndVerbs(resume);
  score += Math.min(impact.actionVerbsFound.length * 3, 15);

  const hasYears = resume.match(/\b(19|20)\d{2}\b/g) || [];
  if (hasYears.length >= 2) score += 10;
  else if (hasYears.length === 1) score += 5;

  if (impact.clichesFound.length > 2) score -= 5;

  return Math.max(Math.min(Math.round(score), 100), 0);
}

function calculateKeywordMatch(resume, jobRole) {
  const keywords = getSkillsForJob(jobRole);
  const resumeLower = resume.toLowerCase();
  const matchedCount = keywords.filter((keyword) => hasSkillInText(resumeLower, keyword)).length;
  return keywords.length > 0 ? Math.min(Math.round((matchedCount / keywords.length) * 100), 100) : 0;
}

function calculateSkillsMatch(resume, jobRole) {
  return calculateKeywordMatch(resume, jobRole);
}

function calculateExperience(resume, experienceLevel = 'mid') {
  const cfg = LEVEL_CONFIG[experienceLevel] || LEVEL_CONFIG.mid;
  let score = 0;
  const resumeLower = resume.toLowerCase();
  const impact = analyzeImpactAndVerbs(resume);

  const verbRatio = Math.min(impact.actionVerbsFound.length / Math.max(cfg.minVerbs, 1), 1);
  score += Math.round(verbRatio * 30);

  if (/experience|work history|employment|professional experience/i.test(resume)) {
    score += 20;
  }

  const yearMatches = resume.match(/\b(19|20)\d{2}\b/g) || [];
  if (yearMatches.length >= Math.max(2, cfg.minYears)) score += 25;
  else if (yearMatches.length >= 1) score += 12;

  const titleKeywords = ['engineer', 'developer', 'manager', 'analyst', 'lead', 'consultant', 'specialist', 'architect', 'director', 'designer'];
  const titleCount = titleKeywords.filter((t) => new RegExp(`\\b${t}\\b`, 'i').test(resumeLower)).length;
  score += Math.min(titleCount * 5, 15);

  if (impact.totalMetrics >= cfg.minMetrics) score += 10;
  else if (impact.totalMetrics > 0) score += 5;

  return Math.max(Math.min(score, 100), 0);
}

function calculateEducation(resume) {
  let score = 0;
  const resumeLower = resume.toLowerCase();
  if (/education|degree|bachelor|master|phd|b\.?tech|b\.?s\.?|m\.?s\.?|associate|diploma/i.test(resume)) {
    score += 45;
  }

  const institutionKeywords = ['university', 'college', 'institute', 'school', 'academy'];
  const institutionCount = institutionKeywords.filter((k) => resumeLower.includes(k)).length;
  score += Math.min(institutionCount * 15, 30);

  if (/gpa|cgpa|honors|distinction|cum laude|dean|scholarship|certif/i.test(resume)) {
    score += 25;
  }

  return Math.max(Math.min(score, 100), 0);
}

function calculateProjects(resume) {
  let score = 0;
  const resumeLower = resume.toLowerCase();
  if (/projects|portfolio|open source|capstone|built|developed/i.test(resume)) {
    score += 30;
  }

  const impact = analyzeImpactAndVerbs(resume);
  score += Math.min((impact.totalMetrics + impact.quantifiedBullets) * 6, 35);

  const techKeywords = ['api', 'database', 'cloud', 'framework', 'library', 'module', 'component', 'algorithm', 'optimization', 'automation', 'deployment', 'architecture'];
  const techCount = techKeywords.filter((k) => resumeLower.includes(k)).length;
  score += Math.min(techCount * 5, 35);

  return Math.max(Math.min(score, 100), 0);
}

function calculateKeywordsATS(resume, jobRole, experienceLevel = 'mid') {
  const keywordScore = calculateKeywordMatch(resume, jobRole);
  const atsScore = calculateATSScore(resume, jobRole, experienceLevel);
  return Math.round((keywordScore * 0.55) + (atsScore * 0.45));
}

function calculateFormattingScore(resume) {
  let score = 15;
  const lines = resume.split('\n').filter((l) => l.trim()).length;
  const wordCount = resume.split(/\s+/).filter(Boolean).length;

  if (lines < 5) return 15;
  if (lines < 12) score += 20;
  else if (lines < 22) score += 35;
  else score += 45;

  const bulletPoints = (resume.match(/^[-•*]\s/gm) || []).length;
  if (bulletPoints >= 5) score += 20;
  else if (bulletPoints >= 2) score += 10;

  const specialChars = resume.match(/[^a-zA-Z0-9\s\-.,@()/:\n'+#%$•*]/g) || [];
  const specialRatio = specialChars.length / Math.max(wordCount, 1);
  if (specialRatio > 0.15) score -= 25;
  else if (specialRatio > 0.08) score -= 10;
  else score += 10;

  const excessiveSpaces = (resume.match(/  +/g) || []).length;
  if (excessiveSpaces > 8) score -= 10;
  else score += 10;

  return Math.max(Math.min(score, 100), 0);
}

function calculateContentQuality(resume, experienceLevel = 'mid') {
  const cfg = LEVEL_CONFIG[experienceLevel] || LEVEL_CONFIG.mid;
  let score = 10;
  const wordCount = resume.split(/\s+/).filter(Boolean).length;
  const impact = analyzeImpactAndVerbs(resume);

  if (wordCount >= cfg.idealWords) score += 35;
  else if (wordCount >= cfg.minWords) score += 25;
  else if (wordCount >= 100) score += 15;

  score += Math.min(impact.totalMetrics * 6 + impact.quantifiedBullets * 4, 30);
  score += Math.min(impact.actionVerbsFound.length * 3, 25);

  if (impact.weakPhrasesFound.length > 0) {
    score -= Math.min(impact.weakPhrasesFound.length * 5, 15);
  }
  if (impact.clichesFound.length > 2) {
    score -= 10;
  }

  return Math.max(Math.min(score, 100), 0);
}

function calculateReadability(resume) {
  let score = 15;
  const lines = resume.split('\n').filter((l) => l.trim()).length;
  if (lines < 3) return 15;

  const avgLineLength = resume.length / lines;
  if (avgLineLength >= 35 && avgLineLength <= 110) score += 35;
  else if (avgLineLength <= 150) score += 25;
  else score += 10;

  const bulletPoints = (resume.match(/^[-•*]\s/gm) || []).length;
  if (bulletPoints >= 6) score += 35;
  else if (bulletPoints >= 3) score += 20;

  const paragraphs = (resume.match(/\n\n/g) || []).length;
  if (paragraphs >= 2) score += 15;
  else if (paragraphs === 1) score += 8;

  return Math.max(Math.min(score, 100), 0);
}

function getReadinessLabel(score) {
  if (score >= 85) return 'Excellent — ATS-ready';
  if (score >= 70) return 'Good — strong resume';
  if (score >= 50) return 'Average — room to improve';
  return 'Needs improvement — update your resume';
}

function generatePrioritizedRecommendations({
  resume,
  jobTitle,
  experienceLevel,
  missingSkills,
  contact,
  sectionsMissing,
  impact,
  jdMatch
}) {
  const recs = [];
  const cfg = LEVEL_CONFIG[experienceLevel] || LEVEL_CONFIG.mid;
  const wordCount = resume.split(/\s+/).filter(Boolean).length;

  if (!contact.email || !contact.phone) {
    recs.push({
      priority: 'High',
      category: 'Contact',
      impact: '+8 pts',
      message: `Add missing contact details (${[!contact.email && 'email', !contact.phone && 'phone'].filter(Boolean).join(', ')}) at the top of your resume.`
    });
  }

  if (!contact.linkedin && !contact.github) {
    recs.push({
      priority: 'Medium',
      category: 'Links',
      impact: '+5 pts',
      message: 'Include your LinkedIn or GitHub/Portfolio URL to strengthen recruiter verification.'
    });
  }

  if (sectionsMissing.some((s) => ['experience', 'education', 'skills'].includes(s))) {
    const coreMissing = sectionsMissing.filter((s) => ['experience', 'education', 'skills'].includes(s));
    recs.push({
      priority: 'High',
      category: 'Structure',
      impact: '+10 pts',
      message: `Add standard ATS section headers for: ${coreMissing.map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(', ')}.`
    });
  }

  if (missingSkills.length > 0) {
    recs.push({
      priority: 'High',
      category: 'Skills',
      impact: '+12 pts',
      message: `Add relevant ${jobTitle || 'role'} skills you actually have: ${missingSkills.slice(0, 5).join(', ')}.`
    });
  }

  if (jdMatch.provided && jdMatch.missingTerms.length > 0) {
    recs.push({
      priority: 'High',
      category: 'JD Match',
      impact: '+10 pts',
      message: `Align with the Job Description by incorporating key terms: ${jdMatch.missingTerms.slice(0, 5).join(', ')}.`
    });
  }

  if (impact.totalMetrics < cfg.minMetrics) {
    recs.push({
      priority: 'High',
      category: 'Impact',
      impact: '+8 pts',
      message: `Quantify at least ${cfg.minMetrics} achievements with numbers, percentages, or scale (e.g., "Reduced API latency by 40%").`
    });
  }

  if (impact.weakPhrasesFound.length > 0) {
    recs.push({
      priority: 'Medium',
      category: 'Language',
      impact: '+5 pts',
      message: `Replace passive phrases (${impact.weakPhrasesFound.slice(0, 2).map((p) => `"${p}"`).join(', ')}) with strong action verbs like "Architected", "Engineered", or "Spearheaded".`
    });
  }

  if (impact.totalBullets < 4) {
    recs.push({
      priority: 'Medium',
      category: 'Formatting',
      impact: '+5 pts',
      message: 'Use concise bullet points (- or •) under Experience and Projects for better ATS and recruiter readability.'
    });
  }

  if (wordCount < cfg.minWords) {
    recs.push({
      priority: 'Medium',
      category: 'Depth',
      impact: '+6 pts',
      message: `Expand your resume (${wordCount} words) toward ${cfg.minWords}+ words for ${experienceLevel}-level roles.`
    });
  }

  if (impact.clichesFound.length > 0) {
    recs.push({
      priority: 'Low',
      category: 'Clichés',
      impact: '+3 pts',
      message: `Remove generic buzzwords (${impact.clichesFound.slice(0, 3).join(', ')}) and prove those traits through concrete outcomes.`
    });
  }

  return recs.slice(0, 8);
}

function detectRedFlags(resume, contact, impact) {
  const flags = [];
  const firstPerson = (resume.match(/\b(I|me|my|myself)\b/g) || []).length;
  if (firstPerson > 3) {
    flags.push(`Uses first-person pronouns (${firstPerson} times) — prefer implied-subject action bullets.`);
  }
  if (!contact.email) {
    flags.push('No email address detected.');
  }
  if (impact.weakPhrasesFound.length > 0) {
    flags.push(`Passive phrasing detected: ${impact.weakPhrasesFound.join(', ')}.`);
  }
  if (impact.clichesFound.length > 1) {
    flags.push(`Overused clichés detected: ${impact.clichesFound.join(', ')}.`);
  }
  if ((resume.match(/\b(19|20)\d{2}\b/g) || []).length < 2) {
    flags.push('Few or no dates detected — ATS systems expect clear employment/education timelines.');
  }
  return flags;
}

function performAnalysis(jobTitle, resumeText, experienceLevel = 'mid', jobDescription = '') {
  const text = resumeText || '';
  const resumeLower = text.toLowerCase();
  const level = LEVEL_CONFIG[experienceLevel] ? experienceLevel : 'mid';
  const wordCount = text.split(/\s+/).filter(Boolean).length;

  const allSections = ['experience', 'education', 'skills', 'projects', 'summary', 'certifications', 'achievements'];
  const sectionsFound = allSections.filter((section) => new RegExp(`\\b${section}\\b`, 'i').test(resumeLower));
  const sectionsMissing = allSections.filter((section) => !sectionsFound.includes(section));
  const sectionCount = sectionsFound.length;

  const skills = getSkillsForJob(jobTitle);
  const foundSkills = skills.filter((skill) => hasSkillInText(resumeLower, skill));
  const missingSkills = skills.filter((skill) => !hasSkillInText(resumeLower, skill));

  const contactCheck = analyzeContactInfo(text);
  const impactAnalysis = analyzeImpactAndVerbs(text);
  const jdMatch = analyzeJobDescription(resumeLower, jobDescription);
  const redFlags = detectRedFlags(text, contactCheck, impactAnalysis);

  const atsScore = calculateATSScore(text, jobTitle, level);
  const keywordMatch = calculateKeywordMatch(text, jobTitle);
  const formattingScore = calculateFormattingScore(text);
  const contentQuality = calculateContentQuality(text, level);
  const readabilityScore = calculateReadability(text);
  const skillsMatch = jdMatch.provided
    ? Math.round((keywordMatch * 0.65) + (jdMatch.matchPercent * 0.35))
    : keywordMatch;
  const experience = calculateExperience(text, level);
  const education = calculateEducation(text);
  const projects = calculateProjects(text);
  const keywordsATS = calculateKeywordsATS(text, jobTitle, level);

  const overallScore = Math.round(
    (skillsMatch * 0.3) +
    (experience * 0.2) +
    (education * 0.15) +
    (projects * 0.15) +
    (formattingScore * 0.1) +
    (keywordsATS * 0.1)
  );

  const skillScore = skills.length > 0 ? Math.round((foundSkills.length / skills.length) * 100) : 0;
  const readinessLabel = getReadinessLabel(overallScore);

  const prioritizedRecommendations = generatePrioritizedRecommendations({
    resume: text,
    jobTitle,
    experienceLevel: level,
    missingSkills,
    contact: contactCheck,
    sectionsMissing,
    impact: impactAnalysis,
    jdMatch
  });

  const recommendations = prioritizedRecommendations.map((r) => r.message);

  return {
    wordCount,
    sectionCount,
    sectionsFound,
    sectionsMissing,
    experienceLevel: level,
    foundSkills,
    missingSkills,
    atsScore,
    keywordMatch: Math.round(keywordMatch),
    formattingScore,
    formatting: formattingScore,
    contentQuality,
    readabilityScore,
    skillScore,
    skillsMatch: Math.round(skillsMatch),
    experience: Math.round(experience),
    education: Math.round(education),
    projects: Math.round(projects),
    keywordsATS: Math.round(keywordsATS),
    overallScore,
    readinessLabel,
    contactCheck,
    impactAnalysis,
    jdMatch,
    redFlags,
    prioritizedRecommendations,
    recommendations
  };
}

module.exports = {
  performAnalysis,
  getSkillsForJob,
  calculateATSScore,
  calculateKeywordMatch,
  calculateFormattingScore,
  calculateContentQuality,
  calculateReadability,
  generateRecommendations: (resume, jobTitle, foundSkills, missingSkills) =>
    generatePrioritizedRecommendations({
      resume,
      jobTitle,
      experienceLevel: 'mid',
      missingSkills,
      contact: analyzeContactInfo(resume),
      sectionsMissing: ['experience', 'education', 'skills'].filter((s) => !resume.toLowerCase().includes(s)),
      impact: analyzeImpactAndVerbs(resume),
      jdMatch: { provided: false, missingTerms: [] }
    }).map((r) => r.message)
};
