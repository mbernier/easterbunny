import { useEffect, useState, useId } from 'react';

interface EggConfettiProps {
  active: boolean;
  duration?: number;
}

const EMOJIS = ['🥚', '🐣', '🐥', '🥚', '🐣', '🐥', '🥚', '🐣', '🥚', '🐥'];
const PARTICLE_COUNT = 25;

interface Particle {
  id: number;
  emoji: string;
  left: number;
  fallDuration: number;
  delay: number;
  rotation: number;
  size: number;
}

function generateParticles(): Particle[] {
  return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
    id: i,
    emoji: EMOJIS[i % EMOJIS.length],
    left: Math.random() * 100,
    fallDuration: 1.5 + Math.random() * 2.5,
    delay: Math.random() * 0.8,
    rotation: Math.random() * 720 - 360,
    size: 18 + Math.random() * 16,
  }));
}

const keyframesId = 'egg-confetti-keyframes';

function ensureKeyframes() {
  if (document.getElementById(keyframesId)) return;
  const style = document.createElement('style');
  style.id = keyframesId;
  style.textContent = `
    @keyframes egg-confetti-fall {
      0% {
        transform: translateY(-40px) rotate(0deg);
        opacity: 1;
      }
      80% {
        opacity: 1;
      }
      100% {
        transform: translateY(calc(100vh + 40px)) rotate(var(--egg-rotation));
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}

export default function EggConfetti({ active, duration = 3000 }: EggConfettiProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const instanceId = useId();

  useEffect(() => {
    if (!active) {
      setParticles([]);
      return;
    }

    ensureKeyframes();
    setParticles(generateParticles());

    const timer = setTimeout(() => {
      setParticles([]);
    }, duration);

    return () => clearTimeout(timer);
  }, [active, duration]);

  if (particles.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9999,
        overflow: 'hidden',
      }}
    >
      {particles.map((p) => (
        <span
          key={`${instanceId}-${p.id}`}
          style={{
            position: 'absolute',
            top: -40,
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            animation: `egg-confetti-fall ${p.fallDuration}s ${p.delay}s ease-in forwards`,
            '--egg-rotation': `${p.rotation}deg`,
            willChange: 'transform, opacity',
          } as React.CSSProperties}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
