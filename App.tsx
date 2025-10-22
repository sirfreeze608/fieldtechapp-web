import React, { useState, useEffect } from 'react';
import { MOCK_CASES, MOCK_CONVERSATIONS, MOCK_MESSAGES, USERS, MOCK_KB_ARTICLES, MOCK_TASKS } from './constants';
import { Case, Conversation, ChatMessage, KnowledgeArticle, Task } from './types';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import CaseDetail from './components/CaseDetail';
import ChatPanel from './components/ChatPanel';
import KnowledgeBaseView from './components/KnowledgeBaseView';
import TasksView from './components/TasksView';
import DashboardView from './components/DashboardView';

export type AppView = 'dashboard' | 'cases' | 'knowledge' | 'tasks';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  
  // Case state
  const [cases, setCases] = useState<Case[]>(MOCK_CASES);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  
  // Chat state
  const currentUser = USERS['user-1'];
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [messages, setMessages] = useState<{ [key: string]: ChatMessage[] }>(MOCK_MESSAGES);
  const [unreadCounts, setUnreadCounts] = useState<{ [key: string]: number }>({ 'conv-2': 1 });

  // Knowledge Base state
  const [articles, setArticles] = useState<KnowledgeArticle[]>(MOCK_KB_ARTICLES);

  // Task state
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [preSelectedTaskId, setPreSelectedTaskId] = useState<string | null>(null);

  const selectedCase = cases.find(c => c.id === selectedCaseId) || null;

  const handleUpdateCase = (updatedCase: Case) => {
    setCases(prevCases => prevCases.map(c => c.id === updatedCase.id ? updatedCase : c));
  };
  
  const handleSendMessage = (conversationId: string, text: string) => {
    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      conversationId,
      senderId: currentUser.id,
      text,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => ({
      ...prev,
      [conversationId]: [...(prev[conversationId] || []), newMessage],
    }));

    // Simulate a reply
    setTimeout(() => {
      const conversation = conversations.find(c => c.id === conversationId);
      if (!conversation) return;
      const otherParticipants = conversation.participants.filter(p => p !== currentUser.id);
      if (otherParticipants.length > 0) {
        const replierId = otherParticipants[Math.floor(Math.random() * otherParticipants.length)];
        const replyMessage: ChatMessage = {
          id: `msg-${Date.now() + 1}`,
          conversationId,
          senderId: replierId,
          text: `Roger that, thanks!`,
          timestamp: new Date().toISOString(),
        };
        setMessages(prev => ({ ...prev, [conversationId]: [...(prev[conversationId] || []), replyMessage] }));
        if (!isChatOpen) {
           setUnreadCounts(prev => ({...prev, [conversationId]: (prev[conversationId] || 0) + 1 }));
        }
      }
    }, 1500);
  };
  
  const handleMarkAsRead = (conversationId: string) => {
    setUnreadCounts(prev => ({...prev, [conversationId]: 0}));
  };
  
  const totalUnreadCount = Object.values(unreadCounts).reduce((sum: number, count: number) => sum + count, 0);

  const handleSaveArticle = (articleToSave: KnowledgeArticle) => {
    setArticles(prev => {
        const existing = prev.find(a => a.id === articleToSave.id);
        if (existing) {
            return prev.map(a => a.id === articleToSave.id ? articleToSave : a);
        }
        return [...prev, articleToSave];
    });
  };

  const handleDeleteArticle = (articleId: string) => {
    setArticles(prev => prev.filter(a => a.id !== articleId));
  };

  const handleSaveTask = (taskToSave: Task) => {
     setTasks(prev => {
        const existing = prev.find(t => t.id === taskToSave.id);
        if (existing) {
            return prev.map(t => t.id === taskToSave.id ? taskToSave : t);
        }
        return [...prev, taskToSave];
    });
  };

  const handleNavigateToCase = (caseId: string) => {
    setActiveView('cases');
    setSelectedCaseId(caseId);
  };

  const handleNavigateToTask = (taskId: string) => {
    setActiveView('tasks');
    setPreSelectedTaskId(taskId);
  };

  const renderMainView = () => {
    switch(activeView) {
      case 'dashboard':
        return (
          <DashboardView
            cases={cases}
            tasks={tasks}
            articles={articles}
            currentUser={currentUser}
            onNavigateToCase={handleNavigateToCase}
            onNavigateToTask={handleNavigateToTask}
          />
        );
      case 'cases':
        return (
          <CaseDetail 
            key={selectedCase?.id} 
            caseData={selectedCase} 
            onUpdateCase={handleUpdateCase}
            currentUser={currentUser}
          />
        );
      case 'knowledge':
        return (
          <KnowledgeBaseView 
            articles={articles}
            onSave={handleSaveArticle}
            onDelete={handleDeleteArticle}
            users={USERS}
            currentUser={currentUser}
          />
        );
      case 'tasks':
        return (
          <TasksView
            tasks={tasks}
            users={USERS}
            onSaveTask={handleSaveTask}
            preSelectedTaskId={preSelectedTaskId}
            onClearPreselection={() => setPreSelectedTaskId(null)}
          />
        );
      default:
        return null;
    }
  }

  return (
    <div className="flex flex-col h-screen font-sans bg-gray-900 text-gray-200">
      <Header 
        onToggleChat={() => setIsChatOpen(!isChatOpen)}
        unreadMessageCount={totalUnreadCount}
      />
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar 
          cases={cases} 
          selectedCaseId={selectedCaseId} 
          onSelectCase={setSelectedCaseId}
          activeView={activeView}
          onSetView={setActiveView}
        />
        <main className="flex-1 p-6 overflow-y-auto bg-gray-800/50">
           {renderMainView()}
        </main>
        <ChatPanel
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
          conversations={conversations}
          messages={messages}
          onSendMessage={handleSendMessage}
          onMarkAsRead={handleMarkAsRead}
          unreadCounts={unreadCounts}
          currentUser={currentUser}
          users={USERS}
        />
      </div>
    </div>
  );
};

export default App;