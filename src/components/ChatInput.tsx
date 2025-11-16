import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../contexts/ChatContext';

const ChatInput: React.FC = () => {
  const [message, setMessage] = useState('');
  const { sendMessage, isLoading } = useChat();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      await sendMessage(message);
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [message]);

  return (
    <div className="chat-input-container">
      <form onSubmit={handleSubmit} className="chat-input-form">
        <div className="input-wrapper">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message... (Enter to send, Shift+Enter for new line)"
            disabled={isLoading}
            className="chat-textarea"
            rows={1}
          />
          <div className="char-count">
            {message.length}/4000
          </div>
        </div>
        <button
          type="submit"
          disabled={!message.trim() || isLoading}
          className={`send-btn ${isLoading ? 'send-btn-loading' : ''}`}
        >
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </form>
      <div className="keyboard-hints">
        <div className="hints-container">
          <span className="hint-item">
            <kbd className="kbd-key">Enter</kbd>
            <span>to send</span>
          </span>
          <span className="hint-item">
            <kbd className="kbd-key">Shift</kbd>
            <span>+</span>
            <kbd className="kbd-key">Enter</kbd>
            <span>for new line</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;