import React, { useState } from 'react';
import { useChat } from '../contexts/ChatContext';

const Sidebar: React.FC = () => {
  const {
    sessions,
    activeSession,
    createNewSession,
    switchSession,
    renameSession,
    deleteSession,
    exportChatHistory,
    isSidebarOpen,
    toggleSidebar
  } = useChat();

  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const handleRenameStart = (sessionId: string, currentTitle: string) => {
    setEditingSessionId(sessionId);
    setEditTitle(currentTitle);
  };

  const handleRenameSave = (sessionId: string) => {
    if (editTitle.trim()) {
      renameSession(sessionId, editTitle.trim());
    }
    setEditingSessionId(null);
    setEditTitle('');
  };

  const handleRenameCancel = () => {
    setEditingSessionId(null);
    setEditTitle('');
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="sidebar-overlay"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div className={`sidebar ${isSidebarOpen ? 'sidebar-open' : ''}`}>
        {/* Header */}
        <div className="sidebar-header">
          <div className="flex items-center justify-between">
            <h1 className="sidebar-title">AI Chat</h1>
            <button
              onClick={toggleSidebar}
              className="sidebar-close-btn"
            >
              ✕
            </button>
          </div>
          <button
            onClick={createNewSession}
            className="new-chat-btn"
          >
            + New Chat
          </button>
        </div>

        {/* Chat Sessions List */}
        <div className="sessions-list">
          {sessions.map(session => (
            <div
              key={session.id}
              className={`session-item ${activeSession?.id === session.id ? 'session-item-active' : ''}`}
              onClick={() => switchSession(session.id)}
            >
              {editingSessionId === session.id ? (
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    onBlur={() => handleRenameSave(session.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleRenameSave(session.id);
                      if (e.key === 'Escape') handleRenameCancel();
                    }}
                    className="session-edit-input"
                    autoFocus
                  />
                </div>
              ) : (
                <>
                  <div className="session-title truncate">{session.title}</div>
                  <div className="session-meta">
                    {session.messages.length} messages
                  </div>
                  
                  {/* Session Actions */}
                  <div className="session-actions">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRenameStart(session.id, session.title);
                      }}
                      className="session-action-btn"
                      title="Rename"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        exportChatHistory(session.id);
                      }}
                      className="session-action-btn"
                      title="Export"
                    >
                      📥
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm('Are you sure you want to delete this chat?')) {
                          deleteSession(session.id);
                        }
                      }}
                      className="session-action-btn delete-btn"
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
          
          {sessions.length === 0 && (
            <div className="empty-state">
              No chat sessions yet. Start a new chat!
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Sidebar;