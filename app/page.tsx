import Link from 'next/link';
import { FileText, Brain, Settings, ArrowRight, Zap, Shield, Target } from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: FileText,
      title: 'Document Batch Editor',
      description: 'Upload PDF/DOCX documents and apply natural language AI commands to edit them in bulk.',
      href: '/document-editor',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: Brain,
      title: 'ATS Resume Optimizer',
      description: 'Match your resume to any job description. Get an ATS score, keyword injection, and tailored optimization.',
      href: '/resume-optimizer',
      color: 'bg-purple-50 text-purple-600',
    },
    {
      icon: Settings,
      title: 'Starting Window',
      description: 'Set global formatting preferences: font, size, margins, and colors applied to all your exports.',
      href: '/starting-window',
      color: 'bg-green-50 text-green-600',
    },
  ];

  const highlights = [
    { icon: Zap, title: 'AI-Powered', desc: 'Gemini 1.5 Flash for intelligent document processing' },
    { icon: Shield, title: 'Client-Side', desc: 'Documents extracted locally — never stored on servers' },
    { icon: Target, title: 'ATS-Compliant', desc: 'Keyword injection and score-driven resume tailoring' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Hero */}
      <div className="text-center mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium mb-6">
          <Brain className="h-4 w-4" />
          AI-Powered Document Processing
        </div>
        <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
          Transform Your Documents<br />
          <span className="text-blue-600">with AI Intelligence</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          Batch-edit any document with natural language commands. Optimize your resume for ATS systems with AI-powered keyword matching and scoring.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/resume-optimizer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-sm"
          >
            Optimize My Resume
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="/document-editor"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-blue-300 hover:text-blue-700 transition-colors"
          >
            Edit a Document
          </Link>
        </div>
      </div>

      {/* Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        {highlights.map((h) => {
          const Icon = h.icon;
          return (
            <div key={h.title} className="flex items-center gap-4 p-5 bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="p-3 bg-gray-50 rounded-lg">
                <Icon className="h-6 w-6 text-gray-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">{h.title}</p>
                <p className="text-sm text-gray-500">{h.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link
              key={feature.href}
              href={feature.href}
              className="group bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg hover:border-blue-200 transition-all"
            >
              <div className={`inline-flex p-3 rounded-xl ${feature.color} mb-5`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-5">{feature.description}</p>
              <span className="inline-flex items-center gap-1 text-blue-600 text-sm font-medium group-hover:gap-2 transition-all">
                Get started <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          );
        })}
      </div>

      {/* CTA */}
      <div className="text-center bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
        <p className="text-blue-100 mb-8 text-lg">Set up your formatting preferences and start processing documents in minutes.</p>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-700 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
        >
          Go to Dashboard
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </div>
  );
}
