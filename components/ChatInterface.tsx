'use client';

import React, { useState, useEffect, useRef } from 'react';
import ChatMessage from './ChatMessage';
import { containsSwearWords, getWarningMessage } from '../utils/swearFilter';

interface Message {
  id: string;
  message: string;
  sender: string;
  timestamp: Date;
  type: 'user' | 'system' | 'warning';
  isCurrentUser: boolean;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [currentUser, setCurrentUser] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [userCount, setUserCount] = useState(2); // Simulate 2 users

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize chat with system message
  useEffect(() => {
    const systemMessage: Message = {
      id: '1',
      message: 'Welcome to Nicely! A friendly chat where we encourage kind language. Start chatting below!',
      sender: 'System',
      timestamp: new Date(),
      type: 'system',
      isCurrentUser: false
    };
    setMessages([systemMessage]);
  }, []);

  // Generate a random user ID if not set
  useEffect(() => {
    if (!currentUser) {
      const userId = `User_${Math.random().toString(36).substr(2, 9)}`;
      setCurrentUser(userId);
    }
  }, [currentUser]);

  const sendMessageToAPI = async (message: string, sender: string) => {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message, sender }),
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error sending message:', error);
      return { success: false, error: 'Failed to send message' };
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    setIsLoading(true);

    // Check for swear words locally first
    if (containsSwearWords(inputMessage)) {
      // Add warning message
      const warningMessage: Message = {
        id: Date.now().toString(),
        message: getWarningMessage(),
        sender: 'AI Moderator',
        timestamp: new Date(),
        type: 'warning',
        isCurrentUser: false
      };
      setMessages(prev => [...prev, warningMessage]);
      setInputMessage('');
      setIsLoading(false);
      return;
    }

    // Send message to API for validation
    const apiResponse = await sendMessageToAPI(inputMessage, currentUser);
    
    if (!apiResponse.success) {
      // API also detected swear words (double-check)
      const warningMessage: Message = {
        id: Date.now().toString(),
        message: apiResponse.warning || getWarningMessage(),
        sender: 'AI Moderator',
        timestamp: new Date(),
        type: 'warning',
        isCurrentUser: false
      };
      setMessages(prev => [...prev, warningMessage]);
      setInputMessage('');
      setIsLoading(false);
      return;
    }

    // Message is clean, add it to chat
    const newMessage: Message = {
      id: Date.now().toString(),
      message: inputMessage,
      sender: currentUser,
      timestamp: new Date(),
      type: 'user',
      isCurrentUser: true
    };

    setMessages(prev => [...prev, newMessage]);
    setInputMessage('');

    // Simulate other user response (for demo purposes)
    setTimeout(() => {
      const otherUserMessage: Message = {
        id: (Date.now() + 1).toString(),
        message: `Thanks for the nice message! I'm another user in the chat.`,
        sender: 'Other User',
        timestamp: new Date(),
        type: 'user',
        isCurrentUser: false
      };
      setMessages(prev => [...prev, otherUserMessage]);
    }, 1000);

    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full w-full rounded-lg shadow-lg">
      {/* Messages Container */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-2">
          {messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              message={msg.message}
              sender={msg.sender}
              timestamp={msg.timestamp}
              type={msg.type}
              isCurrentUser={msg.isCurrentUser}
            />
          ))}
        </div>
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-gray-200 rounded-b-lg">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here... (Be nice!)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isLoading}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Sending...' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  );
} 