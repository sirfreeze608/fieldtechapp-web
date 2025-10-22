import React from 'react';
import { Case, Task, KnowledgeArticle, User, CaseStatus, TaskStatus } from '../types';

interface DashboardViewProps {
  cases: Case[];
  tasks: Task[];
  articles: KnowledgeArticle[];
  currentUser: User;
  onNavigateToCase: (caseId: string) => void;
  onNavigateToTask: (taskId: string) => void;
}

// Fix: Replaced JSX.Element with React.ReactElement to resolve namespace issue.
const StatCard: React.FC<{ title: string; value: number; icon: React.ReactElement }> = ({ title, value, icon }) => (
  <div className="bg-gray-800 p-4 rounded-lg flex items-center gap-4 border border-gray-700">
    <div className="text-blue-400">{icon}</div>
    <div>
      <p className="text-3xl font-bold">{value}</p>
      <p className="text-sm text-gray-400">{title}</p>
    </div>
  </div>
);

const DashboardView: React.FC<DashboardViewProps> = ({ cases, tasks, articles, currentUser, onNavigateToCase, onNavigateToTask }) => {
  const myOpenCases = cases.filter(c => 
    c.assignedTo.includes(currentUser.id) && 
    (c.status === CaseStatus.OPEN || c.status === CaseStatus.IN_PROGRESS)
  );

  const myPendingTasks = tasks.filter(t => 
    t.assigneeId === currentUser.id &&
    (t.status === TaskStatus.PENDING || t.status === TaskStatus.IN_PROGRESS)
  );

  const stats = {
    openCases: cases.filter(c => c.status === CaseStatus.OPEN).length,
    inProgressTasks: tasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length,
    kbArticles: articles.length,
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Welcome back, {currentUser.name}!</h1>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Open Cases" value={stats.openCases} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>} />
        <StatCard title="In-Progress Tasks" value={stats.inProgressTasks} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>} />
        <StatCard title="Knowledge Articles" value={stats.kbArticles} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>} />
      </div>

      {/* My Cases and Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* My Open Cases */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-bold mb-4">My Open Cases</h2>
          <div className="space-y-3">
            {myOpenCases.length > 0 ? (
              myOpenCases.map(c => (
                <div key={c.id} onClick={() => onNavigateToCase(c.id)} className="bg-gray-700/50 p-3 rounded-lg cursor-pointer hover:bg-gray-700">
                  <p className="font-semibold text-blue-300">{c.id}</p>
                  <p className="text-gray-200">{c.title}</p>
                  <p className="text-xs text-gray-400">{c.customer}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No open cases assigned to you.</p>
            )}
          </div>
        </div>

        {/* My Pending Tasks */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-bold mb-4">My Pending Tasks</h2>
           <div className="space-y-3">
            {myPendingTasks.length > 0 ? (
              myPendingTasks.map(t => (
                <div key={t.id} onClick={() => onNavigateToTask(t.id)} className="bg-gray-700/50 p-3 rounded-lg cursor-pointer hover:bg-gray-700">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold text-gray-200">{t.title}</p>
                    {t.dueDate && <span className="text-xs bg-gray-600 px-2 py-1 rounded-full">{t.dueDate}</span>}
                  </div>
                   <p className="text-sm text-gray-400">{t.status}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">You have no pending tasks.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;