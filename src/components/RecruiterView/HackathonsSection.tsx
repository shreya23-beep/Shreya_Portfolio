import React from 'react';
import { Trophy, Award, Flame, Sparkles } from 'lucide-react';
import { HACKATHONS } from '../../data/portfolio';
import { AnimatedSection } from '../AnimatedSection';
import { TiltCard } from '../Effects/TiltCard';

export const HackathonsSection: React.FC = () => {
  return (
    <section id="hackathons" className="py-20 border-t border-[#D3BBA3]/50 bg-[#FAF8EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Scroll Reveal */}
        <AnimatedSection direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#F3E5D8] text-[#B85D19] border border-[#D3BBA3] mb-3">
                <Trophy className="w-3.5 h-3.5 text-[#B85D19]" />
                <span>Competitive Hackathons</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#413E3D] tracking-tight">
                Hackathons & Distinctions
              </h2>
              <p className="text-[#7D6F65] text-sm sm:text-base mt-2 max-w-2xl font-sans">
                National and global hackathon track records demonstrating technical leadership and solo
                system development.
              </p>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#D3BBA3] text-xs font-mono text-[#5C4132] shadow-sm hover:border-[#B85D19] transition-colors">
              <Flame className="w-3.5 h-3.5 text-[#B85D19] animate-pulse" />
              <span className="font-semibold">6 Notable Submissions</span>
            </div>
          </div>
        </AnimatedSection>

        {/* Hackathon Cards Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HACKATHONS.map((hackathon, idx) => {
            const isOrangeBlock = hackathon.isOrangeBlock;

            return (
              <AnimatedSection key={hackathon.id} delay={idx * 80} direction="up" scale={true}>
                <TiltCard maxTilt={8} scale={1.02} glare={true} className="rounded-2xl h-full">
                  <div
                    className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between group cursor-default transition-all duration-300 h-full ${
                      isOrangeBlock
                        ? 'orange-highlight-block'
                        : 'editorial-card hover:border-[#B85D19]'
                    }`}
                  >
                  <div>
                    {/* Single Clean Top Badge Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span
                        className={`text-xs font-mono font-medium px-2.5 py-0.5 rounded-full border transition-colors ${
                          isOrangeBlock
                            ? 'bg-[#FFEDD5] text-[#C2410C] border-[#FDBA74]'
                            : 'bg-[#F5F0E6] text-[#5C4132] border-[#D3BBA3] group-hover:border-[#B85D19]'
                        }`}
                      >
                        {hackathon.role}
                      </span>

                      <span
                        className={`text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full border transition-transform duration-200 group-hover:scale-105 ${
                          isOrangeBlock
                            ? 'bg-[#EA580C] text-[#FFFFFF] border-[#C2410C] shadow-sm'
                            : 'bg-[#F3E5D8] text-[#B85D19] border-[#D3BBA3]'
                        }`}
                      >
                        {hackathon.achievement}
                      </span>
                    </div>

                    <h3 className="text-xl font-serif font-medium text-[#413E3D] mb-1 leading-snug group-hover:text-[#B85D19] transition-colors duration-200">
                      {hackathon.event}
                    </h3>
                    <div className="text-xs font-sans text-[#7D6F65] mb-4">
                      {hackathon.organizer}
                    </div>

                    <div
                      className={`p-3.5 rounded-xl mb-4 text-xs transition-colors duration-200 ${
                        isOrangeBlock
                          ? 'bg-[#FFFFFF] border border-[#FDBA74]/80'
                          : 'bg-[#F8F5EC] border border-[#D3BBA3]/60 group-hover:border-[#B85D19]/40'
                      }`}
                    >
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#B85D19] font-semibold flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3 text-[#B85D19] group-hover:rotate-12 transition-transform duration-200" />
                        <span>Project Delivered:</span>
                      </div>
                      <div className="font-serif font-medium text-[#413E3D] text-sm mt-0.5">
                        {hackathon.projectBuilt}
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-[#5C4132] mb-5 font-sans">
                      {hackathon.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div
                    className={`pt-3.5 border-t flex flex-wrap gap-1.5 ${
                      isOrangeBlock ? 'border-[#FDBA74]' : 'border-[#D3BBA3]/50'
                    }`}
                  >
                    {hackathon.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-[#FFFFFF] text-[#7D6F65] border border-[#D3BBA3]/60 hover:border-[#B85D19] hover:text-[#B85D19] transition-colors duration-200"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};
