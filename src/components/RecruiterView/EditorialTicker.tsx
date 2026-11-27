import React from 'react';
import { Sparkles, Award, Cpu, ShieldCheck, CheckCircle2, Star, Zap } from 'lucide-react';

export const EditorialTicker: React.FC = () => {
  const tickerItems = [
    { label: 'SAMSUNG R&D TRAINEE', sub: 'Bangalore Jul 2026 – Present', icon: Cpu },
    { label: 'LLMS & RAG SYSTEMS', sub: 'Specializing in Generative Architectures', icon: Star },
    { label: 'ANVESHAN 2K26', sub: 'Selected in PPT Submission Round', icon: Award },
    { label: 'ON-DEVICE AI INFERENCE', sub: 'Zero-Server Client WASM / ONNX', icon: Zap },
    { label: 'SMART INDIA HACKATHON 2026', sub: 'Selected in Internal Round', icon: ShieldCheck },
    { label: '10 GOOGLE CLOUD BADGES', sub: 'Compute, Vision, Speech & IAM', icon: CheckCircle2 },
    { label: 'WEBRTC REAL-TIME SYSTEMS', sub: 'Peer-to-Peer Mesh & WebSockets', icon: Sparkles },
    { label: 'NEBIUS × NVIDIA GLOBAL', sub: 'Featured Global Submission', icon: Award },
  ];

  // Duplicate for seamless loop
  const loopItems = [...tickerItems, ...tickerItems];

  return (
    <div className="relative w-full border-y border-[#D3BBA3] bg-[#F8F5EC] py-3.5 overflow-hidden select-none">
      {/* Left & Right gradient fade masks */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#FAF8EE] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#FAF8EE] to-transparent z-10 pointer-events-none" />

      <div className="animate-marquee flex items-center gap-8">
        {loopItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-[#FFFFFF]/80 border border-[#D3BBA3]/60 shadow-warm-sm group hover:border-[#B85D19] transition-all cursor-default"
            >
              <div className="p-1 rounded-full bg-[#F3E5D8] text-[#B85D19] group-hover:scale-110 transition-transform">
                <Icon className="w-3.5 h-3.5" />
              </div>
              <span className="font-mono text-xs font-bold tracking-wider text-[#413E3D] uppercase">
                {item.label}
              </span>
              <span className="text-[#D3BBA3] text-xs">•</span>
              <span className="font-sans text-[11px] text-[#7D6F65] font-medium">
                {item.sub}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
