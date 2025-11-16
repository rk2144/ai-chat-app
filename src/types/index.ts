export interface Message {
  id: string;
  content: string;
  role: 'user' | 'ai';
  timestamp: Date;
  isLoading?: boolean;
  error?: string;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
  messages: Message[];
}

export interface ChatContextType {
  sessions: ChatSession[];
  activeSession: ChatSession | null;
  isSidebarOpen: boolean;
  isLoading: boolean;
  createNewSession: () => void;
  switchSession: (sessionId: string) => void;
  sendMessage: (content: string) => Promise<void>;
  renameSession: (sessionId: string, newTitle: string) => void;
  deleteSession: (sessionId: string) => void;
  toggleSidebar: () => void;
  retryMessage: (messageId: string) => void;
  exportChatHistory: (sessionId: string) => void;
}