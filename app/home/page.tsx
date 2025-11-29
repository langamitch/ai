'use client'
import React, { useState } from 'react';
import { Settings, X } from 'lucide-react';

export default function Home() {
const [isModalOpen, setIsModalOpen] = useState(false);
const [aiSettings, setAiSettings] = useState({
  codeGeneration: 'openai',
  debugging: 'grok',
  testing: 'gemini'
});

const aiProvider = [
  { value: 'claude', label: 'Claude' },
  { value: 'grok', label: 'Grok' },
  { value: 'openai', label: 'OpenAi' },
  { value: 'gemini', label: 'Gemini' },

 ];

return (
<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
<div className="max-w-2xl w-full">
{/* Main Content */}
<div className="text-center mb-12">
{/* Gradient Circle */}
<div className="flex justify-center mb-8">
<div className="w-48 h-48 rounded-full bg-gradient-to-br from-pink-300 via-orange-300 to-yellow-200 opacity-60 blur-2xl"></div>
</div>

      {/* Text */}
      <h1 className="text-2xl text-gray-800 font-light leading-relaxed px-8">
        Weally assist developer with smart code,
        <br />
        debugging guidance, and seamless testing insights.
      </h1>


    </div>

    {/* Bottom Card */}
    <div className="bg-white rounded-xl shadow-lg p-6 mx-4">
      {/* Input Field */}
      <textarea
        type="text"
        placeholder="Chat with Weally"
        className="w-full mb-4 px-0 py-2 text-gray-600 placeholder-gray-400 bg-transparent border-none focus:outline-none focus:ring-0"
      />

      {/* Action Bar */}
      <div className="flex items-center gap-4">
        {/* Settings Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center"
          aria-label="Settings"
        >
          <Settings className="w-5 h-5 text-gray-700" />
        </button>

        {/* Upload Button */}
        <button
          className="w-12 h-12 rounded-full bg-gray-900 hover:bg-gray-800 transition-colors flex items-center justify-center ml-auto"
          aria-label="Upload"
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 11l5-5m0 0l5 5m-5-5v12"
            />
          </svg>
        </button>
      </div>
    </div>
  </div>

  {/* Modal Overlay */}
{isModalOpen && (
  <div
    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    onClick={() => setIsModalOpen(false)}
  >
    {/* Modal Content */}
    <div
      className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Close Button */}
      <button
        onClick={() => setIsModalOpen(false)}
        className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-gray-100 transition-colors flex items-center justify-center"
        aria-label="Close"
      >
        <X className="w-5 h-5 text-gray-600" />
      </button>

      {/* Modal Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Settings</h2>
        <p className="text-gray-500 mt-1">Customize your AI models</p>
      </div>

      {/* Modal Body */}
      <div className="pt-2">
        <label className="block text-gray-700 mb-2">Code Generation</label>
        <select 
          value={aiSettings.codeGeneration}
          onChange={(e) => setAiSettings({ ...aiSettings, codeGeneration: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
        >
          {aiProvider.map((provider) => (
            <option key={provider.value} value={provider.value}>{provider.label}</option>
          ))}
        </select>

        <label className="block text-gray-700 mb-2 mt-4">Debugging</label>
        <select 
          value={aiSettings.debugging}
          onChange={(e) => setAiSettings({ ...aiSettings, debugging: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
        >
          {aiProvider.map((provider) => (
            <option key={provider.value} value={provider.value}>{provider.label}</option>
          ))}
        </select>

        <label className="block text-gray-700 mb-2 mt-4">Testing</label>
        <select 
          value={aiSettings.testing}
          onChange={(e) => setAiSettings({ ...aiSettings, testing: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
        >
          {aiProvider.map((provider) => (
            <option key={provider.value} value={provider.value}>{provider.label}</option>
          ))}
        </select>
      </div>

      {/* Modal Footer */}
      <div className="mt-6 flex gap-3">
        <button
          onClick={() => setIsModalOpen(false)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-gray-700"
        >
          Cancel
        </button>
        <button
          onClick={() => setIsModalOpen(false)}
          className="flex-1 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
        >
          Save Changes
        </button>
      </div>
    </div>
  </div>
)}

</div>
);
}