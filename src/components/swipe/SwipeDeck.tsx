import { useRef, useCallback } from 'react';
import { useSprings, animated, to as interpolate } from '@react-spring/web';
import { useDrag } from '@use-gesture/react';
import { mascots } from '../../data/mascots';
import { useGameStore } from '../../stores/gameStore';

interface SwipeDeckProps {
  onMatch: (mascotId: string) => void;
}

const SWIPE_THRESHOLD_X = 100;
const SWIPE_THRESHOLD_Y = 80;
const SPRING_CONFIG = { tension: 200, friction: 20 };

// Number of cards visible in the stack behind the current card
const VISIBLE_STACK_SIZE = 3;

function SwipeDeck({ onMatch }: SwipeDeckProps) {
  const store = useGameStore();
  const { currentIndex, matches } = store;
  const goneRef = useRef(new Set<number>());

  const cardsRemaining = mascots.length - currentIndex;
  const visibleCards = mascots.slice(
    currentIndex,
    currentIndex + VISIBLE_STACK_SIZE
  );

  const [springs, api] = useSprings(visibleCards.length, (i) => ({
    x: 0,
    y: 0,
    scale: 1 - i * 0.05,
    rot: 0,
    opacity: 1,
    config: SPRING_CONFIG,
  }));

  const handleSwipeComplete = useCallback(
    (direction: 'left' | 'right' | 'up') => {
      const matchesBefore = matches.length;
      const mascot = mascots[currentIndex];
      if (!mascot) return;

      store.swipe(direction);

      // Check if a match occurred by comparing matches length
      // We need to read from the store again after swipe
      const matchesAfter = useGameStore.getState().matches.length;
      if (matchesAfter > matchesBefore) {
        onMatch(mascot.id);
      }
    },
    [currentIndex, matches.length, onMatch, store]
  );

  const bind = useDrag(
    ({ args: [index], active, movement: [mx, my], velocity: [_vx, _vy] }) => {
      // Only allow dragging the top card (index 0 in visible stack)
      if (index !== 0) return;

      const isGone = !active && (
        Math.abs(mx) > SWIPE_THRESHOLD_X ||
        (my < -SWIPE_THRESHOLD_Y)
      );

      if (isGone) {
        goneRef.current.add(currentIndex);

        let swipeDirection: 'left' | 'right' | 'up';
        if (my < -SWIPE_THRESHOLD_Y && Math.abs(my) > Math.abs(mx)) {
          swipeDirection = 'up';
        } else if (mx > 0) {
          swipeDirection = 'right';
        } else {
          swipeDirection = 'left';
        }

        // Animate card off screen
        api.start((i) => {
          if (i !== 0) return;
          const flyOutX = swipeDirection === 'up' ? 0 : (swipeDirection === 'right' ? 1 : -1) * (window.innerWidth + 200);
          const flyOutY = swipeDirection === 'up' ? -(window.innerHeight + 200) : my;
          return {
            x: flyOutX,
            y: flyOutY,
            rot: swipeDirection === 'up' ? 0 : mx / 10,
            scale: 1,
            opacity: 0,
            config: { ...SPRING_CONFIG, friction: 30 },
          };
        });

        // Process the swipe after animation starts
        setTimeout(() => {
          handleSwipeComplete(swipeDirection);
          goneRef.current.delete(currentIndex);
        }, 200);
      } else {
        // Active drag - update position
        api.start((i) => {
          if (i !== 0) {
            // Cards behind scale up slightly as the top card is dragged
            const dragProgress = Math.min(Math.abs(mx) / SWIPE_THRESHOLD_X, 1);
            return {
              scale: 1 - i * 0.05 + dragProgress * 0.02,
              config: SPRING_CONFIG,
            };
          }
          return {
            x: active ? mx : 0,
            y: active ? my : 0,
            rot: active ? mx / 15 : 0,
            scale: 1,
            config: active
              ? { tension: 800, friction: 40 }
              : SPRING_CONFIG,
          };
        });
      }
    },
    {
      filterTaps: true,
      rubberband: true,
    }
  );

  const handleButtonSwipe = useCallback(
    (direction: 'left' | 'right' | 'up') => {
      if (currentIndex >= mascots.length) return;

      const flyOutX = direction === 'up' ? 0 : (direction === 'right' ? 1 : -1) * (window.innerWidth + 200);
      const flyOutY = direction === 'up' ? -(window.innerHeight + 200) : 0;
      const rot = direction === 'up' ? 0 : (direction === 'right' ? 15 : -15);

      api.start((i) => {
        if (i !== 0) return;
        return {
          x: flyOutX,
          y: flyOutY,
          rot,
          scale: 1,
          opacity: 0,
          config: { ...SPRING_CONFIG, friction: 30 },
        };
      });

      setTimeout(() => {
        handleSwipeComplete(direction);
      }, 200);
    },
    [api, currentIndex, handleSwipeComplete]
  );

  // Empty state
  if (cardsRemaining <= 0) {
    return (
      <div className="swipe-deck">
        <div className="empty-state">
          <div className="empty-state-emoji" role="img" aria-label="Empty basket">
            🧺
          </div>
          <h2 className="empty-state-title">
            You've seen everyone in your neighborhood
          </h2>
          <p className="empty-state-text">
            You've officially judged every holiday mascot in the area. Either
            lower your standards or wait for someone new to move in.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="swipe-deck" role="region" aria-label="Swipe deck">
      <span className="sr-only" aria-live="polite">
        {`Showing ${mascots[currentIndex]?.name}, card ${currentIndex + 1} of ${mascots.length}`}
      </span>

      {springs.map((style, i) => {
        const mascot = visibleCards[i];
        if (!mascot) return null;

        const isTopCard = i === 0;
        const zIndex = visibleCards.length - i;

        return (
          <animated.div
            {...(isTopCard ? bind(i) : {})}
            key={`${mascot.id}-${currentIndex + i}`}
            className="swipe-card"
            role="article"
            aria-label={`${mascot.name}, age ${mascot.age}, ${mascot.bio}`}
            tabIndex={isTopCard ? 0 : -1}
            style={{
              zIndex,
              transform: interpolate(
                [style.x, style.y, style.rot, style.scale],
                (x, y, rot, s) =>
                  `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${s})`
              ),
              opacity: style.opacity,
              touchAction: isTopCard ? 'none' : 'auto',
            }}
          >
            {/* Swipe overlay labels - only on top card */}
            {isTopCard && (
              <>
                <animated.div
                  className="swipe-overlay like"
                  style={{
                    opacity: style.x.to((x) =>
                      Math.max(0, Math.min(1, x / SWIPE_THRESHOLD_X))
                    ),
                  }}
                >
                  EGG IT
                </animated.div>
                <animated.div
                  className="swipe-overlay nope"
                  style={{
                    opacity: style.x.to((x) =>
                      Math.max(0, Math.min(1, -x / SWIPE_THRESHOLD_X))
                    ),
                  }}
                >
                  HARD BOIL
                </animated.div>
                <animated.div
                  className="swipe-overlay super"
                  style={{
                    opacity: style.y.to((y) =>
                      Math.max(0, Math.min(1, -y / SWIPE_THRESHOLD_Y))
                    ),
                  }}
                >
                  GOLDEN EGG
                </animated.div>
              </>
            )}

            <div className="card-image">
              <span role="img" aria-label={`${mascot.name} avatar`}>
                {mascot.imageEmoji}
              </span>
            </div>

            <div className="card-body">
              <div className="card-name">
                {mascot.name}
                <span className="card-age">{mascot.age}</span>
              </div>
              <div className="card-handle">{mascot.handle}</div>
              <div className="card-distance">{mascot.distance}</div>
              <p className="card-bio">{mascot.bio}</p>
              <div className="card-badge">{mascot.neighborhoodBadge}</div>
              <div className="card-alert">{mascot.localAlert}</div>
              <div className="card-redflag">
                🚩 {mascot.redFlag}
              </div>
            </div>
          </animated.div>
        );
      })}

      {/* Action buttons */}
      <div className="swipe-actions" style={{ zIndex: visibleCards.length + 1 }}>
        <button
          className="action-btn nope"
          onClick={() => handleButtonSwipe('left')}
          aria-label="Hard Boil - pass on this mascot"
          type="button"
        >
          ✕
        </button>
        <button
          className="action-btn super"
          onClick={() => handleButtonSwipe('up')}
          aria-label="Golden Egg - super like this mascot"
          type="button"
        >
          🥚
        </button>
        <button
          className="action-btn like"
          onClick={() => handleButtonSwipe('right')}
          aria-label="Egg It - like this mascot"
          type="button"
        >
          ❤️
        </button>
      </div>
    </div>
  );
}

export default SwipeDeck;
