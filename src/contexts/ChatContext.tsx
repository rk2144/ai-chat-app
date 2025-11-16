import React, { createContext, useContext, useEffect, useState } from 'react';
import { ChatSession, Message, ChatContextType } from '../types';
import { sendMessageToAI } from '../utils/api';
import { loadSessions, saveSessions, getActiveSessionId, setActiveSessionId } from '../utils/storage';

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSession, setActiveSession] = useState<ChatSession | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Load sessions from localStorage on mount
    const loadedSessions = loadSessions();
    const savedActiveSessionId = getActiveSessionId();
    
    setSessions(loadedSessions);
    
    if (loadedSessions.length > 0) {
      const sessionToActivate = savedActiveSessionId 
        ? loadedSessions.find(s => s.id === savedActiveSessionId) 
        : loadedSessions[0];
      setActiveSession(sessionToActivate || loadedSessions[0]);
    }
  }, []);

  useEffect(() => {
    // Save sessions whenever they change
    if (sessions.length > 0) {
      saveSessions(sessions);
      if (activeSession) {
        setActiveSessionId(activeSession.id);
      }
    }
  }, [sessions, activeSession]);

  const createNewSession = () => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: `New Chat ${sessions.length + 1}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      messages: []
    };

    setSessions(prev => [newSession, ...prev]);
    setActiveSession(newSession);
    setIsSidebarOpen(false);
  };

  const switchSession = (sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId);
    if (session) {
      setActiveSession(session);
      setIsSidebarOpen(false);
    }
  };

  const renameSession = (sessionId: string, newTitle: string) => {
    setSessions(prev => 
      prev.map(session => 
        session.id === sessionId 
          ? { ...session, title: newTitle, updatedAt: new Date() }
          : session
      )
    );
  };

  const deleteSession = (sessionId: string) => {
    const filteredSessions = sessions.filter(s => s.id !== sessionId);
    setSessions(filteredSessions);
    
    if (activeSession?.id === sessionId) {
      setActiveSession(filteredSessions[0] || null);
    }
  };

  const sendMessage = async (content: string) => {
    if (!activeSession || !content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: content.trim(),
      role: 'user',
      timestamp: new Date()
    };

    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: '',
      role: 'ai',
      timestamp: new Date(),
      isLoading: true
    };

    // Update sessions with new messages
    const updatedSessions = sessions.map(session => 
      session.id === activeSession.id 
        ? {
            ...session,
            messages: [...session.messages, userMessage, aiMessage],
            updatedAt: new Date()
          }
        : session
    );

    setSessions(updatedSessions);
    setActiveSession(updatedSessions.find(s => s.id === activeSession.id) || null);
    setIsLoading(true);

    try {
      const aiResponse = await sendMessageToAI(content, activeSession.messages);
      
      // Update AI message with response
      const finalSessions = updatedSessions.map(session => 
        session.id === activeSession.id 
          ? {
              ...session,
              messages: session.messages.map(msg => 
                msg.id === aiMessage.id 
                  ? { ...msg, content: aiResponse, isLoading: false }
                  : msg
              )
            }
          : session
      );

      setSessions(finalSessions);
      setActiveSession(finalSessions.find(s => s.id === activeSession.id) || null);
    } catch (error) {
      // Update AI message with error
      const errorSessions = updatedSessions.map(session => 
        session.id === activeSession.id 
          ? {
              ...session,
              messages: session.messages.map(msg => 
                msg.id === aiMessage.id 
                  ? { 
                      ...msg, 
                      content: 'Sorry, I encountered an error. Please try again.', 
                      isLoading: false, 
                      error: 'API_ERROR' 
                    }
                  : msg
              )
            }
          : session
      );

      setSessions(errorSessions);
      setActiveSession(errorSessions.find(s => s.id === activeSession.id) || null);
    } finally {
      setIsLoading(false);
    }
  };

  const retryMessage = async (messageId: string) => {
    if (!activeSession) return;

    const messageToRetry = activeSession.messages.find(msg => msg.id === messageId);
    if (!messageToRetry || messageToRetry.role !== 'user') return;

    // Remove the failed AI message and resend
    const messagesBeforeRetry = activeSession.messages.slice(
      0, 
      activeSession.messages.findIndex(msg => msg.id === messageId) + 1
    );

    const updatedSession = {
      ...activeSession,
      messages: messagesBeforeRetry,
      updatedAt: new Date()
    };

    const updatedSessions = sessions.map(session => 
      session.id === activeSession.id ? updatedSession : session
    );

    setSessions(updatedSessions);
    setActiveSession(updatedSession);
    
    await sendMessage(messageToRetry.content);
  };

  const exportChatHistory = (sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId);
    if (!session) return;

    const exportData = {
      session: {
        id: session.id,
        title: session.title,
        createdAt: session.createdAt,
        updatedAt: session.updatedAt
      },
      messages: session.messages.map(msg => ({
        id: msg.id,
        content: msg.content,
        role: msg.role,
        timestamp: msg.timestamp,
        error: msg.error
      }))
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `chat-${session.title}-${session.id}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  return (
    <ChatContext.Provider value={{
      sessions,
      activeSession,
      isSidebarOpen,
      isLoading,
      createNewSession,
      switchSession,
      sendMessage,
      renameSession,
      deleteSession,
      toggleSidebar,
      retryMessage,
      exportChatHistory
    }}>
      {children}
    </ChatContext.Provider>
  );
};