import { ChatSession } from '../types';

const SESSIONS_KEY = 'chat_sessions';
const ACTIVE_SESSION_KEY = 'active_session';

export const loadSessions = (): ChatSession[] => {
  try {
    const sessions = localStorage.getItem(SESSIONS_KEY);
    if (sessions) {
      const parsed = JSON.parse(sessions);
      return parsed.map((session: any) => ({
        ...session,
        createdAt: new Date(session.createdAt),
        updatedAt: new Date(session.updatedAt),
        messages: session.messages.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        }))
      }));
    }
  } catch (error) {
    console.error('Error loading sessions from localStorage:', error);
  }
  return [];
};

export const saveSessions = (sessions: ChatSession[]) => {
  try {
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
  } catch (error) {
    console.error('Error saving sessions to localStorage:', error);
  }
};

export const getActiveSessionId = (): string | null => {
  return localStorage.getItem(ACTIVE_SESSION_KEY);
};

export const setActiveSessionId = (sessionId: string) => {
  localStorage.setItem(ACTIVE_SESSION_KEY, sessionId);
};