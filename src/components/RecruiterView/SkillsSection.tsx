import React, { useState, useMemo } from 'react';
import {
  Code,
  Filter,
  X,
  Search,
  Terminal,
  Sparkles,
  Layout,
  Database,
  Cloud,
  Check,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { SKILL_CATEGORIES, Skill, PROJECTS } from '../../data/portfolio';
import { usePortfolio } from '../../context/PortfolioContext';
import { AnimatedSection } from '../AnimatedSection';
import { TiltCard } from '../Effects/TiltCard';

export const SkillsSection: React.FC = () => {
  const { activeTechFilter, setActiveTechFilter, setActiveProjectModal } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'All',
    'Programming Languages',
    'Applied AI & Machine Learning',
    'Frontend Engineering',
    'Backend & Databases',
    'Cloud, DevOps & Tools',
  ];

  // Helper to map category name to icon
  const getCategoryIcon = (catName: string) => {
    switch (catName) {
      case 'Programming Languages':
        return Terminal;
      case 'Applied AI & Machine Learning':
        return Sparkles;
      case 'Frontend Engineering':
        return Layout;
      case 'Backend & Databases':
        return Database;
      case 'Cloud, DevOps & Tools':
        return Cloud;
      default:
        return Code;
    }
  };

  // Find projects using a given skill name
  const getConnectedProjects = (skillName: string) => {
    return PROJECTS.filter((p) =>
      p.technologies.some((t) =>
        t.toLowerCase().includes(skillName.toLowerCase()) ||
        skillName.toLowerCase().includes(t.toLowerCase())
      )
    );
  };

  // Filter skills based on category and search query
  const filteredCategories = useMemo(() => {
    return SKILL_CATEGORIES.map((cat) => {
      // Filter out whole category if category doesn't match
      if (selectedCategory !== 'All' && cat.category !== selectedCategory) {
        return null;
      }

      // Filter skills by search query
      const matchingSkills = cat.skills.filter((skill) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        const matchesName = skill.name.toLowerCase().includes(q);
        const matchesTags = skill.tags?.some((t) => t.toLowerCase().includes(q));
        return matchesName || matchesTags;
      });

      if (matchingSkills.length === 0) return null;

      return {
        ...cat,
        skills: matchingSkills,
      };
    }).filter(Boolean) as typeof SKILL_CATEGORIES;
  }, [selectedCategory, searchQuery]);

  // Total count of matching skills
  const totalSkillsCount = useMemo(() => {
    return filteredCategories.reduce((acc, cat) => acc + cat.skills.length, 0);
  }, [filteredCategories]);

  return (
    <section id="skills" className="py-20 border-t border-[#D3BBA3]/50 bg-[#FAF8EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Scroll Reveal */}
        <AnimatedSection direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#F3E5D8] text-[#B85D19] border border-[#D3BBA3] mb-3">
                <Code className="w-3.5 h-3.5 text-[#B85D19]" />
                <span>Core Capabilities</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#413E3D] tracking-tight">
                Technical Skills Matrix
              </h2>
              <p className="text-[#7D6F65] text-sm sm:text-base mt-2 max-w-2xl font-sans">
                Click any skill to highlight related projects across the portfolio, or search for
                specific tools and frameworks.
              </p>
            </div>

            {/* Active Filter Pill */}
            {activeTechFilter && (
              <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F3E5D8] border border-[#B85D19] text-xs font-mono text-[#B85D19] shadow-warm-sm animate-in fade-in">
                <Filter className="w-3.5 h-3.5 text-[#B85D19]" />
                <span>Filtering projects by: <strong>{activeTechFilter}</strong></span>
                <button
                  onClick={() => setActiveTechFilter(null)}
                  className="p-1 hover:bg-[#FAF8EE] rounded-full text-[#B85D19] hover:text-[#413E3D] transition-colors"
                  title="Clear filter"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </AnimatedSection>

        {/* Controls Bar: Category Tabs & Search Input */}
        <div className="bg-[#FFFFFF] p-3 sm:p-4 rounded-2xl border border-[#D3BBA3] shadow-warm-sm mb-8 space-y-3 sm:space-y-0 sm:flex sm:items-center sm:justify-between sm:gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 overflow-x-auto no-scrollbar">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
                    isActive
                      ? 'bg-[#B85D19] text-[#FFFFFF] font-semibold shadow-sm'
                      : 'bg-[#FAF8EE] hover:bg-[#F3E5D8] text-[#5C4132] border border-[#D3BBA3]/50'
                  }`}
                >
                  {cat === 'All' ? 'All Skills' : cat.split(' ')[0]}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[220px] sm:w-64">
            <Search className="w-3.5 h-3.5 text-[#7D6F65] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill or tag..."
              className="w-full pl-9 pr-8 py-1.5 text-xs font-mono bg-[#FAF8EE] border border-[#D3BBA3] rounded-full text-[#413E3D] placeholder-[#7D6F65] focus:outline-none focus:ring-1 focus:ring-[#B85D19]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7D6F65] hover:text-[#413E3D]"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Results Counter if searching */}
        {searchQuery && (
          <div className="mb-4 text-xs font-mono text-[#7D6F65]">
            Found {totalSkillsCount} skills matching &quot;{searchQuery}&quot;
          </div>
        )}

        {/* Skills Cards Grid with Smooth Slide-Up Animation & Hover Lift */}
        <AnimatedSection direction="up" delay={120}>
          <div
            key={`${selectedCategory}-${searchQuery}`}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up"
          >
            {filteredCategories.map((cat) => {
              const Icon = getCategoryIcon(cat.category);
              return (
                <TiltCard
                  key={cat.category}
                  maxTilt={8}
                  scale={1.02}
                  glare={true}
                  className="rounded-2xl h-full"
                >
                  <div
                    className="editorial-card rounded-2xl p-6 bg-[#FFFFFF] border border-[#D3BBA3]/60 hover:border-[#B85D19] shadow-warm-sm flex flex-col justify-between group h-full"
                  >
                  <div>
                    {/* Category Header */}
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="p-2 rounded-xl bg-[#F3E5D8] text-[#B85D19] group-hover:scale-110 group-hover:rotate-6 transition-transform duration-200">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-base font-serif font-medium text-[#413E3D] group-hover:text-[#B85D19] transition-colors duration-200">
                          {cat.category}
                        </h3>
                      </div>
                    </div>
                    <p className="text-xs text-[#7D6F65] mb-5 font-sans leading-relaxed">
                      {cat.description}
                    </p>

                    {/* Skills List */}
                    <div className="space-y-2.5">
                      {cat.skills.map((skill: Skill) => {
                        const isSelected =
                          activeTechFilter &&
                          skill.name.toLowerCase().includes(activeTechFilter.toLowerCase());

                        const connectedProjects = getConnectedProjects(skill.name);

                        return (
                          <div
                            key={skill.name}
                            onClick={() =>
                              setActiveTechFilter(isSelected ? null : skill.name)
                            }
                            className={`p-3 rounded-xl border text-xs font-mono cursor-pointer transition-all duration-200 group/skill ${
                              isSelected
                                ? 'bg-[#F3E5D8] border-[#B85D19] text-[#B85D19] shadow-warm-sm font-semibold -translate-y-0.5'
                                : 'bg-[#FAF8EE] border-[#D3BBA3]/60 text-[#5C4132] hover:border-[#B85D19] hover:bg-[#FFFFFF] hover:-translate-y-0.5 hover:shadow-sm'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`w-2 h-2 rounded-full transition-transform duration-200 group-hover/skill:scale-125 ${
                                    skill.highlight ? 'bg-[#B85D19]' : 'bg-[#D3BBA3]'
                                  }`}
                                />
                                <span className="font-medium text-[#413E3D] group-hover/skill:text-[#B85D19] transition-colors">
                                  {skill.name}
                                </span>
                              </div>

                              {/* Connected Projects Count Pill */}
                              {connectedProjects.length > 0 && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#7D6F65] border border-[#D3BBA3]/50 group-hover/skill:border-[#B85D19] group-hover/skill:text-[#B85D19] transition-colors">
                                  {connectedProjects.length} {connectedProjects.length === 1 ? 'proj' : 'projs'}
                                </span>
                              )}
                            </div>

                            {/* Sub-tags */}
                            {skill.tags && skill.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-2 pl-4">
                                {skill.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="text-[9px] px-1.5 py-0.5 rounded bg-[#FFFFFF] text-[#7D6F65] border border-[#D3BBA3]/40"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Subtle Category Summary Footer */}
                  <div className="mt-5 pt-3 border-t border-[#D3BBA3]/40 flex items-center justify-between text-[11px] font-mono text-[#7D6F65]">
                    <span>{cat.skills.length} competencies</span>
                    <span className="text-[#B85D19] font-medium group-hover:translate-x-0.5 transition-transform">Click to filter</span>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </AnimatedSection>

      {/* Bottom Editorial Capabilities Banner with 3D Tilt */}
      <AnimatedSection direction="up" delay={200}>
        <TiltCard maxTilt={6} scale={1.01} glare={true} className="mt-12 rounded-2xl">
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#D3BBA3] shadow-warm-sm hover:border-[#B85D19] transition-colors grid grid-cols-2 md:grid-cols-4 gap-4 text-center font-mono">
            <div className="p-2 border-r border-[#D3BBA3]/40 last:border-none">
              <div className="text-2xl font-serif font-bold text-[#B85D19]">6</div>
              <div className="text-xs text-[#7D6F65] mt-0.5">Core Languages</div>
            </div>
            <div className="p-2 md:border-r border-[#D3BBA3]/40 last:border-none">
              <div className="text-2xl font-serif font-bold text-[#413E3D]">Zero-Server</div>
              <div className="text-xs text-[#7D6F65] mt-0.5">On-Device AI Runtimes</div>
            </div>
            <div className="p-2 border-r border-[#D3BBA3]/40 last:border-none">
              <div className="text-2xl font-serif font-bold text-[#B85D19]">P2P & WS</div>
              <div className="text-xs text-[#7D6F65] mt-0.5">Real-Time WebSockets</div>
            </div>
            <div className="p-2 last:border-none">
              <div className="text-2xl font-serif font-bold text-[#413E3D]">10 Badges</div>
              <div className="text-xs text-[#7D6F65] mt-0.5">Google Cloud Platform</div>
            </div>
          </div>
        </TiltCard>
      </AnimatedSection>
      </div>
    </section>
  );
};
