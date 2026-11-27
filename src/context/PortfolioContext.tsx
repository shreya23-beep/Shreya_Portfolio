import React, { createContext, useContext, useState, useEffect } from 'react';
import { Project } from '../data/portfolio';
import { CHATBOT_KNOWLEDGE_BASE } from '../data/portfolio';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

interface PortfolioContextType {
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (val: boolean) => void;
  isContactModalOpen: boolean;
  setIsContactModalOpen: (val: boolean) => void;
  isChatbotOpen: boolean;
  setIsChatbotOpen: (val: boolean) => void;
  toggleChatbot: () => void;
  chatMessages: ChatMessage[];
  isTyping: boolean;
  sendChatMessage: (userText: string) => void;
  clearChat: () => void;
  activeProjectModal: Project | null;
  setActiveProjectModal: (p: Project | null) => void;
  liveSimulatorProject: Project | null;
  setLiveSimulatorProject: (p: Project | null) => void;
  activeTechFilter: string | null;
  setActiveTechFilter: (tech: string | null) => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState<boolean>(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState<boolean>(false);
  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);
  const [liveSimulatorProject, setLiveSimulatorProject] = useState<Project | null>(null);
  const [activeTechFilter, setActiveTechFilter] = useState<string | null>(null);

  const [isTyping, setIsTyping] = useState<boolean>(false);

  // Initial welcome message from Shreya AI Chatbot
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: "Hi, I'm Shreya's AI assistant. How can I help you?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const toggleChatbot = () => setIsChatbotOpen((prev) => !prev);

  const clearChat = () => {
    setChatMessages([
      {
        id: 'welcome-1',
        sender: 'assistant',
        text: "Hi, I'm Shreya's AI assistant. How can I help you?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  // Intelligent chatbot response generator
  const sendChatMessage = (userText: string) => {
    if (!userText.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Query analysis with realistic typing pause
    setTimeout(() => {
      const q = userText.toLowerCase();
      let bestResponse = '';

      for (const entry of CHATBOT_KNOWLEDGE_BASE) {
        if (entry.keywords.some((k) => q.includes(k))) {
          bestResponse = entry.response;
          break;
        }
      }

      if (!bestResponse) {
        bestResponse =
          "Thanks for reaching out! Shreya S is an Aspiring Full-Stack Software Engineer specializing in LLMs & RAG Systems, CSE undergraduate at GSSSIETW, and Trainee at Samsung R&D Institute India - Bangalore. Feel free to ask about her projects (Veridex AI, FocusFlow, ConnectHub), her hackathons (Anveshan, Nebius x NVIDIA, SIH 2026), or email her directly at sshreyaa23@gmail.com!";
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: bestResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setChatMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 600);
  };

  // Keyboard shortcut listener for Command Palette (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsCommandPaletteOpen(false);
        setIsContactModalOpen(false);
        setActiveProjectModal(null);
        setLiveSimulatorProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        isContactModalOpen,
        setIsContactModalOpen,
        isChatbotOpen,
        setIsChatbotOpen,
        toggleChatbot,
        chatMessages,
        isTyping,
        sendChatMessage,
        clearChat,
        activeProjectModal,
        setActiveProjectModal,
        liveSimulatorProject,
        setLiveSimulatorProject,
        activeTechFilter,
        setActiveTechFilter,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
