import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STORAGE_KEY = 'nestdoor-onboarded';

interface OnboardingProps {
  onComplete: () => void;
}

interface Panel {
  emoji: string;
  emojiSize: number;
  title: string;
  description: string;
  extraEmojis?: string[];
}

const panels: Panel[] = [
  {
    emoji: '\u{1F430}',
    emojiSize: 120,
    title: 'You Are The Easter Bunny',
    description:
      'A passive-aggressive jerk with impeccable manners and beautifully painted eggs.',
  },
  {
    emoji: '',
    emojiSize: 0,
    title: 'Forage Your Neighborhood',
    description:
      'Egg It to show interest. Hard Boil to reject. Golden Egg for the desperate move.',
    extraEmojis: [
      '\u{1F385}',
      '\u{1F9DA}',
      '\u{1F498}',
      '\u{2744}\uFE0F',
      '\u{1F43F}\uFE0F',
      '\u{1F983}',
      '\u{1F340}',
      '\u{1F6AC}',
      '\u{23F3}',
    ],
  },
  {
    emoji: '\u{1F95A}',
    emojiSize: 120,
    title: 'Crack Open Some Feelings',
    description:
      'Every message is delivered inside an egg. Because boundaries are for people with healthy attachment styles.',
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
  }),
};

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [currentPanel, setCurrentPanel] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) === 'true') {
      onComplete();
    }
  }, [onComplete]);

  const completeOnboarding = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, 'true');
    onComplete();
  }, [onComplete]);

  const goNext = useCallback(() => {
    if (currentPanel < panels.length - 1) {
      setDirection(1);
      setCurrentPanel((prev) => prev + 1);
    }
  }, [currentPanel]);

  const panel = panels[currentPanel];
  const isLastPanel = currentPanel === panels.length - 1;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--overlay)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 300,
        padding: 'var(--space-md)',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to NestDoor"
    >
      <div
        style={{
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-xl)',
          maxWidth: 380,
          width: '100%',
          padding: 'var(--space-2xl) var(--space-lg)',
          boxShadow: 'var(--shadow-xl)',
          textAlign: 'center',
          overflow: 'hidden',
          position: 'relative',
          minHeight: 420,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            flex: 1,
            width: '100%',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentPanel}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 'var(--space-md)',
                width: '100%',
              }}
            >
              {panel.extraEmojis ? (
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: 'var(--space-sm)',
                    fontSize: 40,
                    lineHeight: 1,
                    maxWidth: 280,
                  }}
                  aria-hidden="true"
                >
                  {panel.extraEmojis.map((e, i) => (
                    <span key={i}>{e}</span>
                  ))}
                </div>
              ) : (
                <span
                  style={{ fontSize: panel.emojiSize, lineHeight: 1 }}
                  role="img"
                  aria-hidden="true"
                >
                  {panel.emoji}
                </span>
              )}

              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 22,
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  marginTop: 'var(--space-md)',
                }}
              >
                {panel.title}
              </h2>

              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 14,
                  lineHeight: 1.6,
                  color: 'var(--text-secondary)',
                  maxWidth: 300,
                }}
              >
                {panel.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot indicators */}
        <div
          style={{
            display: 'flex',
            gap: 'var(--space-sm)',
            justifyContent: 'center',
            margin: 'var(--space-lg) 0 var(--space-md)',
          }}
          role="tablist"
          aria-label="Onboarding progress"
        >
          {panels.map((_, i) => (
            <div
              key={i}
              role="tab"
              aria-selected={i === currentPanel}
              aria-label={`Panel ${i + 1} of ${panels.length}`}
              style={{
                width: i === currentPanel ? 24 : 8,
                height: 8,
                borderRadius: 'var(--radius-full)',
                background:
                  i === currentPanel
                    ? 'var(--bunny-purple)'
                    : 'var(--border-color)',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>

        {/* Actions */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--space-sm)',
            width: '100%',
          }}
        >
          {isLastPanel ? (
            <button
              onClick={completeOnboarding}
              style={{
                width: '100%',
                padding: 'var(--space-md) var(--space-xl)',
                border: 'none',
                borderRadius: 'var(--radius-full)',
                background: 'var(--bunny-purple)',
                color: 'white',
                fontFamily: 'var(--font-heading)',
                fontSize: 16,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Start Swiping
            </button>
          ) : (
            <button
              onClick={goNext}
              style={{
                width: '100%',
                padding: 'var(--space-md) var(--space-xl)',
                border: 'none',
                borderRadius: 'var(--radius-full)',
                background: 'var(--bunny-purple)',
                color: 'white',
                fontFamily: 'var(--font-heading)',
                fontSize: 16,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Next
            </button>
          )}

          <button
            onClick={completeOnboarding}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-tertiary)',
              fontFamily: 'var(--font-body)',
              fontSize: 13,
              cursor: 'pointer',
              padding: 'var(--space-xs) var(--space-sm)',
            }}
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
