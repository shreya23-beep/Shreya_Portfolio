import React, { useState, useEffect } from 'react';
import {
  Search,
  Code2,
  Mail,
  Github,
  ArrowRight,
  X,
  Play,
  Bot,
  Briefcase,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PROJECTS, EXPERIENCES, PERSONAL_INFO } from '../data/portfolio';

export const CommandPalette: React.FC = () => {
  const {
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    setIsContactModalOpen,
    setActiveProjectModal,
    setLiveSimulatorProject,
    toggleChatbot,
  } = usePortfolio();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const commands = [
    {
      id: 'cmd-chatbot',
      title: 'Ask Shreya AI Assistant',
      subtitle: 'Open the conversational AI assistant to answer any questions',
      category: 'AI Assistant',
      icon: <Bot className="w-4 h-4 text-[#B85D19]" />,
      action: () => toggleChatbot(),
    },
    {
      id: 'cmd-contact',
      title: 'Contact Shreya S (sshreyaa23@gmail.com)',
      subtitle: 'Send a direct message or open email client',
      category: 'Contact',
      icon: <Mail className="w-4 h-4 text-[#B85D19]" />,
      action: () => setIsContactModalOpen(true),
    },
    {
      id: 'cmd-github',
      title: 'Visit GitHub Profile (github.com/shreya23-beep)',
      subtitle: 'Explore repositories, code commits, and open-source contributions',
      category: 'External',
      icon: <Github className="w-4 h-4 text-[#5C4132]" />,
      action: () => window.open(PERSONAL_INFO.github, '_blank'),
    },
    {
      id: 'cmd-sim-veridex',
      title: 'Launch Veridex AI On-Device Threat Scanner',
      subtitle: 'Interactive zero-server WASM phishing threat analyzer',
      category: 'Interactive Demos',
      icon: <Play className="w-4 h-4 text-[#B85D19]" />,
      action: () => {
        const p = PROJECTS.find((x) => x.id === 'veridex-ai');
        if (p) setLiveSimulatorProject(p);
      },
    },
    {
      id: 'cmd-sim-webrtc',
      title: 'Launch ConnectHub WebRTC Mesh Visualizer',
      subtitle: 'Simulate peer connection mesh and low-latency signaling',
      category: 'Interactive Demos',
      icon: <Play className="w-4 h-4 text-[#B85D19]" />,
      action: () => {
        const p = PROJECTS.find((x) => x.id === 'connecthub');
        if (p) setLiveSimulatorProject(p);
      },
    },
    ...PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      title: `Inspect Project: ${p.title}`,
      subtitle: `${p.tagline} • [${p.technologies.slice(0, 3).join(', ')}]`,
      category: 'Projects',
      icon: <Code2 className="w-4 h-4 text-[#B85D19]" />,
      action: () => setActiveProjectModal(p),
    })),
    ...EXPERIENCES.map((e) => ({
      id: `exp-${e.id}`,
      title: `${e.type}: ${e.role} @ ${e.company}`,
      subtitle: `${e.period} • ${e.technologies.slice(0, 3).join(', ')}`,
      category: 'Experience',
      icon: <Briefcase className="w-4 h-4 text-[#B85D19]" />,
      action: () => {
        const el = document.getElementById('experience');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
    })),
  ];

  const filteredCommands = commands.filter((cmd) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      cmd.title.toLowerCase().includes(q) ||
      cmd.subtitle.toLowerCase().includes(q) ||
      cmd.category.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isCommandPaletteOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev === 0 ? filteredCommands.length - 1 : prev - 1
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
          setIsCommandPaletteOpen(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, filteredCommands, selectedIndex, setIsCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/40 backdrop-blur-sm animate-in fade-in font-sans">
      <div className="relative w-full max-w-2xl rounded-3xl bg-[#FFFFFF] border border-[#D3BBA3] shadow-warm-lg overflow-hidden">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-5 py-4 bg-[#F8F5EC] border-b border-[#D3BBA3]/60">
          <Search className="w-5 h-5 text-[#B85D19] flex-shrink-0" />
          <input
            autoFocus
            type="text"
            placeholder="Type a project, internship, skill, or action..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm font-sans text-[#413E3D] placeholder-[#7D6F65] focus:outline-none"
          />
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono bg-[#FFFFFF] text-[#7D6F65] rounded-full border border-[#D3BBA3]">
            ESC
          </kbd>
          <button
            onClick={() => setIsCommandPaletteOpen(false)}
            className="p-1 rounded-full text-[#7D6F65] hover:text-[#413E3D]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-2 max-h-96 overflow-y-auto space-y-1 bg-[#FAF8EE]">
          {filteredCommands.length === 0 ? (
            <div className="py-8 text-center text-xs font-mono text-[#7D6F65]">
              No matching results for "{query}".
            </div>
          ) : (
            filteredCommands.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    item.action();
                    setIsCommandPaletteOpen(false);
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between p-3 rounded-2xl cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#F3E5D8] text-[#413E3D] border border-[#B85D19]'
                      : 'text-[#5C4132] hover:bg-[#F8F5EC] border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`p-2 rounded-xl border flex-shrink-0 ${
                        isSelected
                          ? 'bg-[#FFFFFF] border-[#B85D19]'
                          : 'bg-[#FFFFFF] border-[#D3BBA3]/50'
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#413E3D] truncate">
                        {item.title}
                      </div>
                      <div className="text-[11px] font-mono text-[#7D6F65] truncate">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0 pl-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#7D6F65] border border-[#D3BBA3]/60">
                      {item.category}
                    </span>
                    {isSelected && (
                      <ArrowRight className="w-3.5 h-3.5 text-[#B85D19] hidden sm:inline" />
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-[#F8F5EC] border-t border-[#D3BBA3]/60 flex items-center justify-between text-[11px] font-mono text-[#7D6F65]">
          <span>↑↓ Navigate • ↵ Select • ESC Close</span>
          <span className="text-[#B85D19] font-semibold">{filteredCommands.length} actions</span>
        </div>
      </div>
    </div>
  );
};
