import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Send,
  Sparkles,
  Bot,
  User,
  Trash2,
  Copy,
  Check,
  ChevronRight,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const ChatbotDrawer: React.FC = () => {
  const {
    isChatbotOpen,
    setIsChatbotOpen,
    toggleChatbot,
    chatMessages,
    isTyping,
    sendChatMessage,
    clearChat,
  } = usePortfolio();

  const [inputVal, setInputVal] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (isChatbotOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isTyping, isChatbotOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    sendChatMessage(inputVal);
    setInputVal('');
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const quickQuestions = [
    'Tell me about her Samsung R&D training',
    'Explain Veridex AI on-device defense',
    'What did she build at CodeAlpha & CodSoft?',
    'What hackathons has she participated in?',
    'What are her top technical skills?',
    'How can I get in touch with Shreya?',
  ];

  return (
    <>
      {/* Floating Chat Trigger Button */}
      {!isChatbotOpen && (
        <button
          onClick={toggleChatbot}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#B85D19] hover:bg-[#A0522D] text-[#FFFFFF] font-medium text-xs shadow-warm-lg hover:scale-105 transition-all select-none border border-[#FAF8EE]/40 group"
          title="Ask Shreya's AI Assistant"
        >
          <div className="relative">
            <Bot className="w-5 h-5 text-[#FAF8EE] group-hover:rotate-12 transition-transform" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
          </div>
          <span className="font-semibold tracking-wide font-sans">Ask Shreya AI</span>
          <span className="px-1.5 py-0.5 rounded-full bg-[#FAF8EE]/20 text-[10px] font-mono text-[#FAF8EE]">
            Online
          </span>
        </button>
      )}

      {/* Chatbot Window */}
      {isChatbotOpen && (
        <div className="fixed bottom-6 right-4 sm:right-6 z-50 w-[94vw] sm:w-[420px] h-[580px] max-h-[85vh] rounded-3xl bg-[#FFFFFF] border border-[#D3BBA3] shadow-warm-lg flex flex-col overflow-hidden font-sans animate-in fade-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="p-4 bg-[#F8F5EC] border-b border-[#D3BBA3]/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src="/shreya.png"
                  alt="Shreya S"
                  className="w-10 h-10 rounded-full object-cover border border-[#D3BBA3] shadow-sm"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#10B981] border-2 border-[#FFFFFF]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-serif font-medium text-[#413E3D] text-base">
                    Shreya AI Assistant
                  </h3>
                </div>
                <p className="text-[11px] text-[#B85D19] font-mono">
                  Online • Answers questions about Shreya
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={clearChat}
                className="p-1.5 rounded-full text-[#7D6F65] hover:text-[#B85D19] hover:bg-[#F3E5D8] transition-colors"
                title="Reset conversation"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsChatbotOpen(false)}
                className="p-1.5 rounded-full text-[#7D6F65] hover:text-[#413E3D] hover:bg-[#F3E5D8] transition-colors"
                title="Close Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Prompts Bar */}
          <div className="px-3 py-2 bg-[#FAF8EE] border-b border-[#D3BBA3]/40 overflow-x-auto flex gap-1.5 no-scrollbar">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => sendChatMessage(q)}
                className="px-2.5 py-1 rounded-full text-[10px] font-mono whitespace-nowrap bg-[#FFFFFF] hover:bg-[#F3E5D8] text-[#5C4132] border border-[#D3BBA3] transition-colors flex-shrink-0 shadow-sm"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs bg-[#FAF8EE]">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-7 h-7 rounded-full bg-[#B85D19] flex items-center justify-center text-[#FFFFFF] flex-shrink-0 text-xs font-serif font-bold mt-0.5 shadow-sm">
                    S
                  </div>
                )}

                <div
                  className={`max-w-[84%] p-3.5 rounded-2xl leading-relaxed relative group ${
                    msg.sender === 'user'
                      ? 'bg-[#B85D19] text-[#FFFFFF] rounded-br-sm shadow-warm-sm'
                      : 'bg-[#FFFFFF] text-[#413E3D] rounded-bl-sm border border-[#D3BBA3]/60 shadow-warm-sm whitespace-pre-line'
                  }`}
                >
                  <p className="text-xs font-sans leading-relaxed">{msg.text}</p>
                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-black/5">
                    <span
                      className={`text-[9px] ${
                        msg.sender === 'user' ? 'text-[#FAF8EE]/80' : 'text-[#7D6F65]'
                      } font-mono`}
                    >
                      {msg.timestamp}
                    </span>

                    {msg.sender === 'assistant' && (
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-[#7D6F65] hover:text-[#B85D19]"
                        title="Copy text"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3 h-3 text-[#10B981]" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-[#F3E5D8] border border-[#D3BBA3] flex items-center justify-center text-[#5C4132] flex-shrink-0 text-xs mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-2.5 justify-start items-center animate-in fade-in">
                <div className="w-7 h-7 rounded-full bg-[#B85D19] flex items-center justify-center text-[#FFFFFF] flex-shrink-0 text-xs font-serif font-bold shadow-sm">
                  S
                </div>
                <div className="p-3 rounded-2xl bg-[#FFFFFF] border border-[#D3BBA3]/60 shadow-warm-sm flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#B85D19] animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-2 h-2 rounded-full bg-[#B85D19] animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-2 h-2 rounded-full bg-[#B85D19] animate-bounce" />
                  <span className="text-[10px] font-mono text-[#7D6F65] ml-1.5">
                    Formulating answer...
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <form
            onSubmit={handleSend}
            className="p-3 bg-[#FFFFFF] border-t border-[#D3BBA3]/60 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask a question about Shreya..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="flex-1 px-3.5 py-2.5 rounded-full bg-[#FAF8EE] border border-[#D3BBA3] text-[#413E3D] text-xs placeholder-[#7D6F65] focus:outline-none focus:border-[#B85D19] font-sans"
            />
            <button
              type="submit"
              disabled={!inputVal.trim() || isTyping}
              className="p-2.5 rounded-full bg-[#B85D19] hover:bg-[#A0522D] text-[#FFFFFF] transition-all disabled:opacity-40 shadow-sm"
              title="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
