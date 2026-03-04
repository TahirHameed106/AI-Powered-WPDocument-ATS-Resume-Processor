'use client';

import { useState, useRef } from 'react';
import { Upload, FileText, X, Briefcase, AlertCircle } from 'lucide-react';
import { formatFileSize } from '@/lib/utils';

interface ResumeUploadProps {
  onResumeExtracted: (text: string, fileName: string) => void;
  onJobDescriptionSet: (jd: string) => void;
}

export default function ResumeUpload({ onResumeExtracted, onJobDescriptionSet }: ResumeUploadProps) {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processResume = async (file: File) => {
    setIsProcessing(true);
    setError(null);

    try {
      const { extractTextFromFile } = await import('@/lib/pdf-worker');
      const text = await extractTextFromFile(file);
      setResumeFile(file);
      onResumeExtracted(text, file.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process resume');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processResume(file);
  };

  const handleJDChange = (value: string) => {
    setJobDescription(value);
    onJobDescriptionSet(value);
  };

  const clearResume = () => {
    setResumeFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Resume Upload */}
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">Upload Resume</h3>
        {!resumeFile ? (
          <div
            className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-blue-400 hover:bg-gray-50 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="mx-auto h-10 w-10 text-gray-400 mb-3" />
            <p className="font-medium text-gray-700">Upload your resume</p>
            <p className="text-sm text-gray-500 mt-1">PDF, DOCX, or TXT</p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.doc,.txt"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
        ) : (
          <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl">
            <FileText className="h-8 w-8 text-green-600 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 truncate">{resumeFile.name}</p>
              <p className="text-sm text-gray-500">{formatFileSize(resumeFile.size)}</p>
            </div>
            <button onClick={clearResume} className="p-1 hover:bg-green-100 rounded-lg transition-colors">
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>
        )}
      </div>

      {isProcessing && (
        <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
          <p className="text-sm text-blue-700">Extracting resume content...</p>
        </div>
      )}

      {/* Job Description */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
          <Briefcase className="h-4 w-4" />
          Job Description
        </label>
        <textarea
          value={jobDescription}
          onChange={(e) => handleJDChange(e.target.value)}
          placeholder="Paste the full job description here. Include requirements, responsibilities, and desired skills..."
          rows={8}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-sm"
        />
        <p className="text-xs text-gray-400 mt-1">{jobDescription.length} characters</p>
      </div>

      {error && (
        <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}
    </div>
  );
}
