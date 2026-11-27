import React, { useState } from 'react';
import {
  X,
  Code2,
  Copy,
  Check,
  Github,
  Play,
} from 'lucide-react';
import { Project } from '../types/portfolio';
import { usePortfolio } from '../context/PortfolioContext';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const [copied, setCopied] = useState(false);
  const { setLiveSimulatorProject } = usePortfolio();

  if (!project) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(project.codeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300 font-sans">
      <div className="relative w-full max-w-4xl rounded-3xl bg-[#FFFFFF] border border-[#D3BBA3] shadow-warm-lg overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 slide-in-from-bottom-4 duration-300 ease-out">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#F8F5EC] border-b border-[#D3BBA3]/60">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#F3E5D8] text-[#B85D19]">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-serif font-medium text-[#413E3D]">{project.title}</h3>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#F3E5D8] text-[#B85D19] border border-[#D3BBA3]">
                  {project.category}
                </span>
              </div>
              <p className="text-xs font-mono text-[#7D6F65]">{project.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {project.liveDemoType && (
              <button
                onClick={() => {
                  onClose();
                  setLiveSimulatorProject(project);
                }}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#B85D19] hover:bg-[#A0522D] text-[#FFFFFF] text-xs font-mono font-semibold transition-all shadow-warm-sm"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Launch Demo</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-[#7D6F65] hover:text-[#413E3D] hover:bg-[#F3E5D8] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 space-y-6 overflow-y-auto bg-[#FAF8EE]">
          {/* Metrics summary banner */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#D3BBA3] text-center font-mono">
            {project.metrics.map((m, i) => (
              <div key={i} className="p-2.5 rounded-xl bg-[#F8F5EC]">
                <div className="text-xs text-[#7D6F65]">{m.label}</div>
                <div className="text-base font-bold text-[#413E3D]">{m.value}</div>
                {m.detail && <div className="text-[10px] text-[#B85D19] font-medium">{m.detail}</div>}
              </div>
            ))}
          </div>

          {/* Problem Statement */}
          <div>
            <h4 className="text-xs font-mono font-bold text-[#B85D19] uppercase tracking-wider mb-2">
              01. The Problem
            </h4>
            <p className="text-sm text-[#5C4132] leading-relaxed bg-[#FFFFFF] p-4 rounded-2xl border border-[#D3BBA3]/60 font-sans">
              {project.problem}
            </p>
          </div>

          {/* Architecture Decisions */}
          <div>
            <h4 className="text-xs font-mono font-bold text-[#B85D19] uppercase tracking-wider mb-2">
              02. Key Architectural Decisions
            </h4>
            <div className="space-y-2">
              {project.architectureDecisions.map((decision, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-xl bg-[#FFFFFF] border border-[#D3BBA3]/60 text-xs text-[#5C4132] leading-relaxed font-sans"
                >
                  <span className="w-5 h-5 rounded-full bg-[#F3E5D8] text-[#B85D19] flex items-center justify-center font-mono text-[11px] font-bold flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{decision}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Trade-Offs Analyzed */}
          <div>
            <h4 className="text-xs font-mono font-bold text-[#B85D19] uppercase tracking-wider mb-2">
              03. Trade-offs & Analysis
            </h4>
            <div className="space-y-2">
              {project.tradeOffs.map((tradeoff, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#FFF7ED] border border-[#FDBA74] text-xs text-[#9A3412] leading-relaxed font-sans"
                >
                  {tradeoff}
                </div>
              ))}
            </div>
          </div>

          {/* Code Snippet */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-mono font-bold text-[#5C4132] uppercase tracking-wider">
                04. Implementation Snippet
              </h4>
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] hover:bg-[#F8F5EC] text-[#5C4132] text-xs font-mono border border-[#D3BBA3] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#10B981]" />
                    <span className="text-[#065F46] font-semibold">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#B85D19]" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#D3BBA3] bg-[#2C2523] text-[#FAF8EE]">
              <div className="px-4 py-2 bg-[#211B1A] border-b border-[#3D3330] text-[11px] font-mono text-[#D3BBA3] flex items-center justify-between">
                <span>{project.codeSnippet.title}</span>
                <span className="text-[#F3E5D8] uppercase">{project.codeSnippet.language}</span>
              </div>
              <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto text-[#FAF8EE]">
                <code>{project.codeSnippet.code}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#F8F5EC] border-t border-[#D3BBA3]/60">
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#F3E5D8] text-[#5C4132] text-xs font-mono border border-[#D3BBA3] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-[#5C4132] hover:bg-[#413E3D] text-[#FFFFFF] text-xs font-mono"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
