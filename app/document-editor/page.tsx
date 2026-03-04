'use client';

import { useState } from 'react';
import { FileText } from 'lucide-react';
import DocumentUpload from '@/components/document/DocumentUpload';
import BatchEditPanel from '@/components/document/BatchEditPanel';
import { UploadedDocument } from '@/lib/types';

export default function DocumentEditorPage() {
  const [document, setDocument] = useState<UploadedDocument | null>(null);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-blue-50 rounded-lg">
            <FileText className="h-6 w-6 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Document Editor</h1>
        </div>
        <p className="text-gray-500 ml-14">
          Upload a PDF, DOCX, or TXT document and apply AI-powered batch edits using natural language commands.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">1. Upload Document</h2>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <DocumentUpload onDocumentExtracted={setDocument} />
          </div>

          {document && (
            <div className="mt-4 bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="font-medium text-gray-900 mb-2">Extracted Content Preview</h3>
              <div className="bg-gray-50 rounded-lg p-3 max-h-48 overflow-y-auto">
                <p className="text-xs text-gray-600 whitespace-pre-wrap">
                  {document.content.substring(0, 500)}{document.content.length > 500 ? '...' : ''}
                </p>
              </div>
            </div>
          )}
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">2. Apply AI Edits</h2>
          {document ? (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <BatchEditPanel document={document} />
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col items-center justify-center h-48 text-center">
              <FileText className="h-12 w-12 text-gray-300 mb-3" />
              <p className="text-gray-500">Upload a document first to enable AI batch editing</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
