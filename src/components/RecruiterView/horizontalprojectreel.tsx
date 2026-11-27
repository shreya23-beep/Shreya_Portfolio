import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  Sparkles,
  ArrowRight,
  Shield,
  Video,
  Image as ImageIcon,
  Mic,
  Cpu,
  Layers,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Code2,
} from 'lucide-react';
import { PROJECTS, Project } from '../../data/portfolio';
import { usePortfolio } from '../../context/PortfolioContext';
import { TiltCard } from '../Effects/TiltCard';

interface DesignIteration {
  id: string;
  projectId: string;
  iterationNumber: string;
  title: string;
  subtitle: string;
  category: string;
  problemSolved: string;
  technicalMilestone: string;
  architectureHighlight: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  visualType: 'wasm' | 'webrtc' | 'compression' | 'voice' | 'ast';
}

const DESIGN_ITERATIONS: DesignIteration[] = [
  {
    id: 'iter-veridex',
    projectId: 'veridex-ai',
    iterationNumber: 'ITERATION 01',
    title: 'Veridex AI',
    subtitle: 'Zero-Server On-Device Phishing & Social Engineering Defense',
    category: 'Applied AI & Edge',
    problemSolved: 'Cloud scanners expose visited URLs and sensitive page contents, incurring 400ms+ roundtrip latencies.',
    technicalMilestone: 'Packaged INT8 quantized NLP classification model via Transformers.js with WebAssembly & WebGPU runtime.',
    architectureHighlight: 'MutationObserver DOM stream + 48 lexical heuristic filters executing entirely within the local browser thread.',
    metrics: [
      { label: 'Client Latency', value: '18ms (p50)' },
      { label: 'Data Leakage', value: '0 Bytes' },
      { label: 'Model Footprint', value: '14.2 MB' },
    ],
    tags: ['WebAssembly', 'ONNX Runtime', 'Transformers.js', 'Zero-Server'],
    visualType: 'wasm',
  },
  {
    id: 'iter-connecthub',
    projectId: 'connecthub',
    iterationNumber: 'ITERATION 02',
    title: 'ConnectHub',
    subtitle: 'Real-Time WebRTC P2P Mesh Signaling & Adaptive Bitrate Stream',
    category: 'Full-Stack & Systems',
    problemSolved: 'Centralized media relays add cost and latency for peer video communication.',
    technicalMilestone: 'Engineered a direct peer-to-peer WebRTC mesh with Socket.io signaling handshake and STUN fallback.',
    architectureHighlight: 'Adaptive bitrate switching algorithm that prevents frame-drop on unstable client uplinks.',
    metrics: [
      { label: 'Signaling Latency', value: '<45ms' },
      { label: 'P2P Media Routing', value: 'Direct Mesh' },
      { label: 'Simultaneous Peers', value: 'Up to 8' },
    ],
    tags: ['WebRTC', 'Socket.io', 'Node.js', 'P2P Signaling'],
    visualType: 'webrtc',
  },
  {
    id: 'iter-vibeshare',
    projectId: 'vibeshare',
    iterationNumber: 'ITERATION 03',
    title: 'VibeShare',
    subtitle: 'In-Browser Web Worker Canvas Image Compression Engine',
    category: 'Full-Stack & Systems',
    problemSolved: 'High-resolution smartphone photos cause multi-second upload stalls and strain backend cloud storage.',
    technicalMilestone: 'Built client-side Canvas 2D image quantizer running in dedicated background Web Worker thread.',
    architectureHighlight: 'Optimistic UI feed reconciliation paired with 94.7% client payload reduction prior to transmission.',
    metrics: [
      { label: 'Size Reduction', value: '94.7%' },
      { label: 'Worker Process Time', value: '85ms avg' },
      { label: 'Upload Bandwidth Saved', value: '3.2 MB / pic' },
    ],
    tags: ['Web Workers', 'OffscreenCanvas', 'React', 'MySQL'],
    visualType: 'compression',
  },
  {
    id: 'iter-focusflow',
    projectId: 'focusflow',
    iterationNumber: 'ITERATION 04',
    title: 'FocusFlow',
    subtitle: 'Voice-Driven Agentic Intent Classification & Tool Execution',
    category: 'Applied AI & Edge',
    problemSolved: 'Traditional voice assistants rely on rigid regex rules or slow multi-second cloud LLM pipelines.',
    technicalMilestone: 'Integrated Hugging Face Llama-3.2-3B for local intent parsing into structured JSON tool invocation graphs.',
    architectureHighlight: 'Deterministic calendar conflict resolver and multi-step task synthesizer executed from natural voice prompts.',
    metrics: [
      { label: 'Intent Accuracy', value: '96.2%' },
      { label: 'Voice Response', value: '320ms' },
      { label: 'Tool Schema Check', value: '100% Strict' },
    ],
    tags: ['Voice AI', 'Llama-3.2', 'Hugging Face', 'Tool Calling'],
    visualType: 'voice',
  },
  {
    id: 'iter-nemotron',
    projectId: 'nemotronguard',
    iterationNumber: 'ITERATION 05',
    title: 'NemotronGuard',
    subtitle: 'Autonomous Self-Healing AST Code Patch Synthesizer',
    category: 'Applied AI & Edge',
    problemSolved: 'Production runtime exceptions cause cascading outages while engineers manually diagnose stack traces.',
    technicalMilestone: 'Built automated exception interceptor synthesizing AST patches validated against sandboxed test suites.',
    architectureHighlight: 'NVIDIA NIM microservice gateway evaluating AST diff correctness within an 18ms latency budget.',
    metrics: [
      { label: 'Patch Latency', value: '18ms (p50)' },
      { label: 'AST Validation', value: 'Zero Syntax Errors' },
      { label: 'NVIDIA NIM Tier', value: 'FastAPI Microservice' },
    ],
    tags: ['NVIDIA NIM', 'FastAPI', 'AST Analysis', 'Self-Healing'],
    visualType: 'ast',
  },
];

