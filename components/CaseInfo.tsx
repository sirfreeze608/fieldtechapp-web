
import React from 'react';
import { Case, CaseStatus } from '../types';

interface CaseInfoProps {
  caseData: Case;
}

const getStatusClassNames = (status: CaseStatus) => {
  switch (status) {
    case CaseStatus.OPEN:
      return 'bg-red-500/20 text-red-300 border-red-500/50';
    case CaseStatus.IN_PROGRESS:
      return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50';
    case CaseStatus.RESOLVED:
      return 'bg-green-500/20 text-green-300 border-green-500/50';
    case CaseStatus.CLOSED:
      return 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    default:
      return 'bg-gray-600';
  }
};

const CaseInfo: React.FC<CaseInfoProps> = ({ caseData }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-700">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-2xl font-bold text-white">{caseData.title}</h2>
          <p className="text-sm text-blue-400 font-mono">{caseData.id}</p>
        </div>
        <span className={`px-3 py-1 text-sm font-semibold rounded-full border ${getStatusClassNames(caseData.status)}`}>
          {caseData.status}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <p className="text-gray-400">Customer</p>
          <p className="text-gray-200 font-medium">{caseData.customer}</p>
        </div>
        <div>
          <p className="text-gray-400">Location</p>
          <p className="text-gray-200 font-medium">{caseData.location}</p>
        </div>
      </div>
      <div>
        <p className="text-gray-400">Description</p>
        <p className="text-gray-300 whitespace-pre-wrap">{caseData.description}</p>
      </div>
    </div>
  );
};

export default CaseInfo;
