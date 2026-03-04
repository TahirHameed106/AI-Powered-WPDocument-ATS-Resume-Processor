import Link from 'next/link';
import { FileText, Brain, Settings, ArrowRight, BarChart3, Clock } from 'lucide-react';

export default function DashboardPage() {
  const quickActions = [
    { href: '/document-editor', icon: FileText, label: 'Upload Document', desc: 'Start a new batch edit session', color: 'bg-blue-600' },
    { href: '/resume-optimizer', icon: Brain, label: 'Optimize Resume', desc: 'Match resume to a job description', color: 'bg-purple-600' },
    { href: '/starting-window', icon: Settings, label: 'Set Preferences', desc: 'Configure formatting rules', color: 'bg-green-600' },
  ];

  const stats = [
    { label: 'Documents Processed', value: '—', icon: FileText },
    { label: 'Resumes Optimized', value: '—', icon: Brain },
    { label: 'Avg ATS Score', value: '—', icon: BarChart3 },
    { label: 'Last Activity', value: '—', icon: Clock },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome to your AI Document Processor</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-gray-500">{stat.label}</p>
                <Icon className="h-4 w-4 text-gray-400" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="mb-10">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.href}
                href={action.href}
                className="group flex items-center gap-4 p-5 bg-white rounded-xl border border-gray-200 hover:shadow-md hover:border-blue-200 transition-all"
              >
                <div className={`p-3 ${action.color} rounded-xl`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{action.label}</p>
                  <p className="text-sm text-gray-500">{action.desc}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Getting Started */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Getting Started</h2>
        <p className="text-gray-600 mb-6">Follow these steps to make the most of AI Document Processor:</p>
        <div className="space-y-3">
          {[
            { step: '1', text: 'Set your formatting preferences in the Starting Window', href: '/starting-window' },
            { step: '2', text: 'Upload a document and apply AI batch edits', href: '/document-editor' },
            { step: '3', text: 'Upload your resume and a job description to get an ATS score', href: '/resume-optimizer' },
          ].map((item) => (
            <Link key={item.step} href={item.href} className="flex items-center gap-4 p-3 bg-white rounded-lg hover:shadow-sm transition-all">
              <span className="h-8 w-8 flex-shrink-0 flex items-center justify-center bg-blue-600 text-white text-sm font-bold rounded-full">
                {item.step}
              </span>
              <p className="text-sm text-gray-700 flex-1">{item.text}</p>
              <ArrowRight className="h-4 w-4 text-gray-400" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
