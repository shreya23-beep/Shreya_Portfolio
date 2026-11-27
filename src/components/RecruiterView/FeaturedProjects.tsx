import React, { useState, useEffect } from 'react';
import {
  Code2,
  Github,
  Play,
  Cpu,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  LayoutGrid,
  Pause,
  ArrowRight,
  Check,
  Copy,
  Terminal,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  X,
  Filter,
} from 'lucide-react';
import { PROJECTS, Project } from '../../data/portfolio';
import { usePortfolio } from '../../context/PortfolioContext';
import { AnimatedSection } from '../AnimatedSection';
import { TiltCard } from '../Effects/TiltCard';
import { ProjectListHoverPreview } from './ProjectListHoverPreview';

export const FeaturedProjects: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'one-by-one' | 'grid'>('one-by-one');
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showQuickCode, setShowQuickCode] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [copiedRepo, setCopiedRepo] = useState<boolean>(false);
  const [slideDirection, setSlideDirection] = useState<'right' | 'left'>('right');

  const {
    setActiveProjectModal,
    setLiveSimulatorProject,
    activeTechFilter,
    setActiveTechFilter,
  } = usePortfolio();

  const categories = [
    'All',
    'Applied AI & Edge',
    'Full-Stack & Systems',
    'Computer Vision & Automation',
  ];

  // Filter projects by category AND activeTechFilter if set
  const filteredProjects = PROJECTS.filter((p) => {
    if (selectedCategory !== 'All' && p.category !== selectedCategory) {
      return false;
    }
    if (activeTechFilter) {
      const match = p.technologies.some(
        (t) =>
          t.toLowerCase().includes(activeTechFilter.toLowerCase()) ||
          activeTechFilter.toLowerCase().includes(t.toLowerCase())
      );
      if (!match) return false;
    }
    return true;
  });

  // Ensure currentIndex stays within bounds when filtering
  useEffect(() => {
    setCurrentIndex(0);
    setShowQuickCode(false);
  }, [selectedCategory, activeTechFilter]);

  // Autoplay timer for creative one-by-one rotation
  useEffect(() => {
    if (!isAutoPlaying || viewMode !== 'one-by-one' || filteredProjects.length === 0) return;

    const timer = setInterval(() => {
      setSlideDirection('right');
      setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [isAutoPlaying, viewMode, filteredProjects.length]);

  const handlePrev = () => {
    setSlideDirection('left');
    setCurrentIndex((prev) =>
      prev === 0 ? filteredProjects.length - 1 : prev - 1
    );
    setShowQuickCode(false);
  };

  const handleNext = () => {
    setSlideDirection('right');
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
    setShowQuickCode(false);
  };

  // Keyboard navigation (Left / Right arrow keys)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      if (viewMode !== 'one-by-one' || filteredProjects.length === 0) return;

      if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, filteredProjects.length]);

  const activeProject = filteredProjects[currentIndex] || filteredProjects[0];

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyRepo = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedRepo(true);
    setTimeout(() => setCopiedRepo(false), 2000);
  };

  return (
    <section id="projects" className="py-20 border-t border-[#D3BBA3]/50 bg-[#FAF8EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Scroll Reveal */}
        <AnimatedSection direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#F3E5D8] text-[#B85D19] border border-[#D3BBA3] mb-3">
                <Cpu className="w-3.5 h-3.5 text-[#B85D19]" />
                <span>Engineering Systems</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#413E3D] tracking-tight">
                Featured Projects
              </h2>
              <p className="text-[#7D6F65] text-sm sm:text-base mt-2 max-w-2xl font-sans">
                Explore projects one by one in the spotlight stage or switch to the full grid view.
                Navigate with arrow keys or index tabs.
              </p>
            </div>

            {/* Right Controls: View Switcher */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center p-1 rounded-full bg-[#FFFFFF] border border-[#D3BBA3] shadow-warm-sm text-xs font-mono">
                <button
                  onClick={() => setViewMode('one-by-one')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all duration-200 ${
                    viewMode === 'one-by-one'
                      ? 'bg-[#B85D19] text-[#FFFFFF] font-semibold shadow-sm'
                      : 'text-[#5C4132] hover:text-[#B85D19]'
                  }`}
                  title="View projects one by one"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>One by One</span>
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all duration-200 ${
                    viewMode === 'grid'
                      ? 'bg-[#B85D19] text-[#FFFFFF] font-semibold shadow-sm'
                      : 'text-[#5C4132] hover:text-[#B85D19]'
                  }`}
                  title="View all projects in a grid"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>All Grid</span>
                </button>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Active Tech Filter Notification */}
        {activeTechFilter && (
          <div className="mb-6 p-3 px-4 rounded-xl bg-[#F3E5D8] border border-[#B85D19] flex items-center justify-between text-xs font-mono text-[#B85D19] shadow-warm-sm">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#B85D19]" />
              <span>
                Filtered by skill: <strong>{activeTechFilter}</strong> ({filteredProjects.length}{' '}
                projects match)
              </span>
            </div>
            <button
              onClick={() => setActiveTechFilter(null)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFFFFF] text-[#B85D19] hover:bg-[#FAF8EE] font-semibold border border-[#B85D19]/40"
            >
              <span>Clear Filter</span>
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        {/* Category Filters Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-[#D3BBA3]/40">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#5C4132] text-[#FAF8EE] font-semibold shadow-warm-sm'
                    : 'bg-[#FFFFFF] hover:bg-[#F5F0E6] text-[#5C4132] border border-[#D3BBA3]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Stepper info & Autoplay button */}
          {viewMode === 'one-by-one' && filteredProjects.length > 0 && (
            <div className="flex items-center gap-3 text-xs font-mono text-[#7D6F65]">
              <span className="hidden sm:inline-block text-[11px] text-[#7D6F65] bg-[#FFFFFF] px-2.5 py-1 rounded-full border border-[#D3BBA3]/60">
                Tip: Press <kbd className="font-bold text-[#413E3D]">←</kbd> /{' '}
                <kbd className="font-bold text-[#413E3D]">→</kbd> keys
              </span>

              <button
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full border transition-all ${
                  isAutoPlaying
                    ? 'bg-[#F3E5D8] text-[#B85D19] border-[#B85D19]'
                    : 'bg-[#FFFFFF] text-[#7D6F65] border-[#D3BBA3] hover:text-[#413E3D]'
                }`}
              >
                {isAutoPlaying ? (
                  <>
                    <Pause className="w-3 h-3" />
                    <span>Auto-Playing</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3" />
                    <span>Auto-Play</span>
                  </>
                )}
              </button>

              <span className="font-serif font-medium text-base text-[#413E3D]">
                <span className="text-[#B85D19]">
                  {String(currentIndex + 1).padStart(2, '0')}
                </span>{' '}
                / {String(filteredProjects.length).padStart(2, '0')}
              </span>
            </div>
          )}
        </div>

        {/* CREATIVE MODE 1: ONE BY ONE SPOTLIGHT STAGE */}
        <AnimatedSection direction="up" delay={120}>
          <div key={`${selectedCategory}-${activeTechFilter}-${viewMode}`} className="filter-crossfade">
            {viewMode === 'one-by-one' && activeProject && (
              <div className="space-y-6">
                {/* Spotlight Stage with Navigation Buttons directly flanking/next to the Project */}
                <div className="relative flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
                  {/* Previous Button - Positioned directly to the left of the project */}
                  <button
                    onClick={handlePrev}
                    className="flex-shrink-0 flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#FFFFFF] hover:bg-[#F3E5D8] border-2 border-[#D3BBA3] hover:border-[#B85D19] text-[#5C4132] hover:text-[#B85D19] shadow-warm-md hover:shadow-warm-lg hover:scale-110 active:scale-95 transition-all duration-300 group z-10 cursor-pointer"
                    title="Previous Project (or press Left Arrow)"
                  >
                    <ChevronLeft className="w-5 h-5 sm:w-7 sm:h-7 group-hover:-translate-x-1 transition-transform duration-300" />
                    <span className="sr-only">Previous Project</span>
                  </button>

                  {/* The Active Project Stage Card with 3D Tilt & Directional Sliding Animation */}
                  <div className="flex-1 min-w-0">
                    <TiltCard maxTilt={8} scale={1.01} glare={true} className="rounded-3xl">
                      <div
                        key={`${activeProject.id}-${slideDirection}-${currentIndex}`}
                        className={`editorial-card hover-lift rounded-3xl p-6 sm:p-10 bg-[#FFFFFF] border-2 border-[#D3BBA3] shadow-warm-md relative overflow-hidden group ${
                          slideDirection === 'right' ? 'animate-slide-right' : 'animate-slide-left'
                        }`}
                      >
                      {/* Autoplay Progress Line */}
                      {isAutoPlaying && (
                        <div className="absolute top-0 left-0 right-0 h-1 bg-[#F3E5D8] overflow-hidden">
                          <div className="h-full bg-[#B85D19] animate-pulse w-full transition-all duration-500" />
                        </div>
                      )}

                      {/* Top Row: Meta badges, category, counter */}
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#F3E5D8] text-[#B85D19] border border-[#D3BBA3] font-medium transition-colors hover:border-[#B85D19]">
                            {activeProject.category}
                          </span>
                          {activeProject.featured && (
                            <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] font-semibold">
                              Featured System
                            </span>
                          )}
                          <span className="text-xs font-mono text-[#7D6F65]">
                            {activeProject.role}
                          </span>
                        </div>

                        {/* Direct GitHub repo link & copy button */}
                        {activeProject.githubUrl && (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleCopyRepo(activeProject.githubUrl!)}
                              className="p-1.5 rounded-full bg-[#F8F5EC] hover:bg-[#F3E5D8] text-[#5C4132] border border-[#D3BBA3] hover:border-[#B85D19] text-xs transition-all hover:scale-105"
                              title="Copy repo URL"
                            >
                              {copiedRepo ? (
                                <Check className="w-3.5 h-3.5 text-[#10B981]" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                            <a
                              href={activeProject.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F8F5EC] hover:bg-[#F3E5D8] text-[#5C4132] hover:text-[#B85D19] border border-[#D3BBA3] hover:border-[#B85D19] text-xs font-mono transition-all hover:-translate-y-0.5 group/repo"
                            >
                              <Github className="w-3.5 h-3.5 group-hover/repo:rotate-12 transition-transform duration-200" />
                              <span>View Repository</span>
                            </a>
                          </div>
                        )}
                      </div>

                      {/* Title & Tagline */}
                      <div className="mb-6">
                        <h3 className="text-3xl sm:text-5xl font-serif font-medium text-[#413E3D] tracking-tight mb-2 group-hover:text-[#B85D19] transition-colors duration-300">
                          {activeProject.title}
                        </h3>
                        <p className="text-base sm:text-lg font-serif italic text-[#B85D19]">
                          {activeProject.tagline}
                        </p>
                      </div>

                      {/* Project Summary */}
                      <p className="text-sm sm:text-base text-[#5C4132] leading-relaxed mb-6 font-sans max-w-4xl">
                        {activeProject.summary}
                      </p>

                      {/* Problem & Key Decisions Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="p-4 sm:p-5 rounded-2xl bg-[#F8F5EC] border border-[#D3BBA3]/50 hover:border-[#B85D19]/60 transition-colors duration-300">
                          <div className="text-xs font-mono uppercase tracking-wider text-[#B85D19] font-semibold mb-2">
                            The Problem:
                          </div>
                          <p className="text-xs sm:text-sm text-[#413E3D] leading-relaxed font-sans">
                            {activeProject.problem}
                          </p>
                        </div>

                        <div className="p-4 sm:p-5 rounded-2xl bg-[#F8F5EC] border border-[#D3BBA3]/50 hover:border-[#B85D19]/60 transition-colors duration-300">
                          <div className="text-xs font-mono uppercase tracking-wider text-[#B85D19] font-semibold mb-2">
                            Core Architectural Decision:
                          </div>
                          <p className="text-xs sm:text-sm text-[#413E3D] leading-relaxed font-sans">
                            {activeProject.architectureDecisions[0]}
                          </p>
                        </div>
                      </div>

                      {/* Metrics Strip */}
                      <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#FAF8EE] border border-[#D3BBA3]/60 mb-6 font-mono text-center">
                        {activeProject.metrics.map((m, idx) => (
                          <div key={idx} className="p-2">
                            <div className="text-xs text-[#7D6F65] truncate">{m.label}</div>
                            <div className="text-base sm:text-xl font-bold text-[#413E3D]">
                              {m.value}
                            </div>
                            {m.detail && (
                              <div className="text-[10px] text-[#B85D19] truncate font-medium">
                                {m.detail}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Technologies Tags - Click to filter */}
                      <div className="flex flex-wrap items-center gap-2 mb-8">
                        <span className="text-xs font-mono text-[#7D6F65] mr-1">Stack (click to filter):</span>
                        {activeProject.technologies.map((tech) => (
                          <button
                            key={tech}
                            onClick={() =>
                              setActiveTechFilter(activeTechFilter === tech ? null : tech)
                            }
                            className={`px-3 py-1 rounded-full text-xs font-mono transition-all duration-200 border hover:-translate-y-0.5 hover:shadow-sm ${
                              activeTechFilter === tech
                                ? 'bg-[#B85D19] text-[#FFFFFF] border-[#B85D19] font-bold shadow-sm'
                                : 'bg-[#FFFFFF] text-[#5C4132] border-[#D3BBA3] hover:border-[#B85D19] hover:text-[#B85D19]'
                            }`}
                          >
                            {tech}
                          </button>
                        ))}
                      </div>

                      {/* Quick Code Drawer (Collapsible) */}
                      {showQuickCode && (
                        <div className="mb-6 p-4 rounded-2xl bg-[#2D2A29] text-[#FAF8EE] border border-[#413E3D] font-mono text-xs animate-in fade-in slide-in-from-top-2">
                          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#413E3D]">
                            <div className="flex items-center gap-2">
                              <Terminal className="w-3.5 h-3.5 text-[#B85D19]" />
                              <span className="text-[#D3BBA3] font-semibold">
                                {activeProject.codeSnippet.title}
                              </span>
                              <span className="text-[10px] px-2 py-0.5 rounded bg-[#413E3D] text-[#FAF8EE]">
                                {activeProject.codeSnippet.language}
                              </span>
                            </div>

                            <button
                              onClick={() => handleCopyCode(activeProject.codeSnippet.code)}
                              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#413E3D] hover:bg-[#5C4132] text-[#FAF8EE] text-[11px] transition-all hover:scale-105"
                            >
                              {copiedCode ? (
                                <>
                                  <Check className="w-3 h-3 text-[#10B981]" />
                                  <span>Copied!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  <span>Copy Snippet</span>
                                </>
                              )}
                            </button>
                          </div>

                          <pre className="overflow-x-auto p-2 leading-relaxed text-[#D3BBA3] text-[11px]">
                            <code>{activeProject.codeSnippet.code}</code>
                          </pre>
                        </div>
                      )}

                      {/* Card Footer Actions (Only architecture / demo actions, no Next button below) */}
                      <div className="pt-6 border-t border-[#D3BBA3]/50 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-3">
                          {/* Inline Code Peek Expander Toggle */}
                          <button
                            onClick={() => setShowQuickCode((prev) => !prev)}
                            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF8EE] hover:bg-[#F3E5D8] text-[#5C4132] hover:text-[#B85D19] border border-[#D3BBA3] hover:border-[#B85D19] text-xs font-mono font-medium transition-all duration-200 hover:-translate-y-0.5"
                          >
                            <Code2 className="w-3.5 h-3.5 text-[#B85D19]" />
                            <span>{showQuickCode ? 'Hide Code Snippet' : 'Quick Code Peek'}</span>
                            {showQuickCode ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>

                          <button
                            onClick={() => setActiveProjectModal(activeProject)}
                            className="flex items-center gap-2 px-5 py-2 rounded-full bg-[#FFFFFF] hover:bg-[#F8F5EC] text-[#5C4132] hover:text-[#B85D19] border border-[#D3BBA3] hover:border-[#B85D19] text-xs font-mono font-medium shadow-warm-sm hover:shadow-warm-md transition-all duration-200 group/btn hover:-translate-y-0.5"
                          >
                            <span>Full Architecture Modal</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#B85D19] group-hover/btn:translate-x-1.5 transition-transform duration-200" />
                          </button>

                          {/* Launch Live Demo (Only if liveDemoType is present, e.g. Veridex & ConnectHub) */}
                          {activeProject.liveDemoType && (
                            <button
                              onClick={() => setLiveSimulatorProject(activeProject)}
                              className="flex items-center gap-2 px-5 py-2 rounded-full bg-[#B85D19] hover:bg-[#A0522D] text-[#FFFFFF] text-xs font-mono font-semibold shadow-warm-sm hover:shadow-warm-md hover:scale-105 active:scale-95 transition-all duration-200 group/demo"
                            >
                              <Play className="w-4 h-4 group-hover/demo:scale-110 transition-transform duration-200" />
                              <span>Launch Live Demo</span>
                            </button>
                          )}
                        </div>

                        {/* Stage Counter & Keyboard Navigation indicator */}
                        <div className="flex items-center gap-2 text-xs font-mono text-[#7D6F65]">
                          <span className="hidden sm:inline-block text-[11px] bg-[#FAF8EE] px-2.5 py-1 rounded-full border border-[#D3BBA3]/60">
                            Navigate with <kbd className="font-bold text-[#413E3D]">←</kbd> / <kbd className="font-bold text-[#413E3D]">→</kbd> or buttons beside
                          </span>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </div>

                  {/* NEXT BUTTON - Placed directly NEXT to the project card! */}
                  <button
                    onClick={handleNext}
                    className="flex-shrink-0 flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#B85D19] hover:bg-[#A0522D] text-[#FFFFFF] shadow-warm-lg hover:shadow-warm-xl hover:scale-110 active:scale-95 transition-all duration-300 group z-10 cursor-pointer border-2 border-[#FFFFFF]"
                    title="Next Project (or press Right Arrow)"
                  >
                    <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 group-hover:translate-x-1.5 transition-transform duration-300" />
                    <span className="sr-only">Next Project</span>
                  </button>
                </div>

                {/* Quick Thumbnails / Project Index Strip (Gently lifts and shifts borders on hover) */}
                <div className="p-3 bg-[#FFFFFF] border border-[#D3BBA3] rounded-2xl shadow-warm-sm overflow-x-auto">
                  <div className="flex gap-2 min-w-max">
                    {filteredProjects.map((proj, idx) => {
                      const isActive = idx === currentIndex;
                      return (
                        <button
                          key={proj.id}
                          onClick={() => {
                            setSlideDirection(idx >= currentIndex ? 'right' : 'left');
                            setCurrentIndex(idx);
                            setShowQuickCode(false);
                          }}
                          className={`px-3.5 py-2 rounded-xl text-left transition-all duration-200 font-mono text-xs flex items-center gap-2 border hover-lift ${
                            isActive
                              ? 'bg-[#B85D19] text-[#FFFFFF] border-[#B85D19] font-bold shadow-sm'
                              : 'bg-[#FAF8EE] hover:bg-[#F3E5D8] text-[#5C4132] border-[#D3BBA3]/60 hover:border-[#B85D19]'
                          }`}
                        >
                          <span className={isActive ? 'text-[#FAF8EE]' : 'text-[#B85D19]'}>
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <span className="font-medium">{proj.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* MODE 2: CLASSIC ALL GRID VIEW WITH 3D TILT */}
            {viewMode === 'grid' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredProjects.map((project) => {
                  const isHighlightedByTech =
                    activeTechFilter &&
                    project.technologies.some((t) =>
                      t.toLowerCase().includes(activeTechFilter.toLowerCase())
                    );

                  return (
                    <TiltCard
                      key={project.id}
                      maxTilt={8}
                      scale={1.015}
                      glare={true}
                      className="rounded-2xl h-full"
                    >
                      <div
                        className={`editorial-card hover-lift rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 group h-full ${
                          isHighlightedByTech
                            ? 'border-2 border-[#B85D19] bg-[#FFFBF7] shadow-warm-md'
                            : 'border border-[#D3BBA3]/60 hover:border-[#B85D19]'
                        }`}
                      >
                      <div>
                        {/* Header */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                          <span className="text-xs font-mono px-3 py-0.5 rounded-full bg-[#F3E5D8] text-[#B85D19] border border-[#D3BBA3]">
                            {project.category}
                          </span>
                          {project.featured && (
                            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] font-semibold">
                              Featured
                            </span>
                          )}
                        </div>

                        <h3 className="text-2xl font-serif font-medium text-[#413E3D] tracking-tight mb-1 group-hover:text-[#B85D19] transition-colors duration-200">
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-serif italic text-[#B85D19] mb-4">
                          {project.tagline}
                        </p>

                        <p className="text-xs sm:text-sm text-[#5C4132] leading-relaxed mb-6 font-sans">
                          {project.summary}
                        </p>

                        {/* Problem Preview */}
                        <div className="p-3.5 rounded-xl bg-[#F8F5EC] border border-[#D3BBA3]/50 mb-6 text-xs text-[#5C4132] font-sans group-hover:border-[#B85D19]/50 transition-colors">
                          <strong className="text-[#B85D19] font-mono text-[11px] block mb-1">
                            PROBLEM SOLVED:
                          </strong>
                          {project.problem}
                        </div>

                        {/* Stack Pills */}
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {project.technologies.map((t) => (
                            <button
                              key={t}
                              onClick={() =>
                                setActiveTechFilter(activeTechFilter === t ? null : t)
                              }
                              className={`text-[11px] px-2.5 py-1 rounded-full font-mono border transition-all duration-200 hover:-translate-y-0.5 ${
                                activeTechFilter === t
                                  ? 'bg-[#B85D19] text-[#FFFFFF] border-[#B85D19] font-semibold'
                                  : 'bg-[#FFFFFF] text-[#5C4132] border-[#D3BBA3]/60 hover:border-[#B85D19] hover:text-[#B85D19]'
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Footer CTAs */}
                      <div className="pt-4 border-t border-[#D3BBA3]/40 flex flex-wrap items-center justify-between gap-3">
                        <button
                          onClick={() => setActiveProjectModal(project)}
                          className="text-xs font-mono font-semibold text-[#B85D19] hover:text-[#A0522D] flex items-center gap-1.5 group/link"
                        >
                          <span>Inspect Architecture</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1.5 transition-transform duration-200" />
                        </button>

                        <div className="flex items-center gap-2">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-full bg-[#FAF8EE] hover:bg-[#F3E5D8] text-[#5C4132] hover:text-[#B85D19] border border-[#D3BBA3] hover:border-[#B85D19] transition-all hover:scale-105"
                              title="View Repository"
                            >
                              <Github className="w-3.5 h-3.5" />
                            </a>
                          )}

                          {project.liveDemoType && (
                            <button
                              onClick={() => setLiveSimulatorProject(project)}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#B85D19] hover:bg-[#A0522D] text-[#FFFFFF] text-xs font-mono font-medium shadow-sm hover:scale-105 active:scale-95 transition-all"
                            >
                              <Play className="w-3 h-3" />
                              <span>Demo</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                  );
                })}
              </div>
            )}
          </div>
        </AnimatedSection>

        {/* Floating Velocity-Tilt Cursor Preview Text List */}
        <AnimatedSection direction="up" delay={150}>
          <ProjectListHoverPreview />
        </AnimatedSection>
      </div>
    </section>
  );
};
