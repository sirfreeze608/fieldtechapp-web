
import React, { useState } from 'react';
import { searchKnowledgeBase } from '../services/geminiService';

const KnowledgeSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setResult('');
    const response = await searchKnowledgeBase(query);
    setResult(response);
    setIsLoading(false);
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-4 border border-gray-700 flex flex-col">
      <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
         </svg>
        AI Knowledge Base
      </h3>
      <form onSubmit={handleSearch} className="flex gap-2 mb-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Describe the issue..."
          className="w-full bg-gray-700 text-gray-200 p-2 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
          disabled={isLoading || !query.trim()}
        >
          Search
        </button>
      </form>
      <div className="flex-1 bg-gray-900/50 rounded p-3 text-sm overflow-y-auto min-h-[150px]">
        {isLoading && <p className="text-gray-400 animate-pulse">Searching...</p>}
        {result && <pre className="whitespace-pre-wrap font-sans text-gray-300">{result}</pre>}
         {!isLoading && !result && <p className="text-gray-500">Search results will appear here.</p>}
      </div>
    </div>
  );
};

export default KnowledgeSearch;
