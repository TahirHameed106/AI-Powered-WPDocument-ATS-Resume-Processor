import { UserPreferences } from './types';

export function getBatchEditPrompt(documentText: string, command: string, preferences?: UserPreferences): string {
  const prefContext = preferences
    ? `Apply these formatting preferences: font ${preferences.fontFamily} ${preferences.fontSize}pt, line spacing ${preferences.lineSpacing}.`
    : '';

  return `You are a professional document editor. Execute the following command on the document text.

Command: ${command}
${prefContext}

Document Text:
${documentText}

Instructions:
1. Execute the command precisely on the document content
2. Preserve the document's overall structure unless the command says otherwise
3. Return a JSON response with:
   - "editedText": the full edited document text
   - "changesApplied": array of strings describing each change made

Respond ONLY with valid JSON. Do not include markdown code blocks.`;
}

export function getATSOptimizationPrompt(resumeText: string, jobDescription: string): string {
  return `You are an expert ATS (Applicant Tracking System) optimization specialist. Analyze the resume against the job description and produce an ATS-optimized version.

JOB DESCRIPTION:
${jobDescription}

RESUME:
${resumeText}

Instructions:
1. Extract and structure all resume data
2. Calculate an ATS match score (0-100)
3. Identify missing keywords from the JD
4. Inject relevant keywords naturally
5. If the resume has no work experience, promote projects/academics to top (isProjectFirst: true)
6. Return ONLY valid JSON matching this exact structure:

{
  "atsScore": number,
  "isProjectFirst": boolean,
  "matchedKeywords": string[],
  "missingSkills": string[],
  "recommendations": string[],
  "optimizedResume": {
    "personalInfo": {
      "name": string,
      "email": string,
      "phone": string,
      "location": string,
      "linkedin": string,
      "github": string,
      "portfolio": string
    },
    "summary": string,
    "experience": [{
      "company": string,
      "title": string,
      "startDate": string,
      "endDate": string,
      "description": string[],
      "keywords": string[]
    }],
    "education": [{
      "institution": string,
      "degree": string,
      "field": string,
      "graduationDate": string,
      "gpa": string
    }],
    "projects": [{
      "name": string,
      "description": string,
      "technologies": string[],
      "url": string
    }],
    "skills": {
      "technical": string[],
      "soft": string[],
      "tools": string[]
    },
    "certifications": [{
      "name": string,
      "issuer": string,
      "date": string
    }]
  }
}`;
}
