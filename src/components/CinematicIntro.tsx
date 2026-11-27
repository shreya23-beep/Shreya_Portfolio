import React, { Component, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Pause, Play, Sparkles } from 'lucide-react';

interface CinematicIntroProps {
  onComplete: () => void;
}

// Derived directly from user's uploaded public/images/shreya_beginning.jpeg with transparent background & crisp white sticker border
const STICKER_SRC = '/images/shreya_sticker.png';
const RAW_PORTRAIT_FALLBACK = '/images/shreya_beginning.jpeg';

/**
 * Error boundary ensuring any unexpected failure inside the intro
 * immediately falls back to displaying the original homepage.
 */
class IntroErrorBoundary extends Component<
  { onFallback: () => void; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.warn('CinematicIntro fallback triggered:', error);
    this.props.onFallback();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

const PORTFOLIO_LETTERS = 'PORTFOLIO'.split('');
const NAME_WORDS = [
  { text: 'SHREYA', letters: 'SHREYA'.split('') },
  { text: 'S', letters: ['S'] },
];

const CinematicIntroInner: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const paperLayerRef = useRef<HTMLDivElement>(null);

  // Scene 1 refs
  const scene1Ref = useRef<HTMLDivElement>(null);
  const portfolioRowRef = useRef<HTMLDivElement>(null);
  const scene1StrokesRef = useRef<SVGSVGElement>(null);

  // Scene 2, 3, 4 refs
  const scene2StageRef = useRef<HTMLDivElement>(null);
  const nameBlockRef = useRef<HTMLDivElement>(null);
  const nameTitleWrapRef = useRef<HTMLDivElement>(null);
  const nameStrokeRef = useRef<SVGPathElement>(null);
  const nameAnnotationRef = useRef<HTMLDivElement>(null);
  const verticalRailRef = useRef<HTMLDivElement>(null);

  // Giant Floating Sticker Portrait refs (Foreground z-40)
  const stickerStageRef = useRef<HTMLDivElement>(null);
  const stickerImgWrapRef = useRef<HTMLDivElement>(null);
  const stickerShadowRef = useRef<HTMLDivElement>(null);
  const parallaxGroupRef = useRef<HTMLDivElement>(null);

  // Scene 4 Professional Identity refs (Layer 3 z-30, behind giant foreground sticker)
  const taglineBlockRef = useRef<HTMLDivElement>(null);
  const taglineLine1Ref = useRef<HTMLSpanElement>(null);
  const taglineLine2Ref = useRef<HTMLSpanElement>(null);
  const taglineUnderlineRef = useRef<HTMLDivElement>(null);
  const floatingLabelsRef = useRef<HTMLDivElement>(null);
  const brandConnectorsRef = useRef<SVGSVGElement>(null);

  // Scene 5 Transition wash
  const creamTransitionRef = useRef<HTMLDivElement>(null);

  const [imgSrc, setImgSrc] = useState(STICKER_SRC);
  const [portraitReady, setPortraitReady] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [sceneLabel, setSceneLabel] = useState<
    '01 · Portfolio' | '02 · Shreya S' | '03 · Portrait' | '04 · Identity' | '05 · Enter'
  >('01 · Portfolio');

  const portraitReadyRef = useRef(false);
  const isPausedRef = useRef(false);
  const completedRef = useRef(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    document.body.style.overflow = '';
    onComplete();
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    if (completedRef.current) return;
    timelineRef.current?.kill();
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.25,
        ease: 'power2.out',
        onComplete: finishIntro,
      });
    } else {
      finishIntro();
    }
  }, [finishIntro]);

  const handleTogglePause = useCallback(() => {
    const tl = timelineRef.current;
    if (!tl || completedRef.current) return;
    const nextPaused = !isPausedRef.current;
    isPausedRef.current = nextPaused;
    setIsPaused(nextPaused);
    if (nextPaused) {
      tl.pause();
    } else {
      tl.resume();
    }
  }, []);

  // Preload sticker portrait before Scene 3 reveal
  useEffect(() => {
    let active = true;
    const img = new Image();
    img.src = STICKER_SRC;

    img.onload = () => {
      if (!active) return;
      portraitReadyRef.current = true;
      setPortraitReady(true);
    };

    img.onerror = () => {
      if (!active) return;
      setImgSrc(RAW_PORTRAIT_FALLBACK);
      const fallback = new Image();
      fallback.src = RAW_PORTRAIT_FALLBACK;
      fallback.onload = () => {
        if (!active) return;
        portraitReadyRef.current = true;
        setPortraitReady(true);
      };
      fallback.onerror = () => {
        if (!active) return;
        portraitReadyRef.current = true;
        setPortraitReady(true);
      };
    };

    return () => {
      active = false;
    };
  }, []);

  // Lock body scroll & support Escape to skip / Space to pause-resume
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleSkip();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [handleSkip]);

  // Subtle interactive 3D mouse parallax on the foreground floating sticker
  useEffect(() => {
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!parallaxGroupRef.current || isPausedRef.current) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      gsap.to(parallaxGroupRef.current, {
        x: nx * 14,
        y: ny * 9,
        rotationY: nx * 3.2,
        rotationX: -ny * 2.2,
        duration: 0.75,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Master GSAP 5-Scene Editorial Scrapbook Choreography
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let watchdogId: number | null = null;
    let disposed = false;

    const prepStrokeDraw = (root: SVGElement | null) => {
      if (!root) return [];
      const paths = Array.from(root.querySelectorAll<SVGGeometryElement>('[data-draw]'));
      paths.forEach((p) => {
        const len = typeof p.getTotalLength === 'function' ? p.getTotalLength() : 600;
        p.style.strokeDasharray = `${len}`;
        p.style.strokeDashoffset = `${len}`;
      });
      return paths;
    };

    try {
      // Reduced motion calm fallback timeline
      if (prefersReducedMotion) {
        const tl = gsap.timeline({
          onUpdate: () => setProgressPct(Math.round(tl.progress() * 100)),
          onComplete: finishIntro,
        });
        timelineRef.current = tl;
        tl.set(scene1Ref.current, { opacity: 1 }, 0);
        tl.to(scene1Ref.current, { opacity: 0, duration: 0.35 }, 0.9);
        tl.call(() => setSceneLabel('03 · Portrait'), [], 1.0);
        tl.set(scene2StageRef.current, { opacity: 1 }, 1.0);
        tl.to(nameBlockRef.current, { opacity: 1, duration: 0.4 }, 1.0);
        tl.to(stickerStageRef.current, { opacity: 1, duration: 0.45 }, 1.15);
        tl.to(taglineBlockRef.current, { opacity: 1, duration: 0.4 }, 1.3);
        tl.to(overlayRef.current, { opacity: 0, duration: 0.5 }, 2.3);
        return () => {
          tl.kill();
        };
      }

      const scene1Strokes = prepStrokeDraw(scene1StrokesRef.current);
      const brandStrokes = prepStrokeDraw(brandConnectorsRef.current);
      if (nameStrokeRef.current) {
        const l = nameStrokeRef.current.getTotalLength();
        nameStrokeRef.current.style.strokeDasharray = `${l}`;
        nameStrokeRef.current.style.strokeDashoffset = `${l}`;
      }

      const tl = gsap.timeline({
        onUpdate: () => setProgressPct(Math.round(tl.progress() * 100)),
        onComplete: finishIntro,
      });
      timelineRef.current = tl;

      // ============================================================
      // SCENE 1 — PORTFOLIO TYPOGRAPHY (0.0s – 2.5s)
      // ============================================================
      tl.call(() => setSceneLabel('01 · Portfolio'), [], 0);

      if (paperLayerRef.current) {
        const scraps = paperLayerRef.current.querySelectorAll('[data-paper-scrap]');
        tl.fromTo(
          scraps,
          { opacity: 0, scale: 0.95, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.85, stagger: 0.08, ease: 'power3.out' },
          0
        );
      }

      if (portfolioRowRef.current) {
        const letters = portfolioRowRef.current.querySelectorAll('[data-p-letter]');
        tl.fromTo(
          letters,
          {
            y: 90,
            opacity: 0,
            rotation: (i: number) => (i % 2 === 0 ? -7 : 6),
            scale: 0.92,
          },
          {
            y: 0,
            opacity: 1,
            rotation: (i: number) => (i === 4 ? -2 : i % 3 === 0 ? 1.2 : -0.8),
            scale: 1,
            duration: 0.8,
            stagger: 0.04,
            ease: 'back.out(1.4)',
          },
          0.08
        );
      }

      if (scene1Ref.current) {
        const badges = scene1Ref.current.querySelectorAll('[data-s1-meta]');
        tl.fromTo(
          badges,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out' },
          0.42
        );
      }

      if (scene1Strokes.length > 0) {
        tl.to(
          scene1Strokes,
          { strokeDashoffset: 0, duration: 0.9, stagger: 0.12, ease: 'power2.inOut' },
          0.5
        );
      }

      // ============================================================
      // SCENE 2 — MY NAME REVEAL: SHREYA S (2.45s – 4.7s)
      // ============================================================
      tl.call(() => setSceneLabel('02 · Shreya S'), [], 2.45);

      if (scene1Ref.current) {
        tl.to(
          scene1Ref.current,
          { y: -36, opacity: 0, duration: 0.42, ease: 'power3.in' },
          2.22
        );
      }

      tl.set(scene2StageRef.current, { opacity: 1 }, 2.48);

      if (verticalRailRef.current) {
        tl.fromTo(
          verticalRailRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' },
          2.55
        );
      }

      if (nameBlockRef.current) {
        const nameLetters = nameBlockRef.current.querySelectorAll('[data-name-letter]');
        const nameWatermark = nameBlockRef.current.querySelector('[data-name-watermark]');
        if (nameWatermark) {
          tl.fromTo(
            nameWatermark,
            { opacity: 0, x: -36 },
            { opacity: 1, x: 0, duration: 0.85, ease: 'power2.out' },
            2.5
          );
        }
        tl.fromTo(
          nameLetters,
          { yPercent: 115, opacity: 0, rotation: 3 },
          {
            yPercent: 0,
            opacity: 1,
            rotation: 0,
            duration: 0.7,
            stagger: 0.05,
            ease: 'power4.out',
          },
          2.58
        );
      }

      if (nameStrokeRef.current) {
        tl.to(
          nameStrokeRef.current,
          { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut' },
          3.1
        );
      }

      if (nameAnnotationRef.current) {
        tl.fromTo(
          nameAnnotationRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
          3.2
        );
      }

      // ============================================================
      // SCENE 3 — GIANT FLOATING STICKER PORTRAIT (4.7s – 7.3s)
      // ============================================================
      tl.call(() => setSceneLabel('03 · Portrait'), [], 4.7);

      // Hide vertical margin rail & annotation cleanly before shifting name left
      if (verticalRailRef.current) {
        tl.to(verticalRailRef.current, { opacity: 0, duration: 0.3 }, 4.6);
      }
      if (nameAnnotationRef.current) {
        tl.to(nameAnnotationRef.current, { opacity: 0, duration: 0.3 }, 4.6);
      }

      // Shift SHREYA S cleanly to upper-left on desktop, or top header on mobile
      if (nameBlockRef.current) {
        const isDesktop = window.innerWidth >= 768;
        tl.to(
          nameBlockRef.current,
          {
            x: isDesktop ? '-22vw' : 0,
            y: isDesktop ? '-6vh' : '-34vh',
            duration: 0.9,
            ease: 'power3.inOut',
          },
          4.7
        );
      }
      if (nameTitleWrapRef.current) {
        const isDesktop = window.innerWidth >= 768;
        tl.to(
          nameTitleWrapRef.current,
          {
            scale: isDesktop ? 0.78 : 0.74,
            transformOrigin: isDesktop ? 'left center' : 'center center',
            duration: 0.9,
            ease: 'power3.inOut',
          },
          4.7
        );
      }

      // Gate sticker pop-up until portrait image is loaded
      tl.call(
        () => {
          if (!portraitReadyRef.current && timelineRef.current) {
            timelineRef.current.pause();
            const poll = window.setInterval(() => {
              if (portraitReadyRef.current || disposed) {
                window.clearInterval(poll);
                if (!isPausedRef.current) {
                  timelineRef.current?.resume();
                }
              }
            }, 35);
          }
        },
        [],
        4.85
      );

      // GIANT FOREGROUND STICKER POP-UP: rises from bottom-right edge with spring/bounce + 3D tilt!
      if (stickerStageRef.current && stickerImgWrapRef.current) {
        tl.set(stickerStageRef.current, { opacity: 1 }, 4.9);
        tl.fromTo(
          stickerImgWrapRef.current,
          {
            y: '75vh',
            scale: 0.5,
            rotation: -5,
            rotationY: -8,
            rotationX: 5,
            opacity: 0,
            transformOrigin: 'bottom right',
          },
          {
            y: '0vh',
            scale: 1,
            rotation: -1.0,
            rotationY: 2,
            rotationX: 0,
            opacity: 1,
            duration: 1.35,
            ease: 'elastic.out(0.92, 0.7)',
          },
          4.9
        );
        // Subtle 3D settle & gentle breathing float while staying anchored at bottom-right
        tl.to(
          stickerImgWrapRef.current,
          {
            rotation: 0.5,
            rotationY: 0,
            y: -6,
            duration: 1.7,
            ease: 'sine.inOut',
          },
          6.25
        );
      }

      if (stickerShadowRef.current) {
        tl.fromTo(
          stickerShadowRef.current,
          { opacity: 0, scale: 0.45 },
          { opacity: 0.46, scale: 1, duration: 0.95, ease: 'power3.out' },
          5.05
        );
      }

      // ============================================================
      // SCENE 4 — PROFESSIONAL IDENTITY BEHIND FOREGROUND STICKER (7.0s – 9.4s)
      // ============================================================
      tl.call(() => setSceneLabel('04 · Identity'), [], 7.0);

      if (taglineBlockRef.current) {
        tl.set(taglineBlockRef.current, { opacity: 1 }, 7.0);
      }
      if (taglineLine1Ref.current && taglineLine2Ref.current) {
        tl.fromTo(
          taglineLine1Ref.current,
          { clipPath: 'inset(0 100% 0 0)', opacity: 0.2 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.62, ease: 'power3.out' },
          7.05
        );
        tl.fromTo(
          taglineLine2Ref.current,
          { clipPath: 'inset(0 100% 0 0)', opacity: 0.2 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.62, ease: 'power3.out' },
          7.3
        );
      }
      if (taglineUnderlineRef.current) {
        tl.fromTo(
          taglineUnderlineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, ease: 'power3.out' },
          7.52
        );
      }

      // Floating Pinterest editorial notes & pills (z-30 layer BEHIND foreground z-40 sticker)
      if (floatingLabelsRef.current) {
        const pills = floatingLabelsRef.current.querySelectorAll('[data-float-label]');
        tl.set(floatingLabelsRef.current, { opacity: 1 }, 7.12);
        tl.fromTo(
          pills,
          {
            opacity: 0,
            y: 16,
            scale: 0.9,
            rotation: (i: number) => (i % 2 === 0 ? -4 : 4),
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: (i: number) => [-2.4, 2.2, -1.6, 2.4][i % 4],
            duration: 0.65,
            stagger: 0.1,
            ease: 'back.out(1.5)',
          },
          7.15
        );
      }

      if (brandStrokes.length > 0) {
        tl.to(
          brandStrokes,
          { strokeDashoffset: 0, duration: 0.65, stagger: 0.08, ease: 'power2.out' },
          7.2
        );
      }

      // ============================================================
      // SCENE 5 — TRANSITION TO EXISTING PORTFOLIO (9.4s – 11.4s)
      // ============================================================
      tl.call(() => setSceneLabel('05 · Enter'), [], 9.4);

      if (floatingLabelsRef.current) {
        tl.to(floatingLabelsRef.current, { opacity: 0, scale: 0.96, duration: 0.45, ease: 'power2.in' }, 9.4);
      }
      if (brandConnectorsRef.current) {
        tl.to(brandConnectorsRef.current, { opacity: 0, duration: 0.4 }, 9.4);
      }
      if (taglineBlockRef.current) {
        tl.to(taglineBlockRef.current, { opacity: 0, y: -8, duration: 0.45, ease: 'power2.in' }, 9.45);
      }
      if (nameBlockRef.current) {
        tl.to(nameBlockRef.current, { opacity: 0, x: '-26vw', duration: 0.5, ease: 'power2.in' }, 9.45);
      }
      if (stickerShadowRef.current) {
        tl.to(stickerShadowRef.current, { opacity: 0, duration: 0.4 }, 9.45);
      }

      // Glide giant foreground sticker toward existing HeroSection portrait card
      tl.call(
        () => {
          const stickerWrap = stickerImgWrapRef.current;
          const targetPortrait = document.querySelector('#hero img[src="/shreya.png"]') as HTMLElement | null;
          if (!stickerWrap) return;

          if (targetPortrait && window.innerWidth >= 1024) {
            const sRect = stickerWrap.getBoundingClientRect();
            const tRect = targetPortrait.getBoundingClientRect();
            if (tRect.width > 0 && tRect.top < window.innerHeight) {
              const dx = tRect.left + tRect.width / 2 - (sRect.left + sRect.width / 2);
              const dy = tRect.top + tRect.height / 2 - (sRect.top + sRect.height / 2);
              const scaleRatio = Math.max(0.45, Math.min(0.85, tRect.height / Math.max(1, sRect.height)));
              gsap.to(stickerWrap, {
                x: dx,
                y: dy,
                scale: scaleRatio,
                rotation: 0,
                opacity: 0,
                duration: 1.1,
                ease: 'power3.inOut',
              });
              return;
            }
          }

          gsap.to(stickerWrap, {
            scale: 0.85,
            y: -16,
            rotation: 0,
            opacity: 0,
            duration: 0.95,
            ease: 'power2.inOut',
          });
        },
        [],
        9.55
      );

      if (creamTransitionRef.current) {
        tl.to(
          creamTransitionRef.current,
          { opacity: 1, duration: 0.65, ease: 'power2.inOut' },
          9.75
        );
      }

      tl.call(
        () => {
          const hero = document.getElementById('hero');
          if (hero) {
            const els = hero.querySelectorAll('h1, p, a, button');
            gsap.fromTo(
              els,
              { y: 12, opacity: 0.55 },
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
                stagger: 0.035,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              }
            );
          }
        },
        [],
        10.35
      );

      if (overlayRef.current) {
        tl.to(
          overlayRef.current,
          { opacity: 0, duration: 0.85, ease: 'power2.inOut' },
          10.45
        );
      }

      // Safety watchdog in case browser throttles background timers (only fires if unpaused)
      watchdogId = window.setTimeout(() => {
        if (!isPausedRef.current) {
          finishIntro();
        }
      }, 15000);
    } catch (err) {
      console.warn('CinematicIntro failed, showing homepage immediately:', err);
      finishIntro();
    }

    return () => {
      disposed = true;
      if (watchdogId !== null) window.clearTimeout(watchdogId);
      timelineRef.current?.kill();
      timelineRef.current = null;
    };
  }, [finishIntro]);

  return (
    <div
      ref={overlayRef}
      aria-label="The Art of Shreya editorial scrapbook intro"
      className="fixed inset-0 z-[100] overflow-hidden select-none bg-[#FAF7EF] text-[#54232D]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 42%, #FFFDF7 0%, #FAF7EF 58%, #EFE5D4 100%)',
      }}
    >
      {/* Layer 1: Subtle Paper Grain & Layered Pinterest Paper Collage Scraps (z-10) */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.05] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div ref={paperLayerRef} className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <div
          data-paper-scrap
          className="absolute -top-12 -left-16 w-[36vw] h-[44vh] bg-[#F2E8D8]/65 border border-[#54232D]/10 -rotate-3 shadow-sm"
        />
        <div
          data-paper-scrap
          className="absolute -bottom-16 -right-12 w-[45vw] h-[52vh] bg-[#F5ECDE]/75 border border-[#C26720]/15 rotate-2 shadow-sm"
        />
        <div
          data-paper-scrap
          className="hidden md:block absolute top-[14%] right-[12%] w-56 h-72 bg-[#FFFDF9]/80 border border-[#D8B46C]/40 rotate-3 shadow-sm"
        />
        <div className="absolute inset-4 sm:inset-7 border border-[#54232D]/15 pointer-events-none" />
      </div>

      {/* Top Editorial Masthead */}
      <div className="pointer-events-none hidden sm:flex absolute top-8 left-11 z-20 items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.22em] text-[#54232D]/80">
        <span className="w-5 h-[1px] bg-[#C26720]" />
        <span>The Art of Shreya</span>
        <span className="text-[#C26720]">•</span>
        <span className="text-[#54232D]/55">Ideas into Intelligence</span>
      </div>

      {/* ============================================================
          SCENE 1: PINTEREST EDITORIAL "PORTFOLIO" TYPOGRAPHY (z-20)
         ============================================================ */}
      <div
        ref={scene1Ref}
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6"
      >
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mb-5 sm:mb-7 text-[10px] sm:text-xs font-mono tracking-[0.24em] uppercase text-[#54232D]/75">
          <span data-s1-meta className="px-3 py-1 bg-[#FFFDF8] border border-[#54232D]/20 -rotate-1 shadow-sm">
            A Personal Journey
          </span>
          <span data-s1-meta className="text-[#C26720] font-semibold">
            Creativity × Technology
          </span>
          <span data-s1-meta className="px-2.5 py-0.5 border border-[#D8B46C] bg-[#FAF3E3] text-[#54232D] rotate-2">
            2026
          </span>
        </div>

        <div className="relative flex flex-col items-center">
          <span
            data-s1-meta
            className="font-serif italic text-xl sm:text-3xl text-[#C26720] mb-1 sm:mb-2 -rotate-2 self-start sm:ml-6"
          >
            curated edition —
          </span>

          <div
            ref={portfolioRowRef}
            className="flex items-baseline justify-center flex-wrap font-serif font-medium tracking-[-0.02em] text-[#54232D] leading-none"
            style={{ fontSize: 'clamp(3.2rem, 12vw, 9.5rem)' }}
          >
            {PORTFOLIO_LETTERS.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                data-p-letter
                className={`inline-block ${
                  idx === 4 ? 'italic text-[#C26720] mx-0.5' : ''
                } ${idx % 2 === 1 ? '-ml-[0.02em]' : ''}`}
              >
                {char}
              </span>
            ))}
          </div>

          <svg
            ref={scene1StrokesRef}
            className="w-[82vw] max-w-2xl h-16 sm:h-20 mt-1 overflow-visible"
            viewBox="0 0 600 80"
            fill="none"
          >
            <path
              data-draw
              d="M 28 22 Q 290 6 572 28"
              stroke="#C26720"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              data-draw
              d="M 110 34 Q 320 26 485 38"
              stroke="#54232D"
              strokeOpacity="0.45"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              data-draw
              d="M 520 38 C 548 54, 558 68, 535 76 M 535 76 L 546 65 M 535 76 L 524 67"
              stroke="#54232D"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <p
            data-s1-meta
            className="mt-1 font-serif italic text-base sm:text-xl text-[#54232D]/85 text-center"
          >
            “Every great idea begins with curiosity.”
          </p>
        </div>
      </div>

      {/* ============================================================
          SCENE 2, 3 & 4 STAGE — STRICT LAYER HIERARCHY:
            z-20: Oversized burgundy typography + decorative elements
            z-30: Floating professional identity cards (BEHIND portrait)
            z-40: GIANT FOREGROUND STICKER PORTRAIT
         ============================================================ */}
      <div
        ref={scene2StageRef}
        className="pointer-events-none absolute inset-0 z-20 opacity-0 flex items-center justify-center px-4 sm:px-10"
        style={{ perspective: '1400px' }}
      >
        {/* Vertical Editorial Typography Margin Rail (Scene 2) */}
        <div
          ref={verticalRailRef}
          className="hidden md:flex fixed left-8 top-1/2 -translate-y-1/2 -rotate-90 origin-center items-center gap-3 text-[10px] font-mono uppercase tracking-[0.32em] text-[#54232D]/55 opacity-0"
        >
          <span>Issue No. 01</span>
          <span className="w-8 h-[1px] bg-[#C26720]" />
          <span>Software &amp; Applied AI</span>
        </div>

        {/* Layer 2 (z-20): Oversized Burgundy Name + Exact Tagline */}
        <div
          ref={nameBlockRef}
          className="relative z-20 flex flex-col items-center md:items-start text-center md:text-left"
        >
          <div
            data-name-watermark
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-8 -left-6 sm:-top-12 sm:-left-10 font-serif italic font-semibold text-[#D8B46C]/25 whitespace-nowrap leading-none"
            style={{ fontSize: 'clamp(4rem, 13vw, 10rem)' }}
          >
            Shreya
          </div>

          <div ref={nameTitleWrapRef} className="relative overflow-hidden py-1">
            <h2
              className="font-serif font-medium tracking-[-0.02em] text-[#54232D] leading-[0.95] flex flex-wrap justify-center md:justify-start gap-x-4 sm:gap-x-6"
              style={{ fontSize: 'clamp(3.6rem, 11.5vw, 9.2rem)' }}
            >
              {NAME_WORDS.map((word) => (
                <span key={word.text} className="inline-flex overflow-hidden">
                  {word.letters.map((ch, idx) => (
                    <span
                      key={`${word.text}-${idx}`}
                      data-name-letter
                      className={`inline-block ${
                        word.text === 'S' ? 'italic text-[#C26720]' : ''
                      }`}
                    >
                      {ch}
                    </span>
                  ))}
                </span>
              ))}
            </h2>
          </div>

          <svg
            className="w-52 sm:w-76 h-6 mt-1 overflow-visible"
            viewBox="0 0 320 24"
            fill="none"
          >
            <path
              ref={nameStrokeRef}
              d="M 4 14 Q 155 4 314 13"
              stroke="#C26720"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>

          <div
            ref={nameAnnotationRef}
            className="mt-3 flex items-center gap-2.5 text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#54232D]/75 opacity-0"
          >
            <span className="px-2.5 py-0.5 bg-[#FFFDF8] border border-[#54232D]/20 text-[#C26720] font-semibold">
              B.E. CSE
            </span>
            <span>Ideas into Intelligence</span>
          </div>

          {/* Exact Tagline directly below SHREYA S */}
          <div
            ref={taglineBlockRef}
            className="mt-3 sm:mt-4 max-w-[330px] sm:max-w-[380px] opacity-0"
          >
            <p className="font-serif italic text-sm sm:text-lg md:text-xl leading-snug text-[#C26720]">
              <span
                ref={taglineLine1Ref}
                className="block"
                style={{ clipPath: 'inset(0 100% 0 0)' }}
              >
                Aspiring Full-Stack Software Engineer —
              </span>
              <span
                ref={taglineLine2Ref}
                className="block"
                style={{ clipPath: 'inset(0 100% 0 0)' }}
              >
                Specializing in LLMs &amp; RAG Systems
              </span>
            </p>
            <div
              ref={taglineUnderlineRef}
              className="mt-2 h-[1.5px] w-40 sm:w-56 bg-[#54232D]/70 mx-auto md:mx-0 origin-left"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>

        {/* Layer 3 (z-30): Floating Editorial Identity Cards & Connectors BEHIND Foreground Sticker */}
        <svg
          ref={brandConnectorsRef}
          className="hidden md:block pointer-events-none absolute inset-0 z-30 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            data-draw
            d="M 42 22 Q 48 19 54 24"
            stroke="#54232D"
            strokeOpacity="0.38"
            strokeWidth="0.16"
            fill="none"
          />
          <path
            data-draw
            d="M 88 21 Q 83 25 78 30"
            stroke="#C26720"
            strokeOpacity="0.5"
            strokeWidth="0.16"
            fill="none"
          />
          <path
            data-draw
            d="M 33 78 Q 41 74 49 74"
            stroke="#54232D"
            strokeOpacity="0.38"
            strokeWidth="0.16"
            fill="none"
          />
          <path
            data-draw
            d="M 88 81 Q 83 78 78 74"
            stroke="#C26720"
            strokeOpacity="0.5"
            strokeWidth="0.16"
            fill="none"
          />
        </svg>

        <div
          ref={floatingLabelsRef}
          className="pointer-events-none absolute inset-0 z-30 opacity-0"
        >
          {/* Paper Note 1: SAMSUNG R&D TRAINEE */}
          <div
            data-float-label
            className="absolute top-[28%] left-[3%] md:top-[13%] md:left-[6%] px-3 sm:px-4 py-1.5 sm:py-2 bg-[#FFFDF7] border border-[#54232D]/25 shadow-[0_8px_22px_rgba(84,35,45,0.1)]"
          >
            <span className="hidden sm:block -mt-3.5 mx-auto w-10 h-2.5 bg-[#E7C888]/65 mb-1" />
            <span className="font-mono text-[9px] sm:text-xs font-semibold tracking-[0.16em] text-[#54232D] uppercase">
              SAMSUNG R&amp;D TRAINEE
            </span>
          </div>

          {/* Pill Label 2: APPLIED AI */}
          <div
            data-float-label
            className="absolute top-[28%] right-[3%] md:top-[15%] md:right-[36%] px-3.5 sm:px-4 py-1.5 rounded-full bg-[#C26720] text-[#FAF7EF] shadow-[0_10px_24px_rgba(194,103,32,0.28)]"
          >
            <span className="font-mono text-[9px] sm:text-xs font-semibold tracking-[0.18em] uppercase">
              APPLIED AI
            </span>
          </div>

          {/* Paper Note 3: COMPUTER SCIENCE & ENGINEERING */}
          <div
            data-float-label
            className="absolute bottom-[6.2%] left-[3%] md:bottom-[11%] md:left-[6%] px-3 sm:px-4 py-1.5 sm:py-2 bg-[#F5ECDC] border border-[#D8B46C] shadow-[0_8px_22px_rgba(84,35,45,0.1)]"
          >
            <span className="hidden sm:block font-serif italic text-[11px] text-[#C26720] mb-0.5">
              foundation
            </span>
            <span className="font-mono text-[9px] sm:text-xs font-medium tracking-[0.14em] text-[#54232D] uppercase">
              COMPUTER SCIENCE &amp; ENGINEERING
            </span>
          </div>

          {/* Editorial Pill 4: LLMs & RAG SYSTEMS */}
          <div
            data-float-label
            className="absolute bottom-[1.5%] right-[3%] md:bottom-[23%] md:left-[28%] md:right-auto px-3.5 sm:px-4 py-1.5 sm:py-2 bg-[#54232D] text-[#FAF7EF] border border-[#E7C888]/50 shadow-[0_12px_28px_rgba(84,35,45,0.25)]"
          >
            <span className="font-mono text-[9px] sm:text-xs font-semibold tracking-[0.16em] uppercase">
              LLMs &amp; RAG SYSTEMS
            </span>
          </div>
        </div>

        {/* ============================================================
            Layer 4 (Foreground z-40): GIANT FLOATING CUTOUT STICKER PORTRAIT
            - Anchored at the bottom-right edge and extending all the way up (~96-98vh on desktop)
            - Mobile: ~88% viewport width anchored bottom-right, fully visible & uncropped
            - NO rectangular container, NO max-width shrinking constraint
           ============================================================ */}
        <div
          ref={stickerStageRef}
          className="pointer-events-none absolute inset-0 z-40 flex items-end justify-end opacity-0"
        >
          <div
            ref={parallaxGroupRef}
            className="relative flex items-end justify-end"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Soft Warm Radial Halo behind Giant Sticker */}
            <div
              className="pointer-events-none absolute -bottom-10 right-0 w-[90vw] h-[65vh] md:w-[56vw] md:h-[85vh] rounded-full blur-3xl opacity-75"
              style={{
                background:
                  'radial-gradient(circle, rgba(231, 200, 136, 0.55) 0%, rgba(194, 103, 32, 0.16) 52%, rgba(250, 247, 239, 0) 76%)',
              }}
            />

            {/* Soft Ground Contact Shadow at Bottom-Right */}
            <div
              ref={stickerShadowRef}
              className="pointer-events-none absolute bottom-1 right-6 w-64 sm:w-96 md:w-[32rem] h-8 rounded-full bg-[#54232D]/35 blur-2xl opacity-0"
            />

            {/* Giant Uncropped Sticker Image extending from bottom-right edge upward */}
            <div
              ref={stickerImgWrapRef}
              className="relative flex items-end justify-end pb-20 sm:pb-24 md:pb-0"
            >
              <img
                src={imgSrc}
                alt="Shreya S portrait sticker"
                className="w-[88vw] sm:w-[82vw] md:w-auto h-auto md:h-[96vh] lg:h-[98vh] max-h-[66vh] md:max-h-none object-contain object-right-bottom"
                style={{
                  opacity: portraitReady ? 1 : 0,
                  filter:
                    'drop-shadow(-14px 20px 42px rgba(84, 35, 45, 0.28)) drop-shadow(0 8px 18px rgba(84, 35, 45, 0.18))',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scene 5 Cream Transition Layer matching existing homepage #FAF8EE */}
      <div
        ref={creamTransitionRef}
        className="pointer-events-none absolute inset-0 z-50 opacity-0 bg-[#FAF8EE]"
      />

      {/* Top-Right Controls: Scene Progress, Pause/Resume & Skip Intro */}
      <div className="fixed top-4 right-4 sm:top-6 sm:right-8 z-[110] flex items-center gap-2">
        <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-mono tracking-widest uppercase text-[#54232D] bg-[#FAF7EF]/92 border border-[#54232D]/20 backdrop-blur-md">
          <Sparkles className="w-3 h-3 text-[#C26720]" />
          <span>{sceneLabel}</span>
          <span className="w-12 h-1 rounded-full bg-[#54232D]/15 overflow-hidden">
            <span
              className="block h-full bg-[#C26720] transition-all duration-100"
              style={{ width: `${progressPct}%` }}
            />
          </span>
        </div>

        <button
          type="button"
          onClick={handleTogglePause}
          aria-label={isPaused ? 'Resume intro' : 'Pause intro'}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono font-medium tracking-wide text-[#54232D] bg-[#FFFFFF]/95 hover:bg-[#F5ECDC] border border-[#54232D]/30 shadow-sm backdrop-blur-md transition-colors cursor-pointer"
        >
          {isPaused ? (
            <>
              <Play className="w-3.5 h-3.5 text-[#C26720]" />
              <span>Resume</span>
            </>
          ) : (
            <>
              <Pause className="w-3.5 h-3.5 text-[#C26720]" />
              <span>Pause</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono font-medium tracking-wide text-[#54232D] bg-[#FFFFFF]/95 hover:bg-[#54232D] hover:text-[#FAF7EF] border border-[#54232D]/35 shadow-sm backdrop-blur-md transition-colors cursor-pointer"
        >
          <span>Skip Intro</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#C26720]" />
        </button>
      </div>
    </div>
  );
};

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  return (
    <IntroErrorBoundary onFallback={onComplete}>
      <CinematicIntroInner onComplete={onComplete} />
    </IntroErrorBoundary>
  );
};
