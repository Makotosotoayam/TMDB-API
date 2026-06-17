import React, { useState } from 'react';
import { X, Key, AlertCircle } from 'lucide-react';
import { getApiKey, setApiKey, DEFAULT_API_KEY } from '../api';

interface SettingsModalProps {
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const [apiKey, setLocalApiKey] = useState(getApiKey());
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setApiKey(apiKey.trim() || DEFAULT_API_KEY);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
      window.location.reload(); // Reload to apply new key
    }, 1000);
  };

  const handleReset = () => {
    setLocalApiKey(DEFAULT_API_KEY);
    setApiKey(DEFAULT_API_KEY);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={onClose}>
      <div 
        className="bg-gray-900 w-full max-w-md rounded-2xl p-6 shadow-2xl border border-gray-700 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-500/20 text-blue-400 rounded-lg">
            <Key className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">API Settings</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">TMDB API Key</label>
            <input 
              type="text" 
              value={apiKey}
              onChange={(e) => setLocalApiKey(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Enter your TMDB API Key"
            />
          </div>

          <div className="flex items-start gap-2 text-sm text-gray-400 bg-gray-800/50 p-3 rounded-lg border border-gray-700/50">
            <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <p>
              The app uses a default public API key. If you experience rate limiting or errors, please enter your own API key from <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">The Movie Database</a>.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button 
              onClick={handleReset}
              className="flex-1 px-4 py-2 bg-gray-800 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors"
            >
              Reset Default
            </button>
            <button 
              onClick={handleSave}
              className="flex-1 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              {saved ? 'Saved!' : 'Save & Reload'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
