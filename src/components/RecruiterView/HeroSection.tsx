import React, { useState } from 'react';
import {
  Mail,
  Github,
  MapPin,
  ArrowRight,
  Code2,
  GraduationCap,
  Bot,
  ExternalLink,
  Briefcase,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { PERSONAL_INFO } from '../../data/portfolio';
import { TiltCard } from '../Effects/TiltCard';

export const HeroSection: React.FC = () => {
  const { setIsContactModalOpen, toggleChatbot } = usePortfolio();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <section id="hero" className="relative pt-12 pb-16 bg-[#FAF8EE] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono bg-[#FFFFFF] text-[#5C4132] border border-[#D3BBA3] mb-8 shadow-warm-sm">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
          <span className="font-semibold">{PERSONAL_INFO.currentRole}</span>
          <span className="text-[#D3BBA3]">•</span>
          <span className="text-[#B85D19] font-medium">{PERSONAL_INFO.availability}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Shreya's Bio & Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="text-4xl sm:text-6xl font-serif font-medium tracking-tight text-[#413E3D]">
                  Shreya S
                </h1>
              </div>

              <p className="text-xl sm:text-2xl font-serif italic text-[#B85D19] mb-4">
                Aspiring Full-Stack Software Engineer — Specializing in LLMs & RAG Systems
              </p>

              <p className="text-[#5C4132] text-base sm:text-lg leading-relaxed max-w-2xl font-sans">
                Computer Science & Engineering undergraduate at GSSSIETW, Mysuru. Currently a{' '}
                <span className="font-semibold text-[#413E3D] underline decoration-[#B85D19]/60 underline-offset-4">
                  Trainee at Samsung R&D Institute India - Bangalore
                </span>
                . Passionate about solving complex software engineering challenges across distributed
                systems, real-time architectures, and LLM-powered intelligence.
              </p>
            </div>

            {/* Quick Credentials Strip with 3D Tilt & Glare */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
              <TiltCard maxTilt={8} scale={1.03} glare={true} className="rounded-2xl">
                <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#D3BBA3] hover:border-[#B85D19] shadow-warm-sm group transition-all duration-200 cursor-default h-full">
                  <div className="p-2 rounded-xl bg-[#F3E5D8] text-[#B85D19] group-hover:scale-110 group-hover:rotate-6 transition-transform duration-200">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[#7D6F65] text-[10px]">EDUCATION</div>
                    <div className="text-[#413E3D] font-bold group-hover:text-[#B85D19] transition-colors">B.E. CSE @ GSSSIETW</div>
                  </div>
                </div>
              </TiltCard>

              <TiltCard maxTilt={8} scale={1.03} glare={true} className="rounded-2xl">
                <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#D3BBA3] hover:border-[#B85D19] shadow-warm-sm group transition-all duration-200 cursor-default h-full">
                  <div className="p-2 rounded-xl bg-[#F3E5D8] text-[#B85D19] group-hover:scale-110 group-hover:rotate-6 transition-transform duration-200">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[#7D6F65] text-[10px]">CURRENT ENGAGEMENT</div>
                    <div className="text-[#413E3D] font-bold group-hover:text-[#B85D19] transition-colors">Trainee @ Samsung R&D</div>
                  </div>
                </div>
              </TiltCard>

              <TiltCard maxTilt={8} scale={1.03} glare={true} className="rounded-2xl">
                <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#D3BBA3] hover:border-[#B85D19] shadow-warm-sm group transition-all duration-200 cursor-default h-full">
                  <div className="p-2 rounded-xl bg-[#F3E5D8] text-[#B85D19] group-hover:scale-110 group-hover:rotate-6 transition-transform duration-200">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[#7D6F65] text-[10px]">LOCATION</div>
                    <div className="text-[#413E3D] font-bold group-hover:text-[#B85D19] transition-colors">{PERSONAL_INFO.location}</div>
                  </div>
                </div>
              </TiltCard>
            </div>

            {/* Action CTA Buttons with Hover Micro-Animations */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#experience"
                className="flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#B85D19] hover:bg-[#A0522D] text-[#FFFFFF] shadow-warm-md hover:shadow-warm-lg transition-all duration-200 hover:-translate-y-0.5 group/btn active:scale-95"
              >
                <span>Training & Internships</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform duration-200" />
              </a>

              <a
                href="#projects"
                className="flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FFFFFF] hover:bg-[#F8F5EC] text-[#5C4132] hover:text-[#B85D19] border border-[#D3BBA3] hover:border-[#B85D19] transition-all duration-200 shadow-warm-sm hover:shadow-warm-md hover:-translate-y-0.5 group/proj active:scale-95"
              >
                <Code2 className="w-4 h-4 text-[#B85D19] group-hover/proj:scale-110 group-hover/proj:rotate-6 transition-transform duration-200" />
                <span>Featured Projects</span>
              </a>

              <button
                onClick={toggleChatbot}
                className="flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold bg-[#F5F0E6] hover:bg-[#E8DFD5] text-[#5C4132] border border-[#D3BBA3] hover:border-[#B85D19] transition-all duration-200 group/ai hover:-translate-y-0.5 active:scale-95 shadow-sm"
              >
                <Bot className="w-4 h-4 text-[#B85D19] group-hover/ai:rotate-12 group-hover/ai:scale-110 transition-transform duration-200" />
                <span>Ask Shreya AI</span>
              </button>

              <button
                onClick={() => setIsContactModalOpen(true)}
                className="flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold bg-[#FFFFFF] hover:bg-[#F8F5EC] text-[#5C4132] hover:text-[#B85D19] border border-[#D3BBA3] hover:border-[#B85D19] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 shadow-sm group/mail"
              >
                <Mail className="w-4 h-4 text-[#B85D19] group-hover/mail:scale-110 group-hover/mail:-translate-y-0.5 transition-transform duration-200" />
                <span>Get in Touch</span>
              </button>
            </div>

            {/* One-Click Copy Email Pill */}
            <div className="pt-1 flex items-center gap-2 text-xs font-mono text-[#7D6F65]">
              <span>Direct Email:</span>
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] hover:bg-[#F3E5D8] text-[#5C4132] border border-[#D3BBA3] transition-colors"
                title="Click to copy email"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#10B981]" />
                    <span className="text-[#10B981] font-semibold">Copied to clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#B85D19]" />
                    <span className="font-semibold text-[#413E3D]">{PERSONAL_INFO.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Shreya's Clean Portrait in Warm Editorial Frame with 3D Tilt & Glare */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group">
              {/* Subtle Warm Backdrop Ring Glow */}
              <div className="absolute -inset-3 rounded-[32px] bg-gradient-to-tr from-[#D3BBA3]/40 via-[#F3E5D8]/60 to-[#FAF8EE] blur-lg opacity-70 group-hover:opacity-100 transition-opacity" />

              {/* 3D Tilt Card with Glossy Light Reflection */}
              <TiltCard maxTilt={10} scale={1.02} glare={true} className="rounded-3xl shadow-warm-lg">
                <div className="relative rounded-3xl bg-[#FFFFFF] p-3.5 border border-[#D3BBA3]">
                  <div className="relative overflow-hidden rounded-2xl aspect-[3/4] w-72 sm:w-80 max-w-full bg-[#E5E9F0]">
                    <img
                      src="/shreya.png"
                      alt="Shreya S"
                      className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-500"
                    />

                    {/* Elegant Bottom Label */}
                    <div className="absolute bottom-3 left-3 right-3 text-left bg-[#FFFFFF]/90 backdrop-blur-md p-3 rounded-xl border border-[#D3BBA3]/50">
                      <div className="text-[#413E3D] font-serif font-medium text-base">Shreya S</div>
                      <div className="text-[#B85D19] text-xs font-mono font-medium">
                        Samsung R&D Trainee • Bangalore
                      </div>
                    </div>
                  </div>

                  {/* Sub-banner footer */}
                  <div className="pt-3 px-2 flex items-center justify-between text-[11px] font-mono text-[#7D6F65]">
                    <span className="text-[#5C4132] font-medium">B.E. Computer Science</span>
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#B85D19] flex items-center gap-1 font-semibold"
                    >
                      <span>github/shreya23-beep</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
