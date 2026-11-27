import React, { useState } from 'react';
import { Mail, MapPin, Github, Copy, Check, Bot, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../../data/portfolio';
import { usePortfolio } from '../../context/PortfolioContext';
import { TiltCard } from '../Effects/TiltCard';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { setIsContactModalOpen, toggleChatbot } = usePortfolio();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#B85D19', '#5C4132', '#D3BBA3'],
    });
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <footer id="contact" className="py-20 border-t border-[#D3BBA3]/60 bg-[#F5F0E6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#FFFFFF] border border-[#D3BBA3] p-8 sm:p-12 shadow-warm-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-[#F3E5D8] text-[#B85D19] border border-[#D3BBA3]">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                <span>OPEN FOR INQUIRIES</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#413E3D] tracking-tight">
                Get in touch.
              </h2>

              <p className="text-[#5C4132] text-sm sm:text-base leading-relaxed max-w-xl font-sans">
                Open for Summer 2026/2027 Software Engineering and Applied AI Internships.
                Feel free to email me, ask my AI assistant any question, or view my repositories on GitHub.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-3">
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#B85D19] hover:bg-[#A0522D] text-[#FFFFFF] shadow-warm-sm transition-all hover:-translate-y-0.5"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Email Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Email ({PERSONAL_INFO.email})</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setIsContactModalOpen(true)}
                  className="flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FFFFFF] hover:bg-[#F8F5EC] text-[#5C4132] border border-[#D3BBA3] transition-all shadow-warm-sm"
                >
                  <Send className="w-4 h-4 text-[#B85D19]" />
                  <span>Send Message</span>
                </button>

                <button
                  onClick={toggleChatbot}
                  className="flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold bg-[#F5F0E6] hover:bg-[#E8DFD5] text-[#5C4132] border border-[#D3BBA3] transition-all"
                >
                  <Bot className="w-4 h-4 text-[#B85D19]" />
                  <span>Ask Shreya AI</span>
                </button>
              </div>
            </div>

            {/* Right Column Contact Channels */}
            <div className="lg:col-span-5 space-y-3 font-mono text-xs">
              <TiltCard maxTilt={8} scale={1.02} glare={true} className="rounded-2xl">
                <div className="p-6 rounded-2xl bg-[#F8F5EC] border border-[#D3BBA3]/60 space-y-4">
                  <div className="text-[#7D6F65] uppercase tracking-wider text-[11px] font-semibold">
                    Verified Contact Details:
                  </div>

                  <div className="flex items-center justify-between text-[#5C4132]">
                    <span className="text-[#7D6F65] flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#B85D19]" />
                      <span>Email:</span>
                    </span>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-[#413E3D] font-medium hover:text-[#B85D19] underline underline-offset-4"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>

                  <div className="flex items-center justify-between text-[#5C4132]">
                    <span className="text-[#7D6F65] flex items-center gap-2">
                      <Github className="w-4 h-4 text-[#5C4132]" />
                      <span>GitHub:</span>
                    </span>
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#B85D19] font-medium hover:underline"
                    >
                      shreya23-beep
                    </a>
                  </div>

                  <div className="flex items-center justify-between text-[#5C4132]">
                    <span className="text-[#7D6F65] flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#B85D19]" />
                      <span>Location:</span>
                    </span>
                    <span className="text-[#413E3D] font-medium">{PERSONAL_INFO.location}</span>
                  </div>
                </div>
              </TiltCard>

              <div className="text-[#7D6F65] text-[11px] text-center sm:text-right pt-2 font-sans">
                © 2026 Shreya S • Designed in Warm Minimalist Neutrals
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
