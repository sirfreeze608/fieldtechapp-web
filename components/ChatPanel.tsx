import React, { useState, useEffect } from 'react';
import { Conversation, ChatMessage, User } from '../types';
import ConversationList from './ConversationList';
import ConversationView from './ConversationView';

interface ChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
  conversations: Conversation[];
  messages: { [key: string]: ChatMessage[] };
  onSendMessage: (conversationId: string, text: string) => void;
  onMarkAsRead: (conversationId: string) => void;
  unreadCounts: { [key: string]: number };
  currentUser: User;
  users: { [key: string]: User };
}

const ChatPanel: React.FC<ChatPanelProps> = ({
  isOpen,
  onClose,
  conversations,
  messages,
  onSendMessage,
  onMarkAsRead,
  unreadCounts,
  currentUser,
  users,
}) => {
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);

  useEffect(() => {
    if (activeConversationId) {
      onMarkAsRead(activeConversationId);
    }
  }, [activeConversationId, onMarkAsRead]);

  const handleSelectConversation = (conversationId: string) => {
    setActiveConversationId(conversationId);
  };
  
  const handleBack = () => {
      setActiveConversationId(null);
  }

  const activeConversation = conversations.find(c => c.id === activeConversationId);
  const activeMessages = activeConversationId ? messages[activeConversationId] || [] : [];

  return (
    <aside
      className={`absolute top-0 right-0 h-full w-full max-w-md bg-gray-900 border-l border-gray-700 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <h2 className="text-xl font-semibold">
            {activeConversation ? (activeConversation.name || `Chat with ${activeConversation.participants.filter(p => p !== currentUser.id).map(p => users[p].name).join(', ')}`) : 'Conversations'}
        </h2>
        <button onClick={onClose} className="text-gray-400 hover:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      {activeConversationId && activeConversation ? (
         <ConversationView
            conversation={activeConversation}
            messages={activeMessages}
            currentUser={currentUser}
            users={users}
            onSendMessage={onSendMessage}
            onBack={handleBack}
        />
      ) : (
        <ConversationList
          conversations={conversations}
          onSelectConversation={handleSelectConversation}
          messages={messages}
          users={users}
          currentUser={currentUser}
          unreadCounts={unreadCounts}
        />
      )}
    </aside>
  );
};

export default ChatPanel;
