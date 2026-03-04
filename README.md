# AI-Powered Document & ATS Resume Processor

A full-stack Next.js 16 application for AI-powered document batch editing and ATS resume optimization.

## Features

- **Document Batch Editor** – Upload PDF, DOCX, or TXT files; apply natural language AI editing commands powered by Google Gemini
- **ATS Resume Optimizer** – Upload your resume and a job description to get an ATS match score, keyword analysis, and an optimized resume
- **Starting Window / Preferences** – Configure global formatting preferences (font, size, margins, colors) saved to MongoDB

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS (system fonts)
- **Database**: MongoDB via Mongoose
- **AI**: Google Gemini 1.5 Flash
- **PDF parsing**: pdfjs-dist (client-side)
- **DOCX parsing**: mammoth (client-side)

## Getting Started

1. Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Environment Variables

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `GEMINI_API_KEY` | Google Gemini API key |
| `NEXT_PUBLIC_APP_URL` | Public app URL (e.g. `http://localhost:3000`) |