export const HorizontalProjectReel: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeStep, setActiveStep] = useState<number>(0);
  const { setActiveProjectModal } = usePortfolio();

  const handleScroll = useCallback(() => {
    if (!containerRef.current || !trackRef.current) return;

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const windowH = window.innerHeight;
    const totalScroll = container.clientHeight - windowH;

    if (totalScroll <= 0) return;

    // Calculate how far into the locked container we have scrolled (0 to 1)
    const scrolled = -rect.top;
    const progress = Math.max(0, Math.min(1, scrolled / totalScroll));
    setScrollProgress(progress);

    // Calculate active slide step index (0 to 4)
    const step = Math.min(
      DESIGN_ITERATIONS.length - 1,
      Math.floor(progress * DESIGN_ITERATIONS.length)
    );
    setActiveStep(step);

    // Compute translation offset for the horizontal reel track
    const track = trackRef.current;
    const maxTranslate = Math.max(0, track.scrollWidth - window.innerWidth + 80);
    const translateX = progress * maxTranslate;

    track.style.transform = `translate3d(-${translateX}px, 0, 0)`;
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [handleScroll]);

  const scrollToStep = (stepIndex: number) => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const totalScroll = container.clientHeight - window.innerHeight;
    const targetScroll = (stepIndex / (DESIGN_ITERATIONS.length - 1)) * totalScroll;
    const targetTop = container.offsetTop + targetScroll;

    window.scrollTo({
      top: targetTop,
      behavior: 'smooth',
    });
  };

  const handleInspect = (projectId: string) => {
    const proj = PROJECTS.find((p) => p.id === projectId);
    if (proj) {
      setActiveProjectModal(proj);
    }
  };

  return (
    <section
      ref={containerRef}
      id="horizontal-reel"
      className="relative min-h-[300vh] bg-[#F8F5EC] border-y border-[#D3BBA3]/60"
    >
      {/* Pinned Sticky Viewport Window */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-6 sm:py-8 select-none">
        {/* Top Header & Horizontal Progress Control Bar */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 mb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#D3BBA3]/50">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#F3E5D8] text-[#B85D19] border border-[#D3BBA3] mb-1.5">
                <Layers className="w-3.5 h-3.5 text-[#B85D19]" />
                <span>Locked Vertical Scroll Reel</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-medium text-[#413E3D] tracking-tight">
                Architectural Screens & Design Iterations
              </h2>
              <p className="text-xs sm:text-sm text-[#7D6F65] font-sans">
                Scroll vertically to glide smoothly across the engineering iterations of each system.
              </p>
            </div>

            {/* Stepper & Navigation Buttons */}
            <div className="flex items-center gap-3">
              {/* Step indicator pills */}
              <div className="hidden md:flex items-center gap-1.5 p-1 bg-[#FFFFFF] rounded-full border border-[#D3BBA3] text-xs font-mono">
                {DESIGN_ITERATIONS.map((iter, idx) => (
                  <button
                    key={iter.id}
                    onClick={() => scrollToStep(idx)}
                    className={`px-3 py-1 rounded-full transition-all duration-200 ${
                      activeStep === idx
                        ? 'bg-[#B85D19] text-[#FFFFFF] font-bold shadow-sm'
                        : 'text-[#5C4132] hover:text-[#B85D19]'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>

              {/* Prev / Next step buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => scrollToStep(Math.max(0, activeStep - 1))}
                  disabled={activeStep === 0}
                  className="p-2 rounded-full bg-[#FFFFFF] border border-[#D3BBA3] hover:border-[#B85D19] text-[#5C4132] hover:text-[#B85D19] disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-warm-sm"
                  title="Previous iteration"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    scrollToStep(Math.min(DESIGN_ITERATIONS.length - 1, activeStep + 1))
                  }
                  disabled={activeStep === DESIGN_ITERATIONS.length - 1}
                  className="p-2 rounded-full bg-[#B85D19] text-[#FFFFFF] hover:bg-[#A0522D] disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-warm-sm"
                  title="Next iteration"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Gliding Progress Bar */}
          <div className="w-full mt-2 h-1.5 bg-[#FAF8EE] border border-[#D3BBA3]/40 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#B85D19] via-[#D3BBA3] to-[#B85D19] transition-all duration-75 ease-out rounded-full"
              style={{ width: `${Math.round(scrollProgress * 100)}%` }}
            />
          </div>
        </div>

        {/* Horizontal Sliding Reel Canvas Track */}
        <div className="flex-1 flex items-center relative overflow-hidden pl-4 sm:pl-8 lg:pl-16">
          <div
            ref={trackRef}
            className="flex items-stretch gap-6 sm:gap-8 will-change-transform transition-transform duration-75 ease-out"
            style={{ transform: 'translate3d(0, 0, 0)' }}
          >
            {DESIGN_ITERATIONS.map((iter, idx) => (
              <div
                key={iter.id}
                className="w-[85vw] sm:w-[580px] lg:w-[680px] flex-shrink-0"
              >
                {/* 3D Tilt Card with Glossy Light Reflection Glare Effect */}
                <TiltCard
                  maxTilt={10}
                  scale={1.02}
                  glare={true}
                  className="h-full rounded-3xl bg-[#FFFFFF] border-2 border-[#D3BBA3] shadow-warm-md hover:border-[#B85D19] transition-all p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    {/* Top Row: Iteration badge & category */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#F3E5D8] text-[#B85D19] font-mono font-bold text-xs border border-[#D3BBA3]">
                          {iter.iterationNumber}
                        </span>
                        <span className="text-xs font-mono text-[#7D6F65]">
                          {iter.category}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#B85D19] font-bold">
                        SCREEN 0{idx + 1} / 05
                      </span>
                    </div>

                    {/* Title & Tagline */}
                    <h3 className="text-2xl sm:text-3xl font-serif font-medium text-[#413E3D] mb-1">
                      {iter.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-serif italic text-[#B85D19] mb-4">
                      {iter.subtitle}
                    </p>

                    {/* Screen / Architecture Visual Simulation Box */}
                    <div className="rounded-2xl bg-[#2D2A29] p-4 text-[#FAF8EE] font-mono text-xs mb-5 border border-[#413E3D] relative overflow-hidden shadow-inner">
                      {/* Window Controls */}
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#413E3D]">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                          <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                          <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                          <span className="ml-2 text-[10px] text-[#A8A29E]">
                            {iter.visualType === 'wasm' && 'veridex-wasm-engine://runtime.client'}
                            {iter.visualType === 'webrtc' && 'connecthub://peer-mesh-signaling:8080'}
                            {iter.visualType === 'compression' && 'vibeshare://worker.canvas.compress'}
                            {iter.visualType === 'voice' && 'focusflow://llama-3.2-intent-router'}
                            {iter.visualType === 'ast' && 'nemotron://nvidia-nim-ast-patcher'}
                          </span>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-[#413E3D] text-[#D3BBA3]">
                          LIVE SCREEN
                        </span>
                      </div>

                      {/* Screen Content Simulation based on project type */}
                      {iter.visualType === 'wasm' && (
                        <div className="space-y-2 text-[11px] leading-relaxed">
                          <div className="text-[#10B981] flex items-center gap-2">
                            <span>✔ ONNX INT8 WebAssembly Model Loaded (14.2MB in cache)</span>
                          </div>
                          <div className="text-[#A8A29E]">
                            &gt; MutationObserver detected DOM injection on &lt;form action=&quot;auth&quot;&gt;
                          </div>
                          <div className="p-2 rounded bg-[#1F1D1C] border border-[#3E3A38] text-[#F3E5D8]">
                            <div>Heuristic Score: 48/48 vectors evaluated</div>
                            <div className="flex items-center justify-between mt-1 text-[#F97316]">
                              <span>Phishing Probability: 99.4% [THREAT]</span>
                              <span className="text-[#10B981]">Client Latency: 18ms</span>
                            </div>
                          </div>
                          <div className="text-[10px] text-[#D3BBA3] italic">
                            Status: Blocked locally. Cloud leakage: 0 Bytes.
                          </div>
                        </div>
                      )}

                      {iter.visualType === 'webrtc' && (
                        <div className="space-y-2 text-[11px] leading-relaxed">
                          <div className="text-[#38BDF8] flex items-center gap-2">
                            <span>✔ WebRTC P2P Mesh Handshake Established (Socket.io)</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-[10px]">
                            <div className="p-2 rounded bg-[#1F1D1C] border border-[#3E3A38]">
                              <div className="text-[#A8A29E]">Peer A (Local)</div>
                              <div className="text-[#10B981]">1080p @ 60fps (2.4 Mbps)</div>
                              <div className="text-[#D3BBA3]">RTT: 28ms</div>
                            </div>
                            <div className="p-2 rounded bg-[#1F1D1C] border border-[#3E3A38]">
                              <div className="text-[#A8A29E]">Peer B (Remote)</div>
                              <div className="text-[#10B981]">Opus Audio 48kHz Stereo</div>
                              <div className="text-[#D3BBA3]">Jitter: 1.2ms</div>
                            </div>
                          </div>
                          <div className="text-[10px] text-[#A8A29E]">
                            Adaptive Bitrate Controller: Active (0% packet drop observed)
                          </div>
                        </div>
                      )}

                      {iter.visualType === 'compression' && (
                        <div className="space-y-2 text-[11px] leading-relaxed">
                          <div className="text-[#FBBF24] flex items-center gap-2">
                            <span>✔ OffscreenCanvas Worker Thread Executing</span>
                          </div>
                          <div className="flex items-center justify-between p-2 rounded bg-[#1F1D1C] border border-[#3E3A38]">
                            <div>
                              <span className="text-[#EF4444] line-through mr-2">3.4 MB Original</span>
                              <span className="text-[#10B981] font-bold">180 KB Compressed</span>
                            </div>
                            <span className="text-[#FBBF24] font-bold">-94.7%</span>
                          </div>
                          <div className="text-[10px] text-[#D3BBA3]">
                            Quantization execution: 85ms in worker thread (Main UI 60fps steady)
                          </div>
                        </div>
                      )}

                      {iter.visualType === 'voice' && (
                        <div className="space-y-2 text-[11px] leading-relaxed">
                          <div className="text-[#A78BFA] flex items-center gap-2">
                            <span>✔ Audio Spectrogram &amp; Stream Parser Connected</span>
                          </div>
                          <div className="p-2 rounded bg-[#1F1D1C] border border-[#3E3A38] text-[10px]">
                            <span className="text-[#A8A29E]">Prompt:</span> &quot;Block 45 mins tomorrow at 2 PM for SWE review&quot;
                            <div className="mt-1 text-[#38BDF8]">
                              Parsed Intent: <span className="text-[#10B981]">calendar.schedule</span> (conf: 0.98)
                            </div>
                          </div>
                          <div className="text-[10px] text-[#10B981]">
                            Schema validation passed in 320ms via local Llama-3.2 SLM
                          </div>
                        </div>
                      )}

                      {iter.visualType === 'ast' && (
                        <div className="space-y-2 text-[11px] leading-relaxed">
                          <div className="text-[#F97316] flex items-center gap-2">
                            <span>✔ Intercepted IndexError at Line 42 (FastAPI runtime)</span>
                          </div>
                          <div className="p-2 rounded bg-[#1F1D1C] border border-[#3E3A38] text-[10px]">
                            <div className="text-[#EF4444]">- target = items[idx]</div>
                            <div className="text-[#10B981]">+ target = items[idx] if idx &lt; len(items) else None</div>
                          </div>
                          <div className="text-[10px] text-[#10B981]">
                            Pytest validation: 14/14 tests passed in 18ms sandbox
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Architecture decisions & deliverables */}
                    <div className="space-y-2 mb-4">
                      <div className="text-xs font-mono text-[#B85D19] font-bold uppercase tracking-wider">
                        Design Breakthrough:
                      </div>
                      <p className="text-xs sm:text-sm text-[#413E3D] font-sans leading-relaxed">
                        {iter.architectureHighlight}
                      </p>
                    </div>

                    {/* Metrics Strip */}
                    <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-[#FAF8EE] border border-[#D3BBA3]/50 mb-4 font-mono text-center">
                      {iter.metrics.map((m, mIdx) => (
                        <div key={mIdx}>
                          <div className="text-[10px] text-[#7D6F65] truncate">{m.label}</div>
                          <div className="text-xs sm:text-sm font-bold text-[#413E3D]">{m.value}</div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {iter.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 rounded-full bg-[#FAF8EE] text-[#5C4132] border border-[#D3BBA3] text-[11px] font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="pt-4 border-t border-[#D3BBA3]/50 flex items-center justify-between">
                    <button
                      onClick={() => handleInspect(iter.projectId)}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#B85D19] hover:bg-[#A0522D] text-[#FFFFFF] font-mono text-xs font-semibold shadow-warm-sm hover:shadow-warm-md hover:scale-105 active:scale-95 transition-all"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Inspect Full Architecture</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[11px] font-mono text-[#7D6F65]">
                      Glide left / right
                    </span>
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Helper Indicator */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 mt-2 flex items-center justify-between text-xs font-mono text-[#7D6F65]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#B85D19] animate-pulse" />
            <span>Vertical Scroll Reel Active</span>
          </div>
          <div>
            Showing iteration{' '}
            <strong className="text-[#413E3D]">
              0{activeStep + 1} of 0{DESIGN_ITERATIONS.length}
            </strong>
          </div>
        </div>
      </div>
    </section>
  );
};
