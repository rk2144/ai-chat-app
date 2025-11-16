import React from 'react';
import { useChat } from '../contexts/ChatContext';
import MessageList from './MessageList';
import ChatInput from './ChatInput';

const ChatWindow: React.FC = () => {
  const { activeSession, toggleSidebar } = useChat();

  return (
    <div className="chat-window">
      {/* Header */}
      <div className="chat-header">
        <button
          onClick={toggleSidebar}
          className="menu-btn"
        >
          ☰
        </button>
        <div className="status-indicator"></div>
        <h2 className="chat-title truncate">
          {activeSession?.title || 'AI Chat'}
        </h2>
      </div>

      {/* Messages */}
      <MessageList />

      {/* Input */}
      <ChatInput />
    </div>
  );
};

export default ChatWindow;