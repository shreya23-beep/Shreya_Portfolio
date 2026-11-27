import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, Sparkles, Building2 } from 'lucide-react';
import { EXPERIENCES } from '../../data/portfolio';
import { AnimatedSection } from '../AnimatedSection';
import { TiltCard } from '../Effects/TiltCard';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 border-t border-[#D3BBA3]/50 bg-[#FAF8EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Scroll Reveal */}
        <AnimatedSection direction="up">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#F3E5D8] text-[#B85D19] border border-[#D3BBA3] mb-3">
              <Briefcase className="w-3.5 h-3.5 text-[#B85D19]" />
              <span>Professional Engagements</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#413E3D] tracking-tight">
              Training & Internships
            </h2>
            <p className="text-[#7D6F65] text-sm sm:text-base mt-2 max-w-2xl font-sans">
              Industry training at Samsung R&D Institute India - Bangalore alongside production
              full-stack engineering internships.
            </p>
          </div>
        </AnimatedSection>

        {/* Experience Cards Grid */}
        <div className="space-y-8">
          {EXPERIENCES.map((exp, idx) => {
            const isCurrent = exp.current;

            return (
              <AnimatedSection key={exp.id} delay={idx * 140} direction="up" scale={true}>
                <TiltCard maxTilt={6} scale={1.01} glare={true} className="rounded-2xl">
                  <div
                    className={`rounded-2xl p-6 sm:p-8 group cursor-default transition-all duration-300 ${
                      isCurrent
                        ? 'bg-[#FFFFFF] border-2 border-[#B85D19] shadow-warm-md'
                        : 'editorial-card hover:border-[#B85D19]'
                    }`}
                  >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                        <span className="text-xs font-mono font-medium px-3 py-0.5 rounded-full bg-[#F3E5D8] text-[#B85D19] border border-[#D3BBA3]">
                          {exp.highlightBadge}
                        </span>

                        {isCurrent && (
                          <span className="flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-mono font-semibold bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                            <span>Active Role</span>
                          </span>
                        )}
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-serif font-medium text-[#413E3D] tracking-tight group-hover:text-[#B85D19] transition-colors duration-200">
                        {exp.role}
                      </h3>
                      <div className="text-base font-sans font-semibold text-[#5C4132] mt-1 flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-[#B85D19] group-hover:scale-110 group-hover:rotate-6 transition-transform duration-200" />
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-2 text-xs font-mono text-[#7D6F65]">
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8F5EC] border border-[#D3BBA3]/60 text-[#5C4132] group-hover:border-[#B85D19]/40 transition-colors">
                        <Calendar className="w-3.5 h-3.5 text-[#B85D19]" />
                        <span>{exp.period}</span>
                      </span>
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8F5EC] border border-[#D3BBA3]/60 text-[#7D6F65] group-hover:border-[#B85D19]/40 transition-colors">
                        <MapPin className="w-3.5 h-3.5 text-[#B85D19]" />
                        <span>{exp.location}</span>
                      </span>
                    </div>
                  </div>

                  {/* Role Summary */}
                  <p className="text-sm sm:text-base text-[#5C4132] mb-6 leading-relaxed font-sans">
                    {exp.summary}
                  </p>

                  {/* Key Technical Deliverables */}
                  <div className="space-y-3 mb-6 p-4 sm:p-5 rounded-xl bg-[#F8F5EC] border border-[#D3BBA3]/50 group-hover:border-[#B85D19]/40 transition-colors duration-200">
                    <div className="text-xs font-mono font-semibold text-[#B85D19] uppercase tracking-wider flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#B85D19] group-hover:scale-110 group-hover:rotate-12 transition-transform duration-200" />
                      <span>Key Engineering Deliverables & Learnings:</span>
                    </div>
                    <ul className="space-y-2.5">
                      {exp.deliverables.map((item, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#413E3D]">
                          <CheckCircle2 className="w-4 h-4 text-[#B85D19] flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200" />
                          <span className="leading-relaxed font-sans font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Pills */}
                  <div className="pt-2 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono text-[#7D6F65] mr-1">Technologies:</span>
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-[#FFFFFF] text-[#5C4132] border border-[#D3BBA3]/70 hover:border-[#B85D19] hover:text-[#B85D19] hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200 cursor-default"
                      >
                        {tech}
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
