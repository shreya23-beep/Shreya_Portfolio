import React, { useState, useEffect } from 'react';
import { Search, Github, Mail, Bot, Copy, Check } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PERSONAL_INFO } from '../data/portfolio';

export const Navbar: React.FC = () => {
  const {
    setIsCommandPaletteOpen,
    setIsContactModalOpen,
    toggleChatbot,
  } = usePortfolio();

  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md border-b border-[#D3BBA3]/60 bg-[#FAF8EE]/90 transition-all">
      {/* Top Editorial Reading Progress Bar */}
      <div
        className="absolute top-0 left-0 h-[2.5px] bg-[#B85D19] transition-all duration-100 ease-out z-50 pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand with Shreya's photo thumbnail */}
        <a
          href="#hero"
          className="flex items-center gap-3 group cursor-pointer select-none"
        >
          <div className="relative">
            <img
              src="/shreya.png"
              alt={PERSONAL_INFO.name}
              className="w-9 h-9 rounded-full object-cover border border-[#D3BBA3] shadow-sm group-hover:scale-105 transition-transform"
            />
            <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-[#10B981] border border-[#FFFFFF]" />
          </div>
          <div>
            <div className="font-serif font-medium text-[#413E3D] text-base tracking-tight flex items-center gap-2">
              <span>{PERSONAL_INFO.name}</span>
            </div>
            <div className="text-[11px] text-[#B85D19] font-mono hidden sm:block">
              Samsung R&D Trainee • Applied AI
            </div>
          </div>
        </a>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-sans font-medium text-[#5C4132]">
          <a
            href="#experience"
            className="hover:text-[#B85D19] transition-colors py-1 hover:underline underline-offset-4 decoration-[#B85D19]"
          >
            Training & Internships
          </a>
          <a
            href="#projects"
            className="hover:text-[#B85D19] transition-colors py-1 hover:underline underline-offset-4 decoration-[#B85D19]"
          >
            Projects
          </a>
          <a
            href="#hackathons"
            className="hover:text-[#B85D19] transition-colors py-1 hover:underline underline-offset-4 decoration-[#B85D19]"
          >
            Hackathons
          </a>
          <a
            href="#skills"
            className="hover:text-[#B85D19] transition-colors py-1 hover:underline underline-offset-4 decoration-[#B85D19]"
          >
            Skills
          </a>
          <a
            href="#certifications"
            className="hover:text-[#B85D19] transition-colors py-1 hover:underline underline-offset-4 decoration-[#B85D19]"
          >
            Certifications
          </a>
          <a
            href="#education"
            className="hover:text-[#B85D19] transition-colors py-1 hover:underline underline-offset-4 decoration-[#B85D19]"
          >
            Education
          </a>
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Ask AI Chatbot button */}
          <button
            onClick={toggleChatbot}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#F5F0E6] hover:bg-[#E8DFD5] text-[#5C4132] border border-[#D3BBA3] transition-all shadow-sm group"
            title="Chat with Shreya's AI Assistant"
          >
            <Bot className="w-3.5 h-3.5 text-[#B85D19] group-hover:rotate-12 transition-transform" />
            <span className="hidden sm:inline">Ask AI</span>
          </button>

          {/* Command Palette Button (Cmd+K / Ctrl+K) */}
          <button
            onClick={() => setIsCommandPaletteOpen(true)}
            className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-mono bg-[#FFFFFF] hover:bg-[#F8F5EC] text-[#5C4132] border border-[#D3BBA3] transition-all shadow-sm"
            title="Open Command Palette (Ctrl+K or ⌘K)"
          >
            <Search className="w-3.5 h-3.5 text-[#7D6F65]" />
            <kbd className="hidden sm:inline-block px-1.5 py-0.2 text-[10px] bg-[#FAF8EE] text-[#5C4132] rounded border border-[#D3BBA3] font-mono">
              ⌘K
            </kbd>
          </button>

          {/* GitHub link */}
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-[#5C4132] hover:text-[#B85D19] hover:bg-[#F8F5EC] rounded-full border border-[#D3BBA3] transition-colors"
            title="GitHub Profile"
          >
            <Github className="w-3.5 h-3.5" />
          </a>

          {/* Direct Email Contact button */}
          <button
            onClick={() => setIsContactModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#B85D19] hover:bg-[#A0522D] text-[#FFFFFF] shadow-sm transition-all"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact</span>
          </button>
        </div>
      </div>
    </header>
  );
};
