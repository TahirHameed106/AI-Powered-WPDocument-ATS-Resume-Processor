'use client';

import { useState } from 'react';
import { Wand2, Download, Copy, CheckCircle, AlertCircle } from 'lucide-react';
import { UploadedDocument, BatchEditResponse } from '@/lib/types';
import { countWords } from '@/lib/utils';

interface BatchEditPanelProps {
  document: UploadedDocument;
}

const EXAMPLE_COMMANDS = [
  'Make the tone more professional and formal',
  'Fix all grammar and spelling errors',
  'Summarize each paragraph into 2-3 sentences',
  'Convert all passive voice to active voice',
  'Add transition words between paragraphs',
];

export default function BatchEditPanel({ document: uploadedDoc }: BatchEditPanelProps) {
  const [command, setCommand] = useState('');
  const [result, setResult] = useState<BatchEditResponse | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleBatchEdit = async () => {
    if (!command.trim()) return;

    setIsProcessing(true);
    setError(null);

    try {
      const response = await fetch('/api/batch-edit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documentText: uploadedDoc.content,
          command: command.trim(),
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Processing failed');
      }

      const data: BatchEditResponse = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Processing failed');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopy = () => {
    if (result?.editedText) {
      navigator.clipboard.writeText(result.editedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (!result?.editedText) return;
    const blob = new Blob([result.editedText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `edited-${uploadedDoc.fileName.replace(/\.[^.]+$/, '')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Document Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-50 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-gray-900">{uploadedDoc.wordCount.toLocaleString()}</p>
          <p className="text-xs text-gray-500 mt-1">Words</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-gray-900">{uploadedDoc.content.length.toLocaleString()}</p>
          <p className="text-xs text-gray-500 mt-1">Characters</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-gray-900 uppercase">{uploadedDoc.fileType}</p>
          <p className="text-xs text-gray-500 mt-1">Format</p>
        </div>
      </div>

      {/* Command Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Enter your editing command
        </label>
        <textarea
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          placeholder="e.g., Make the tone more professional, fix grammar errors, summarize paragraphs..."
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
        <div className="flex flex-wrap gap-2 mt-2">
          {EXAMPLE_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              onClick={() => setCommand(cmd)}
              className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleBatchEdit}
        disabled={!command.trim() || isProcessing}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
      >
        <Wand2 className="h-5 w-5" />
        {isProcessing ? 'Processing with AI...' : 'Apply Batch Edit'}
      </button>

      {error && (
        <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {result && (
        <div className="space-y-4">
          {result.changesApplied.length > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-medium text-green-800 mb-2 flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Changes Applied
              </h4>
              <ul className="list-disc list-inside space-y-1">
                {result.changesApplied.map((change, i) => (
                  <li key={i} className="text-sm text-green-700">{change}</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-900">Edited Document</h4>
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-sm px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                >
                  {copied ? <CheckCircle className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-1 text-sm px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  Download
                </button>
              </div>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 max-h-80 overflow-y-auto">
              <pre className="text-sm text-gray-800 whitespace-pre-wrap font-sans">{result.editedText}</pre>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              {countWords(result.editedText).toLocaleString()} words after editing
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
