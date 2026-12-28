import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface CelebrationHandle {
  confetti: (count?: number) => void;
  partyPoppers: (rounds?: number) => void;
  grandCelebration: () => void;
}

type ParticleKind = 'rect' | 'circle' | 'streamer' | 'emoji';

interface Particle {
  kind: ParticleKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  drag: number;
  wobble: number;
  wobbleSpeed: number;
  rotation: number;
  vRot: number;
  size: number;
  height: number;
  color: string;
  emoji?: string;
  alpha: number;
  age: number;
  maxAge: number;
}

const CONFETTI_COLORS = [
  '#f08db2', // rose
  '#d8b4f0', // lavender
  '#f6c453', // fairy-light gold
  '#fff1c1', // warm cream gold
  '#9fd1be', // soft sage mint
  '#f7a899', // blush coral
  '#ffffff', // ivory sparkle
];

const POPPER_EMOJIS = ['🎉', '🎊', '✨', '💗', '🥳', '🎈', '🌸', '💕', '⭐', '🎀'];

export const CelebrationCanvas = forwardRef<CelebrationHandle>(function CelebrationCanvas(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);
  const timersRef = useRef<number[]>([]);
  const lastTimeRef = useRef<number>(0);

  const reducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ensureLoop = () => {
    if (rafRef.current !== null) return;
    lastTimeRef.current = performance.now();

    const tick = (now: number) => {
      const canvas = canvasRef.current;
      if (!canvas) {
        rafRef.current = null;
        return;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        rafRef.current = null;
        return;
      }

      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;

      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      const next: Particle[] = [];
      for (const p of particlesRef.current) {
        p.age += dt;
        if (p.age >= p.maxAge) continue;

        p.vx *= Math.pow(p.drag, dt * 60);
        p.vy *= Math.pow(p.drag, dt * 60);
        p.vy += p.gravity * dt;
        p.wobble += p.wobbleSpeed * dt;

        p.x += (p.vx + Math.sin(p.wobble) * (p.kind === 'emoji' ? 20 : 38)) * dt;
        p.y += p.vy * dt;
        p.rotation += p.vRot * dt;

        if (p.y > height + 80 && p.vy > 0) continue;

        const life = p.age / p.maxAge;
        const fade = life > 0.68 ? Math.max(0, 1 - (life - 0.68) / 0.32) : 1;
        const alpha = p.alpha * fade;
        if (alpha <= 0.01) continue;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.kind === 'rect') {
          const tiltScale = 0.35 + Math.abs(Math.cos(p.wobble * 1.4)) * 0.65;
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -(p.height * tiltScale) / 2, p.size, p.height * tiltScale);
        } else if (p.kind === 'circle') {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'streamer') {
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.height / 2, p.size, p.height);
        } else if (p.kind === 'emoji' && p.emoji) {
          ctx.font = `${Math.round(p.size)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.emoji, 0, 0);
        }

        ctx.restore();
        next.push(p);
      }

      particlesRef.current = next;

      if (next.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const spawnConfetti = (count = 100) => {
    const width = window.innerWidth;
    const isReduced = reducedMotion();
    const effectiveCount = isReduced ? Math.min(count, 24) : count;

    for (let i = 0; i < effectiveCount; i++) {
      const isStreamer = i % 9 === 0;
      const isCircle = i % 5 === 0 && !isStreamer;
      particlesRef.current.push({
        kind: isStreamer ? 'streamer' : isCircle ? 'circle' : 'rect',
        x: Math.random() * width,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 90,
        vy: 140 + Math.random() * 210,
        gravity: 220 + Math.random() * 110,
        drag: 0.992,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 2.5 + Math.random() * 4.5,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 10,
        size: isStreamer ? 4.5 + Math.random() * 2.5 : 6 + Math.random() * 6,
        height: isStreamer ? 18 + Math.random() * 14 : 9 + Math.random() * 7,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        alpha: 0.95,
        age: 0,
        maxAge: 3.4 + Math.random() * 1.9,
      });
    }

    ensureLoop();
  };

  const spawnPopperWave = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const isMobile = width < 640;
    const isReduced = reducedMotion();
    const foilPerSide = isReduced ? 10 : isMobile ? 26 : 36;
    const emojiPerSide = isReduced ? 3 : isMobile ? 7 : 10;

    (['left', 'right'] as const).forEach((side) => {
      const originX = side === 'left' ? Math.max(18, width * 0.04) : Math.min(width - 18, width * 0.96);
      const originY = height - 24;
      const dir = side === 'left' ? 1 : -1;

      for (let i = 0; i < foilPerSide; i++) {
        const angle = (Math.PI * 0.22 + Math.random() * Math.PI * 0.28);
        const speed = (isMobile ? 380 : 520) + Math.random() * (isMobile ? 280 : 420);
        particlesRef.current.push({
          kind: i % 4 === 0 ? 'streamer' : i % 3 === 0 ? 'circle' : 'rect',
          x: originX + dir * (Math.random() * 12),
          y: originY - Math.random() * 16,
          vx: Math.cos(angle) * speed * dir,
          vy: -Math.sin(angle) * speed,
          gravity: 540 + Math.random() * 160,
          drag: 0.976,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: 4 + Math.random() * 5,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 14,
          size: 6 + Math.random() * 6,
          height: 11 + Math.random() * 10,
          color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
          alpha: 0.98,
          age: 0,
          maxAge: 2.3 + Math.random() * 1.1,
        });
      }

      for (let i = 0; i < emojiPerSide; i++) {
        const angle = Math.PI * 0.23 + Math.random() * Math.PI * 0.27;
        const speed = (isMobile ? 340 : 460) + Math.random() * (isMobile ? 220 : 320);
        particlesRef.current.push({
          kind: 'emoji',
          emoji: POPPER_EMOJIS[Math.floor(Math.random() * POPPER_EMOJIS.length)],
          x: originX + dir * (Math.random() * 16),
          y: originY - Math.random() * 18,
          vx: Math.cos(angle) * speed * dir,
          vy: -Math.sin(angle) * speed,
          gravity: 430 + Math.random() * 120,
          drag: 0.978,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: 2 + Math.random() * 2.5,
          rotation: (Math.random() - 0.5) * 0.4,
          vRot: (Math.random() - 0.5) * 3.2,
          size: isMobile ? 20 + Math.random() * 12 : 24 + Math.random() * 16,
          height: 0,
          color: '#fff',
          alpha: 1,
          age: 0,
          maxAge: 2.2 + Math.random() * 0.9,
        });
      }
    });

    ensureLoop();
  };

  const schedule = (fn: () => void, delayMs: number) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      fn();
    }, delayMs);
    timersRef.current.push(id);
  };

  const triggerPartyPoppers = (rounds = 3) => {
    for (let r = 0; r < rounds; r++) {
      schedule(() => spawnPopperWave(), r * 360);
    }
  };

  const triggerGrandCelebration = () => {
    spawnConfetti(140);
    spawnPopperWave();

    schedule(() => {
      spawnConfetti(110);
      spawnPopperWave();
    }, 650);

    schedule(() => {
      spawnConfetti(90);
      spawnPopperWave();
    }, 1450);

    schedule(() => {
      spawnConfetti(70);
    }, 2250);
  };

  useImperativeHandle(ref, () => ({
    confetti: spawnConfetti,
    partyPoppers: triggerPartyPoppers,
    grandCelebration: triggerGrandCelebration,
  }));

  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      particlesRef.current = [];
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
});
