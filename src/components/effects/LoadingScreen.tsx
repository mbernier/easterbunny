import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface LoadingScreenProps {
  visible: boolean;
}

const MESSAGES = [
  'Painting eggs with passive-aggressive precision...',
  'Checking under pillows for loose teeth and looser morals...',
  'Calculating how many baskets away your next disappointment lives...',
  'Convincing Turkey that this is a dating app, not a dinner reservation...',
  'Loading... unlike Groundhog Phil, we WILL come back.',
  'Searching for emotionally available holiday mascots...',
  'Consulting Cupid. Regretting consulting Cupid.',
];

const MESSAGE_INTERVAL_MS = 2000;

const bounceKeyframesId = 'loading-screen-bounce-keyframes';

function ensureBounceKeyframes() {
  if (document.getElementById(bounceKeyframesId)) return;
  const style = document.createElement('style');
  style.id = bounceKeyframesId;
  style.textContent = `
    @keyframes loading-egg-bounce {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-18px);
      }
    }
  `;
  document.head.appendChild(style);
}

export default function LoadingScreen({ visible }: LoadingScreenProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (!visible) {
      setMessageIndex(0);
      return;
    }

    ensureBounceKeyframes();

    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % MESSAGES.length);
    }, MESSAGE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
            backdropFilter: 'blur(4px)',
          }}
          role="alert"
          aria-live="polite"
          aria-label="Loading"
        >
          {/* Bouncing egg */}
          <div
            aria-hidden="true"
            style={{
              fontSize: 48,
              marginBottom: 24,
              animation: 'loading-egg-bounce 0.8s ease-in-out infinite',
              willChange: 'transform',
            }}
          >
            🥚
          </div>

          {/* Rotating message */}
          <AnimatePresence mode="wait">
            <motion.p
              key={messageIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              style={{
                color: '#fff',
                fontSize: 16,
                fontWeight: 500,
                textAlign: 'center',
                maxWidth: 340,
                padding: '0 24px',
                lineHeight: 1.5,
              }}
            >
              {MESSAGES[messageIndex]}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
