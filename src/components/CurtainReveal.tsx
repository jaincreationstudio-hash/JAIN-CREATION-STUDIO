import React, { useEffect, useRef, useState } from 'react';

interface CurtainRevealProps {
  onReady?: () => void;
}

export const CurtainReveal: React.FC<CurtainRevealProps> = ({ onReady }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setHidden(true);
      onReady?.();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      setHidden(true);
      onReady?.();
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setHidden(true);
      onReady?.();
      return;
    }

    const isSmall = window.innerWidth <= 820;
    const cols = isSmall ? 5 : 10;
    const barDuration = 280;
    const stagger = isSmall ? 85 : 48;
    const totalDuration = (cols - 1) * stagger + barDuration;

    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const easeIO = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * x);
    const clamp = (v: number) => Math.max(0, Math.min(1, v));

    const draw = (ms: number) => {
      ctx.clearRect(0, 0, width, height);
      for (let c = 0; c < cols; c++) {
        const p = easeIO(clamp((ms - c * stagger) / barDuration));
        if (p < 1) {
          const x0 = Math.round((c * width) / cols);
          const x1 = Math.round(((c + 1) * width) / cols);
          const y0 = Math.round(p * height);
          ctx.fillStyle = '#181411';
          ctx.fillRect(x0, y0, x1 - x0 + 1, height - y0);
          ctx.fillStyle = '#E06B35';
          ctx.fillRect(x0, y0, x1 - x0 + 1, 2);
        }
      }
    };

    // Cover screen immediately at state 0
    draw(0);

    let rafId = 0;
    let readyFired = false;
    const startTimer = window.setTimeout(() => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const elapsed = now - t0;
        draw(elapsed);

        if (!readyFired && elapsed >= totalDuration - 220) {
          readyFired = true;
          onReady?.();
        }

        if (elapsed < totalDuration + 40) {
          rafId = requestAnimationFrame(tick);
        } else {
          setHidden(true);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, 120);

    return () => {
      window.clearTimeout(startTimer);
      cancelAnimationFrame(rafId);
    };
  }, [onReady]);

  if (hidden) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 w-full h-full pointer-events-none"
    />
  );
};
