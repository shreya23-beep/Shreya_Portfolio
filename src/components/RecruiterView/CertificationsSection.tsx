import React, { useState } from 'react';
import { Cloud, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/portfolio';
import { AnimatedSection } from '../AnimatedSection';
import { TiltCard } from '../Effects/TiltCard';

export const CertificationsSection: React.FC = () => {
  const [filterIssuer, setFilterIssuer] = useState<string>('All');

  const issuers = ['All', 'Google Cloud', 'Tata', 'Deloitte', 'Infosys Springboard'];

  const filteredCerts = CERTIFICATIONS.filter((c) => {
    if (filterIssuer === 'All') return true;
    return c.issuer === filterIssuer;
  });

  return (
    <section id="certifications" className="py-20 border-t border-[#D3BBA3]/50 bg-[#FAF8EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Scroll Reveal */}
        <AnimatedSection direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#F3E5D8] text-[#B85D19] border border-[#D3BBA3] mb-3">
                <Cloud className="w-3.5 h-3.5 text-[#B85D19]" />
                <span>Industry Accreditations</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#413E3D] tracking-tight">
                Certifications & Cloud Badges
              </h2>
              <p className="text-[#7D6F65] text-sm sm:text-base mt-2 max-w-2xl font-sans">
                10 Google Cloud Skill Badges covering compute, IAM security, and Gemini Enterprise
                applications, accompanied by corporate job simulations.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {issuers.map((issuer) => (
                <button
                  key={issuer}
                  onClick={() => setFilterIssuer(issuer)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 hover:-translate-y-0.5 ${
                    filterIssuer === issuer
                      ? 'bg-[#B85D19] text-[#FFFFFF] font-semibold shadow-warm-sm'
                      : 'bg-[#FFFFFF] hover:bg-[#F5F0E6] text-[#5C4132] border border-[#D3BBA3] hover:border-[#B85D19]'
                  }`}
                >
                  {issuer}
                </button>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Certifications Grid with Smooth Filter Transition & Hover Lift */}
        <AnimatedSection direction="up" delay={100}>
          <div key={filterIssuer} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 filter-crossfade">
            {filteredCerts.map((cert) => (
              <TiltCard
                key={cert.id}
                maxTilt={8}
                scale={1.025}
                glare={true}
                className="rounded-2xl h-full"
              >
                <div
                  className="editorial-card rounded-2xl p-5 flex flex-col justify-between group cursor-default transition-all duration-200 hover:border-[#B85D19] h-full"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#F3E5D8] text-[#B85D19] border border-[#D3BBA3] font-medium group-hover:border-[#B85D19] transition-colors">
                        {cert.issuer}
                      </span>
                      <span className="text-[10px] font-mono text-[#7D6F65]">{cert.date}</span>
                    </div>

                    <h3 className="text-base font-serif font-medium text-[#413E3D] mb-3 leading-snug group-hover:text-[#B85D19] transition-colors duration-200">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-[#D3BBA3]/40 flex flex-wrap gap-1">
                    {cert.skillsCovered.map((s) => (
                      <span
                        key={s}
                        className="text-[10px] px-2 py-0.5 rounded bg-[#FAF8EE] text-[#5C4132] font-mono border border-[#D3BBA3]/50 group-hover:border-[#B85D19]/40 transition-colors"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
