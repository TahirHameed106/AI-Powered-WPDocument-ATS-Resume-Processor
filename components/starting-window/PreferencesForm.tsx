'use client';

import { useState, useEffect } from 'react';
import { Save, RotateCcw } from 'lucide-react';
import { UserPreferences } from '@/lib/types';

const FONT_FAMILIES = ['Arial', 'Times New Roman', 'Calibri', 'Georgia', 'Helvetica', 'Verdana', 'Garamond'];

const DEFAULT_PREFERENCES: UserPreferences = {
  userId: 'default-user',
  fontFamily: 'Arial',
  fontSize: 12,
  lineSpacing: 1.5,
  marginTop: 25,
  marginBottom: 25,
  marginLeft: 25,
  marginRight: 25,
  primaryColor: '#1a1a2e',
  secondaryColor: '#4a9eff',
};

export default function PreferencesForm() {
  const [prefs, setPrefs] = useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/user-preferences?userId=default-user')
      .then(r => r.json())
      .then(data => {
        setPrefs({ ...DEFAULT_PREFERENCES, ...data });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch('/api/user-preferences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(prefs),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error('Failed to save preferences:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setPrefs(DEFAULT_PREFERENCES);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Typography */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Typography</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Font Family</label>
            <select
              value={prefs.fontFamily}
              onChange={(e) => setPrefs({ ...prefs, fontFamily: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {FONT_FAMILIES.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Font Size (pt)</label>
            <input
              type="number"
              min={8}
              max={24}
              value={prefs.fontSize}
              onChange={(e) => setPrefs({ ...prefs, fontSize: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Line Spacing</label>
            <select
              value={prefs.lineSpacing}
              onChange={(e) => setPrefs({ ...prefs, lineSpacing: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={1}>Single (1.0)</option>
              <option value={1.15}>1.15</option>
              <option value={1.5}>1.5</option>
              <option value={2}>Double (2.0)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Margins */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Page Margins (mm)</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {(['marginTop', 'marginBottom', 'marginLeft', 'marginRight'] as const).map((key) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                {key.replace('margin', '')}
              </label>
              <input
                type="number"
                min={5}
                max={50}
                value={prefs[key]}
                onChange={(e) => setPrefs({ ...prefs, [key]: Number(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Color Scheme</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Primary Color</label>
            <div className="flex gap-2 items-center">
              <input
                type="color"
                value={prefs.primaryColor}
                onChange={(e) => setPrefs({ ...prefs, primaryColor: e.target.value })}
                className="h-10 w-16 rounded border border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={prefs.primaryColor}
                onChange={(e) => setPrefs({ ...prefs, primaryColor: e.target.value })}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Secondary Color</label>
            <div className="flex gap-2 items-center">
              <input
                type="color"
                value={prefs.secondaryColor}
                onChange={(e) => setPrefs({ ...prefs, secondaryColor: e.target.value })}
                className="h-10 w-16 rounded border border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={prefs.secondaryColor}
                onChange={(e) => setPrefs({ ...prefs, secondaryColor: e.target.value })}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview</h3>
        <div
          className="border-2 border-dashed border-gray-200 rounded-lg p-6"
          style={{
            fontFamily: prefs.fontFamily,
            fontSize: `${prefs.fontSize}pt`,
            lineHeight: prefs.lineSpacing,
            paddingTop: `${prefs.marginTop}px`,
            paddingBottom: `${prefs.marginBottom}px`,
            paddingLeft: `${prefs.marginLeft}px`,
            paddingRight: `${prefs.marginRight}px`,
          }}
        >
          <h4 style={{ color: prefs.primaryColor }} className="font-bold text-lg mb-2">John Doe</h4>
          <p style={{ color: prefs.secondaryColor }} className="mb-2">Software Engineer</p>
          <p className="text-gray-700">This is a preview of your document formatting. The text will appear using your selected font family, size, and line spacing settings.</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 justify-end">
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <RotateCcw className="h-4 w-4" />
          Reset to Defaults
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          <Save className="h-4 w-4" />
          {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Preferences'}
        </button>
      </div>
    </div>
  );
}
