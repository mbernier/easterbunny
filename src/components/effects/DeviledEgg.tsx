import type { ReactNode } from 'react';

interface DeviledEggProps {
  message: string;
  children: ReactNode;
}

const TRIGGER_WORDS = [
  'fine',
  'whatever',
  'no worries',
  'interesting',
  'good for you',
  'must be nice',
];

function containsTrigger(message: string): boolean {
  const lower = message.toLowerCase();
  return TRIGGER_WORDS.some((word) => lower.includes(word));
}

export default function DeviledEgg({ message, children }: DeviledEggProps) {
  if (!containsTrigger(message)) {
    return <>{children}</>;
  }

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-block',
        boxShadow: '0 0 12px 4px rgba(220, 38, 38, 0.4), 0 0 24px 8px rgba(220, 38, 38, 0.2)',
        borderRadius: 8,
        padding: 4,
      }}
    >
      {/* Devil horns */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: -16,
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: 14,
          lineHeight: 1,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        😈
      </span>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 0 }}>
        {children}
      </div>

      {/* Fire at bottom */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: -8,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          gap: 2,
          fontSize: 10,
          lineHeight: 1,
          pointerEvents: 'none',
          opacity: 0.7,
          filter: 'blur(0.5px)',
        }}
      >
        <span>🔥</span>
        <span>🔥</span>
        <span>🔥</span>
      </div>
    </div>
  );
}
