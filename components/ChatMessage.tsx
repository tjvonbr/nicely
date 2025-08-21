import React from 'react';

interface ChatMessageProps {
  message: string;
  sender: string;
  timestamp: Date;
  type: 'user' | 'system' | 'warning';
  isCurrentUser: boolean;
}

export default function ChatMessage({ message, sender, timestamp, type, isCurrentUser }: ChatMessageProps) {
  function formatTime(date: Date) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getMessageStyle = () => {
    switch (type) {
      case 'warning':
        return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      case 'system':
        return 'bg-blue-100 border-blue-300 text-blue-800';
      default:
        return isCurrentUser 
          ? 'bg-blue-500 text-white ml-auto' 
          : 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  const getSenderStyle = () => {
    if (type === 'warning' || type === 'system') {
      return 'text-xs font-semibold text-center';
    }
    return `text-xs font-semibold ${isCurrentUser ? 'text-right' : 'text-left'}`;
  };

  return (
    <div className={`flex flex-col ${isCurrentUser ? 'items-end' : 'items-start'} mb-4`}>
      <div className={`text-xs mb-1 ${getSenderStyle()}`}>
        {type === 'warning' ? '🤖 AI Moderator' : ''}
      </div>
      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg border ${getMessageStyle()}`}>
        <p className="text-sm break-words">{message}</p>
      </div>
    </div>
  );
} 