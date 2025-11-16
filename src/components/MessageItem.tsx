import React from 'react';
import { Message } from '../types';

interface MessageItemProps {
  message: Message;
  onRetry?: (messageId: string) => void;
}

const MessageItem: React.FC<MessageItemProps> = ({ message, onRetry }) => {
  const isUser = message.role === 'user';
  const timestamp = message.timestamp.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  return (
    <div className={`message ${isUser ? 'message-user' : 'message-ai'}`}>
      <div className={`message-bubble ${isUser ? 'message-bubble-user' : 'message-bubble-ai'} ${message.error ? 'message-error' : ''}`}>
        <div className="message-content">
          {message.content || (message.isLoading && 'Thinking...')}
        </div>
        
        {/* Timestamp and Status */}
        <div className={`message-footer ${isUser ? 'message-timestamp-user' : 'message-timestamp-ai'}`}>
          <span className="message-timestamp">{timestamp}</span>
          {message.error && onRetry && (
            <button
              onClick={() => onRetry(message.id)}
              className="retry-btn"
            >
              🔄 Retry
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageItem;