import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ArrowUpRight, Sparkles, Cpu, Code2, Play, Terminal } from 'lucide-react';
import { PROJECTS, Project } from '../../data/portfolio';
import { usePortfolio } from '../../context/PortfolioContext';

export const ProjectListHoverPreview: React.FC = () => {
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [velocityTilt, setVelocityTilt] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const lastMouseRef = useRef<{ x: number; y: number; time: number }>({
    x: 0,
    y: 0,
    time: performance.now(),
  });

  const tiltDampingRef = useRef<number | null>(null);
  const { setActiveProjectModal, setLiveSimulatorProject } = usePortfolio();

  // Mouse move handler calculating coordinates and velocity tilt
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const now = performance.now();
    const dt = Math.max(16, now - lastMouseRef.current.time);
    const dx = e.clientX - lastMouseRef.current.x;

    // Velocity in pixels per millisecond
    const vx = dx / dt;

    // Proportional rotational tilt, clamped between -15 and +15 degrees
    const calculatedTilt = Math.max(-14, Math.min(14, vx * 18));
    setVelocityTilt(calculatedTilt);

    // Update coordinates
    setMousePos({ x: e.clientX, y: e.clientY });

    lastMouseRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: now,
    };
  }, []);

  // When mouse rests or stops moving, smoothly relax the tilt angle back to 0
  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setVelocityTilt((prev) => {
        if (Math.abs(prev) < 0.2) return 0;
        return prev * 0.75;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [isVisible]);

  // Adjust card position to prevent clipping off the right or bottom edges of the viewport
  const cardWidth = 320;
  const cardHeight = 260;
  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1200;
  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 800;

  let leftPos = mousePos.x + 24;
  let topPos = mousePos.y - cardHeight / 2;

  if (leftPos + cardWidth > viewportWidth - 20) {
    leftPos = mousePos.x - cardWidth - 24;
  }
  if (topPos + cardHeight > viewportHeight - 20) {
    topPos = viewportHeight - cardHeight - 20;
  }
  if (topPos < 20) {
    topPos = 20;
  }

  return (
    <div
      className="relative mt-12 pt-10 border-t border-[#D3BBA3]/50"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setIsVisible(false);
        setHoveredProject(null);
      }}
    >
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#F3E5D8] text-[#B85D19] border border-[#D3BBA3] mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#B85D19]" />
            <span>Interactive Cursor Preview</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-serif font-medium text-[#413E3D]">
            Curated Index &amp; Hover Peek
          </h3>
          <p className="text-xs sm:text-sm text-[#7D6F65] font-sans">
            Hover over any project line to see a floating preview card with velocity-based rotational tilt.
          </p>
        </div>
        <div className="text-xs font-mono text-[#7D6F65] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
          <span>Velocity-Tilt Physics Active</span>
        </div>
      </div>

      {/* Editorial Text List */}
      <div className="divide-y divide-[#D3BBA3]/50 border-y border-[#D3BBA3]">
        {PROJECTS.map((project, idx) => {
          const isSelected = hoveredProject?.id === project.id;
          return (
            <div
              key={project.id}
              onMouseEnter={() => {
                setHoveredProject(project);
                setIsVisible(true);
              }}
              onClick={() => setActiveProjectModal(project)}
              className={`group flex items-center justify-between py-4 sm:py-5 px-3 sm:px-4 cursor-pointer transition-all duration-200 ${
                isSelected
                  ? 'bg-[#F3E5D8]/50 pl-6'
                  : 'hover:bg-[#FFFFFF]/60 hover:pl-5'
              }`}
            >
              {/* Left: Index number & Title */}
              <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                <span className="font-mono text-sm sm:text-base font-bold text-[#B85D19]">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="text-lg sm:text-xl font-serif font-medium text-[#413E3D] group-hover:text-[#B85D19] transition-colors truncate">
                      {project.title}
                    </span>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#FAF8EE] text-[#7D6F65] border border-[#D3BBA3]/60">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-xs text-[#7D6F65] font-sans truncate mt-0.5 max-w-xl">
                    {project.tagline}
                  </p>
                </div>
              </div>

              {/* Right: Key Metric Badge & Action Arrow */}
              <div className="flex items-center gap-4 flex-shrink-0">
                <div className="hidden sm:block text-right font-mono">
                  <div className="text-xs font-bold text-[#413E3D]">
                    {project.metrics[0]?.value}
                  </div>
                  <div className="text-[10px] text-[#7D6F65]">
                    {project.metrics[0]?.label}
                  </div>
                </div>

                <div className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#D3BBA3] group-hover:border-[#B85D19] group-hover:bg-[#B85D19] group-hover:text-[#FFFFFF] text-[#5C4132] flex items-center justify-center transition-all duration-200 shadow-warm-sm group-hover:scale-110">
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Preview Card with Velocity-based Rotational Tilt */}
      {hoveredProject && (
        <div
          className={`fixed pointer-events-none z-50 transition-opacity duration-200 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          style={{
            left: `${leftPos}px`,
            top: `${topPos}px`,
            transform: `rotate(${velocityTilt.toFixed(2)}deg)`,
            transformOrigin: 'center center',
            transition: 'transform 0.08s ease-out, opacity 0.15s ease-out',
            width: `${cardWidth}px`,
          }}
        >
          <div className="rounded-2xl p-4 bg-[#2D2A29] text-[#FAF8EE] border-2 border-[#B85D19] shadow-2xl relative overflow-hidden">
            {/* Header / Meta */}
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#413E3D] text-[11px] font-mono">
              <span className="text-[#F3E5D8] font-bold">
                {hoveredProject.title}
              </span>
              <span className="text-[#B85D19] font-semibold">
                {hoveredProject.category}
              </span>
            </div>

            {/* Animated Looping Snippet Mockup */}
            <div className="p-3 rounded-xl bg-[#1F1D1C] border border-[#3E3A38] mb-3 font-mono text-[11px] space-y-1.5">
              <div className="flex items-center justify-between text-[#A8A29E] text-[10px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
                  <span>PREVIEW STREAM</span>
                </div>
                <span className="text-[#B85D19]">
                  tilt: {velocityTilt.toFixed(1)}°
                </span>
              </div>

              {/* Looping visual context */}
              <div className="text-[#38BDF8] truncate">
                &gt; role: {hoveredProject.role}
              </div>
              <div className="text-[#FBBF24] truncate">
                &gt; metric: {hoveredProject.metrics[0]?.label} ={' '}
                <strong className="text-[#FFFFFF]">
                  {hoveredProject.metrics[0]?.value}
                </strong>
              </div>
              <div className="text-[10px] text-[#A8A29E] truncate">
                &gt; {hoveredProject.summary.slice(0, 75)}...
              </div>
            </div>

            {/* Stack Pills */}
            <div className="flex flex-wrap gap-1 mb-2.5">
              {hoveredProject.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded bg-[#413E3D] text-[#D3BBA3] text-[10px] font-mono"
                >
                  {tech}
                </span>
              ))}
              {hoveredProject.technologies.length > 4 && (
                <span className="px-1.5 py-0.5 rounded bg-[#413E3D] text-[#A8A29E] text-[10px] font-mono">
                  +{hoveredProject.technologies.length - 4}
                </span>
              )}
            </div>

            {/* Hint */}
            <div className="flex items-center justify-between text-[10px] font-mono text-[#D3BBA3] pt-2 border-t border-[#413E3D]/80">
              <span className="flex items-center gap-1">
                <Code2 className="w-3 h-3 text-[#B85D19]" />
                <span>Click to inspect architecture</span>
              </span>
              <span className="text-[#B85D19]">Open &rarr;</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
