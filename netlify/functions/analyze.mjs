import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { performAnalysis } = require('../../resumeAnalysis.js');

export default async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  try {
    const { jobTitle, resumeText, experienceLevel, jobDescription } = await req.json();
    if (!jobTitle || !resumeText) {
      return Response.json({ error: 'jobTitle and resumeText are required' }, { status: 400 });
    }

    const analysis = performAnalysis(jobTitle, resumeText, experienceLevel, jobDescription);
    return Response.json(analysis);
  } catch (error) {
    console.error('Analysis error:', error);
    return Response.json({ error: 'Failed to analyze resume' }, { status: 500 });
  }
};

export const config = {
  path: '/api/analyze',
};
