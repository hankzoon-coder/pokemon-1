import { useEffect, useRef } from 'react';
import { FlameMood, PokemonTheme } from '../types/pokemon';

interface ParticleCanvasProps {
  theme: PokemonTheme;
  flameMood: FlameMood;
}

export function ParticleCanvas({ theme, flameMood }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth || 400;
      canvas.height = canvas.offsetHeight || 400;
    };
    resize();
    window.addEventListener('resize', resize);

    const colorMap: Record<PokemonTheme, string> = {
      fire: 'rgba(234, 88, 12, 0.45)',
      grass: 'rgba(22, 163, 74, 0.38)',
      water: 'rgba(2, 132, 199, 0.38)',
      dragon: 'rgba(79, 70, 229, 0.4)',
    };

    const particleColor =
      theme === 'fire' && flameMood === 'rain'
        ? 'rgba(56, 189, 248, 0.42)'
        : theme === 'fire' && flameMood === 'battle'
          ? 'rgba(220, 38, 38, 0.58)'
          : colorMap[theme];

    const speedMultiplier =
      flameMood === 'battle' ? 1.85 : flameMood === 'weak' ? 0.45 : 1;

    const particles = Array.from({ length: 24 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3.5 + 1.5,
      vy: -(Math.random() * 0.75 + 0.3) * speedMultiplier,
      vx: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.55 + 0.2,
    }));

    const drawFrame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const pt of particles) {
        pt.y += pt.vy;
        pt.x += pt.vx;
        if (pt.y < -10) {
          pt.y = canvas.height + 10;
          pt.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = particleColor;
        ctx.globalAlpha = pt.alpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [theme, flameMood]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
