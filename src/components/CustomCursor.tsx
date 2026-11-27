import React, { useEffect, useState, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [trailerPosition, setTrailerPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [clickRipples, setClickRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const mousePosRef = useRef({ x: -100, y: -100 });
  const trailerPosRef = useRef({ x: -100, y: -100 });
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    // Only run on non-touch devices
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mousePosRef.current = { x: e.clientX, y: e.clientY };
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      // Check if hovering interactive element
      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = Boolean(
          target.closest('a, button, input, textarea, select, [role="button"], label, .cursor-pointer, [data-cursor-hover]')
        );
        setIsHovered(isInteractive);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicked(true);
      const newRipple = { id: Date.now(), x: e.clientX, y: e.clientY };
      setClickRipples((prev) => [...prev.slice(-4), newRipple]);
      setTimeout(() => {
        setClickRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 600);
    };

    const handleMouseUp = () => {
      setIsClicked(false);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    // Smooth Lerp animation loop for trailing ring
    const loop = () => {
      const targetX = mousePosRef.current.x;
      const targetY = mousePosRef.current.y;

      const currentX = trailerPosRef.current.x;
      const currentY = trailerPosRef.current.y;

      // Lerp factor
      const nextX = currentX + (targetX - currentX) * 0.22;
      const nextY = currentY + (targetY - currentY) * 0.22;

      trailerPosRef.current = { x: nextX, y: nextY };
      setTrailerPosition({ x: nextX, y: nextY });

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="custom-cursor fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* 1. Precision Center Dot */}
      <div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#B85D19] -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out shadow-sm pointer-events-none"
        style={{
          transform: `translate3d(${mousePosition.x}px, ${mousePosition.y}px, 0) scale(${
            isClicked ? 0.6 : isHovered ? 1.5 : 1
          })`,
        }}
      />

      {/* 2. Smooth Gliding Outer Ring */}
      <div
        className={`fixed top-0 left-0 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-all duration-300 ease-out border ${
          isHovered
            ? 'w-12 h-12 bg-[#B85D19]/15 border-[#B85D19] shadow-warm-sm scale-110'
            : isClicked
            ? 'w-7 h-7 bg-[#B85D19]/25 border-[#B85D19] scale-90'
            : 'w-8 h-8 bg-transparent border-[#B85D19]/60'
        }`}
        style={{
          transform: `translate3d(${trailerPosition.x}px, ${trailerPosition.y}px, 0)`,
        }}
      />

      {/* 3. Tactile Click Ripples */}
      {clickRipples.map((ripple) => (
        <span
          key={ripple.id}
          className="fixed top-0 left-0 rounded-full border border-[#B85D19] -translate-x-1/2 -translate-y-1/2 pointer-events-none animate-ping"
          style={{
            transform: `translate3d(${ripple.x}px, ${ripple.y}px, 0)`,
            width: '28px',
            height: '28px',
            animationDuration: '0.6s',
          }}
        />
      ))}
    </div>
  );
};
