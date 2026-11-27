import React from 'react';
import {
  Cpu,
  Trophy,
  Briefcase,
  Cloud,
} from 'lucide-react';
import { IMPACT_METRICS } from '../../data/portfolio';
import { AnimatedSection } from '../AnimatedSection';
import { TiltCard } from '../Effects/TiltCard';

const iconMap: Record<string, React.ReactNode> = {
  Cpu: <Cpu className="w-5 h-5 text-[#B85D19]" />,
  Trophy: <Trophy className="w-5 h-5 text-[#B85D19]" />,
  Briefcase: <Briefcase className="w-5 h-5 text-[#B85D19]" />,
  Cloud: <Cloud className="w-5 h-5 text-[#B85D19]" />,
};

export const ImpactMetrics: React.FC = () => {
  return (
    <section id="metrics" className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <AnimatedSection direction="up" delay={80}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {IMPACT_METRICS.map((metric) => (
            <TiltCard
              key={metric.id}
              maxTilt={10}
              scale={1.03}
              glare={true}
              className="rounded-2xl h-full"
            >
              <div
                className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#D3BBA3] hover:border-[#B85D19] transition-all duration-300 group shadow-warm-sm cursor-default h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2.5 rounded-xl bg-[#F8F5EC] border border-[#D3BBA3]/50 group-hover:border-[#B85D19]/40 group-hover:bg-[#F3E5D8] transition-colors">
                      <div className="group-hover:scale-110 group-hover:rotate-6 transition-transform duration-200">
                        {iconMap[metric.id === 'systems' ? 'Cpu' : metric.id === 'industry' ? 'Briefcase' : metric.id === 'hackathons' ? 'Trophy' : 'Cloud']}
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-[#B85D19] bg-[#F3E5D8] px-2.5 py-0.5 rounded-full border border-[#D3BBA3] group-hover:border-[#B85D19] transition-colors">
                      {metric.unit}
                    </span>
                  </div>
                  <div className="text-3xl sm:text-4xl font-serif font-medium text-[#413E3D] tracking-tight group-hover:text-[#B85D19] transition-colors duration-200">
                    {metric.value}
                  </div>
                  <div className="text-xs font-semibold text-[#5C4132] mt-1 group-hover:text-[#413E3D] transition-colors">{metric.label}</div>
                </div>
                <p className="text-[11px] text-[#7D6F65] mt-2 leading-normal font-sans">
                  {metric.detail}
                </p>
              </div>
            </TiltCard>
          ))}
        </div>
      </AnimatedSection>
    </section>
  );
};
