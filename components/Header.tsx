import React from 'react';

interface HeaderProps {
  onToggleChat: () => void;
  unreadMessageCount: number;
}

const Header: React.FC<HeaderProps> = ({ onToggleChat, unreadMessageCount }) => {
  return (
    <header className="flex items-center justify-between p-4 bg-gray-900 border-b border-gray-700 shadow-md">
      <div className="flex items-center space-x-3">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6V3m0 18v-3" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14a2 2 0 100-4 2 2 0 000 4z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h1 className="text-2xl font-bold text-white">FieldTech AI Assistant</h1>
      </div>
      <div className="flex items-center space-x-4">
        <button onClick={onToggleChat} className="relative text-gray-400 hover:text-white focus:outline-none">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          {unreadMessageCount > 0 && (
            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
              {unreadMessageCount}
            </span>
          )}
        </button>
        <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-400">Welcome, Alice</span>
            <img
            className="h-10 w-10 rounded-full border-2 border-blue-400"
            src="https://i.pravatar.cc/150?u=alice"
            alt="User Avatar"
            />
        </div>
      </div>
    </header>
  );
};

export default Header;
