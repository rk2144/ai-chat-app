import React, { useEffect, useRef } from 'react';
import { useChat } from '../contexts/ChatContext';
import MessageItem from './MessageItem';
import TypingIndicator from './TypingIndicator';

const MessageList: React.FC = () => {
  const { activeSession, isLoading, retryMessage } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeSession?.messages, isLoading]);

  if (!activeSession) {
    return (
      <div className="message-list welcome-screen">
        <div className="welcome-content">
          <div className="welcome-icon">
            💬
          </div>
          <h2 className="welcome-title">Welcome to AI Chat</h2>
          <p className="welcome-text">Start a new chat session to begin conversing with AI</p>
          <p className="welcome-subtext">Your conversations will be automatically saved</p>
        </div>
      </div>
    );
  }

  return (
    <div className="message-list">
      {activeSession.messages.length === 0 ? (
        <div className="empty-chat">
          <div className="empty-chat-content">
            <div className="empty-icon">
              💬
            </div>
            <h3 className="empty-title">No messages yet</h3>
            <p className="empty-text">Start a conversation by sending a message!</p>
          </div>
        </div>
      ) : (
        <div className="message-container">
          {activeSession.messages.map((message) => (
            <MessageItem
              key={message.id}
              message={message}
              onRetry={retryMessage}
            />
          ))}
          {isLoading && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>
      )}
    </div>
  );
};

export default MessageList;