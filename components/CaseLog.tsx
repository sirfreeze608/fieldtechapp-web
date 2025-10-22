
import React, { useState, useRef, useEffect } from 'react';
import { LogEntry, User } from '../types';
import { USERS } from '../constants';

interface CaseLogProps {
  logEntries: LogEntry[];
  onAddEntry: (text: string) => void;
  currentUser: User;
}

const CaseLog: React.FC<CaseLogProps> = ({ logEntries, onAddEntry, currentUser }) => {
  const [newEntryText, setNewEntryText] = useState('');
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logEntries]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newEntryText.trim()) {
      onAddEntry(newEntryText.trim());
      setNewEntryText('');
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg flex flex-col h-full border border-gray-700">
      <h3 className="text-lg font-semibold p-4 border-b border-gray-700">Activity Log</h3>
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {logEntries.map((entry) => {
          const user = USERS[entry.userId];
          const isCurrentUser = entry.userId === currentUser.id;
          return (
            <div key={entry.id} className={`flex items-start gap-3 ${isCurrentUser ? 'flex-row-reverse' : ''}`}>
              <img src={user.avatarUrl} alt={user.name} className="w-8 h-8 rounded-full" />
              <div className={`flex-1 p-3 rounded-lg ${isCurrentUser ? 'bg-blue-600/30' : 'bg-gray-700'}`}>
                <div className={`flex items-baseline gap-2 ${isCurrentUser ? 'flex-row-reverse' : ''}`}>
                  <p className="font-semibold text-white">{user.name}</p>
                  <p className="text-xs text-gray-400">{new Date(entry.timestamp).toLocaleTimeString()}</p>
                </div>
                <p className="text-gray-300">{entry.text}</p>
              </div>
            </div>
          );
        })}
        <div ref={logEndRef} />
      </div>
      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-700">
        <div className="flex items-center space-x-2">
          <textarea
            value={newEntryText}
            onChange={(e) => setNewEntryText(e.target.value)}
            placeholder="Add a new log entry..."
            className="w-full bg-gray-700 text-gray-200 p-2 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
            rows={2}
          />
          <button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-500"
            disabled={!newEntryText.trim()}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
};

export default CaseLog;
