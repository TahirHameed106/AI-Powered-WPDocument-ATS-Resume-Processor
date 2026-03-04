'use client';

import { useState } from 'react';
import { Brain, Wand2, AlertCircle } from 'lucide-react';
import ResumeUpload from '@/components/resume/ResumeUpload';
import ATSResultPanel from '@/components/resume/ATSResultPanel';
import { ATSOptimizationResult } from '@/lib/types';

export default function ResumeOptimizerPage() {
  const [resumeText, setResumeText] = useState('');
  const [resumeFileName, setResumeFileName] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [result, setResult] = useState<ATSOptimizationResult | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOptimize = async () => {
    if (!resumeText || !jobDescription) return;

    setIsOptimizing(true);
    setError(null);

    try {
      const response = await fetch('/api/optimize-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText,
          jobDescription,
          fileName: resumeFileName,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Optimization failed');
      }

      const data: ATSOptimizationResult = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Optimization failed');
    } finally {
      setIsOptimizing(false);
    }
  };

  const canOptimize = resumeText.trim() && jobDescription.trim() && !isOptimizing;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-purple-50 rounded-lg">
            <Brain className="h-6 w-6 text-purple-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">ATS Resume Optimizer</h1>
        </div>
        <p className="text-gray-500 ml-14">
          Upload your resume and paste a job description. Our AI will analyze the match, inject keywords, and optimize for ATS systems.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">1. Upload Resume &amp; JD</h2>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <ResumeUpload
              onResumeExtracted={(text, name) => { setResumeText(text); setResumeFileName(name); }}
              onJobDescriptionSet={setJobDescription}
            />
          </div>

          {error && (
            <div className="mt-4 flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <button
            onClick={handleOptimize}
            disabled={!canOptimize}
            className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-4 bg-purple-600 text-white rounded-xl hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold text-lg"
          >
            <Wand2 className="h-5 w-5" />
            {isOptimizing ? 'Optimizing with AI...' : 'Optimize for ATS'}
          </button>

          {!resumeText && (
            <p className="text-xs text-gray-400 text-center mt-2">Upload a resume to continue</p>
          )}
          {resumeText && !jobDescription && (
            <p className="text-xs text-gray-400 text-center mt-2">Paste a job description to continue</p>
          )}
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">2. ATS Analysis Results</h2>
          {result ? (
            <ATSResultPanel result={result} fileName={resumeFileName} />
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col items-center justify-center h-64 text-center">
              <Brain className="h-16 w-16 text-gray-200 mb-4" />
              <p className="text-gray-500 font-medium">ATS analysis will appear here</p>
              <p className="text-sm text-gray-400 mt-2">Upload your resume and add a job description to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
