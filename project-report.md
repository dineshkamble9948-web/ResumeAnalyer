# Resume Analyzer Project Report

## Overview

This project is a simple resume analysis web app composed of three main files:

- `resumeanalyser.html`: The frontend user interface.
- `resumeAnalysis.js`: The resume scoring and analysis logic.
- `server.js`: A minimal Express API server that exposes the analysis endpoint.

The app allows users to paste resume text, upload a PDF resume, and choose a target job role and experience level. It then evaluates the resume using both local client-side heuristics and an API-backed analysis path.

## Frontend (`resumeanalyser.html`)

### Purpose

The HTML file provides the complete user interface and interaction logic for the resume analyzer.

### Key features

- Modern styled UI with responsive design.
- File upload support for PDF resumes using `pdf.js`.
- Form fields for job role, experience level, and resume text input.
- Buttons for analyzing, clearing inputs, and downloading the report.
- A results section showing scores, metrics, keywords, and improvement suggestions.
- Fullscreen modal views for results and resume text.

### Behavior

- Reads PDF files and extracts text using `pdf.js`.
- Sends resume text and job role to the API endpoint at `/api/analyze`.
- If the API fails or times out, it falls back to local analysis implemented in the HTML script.
- Displays a summary of analysis scores and a breakdown in tabs.

## Analysis Logic (`resumeAnalysis.js`)

### Purpose

This file contains the main scoring algorithms used by the backend API.

### Core analysis areas

- ATS compatibility: Evaluates resume structure, contact details, section presence, and use of action verbs.
- Keyword matching: Compares resume text against skills required for the selected job role.
- Experience scoring: Looks for work history markers, dates, titles, and action verbs.
- Education scoring: Detects academic keywords and educational institution references.
- Project scoring: Checks for project-related language, metrics, and technical keywords.
- Formatting, content quality, and readability scoring.

### Score aggregation

The analysis returns multiple component scores and combines them into an overall score. It also generates recommendations based on missing sections, missing skills, weak formatting, and low word count.

## API Server (`server.js`)

### Purpose

Provides a simple HTTP API to analyze resumes from the frontend.

### Key behavior

- Uses Express with CORS enabled.
- Serves static files from the project root.
- Defines a POST endpoint at `/api/analyze`.
- Validates required inputs: `jobTitle` and `resumeText`.
- Calls `performAnalysis` from `resumeAnalysis.js`.
- Returns JSON analysis results or error responses.

### Configuration

- Listens on port `3000` by default.
- Uses `process.env.PORT` if set.

## Architecture Summary

- The frontend is primarily an interactive single-page application contained in `resumeanalyser.html`.
- The backend is a small Node.js service that performs resume scoring and returns JSON.
- The system is designed to work locally with a fallback client-side analysis path when the API is unavailable.

## Strengths

- Clean separation between UI and analysis logic.
- Useful fallback for offline or local file testing.
- Rich score breakdown and user guidance.
- PDF upload support.

## Limitations

- The analysis is heuristic-based and not powered by a true ATS engine.
- Job-role keyword lists are hard-coded, so coverage is limited.
- The frontend contains duplicate scoring logic separate from the backend analysis.
- No authentication or persistence.

## Usage

1. Start the server with Node.js: `node server.js`
2. Open `resumeanalyser.html` in a browser or visit the app if served from Express.
3. Enter a job role and resume text or upload a PDF.
4. Click `Analyze Resume` to see results.

## Improvements

Potential next steps include:

- Consolidate scoring into a shared module used by both frontend and backend.
- Replace heuristics with a data-driven or ML-backed ranking model.
- Add more job roles and configurable skill keyword sets.
- Improve PDF parsing and resume formatting detection.
- Add tests for scoring functions and API behavior.
