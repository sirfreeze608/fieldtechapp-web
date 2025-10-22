import React, { useState, useRef, useEffect } from 'react';
import { Conversation, ChatMessage, User } from '../types';

interface ConversationViewProps {
  conversation: Conversation;
  messages: ChatMessage[];
  currentUser: User;
  users: { [key: string]: User };
  onSendMessage: (conversationId: string, text: string) => void;
  onBack: () => void;
}

const ConversationView: React.FC<ConversationViewProps> = ({ conversation, messages, currentUser, users, onSendMessage, onBack }) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(conversation.id, newMessage.trim());
      setNewMessage('');
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <button onClick={onBack} className="flex items-center gap-2 p-2 text-sm text-blue-400 hover:bg-gray-800 md:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        Back to conversations
      </button>
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map(msg => {
          const sender = users[msg.senderId];
          const isCurrentUser = msg.senderId === currentUser.id;
          return (
            <div key={msg.id} className={`flex items-start gap-3 ${isCurrentUser ? 'flex-row-reverse' : ''}`}>
              <img src={sender.avatarUrl} alt={sender.name} className="w-8 h-8 rounded-full" />
              <div className={`max-w-xs md:max-w-md p-3 rounded-lg ${isCurrentUser ? 'bg-blue-600' : 'bg-gray-700'}`}>
                {!isCurrentUser && <p className="font-semibold text-white text-sm mb-1">{sender.name}</p>}
                <p className="text-gray-200">{msg.text}</p>
                <p className={`text-xs mt-1 ${isCurrentUser ? 'text-blue-200' : 'text-gray-400'} text-right`}>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-700">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={e => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="w-full bg-gray-800 text-gray-200 p-2 rounded-full focus:ring-2 focus:ring-blue-500 focus:outline-none transition px-4"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors disabled:bg-gray-500 shrink-0"
            disabled={!newMessage.trim()}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
};

export default ConversationView;
