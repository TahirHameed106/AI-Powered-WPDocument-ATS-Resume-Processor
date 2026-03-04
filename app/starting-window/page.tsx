import { Settings } from 'lucide-react';
import PreferencesForm from '@/components/starting-window/PreferencesForm';

export default function StartingWindowPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-green-50 rounded-lg">
            <Settings className="h-6 w-6 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Starting Window</h1>
        </div>
        <p className="text-gray-500 ml-14">
          Configure global formatting preferences that will be applied to all your document exports.
        </p>
      </div>
      <PreferencesForm />
    </div>
  );
}
