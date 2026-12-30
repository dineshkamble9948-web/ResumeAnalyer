const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const {
  performAnalysis,
  getSkillsForJob,
  calculateATSScore,
  calculateKeywordMatch
} = require('../resumeAnalysis');

const STRONG_RESUME = `
Dinesh Kamble
dinesh.kamble@email.com | (555) 234-5678 | linkedin.com/in/dineshkamble | github.com/dineshkamble

PROFESSIONAL SUMMARY
Full-stack Web Developer with 4+ years of experience building React, TypeScript, Node.js, Express, and SQL applications.

SKILLS
HTML, CSS, JavaScript, TypeScript, React, Node.js, Express, MongoDB, SQL, Git, REST API, Responsive Design

EXPERIENCE
Senior Web Developer — Acme Tech (2022 - 2025)
- Architected and deployed a React + Node.js analytics platform for 15,000+ users, improving load speed by 42%.
- Engineered RESTful API endpoints with Express and SQL, reducing average query latency by 35%.
- Automated CI/CD workflows with Git, cutting release regressions by 50%.

PROJECTS
AI Resume Analyzer (2025)
- Built a serverless ATS scoring engine with 99.9% uptime and sub-100ms API response times.

EDUCATION
B.Tech in Computer Science — Indian Institute of Information Technology (2017 - 2021), GPA: 8.7/10
`;

test('performAnalysis returns high scores and contact checks for a strong resume', () => {
  const res = performAnalysis(
    'web developer',
    STRONG_RESUME,
    'mid',
    'Hiring a Web Developer skilled in React, TypeScript, Node.js, Express, SQL, Git, and AWS.'
  );

  assert.ok(res.overallScore >= 75, `Expected overallScore >= 75, got ${res.overallScore}`);
  assert.ok(res.atsScore >= 80, `Expected atsScore >= 80, got ${res.atsScore}`);
  assert.equal(res.contactCheck.email, true);
  assert.equal(res.contactCheck.phone, true);
  assert.equal(res.contactCheck.linkedin, true);
  assert.equal(res.contactCheck.github, true);
  assert.equal(res.jdMatch.provided, true);
  assert.ok(res.jdMatch.matchPercent >= 60);
  assert.ok(res.jdMatch.missingTerms.includes('aws'));
  assert.ok(res.impactAnalysis.totalMetrics >= 4);
  assert.ok(res.impactAnalysis.actionVerbsFound.includes('architected'));
});

test('word-boundary matching avoids false positives like matching R inside React', () => {
  const match = calculateKeywordMatch('Experienced in React, Python, SQL, Pandas, NumPy', 'data analyst');
  const res = performAnalysis('data analyst', 'Experienced in React, Python, SQL, Pandas, NumPy', 'entry');
  assert.ok(match > 0);
  assert.ok(!res.foundSkills.includes('R'), 'Should not match R inside React');
});

test('weak resume triggers red flags and prioritized recommendations', () => {
  const res = performAnalysis('backend developer', 'I worked on stuff and helped with code.', 'mid');
  assert.ok(res.overallScore < 50);
  assert.ok(res.redFlags.length >= 2);
  assert.ok(res.prioritizedRecommendations.length >= 3);
  assert.equal(res.prioritizedRecommendations[0].priority, 'High');
});

test('getSkillsForJob handles unknown roles gracefully', () => {
  const skills = getSkillsForJob('Quantum Blockchain Ninja');
  assert.ok(Array.isArray(skills) && skills.length > 0);
});

test('Netlify function handler validates method, payload, and returns 200 JSON', async () => {
  const fnUrl = pathToFileURL(path.join(__dirname, '..', 'netlify', 'functions', 'analyze.mjs')).href;
  const { default: handler } = await import(fnUrl);

  const getRes = await handler(new Request('http://localhost/api/analyze', { method: 'GET' }));
  assert.equal(getRes.status, 405);

  const badRes = await handler(
    new Request('http://localhost/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobTitle: 'web developer' })
    })
  );
  assert.equal(badRes.status, 400);

  const okRes = await handler(
    new Request('http://localhost/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jobTitle: 'web developer',
        experienceLevel: 'mid',
        resumeText: STRONG_RESUME
      })
    })
  );
  assert.equal(okRes.status, 200);
  const data = await okRes.json();
  assert.ok(data.overallScore >= 75);
});
