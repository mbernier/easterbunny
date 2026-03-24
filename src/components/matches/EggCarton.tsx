import { useGameStore } from '../../stores/gameStore';
import { mascots } from '../../data/mascots';

interface EggCartonProps {
  onSelectMatch: (matchId: string) => void;
}

const NEW_MATCH_THRESHOLD_MS = 30_000;

export default function EggCarton({ onSelectMatch }: EggCartonProps) {
  const matches = useGameStore((state) => state.matches);

  if (matches.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-emoji" aria-hidden="true">
          🧺
        </div>
        <h2 className="empty-state-title">Your basket is empty</h2>
        <p className="empty-state-text">
          Either you're being too picky, or everyone's hibernating. (Looking at
          you, Phil.) Keep swiping.
        </p>
      </div>
    );
  }

  const now = Date.now();

  return (
    <div className="egg-carton" role="list" aria-label="Your matches">
      {matches.map((match) => {
        const mascot = mascots.find((m) => m.id === match.mascotId);
        if (!mascot) return null;

        const isNew = now - match.matchedAt < NEW_MATCH_THRESHOLD_MS;
        const isGolden = match.isSuper;

        const shapeClasses = [
          'egg-shape',
          isGolden ? 'golden' : '',
          isNew ? 'new' : '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <button
            key={match.id}
            className="egg-slot"
            role="listitem"
            aria-label={`Match with ${mascot.name}${isGolden ? ', super liked' : ''}${isNew ? ', new match' : ''}`}
            onClick={() => onSelectMatch(match.id)}
            type="button"
          >
            <div
              className={shapeClasses}
              style={{ backgroundColor: mascot.accentColor }}
            >
              <span aria-hidden="true">{mascot.imageEmoji}</span>
            </div>
            <span className="egg-slot-name">{mascot.name}</span>
          </button>
        );
      })}
    </div>
  );
}
