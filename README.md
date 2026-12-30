# 🎯 AI Resume Analyzer (Advanced ATS & JD Matcher)

**Live Website:** [https://dinesh-resume-analyzer.netlify.app](https://dinesh-resume-analyzer.netlify.app)

An advanced, full-stack **ATS Resume Analyzer & Job Description Matcher** built with HTML/CSS/JavaScript, Node.js, and Netlify Functions. It evaluates resumes across 17+ technical and product roles, compares resumes against custom Job Descriptions, audits quantified impact and action verbs, flags ATS red flags, and generates prioritized recommendations.

---

## ✨ Key Features

- **Live Website & Serverless API:** Hosted on Netlify with a serverless `POST /api/analyze` endpoint ([`netlify/functions/analyze.mjs`](netlify/functions/analyze.mjs)).
- **Weighted ATS Scoring (100 Marks):**
  - **Skills Match** (30 marks) — word-boundary & alias-aware matching (e.g., `JavaScript`/`JS`, `Node.js`/`NodeJS`, `REST API`/`RESTful`, `CI/CD`, `AWS`).
  - **Experience** (20 marks) — experience-level-aware (`entry`, `mid`, `senior`, `executive`) verb, timeline, and impact checks.
  - **Education** (15 marks) — degrees, institutions, GPA/honors, and certifications.
  - **Projects** (15 marks) — technical depth and quantified outcomes.
  - **Formatting** (10 marks) — structure, bullet usage, and whitespace hygiene.
  - **Keywords / ATS** (10 marks) — overall ATS parseability and keyword density.
- **Job Description (JD) Keyword Alignment:** Paste any target job posting to see exact JD keyword match %, matched terms, and missing terms.
- **Quantified Impact & Action Verb Audit:** Counts metrics (`%`, `$`, `x`, `+`), strong action verbs, passive/weak phrases, and clichés.
- **Contact & Section Checklist + Red-Flag Detector:** Checks Email, Phone, LinkedIn, GitHub/Portfolio, core ATS sections, and common ATS pitfalls.
- **Prioritized Recommendations:** Actionable fixes ranked `High`, `Medium`, and `Low` with estimated score impact (`+pts`).
- **PDF Upload & 1-Click Sample Loader:** Extract text from PDF resumes in the browser or load a sample resume & JD in one click.
- **Downloadable Report:** Export a full text breakdown of scores, matched/missing keywords, and recommendations.

---

## 🗂️ Project Structure

```text
Resumeanalyzer/
├── netlify/
│   └── functions/
│       └── analyze.mjs      # Serverless POST /api/analyze endpoint
├── netlify.toml             # Netlify build, functions, and "/" rewrite config
├── resumeanalyser.html      # Frontend UI (PDF extraction, dashboard, tabs)
├── resumeAnalysis.js        # Advanced ATS, JD matching, and impact engine
├── server.js                # Local Express server for development
├── project-report.md        # Project documentation
└── README.md                # Project overview & live link
```

---

## 🚀 Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/dineshkamble9948-web/ResumeAnalyer.git
   cd ResumeAnalyer
   ```
2. Install dependencies (if running the local Express server):
   ```bash
   npm install express cors
   ```
3. Start the server:
   ```bash
   node server.js
   ```
4. Open `http://localhost:3000/resumeanalyser.html` in your browser.

---

## 🔌 API Reference

### `POST /api/analyze`

**Request Body (JSON):**
```json
{
  "jobTitle": "web developer",
  "experienceLevel": "mid",
  "resumeText": "...",
  "jobDescription": "..."
}
```

**Response (JSON):** Returns `overallScore`, `atsScore`, `skillsMatch`, `experience`, `education`, `projects`, `formatting`, `keywordsATS`, `foundSkills`, `missingSkills`, `jdMatch`, `contactCheck`, `impactAnalysis`, `redFlags`, and `prioritizedRecommendations`.
