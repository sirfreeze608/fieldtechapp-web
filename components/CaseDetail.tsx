
import React from 'react';
import { Case, LogEntry, User } from '../types';
import CaseInfo from './CaseInfo';
import CaseLog from './CaseLog';
import KnowledgeSearch from './KnowledgeSearch';
import ImageAnalyzer from './ImageAnalyzer';

interface CaseDetailProps {
  caseData: Case | null;
  onUpdateCase: (updatedCase: Case) => void;
  currentUser: User;
}

const CaseDetail: React.FC<CaseDetailProps> = ({ caseData, onUpdateCase, currentUser }) => {
  if (!caseData) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <div className="text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <p className="mt-2 text-lg">Select a case to view details</p>
        </div>
      </div>
    );
  }

  const handleAddLogEntry = (text: string) => {
    const newLogEntry: LogEntry = {
      id: `log-${Date.now()}`,
      userId: currentUser.id,
      timestamp: new Date().toISOString(),
      text,
    };
    const updatedCase = {
      ...caseData,
      log: [...caseData.log, newLogEntry],
    };
    onUpdateCase(updatedCase);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      <div className="lg:col-span-2 flex flex-col gap-6">
        <CaseInfo caseData={caseData} />
        <CaseLog 
          logEntries={caseData.log} 
          onAddEntry={handleAddLogEntry}
          currentUser={currentUser}
        />
      </div>
      <div className="flex flex-col gap-6">
        <KnowledgeSearch />
        <ImageAnalyzer />
      </div>
    </div>
  );
};

export default CaseDetail;
