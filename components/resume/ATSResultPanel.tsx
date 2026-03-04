'use client';

import { useState } from 'react';
import { Download, CheckCircle, XCircle, AlertTriangle, TrendingUp, Copy } from 'lucide-react';
import { ATSOptimizationResult } from '@/lib/types';
import { getATSScoreColor, getATSScoreBg } from '@/lib/utils';

interface ATSResultPanelProps {
  result: ATSOptimizationResult;
  fileName: string;
}

export default function ATSResultPanel({ result, fileName }: ATSResultPanelProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'resume' | 'skills'>('overview');
  const [copied, setCopied] = useState(false);

  const resumeText = JSON.stringify(result.optimizedResume, null, 2);

  const handleCopyResume = () => {
    navigator.clipboard.writeText(resumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJSON = () => {
    const blob = new Blob([resumeText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ats-optimized-${fileName.replace(/\.[^.]+$/, '')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const resume = result.optimizedResume;
  const scoreColor = getATSScoreColor(result.atsScore);
  const scoreBg = getATSScoreBg(result.atsScore);

  return (
    <div className="space-y-6">
      {/* Score Card */}
      <div className={`rounded-xl border p-6 ${scoreBg} border-current`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">ATS Match Score</p>
            <p className={`text-5xl font-bold ${scoreColor}`}>{result.atsScore}%</p>
            {result.isProjectFirst && (
              <p className="text-sm text-blue-600 mt-2 flex items-center gap-1">
                <TrendingUp className="h-4 w-4" />
                Project-First layout applied
              </p>
            )}
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Keywords Matched</p>
            <p className="text-2xl font-bold text-gray-900">{result.matchedKeywords.length}</p>
            <p className="text-sm text-gray-600 mt-2">Missing Skills</p>
            <p className="text-2xl font-bold text-red-600">{result.missingSkills.length}</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-4">
          <div className="w-full bg-white/50 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all duration-1000 ${
                result.atsScore >= 80 ? 'bg-green-500' :
                result.atsScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${result.atsScore}%` }}
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-6">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'resume', label: 'Optimized Resume' },
            { id: 'skills', label: 'Skills Analysis' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-4">
          {/* Recommendations */}
          {result.recommendations.length > 0 && (
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Recommendations</h4>
              <div className="space-y-2">
                {result.recommendations.map((rec, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <AlertTriangle className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-blue-800">{rec}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matched Keywords */}
          {result.matchedKeywords.length > 0 && (
            <div>
              <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                Matched Keywords
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.matchedKeywords.map((kw, i) => (
                  <span key={i} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-md font-medium">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Missing Skills */}
          {result.missingSkills.length > 0 && (
            <div>
              <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                <XCircle className="h-4 w-4 text-red-500" />
                Missing Skills
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.missingSkills.map((skill, i) => (
                  <span key={i} className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-md font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'resume' && (
        <div className="space-y-4">
          <div className="flex gap-2 justify-end">
            <button
              onClick={handleCopyResume}
              className="flex items-center gap-1 text-sm px-3 py-1.5 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              {copied ? <CheckCircle className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied!' : 'Copy JSON'}
            </button>
            <button
              onClick={handleDownloadJSON}
              className="flex items-center gap-1 text-sm px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              <Download className="h-4 w-4" />
              Download JSON
            </button>
          </div>

          {/* Resume Preview */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-6">
            {/* Header */}
            <div className="border-b border-gray-100 pb-4">
              <h2 className="text-2xl font-bold text-gray-900">{resume.personalInfo.name}</h2>
              <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-600">
                {resume.personalInfo.email && <span>{resume.personalInfo.email}</span>}
                {resume.personalInfo.phone && <span>• {resume.personalInfo.phone}</span>}
                {resume.personalInfo.location && <span>• {resume.personalInfo.location}</span>}
              </div>
              <div className="flex flex-wrap gap-3 mt-1 text-sm text-blue-600">
                {resume.personalInfo.linkedin && (
                  <a href={resume.personalInfo.linkedin} className="hover:underline">LinkedIn</a>
                )}
                {resume.personalInfo.github && (
                  <a href={resume.personalInfo.github} className="hover:underline">GitHub</a>
                )}
                {resume.personalInfo.portfolio && (
                  <a href={resume.personalInfo.portfolio} className="hover:underline">Portfolio</a>
                )}
              </div>
            </div>

            {/* Summary */}
            {resume.summary && (
              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Summary</h3>
                <p className="text-sm text-gray-700">{resume.summary}</p>
              </div>
            )}

            {/* Project First Layout */}
            {result.isProjectFirst && resume.projects.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Projects</h3>
                <div className="space-y-3">
                  {resume.projects.map((proj, i) => (
                    <div key={i} className="pl-3 border-l-2 border-blue-200">
                      <p className="font-semibold text-gray-900">{proj.name}</p>
                      <p className="text-sm text-gray-600 mt-1">{proj.description}</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {proj.technologies.map((tech, j) => (
                          <span key={j} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">{tech}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Experience */}
            {resume.experience.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Experience</h3>
                <div className="space-y-4">
                  {resume.experience.map((exp, i) => (
                    <div key={i}>
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-gray-900">{exp.title}</p>
                          <p className="text-sm text-gray-600">{exp.company}</p>
                        </div>
                        <p className="text-sm text-gray-500 whitespace-nowrap">{exp.startDate} – {exp.endDate}</p>
                      </div>
                      <ul className="mt-2 space-y-1">
                        {exp.description.map((desc, j) => (
                          <li key={j} className="text-sm text-gray-700 flex items-start gap-2">
                            <span className="text-gray-400 mt-1">•</span>
                            {desc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education */}
            {resume.education.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Education</h3>
                <div className="space-y-2">
                  {resume.education.map((edu, i) => (
                    <div key={i} className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-gray-900">{edu.degree} in {edu.field}</p>
                        <p className="text-sm text-gray-600">{edu.institution}{edu.gpa && ` • GPA: ${edu.gpa}`}</p>
                      </div>
                      <p className="text-sm text-gray-500">{edu.graduationDate}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills */}
            {(resume.skills.technical.length > 0 || resume.skills.tools.length > 0) && (
              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Skills</h3>
                {resume.skills.technical.length > 0 && (
                  <div className="mb-2">
                    <p className="text-xs text-gray-500 mb-1">Technical</p>
                    <div className="flex flex-wrap gap-1">
                      {resume.skills.technical.map((skill, i) => (
                        <span key={i} className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}
                {resume.skills.tools.length > 0 && (
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Tools</p>
                    <div className="flex flex-wrap gap-1">
                      {resume.skills.tools.map((tool, i) => (
                        <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">{tool}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'skills' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              Skills You Have ({result.matchedKeywords.length})
            </h4>
            <div className="space-y-1 max-h-64 overflow-y-auto">
              {result.matchedKeywords.map((kw, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-700 py-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
                  {kw}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <XCircle className="h-5 w-5 text-red-500" />
              Skills to Acquire ({result.missingSkills.length})
            </h4>
            <div className="space-y-1 max-h-64 overflow-y-auto">
              {result.missingSkills.map((skill, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-700 py-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0" />
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
