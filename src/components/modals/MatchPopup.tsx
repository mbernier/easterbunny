import { useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { mascots } from '../../data/mascots';

interface MatchPopupProps {
  mascotId: string;
  onClose: () => void;
  onSendEgg: () => void;
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const cardVariants = {
  hidden: { scale: 0.5, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: 'spring' as const, stiffness: 200, damping: 15 },
  },
  exit: { scale: 0.5, opacity: 0, transition: { duration: 0.2 } },
};

const eggItemVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: (i: number) => ({
    scale: 1,
    opacity: 1,
    transition: { delay: 0.3 + i * 0.15, type: 'spring' as const, stiffness: 300, damping: 12 },
  }),
};

export default function MatchPopup({ mascotId, onClose, onSendEgg }: MatchPopupProps) {
  const mascot = mascots.find((m) => m.id === mascotId);

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) {
        onClose();
      }
    },
    [onClose],
  );

  if (!mascot) {
    return null;
  }

  const eggItems = [
    { emoji: '\u{1F430}', label: 'Bunny' },
    { emoji: '\u2764\uFE0F', label: 'Heart' },
    { emoji: mascot.imageEmoji, label: mascot.name },
  ];

  return (
    <AnimatePresence>
      <motion.div
        className="match-popup-overlay"
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={handleOverlayClick}
        role="dialog"
        aria-modal="true"
        aria-label={`Match with ${mascot.name}`}
      >
        <motion.div
          className="match-popup"
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <h2 className="match-popup-title">Your Eggs Are In The Same Basket!</h2>

          <div className="match-popup-eggs" aria-hidden="true">
            {eggItems.map((item, i) => (
              <motion.span
                key={item.label}
                custom={i}
                variants={eggItemVariants}
                initial="hidden"
                animate="visible"
              >
                {item.emoji}
              </motion.span>
            ))}
          </div>

          <div className="match-popup-name">{mascot.name}</div>
          <p style={{ fontStyle: 'italic', marginTop: 8, color: 'var(--text-secondary)', fontSize: 14 }}>
            {mascot.bio}
          </p>

          <button className="match-popup-btn" onClick={onSendEgg} type="button">
            Crack One Open
          </button>

          <div style={{ marginTop: 16 }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-tertiary)',
                fontFamily: 'var(--font-body)',
                fontSize: 14,
                cursor: 'pointer',
                padding: 8,
              }}
            >
              Keep Swiping
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
