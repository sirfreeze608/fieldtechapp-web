import React from 'react';
import { Case, CaseStatus } from '../types';
import { AppView } from '../App';

interface SidebarProps {
  cases: Case[];
  selectedCaseId: string | null;
  onSelectCase: (id: string) => void;
  activeView: AppView;
  onSetView: (view: AppView) => void;
}

const getStatusColor = (status: CaseStatus) => {
  switch (status) {
    case CaseStatus.OPEN:
      return 'bg-red-500';
    case CaseStatus.IN_PROGRESS:
      return 'bg-yellow-500';
    case CaseStatus.RESOLVED:
      return 'bg-green-500';
    case CaseStatus.CLOSED:
      return 'bg-gray-500';
    default:
      return 'bg-gray-500';
  }
};

const NavButton: React.FC<{
  label: string;
  viewName: AppView;
  activeView: AppView;
  onSetView: (view: AppView) => void;
  // Fix: Replaced JSX.Element with React.ReactElement to resolve namespace issue.
  icon: React.ReactElement;
}> = ({ label, viewName, activeView, onSetView, icon }) => (
    <button
      onClick={() => onSetView(viewName)}
      className={`flex-1 flex flex-col items-center p-3 text-xs font-medium transition-colors ${
        activeView === viewName
          ? 'text-blue-300 bg-gray-700/50'
          : 'text-gray-400 hover:bg-gray-700/30'
      }`}
    >
      {icon}
      {label}
    </button>
);

const Sidebar: React.FC<SidebarProps> = ({ cases, selectedCaseId, onSelectCase, activeView, onSetView }) => {
  return (
    <aside className="w-1/4 max-w-sm bg-gray-900 border-r border-gray-700 flex flex-col">
      <div className="flex border-b border-gray-700">
        <NavButton
          label="Dashboard"
          viewName="dashboard"
          activeView={activeView}
          onSetView={onSetView}
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>}
        />
        <NavButton
          label="Cases"
          viewName="cases"
          activeView={activeView}
          onSetView={onSetView}
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>}
        />
        <NavButton
          label="Knowledge"
          viewName="knowledge"
          activeView={activeView}
          onSetView={onSetView}
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>}
        />
        <NavButton
          label="Tasks"
          viewName="tasks"
          activeView={activeView}
          onSetView={onSetView}
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>}
        />
      </div>
      
      {activeView === 'cases' && (
        <div className="overflow-y-auto">
          <div className="p-4 border-b border-gray-700">
            <h2 className="text-xl font-semibold">Active Cases</h2>
          </div>
          <nav>
            <ul>
              {cases.map((caseItem) => (
                <li key={caseItem.id} className="border-b border-gray-800">
                  <button
                    onClick={() => onSelectCase(caseItem.id)}
                    className={`w-full text-left p-4 hover:bg-gray-700/50 transition-colors duration-200 focus:outline-none ${
                      selectedCaseId === caseItem.id ? 'bg-blue-600/20' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <p className={`font-bold ${selectedCaseId === caseItem.id ? 'text-blue-300' : 'text-gray-200'}`}>{caseItem.id}</p>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-medium text-gray-400">{caseItem.status}</span>
                        <span className={`h-3 w-3 rounded-full ${getStatusColor(caseItem.status)}`}></span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-400 truncate">{caseItem.title}</p>
                    <p className="text-xs text-gray-500">{caseItem.customer}</p>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;