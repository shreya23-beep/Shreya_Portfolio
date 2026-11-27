import React from 'react';
import { GraduationCap, Calendar } from 'lucide-react';
import { EDUCATION_DATA } from '../../data/portfolio';
import { AnimatedSection } from '../AnimatedSection';
import { TiltCard } from '../Effects/TiltCard';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-20 border-t border-[#D3BBA3]/50 bg-[#FAF8EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Scroll Reveal */}
        <AnimatedSection direction="up">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#F3E5D8] text-[#B85D19] border border-[#D3BBA3] mb-3">
              <GraduationCap className="w-3.5 h-3.5 text-[#B85D19]" />
              <span>Academic Background</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#413E3D] tracking-tight">
              Education
            </h2>
            <p className="text-[#7D6F65] text-sm sm:text-base mt-2 max-w-2xl font-sans">
              Top academic standing at GSSSIETW with a strong foundation in computer engineering.
            </p>
          </div>
        </AnimatedSection>

        {/* Education Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDUCATION_DATA.map((edu, idx) => (
            <AnimatedSection key={idx} delay={idx * 110} direction="up" scale={true}>
              <TiltCard maxTilt={8} scale={1.02} glare={true} className="rounded-2xl h-full">
                <div
                  className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between group transition-all duration-300 h-full ${
                    idx === 0
                      ? 'bg-[#FFFFFF] border-2 border-[#B85D19] shadow-warm-md'
                      : 'editorial-card hover:border-[#B85D19]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono text-[#7D6F65] flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#B85D19] group-hover:scale-110 transition-transform duration-200" />
                        <span>{edu.period}</span>
                      </span>
                      <div className="px-3 py-0.5 rounded-full text-xs font-mono font-bold bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] group-hover:scale-105 transition-transform duration-200">
                        {edu.grade}
                      </div>
                    </div>

                    <h3 className="text-xl font-serif font-medium text-[#413E3D] mb-1.5 group-hover:text-[#B85D19] transition-colors duration-200">
                      {edu.degree}
                    </h3>
                    <div className="text-sm font-sans font-medium text-[#B85D19] mb-1">
                      {edu.institution}
                    </div>
                    <div className="text-xs font-mono text-[#7D6F65] mb-4">{edu.board}</div>

                    {edu.details && (
                      <ul className="space-y-2 text-xs text-[#5C4132] font-sans">
                        {edu.details.map((detail, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2">
                            <span className="text-[#B85D19] font-bold group-hover:translate-x-0.5 transition-transform">•</span>
                            <span className="leading-relaxed">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </TiltCard>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};
