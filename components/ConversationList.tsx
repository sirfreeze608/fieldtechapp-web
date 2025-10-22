import React from 'react';
import { Conversation, User, ChatMessage } from '../types';

interface ConversationListProps {
  conversations: Conversation[];
  onSelectConversation: (id: string) => void;
  messages: { [key: string]: ChatMessage[] };
  users: { [key: string]: User };
  currentUser: User;
  unreadCounts: { [key: string]: number };
}

const ConversationList: React.FC<ConversationListProps> = ({ conversations, onSelectConversation, messages, users, currentUser, unreadCounts }) => {

  const getConversationDetails = (conv: Conversation) => {
    if (conv.isGroup) {
      return {
        name: conv.name,
        avatar: <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">{conv.name?.charAt(0)}</div>
      };
    }
    const otherUserId = conv.participants.find(p => p !== currentUser.id);
    const otherUser = otherUserId ? users[otherUserId] : null;
    return {
      name: otherUser?.name || 'Unknown User',
      avatar: <img src={otherUser?.avatarUrl} alt={otherUser?.name} className="h-10 w-10 rounded-full" />
    };
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <ul>
        {conversations.map(conv => {
          const { name, avatar } = getConversationDetails(conv);
          const lastMessage = messages[conv.id]?.[messages[conv.id].length - 1];
          const unreadCount = unreadCounts[conv.id] || 0;

          return (
            <li key={conv.id} className="border-b border-gray-800">
              <button onClick={() => onSelectConversation(conv.id)} className="w-full flex items-center gap-3 text-left p-3 hover:bg-gray-800 transition-colors">
                {avatar}
                <div className="flex-1 overflow-hidden">
                  <div className="flex justify-between items-center">
                    <p className={`font-semibold ${unreadCount > 0 ? 'text-white' : 'text-gray-300'}`}>{name}</p>
                    {lastMessage && <p className="text-xs text-gray-500">{new Date(lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>}
                  </div>
                  <div className="flex justify-between items-start">
                    <p className={`text-sm truncate ${unreadCount > 0 ? 'text-gray-200' : 'text-gray-400'}`}>
                        {lastMessage ? `${lastMessage.senderId === currentUser.id ? 'You: ' : ''}${lastMessage.text}` : 'No messages yet'}
                    </p>
                    {unreadCount > 0 && <span className="bg-blue-500 text-white text-xs font-bold rounded-full px-2 py-0.5">{unreadCount}</span>}
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ConversationList;
