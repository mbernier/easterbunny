import { useGameStore } from '../../stores/gameStore';

interface ProfileProps {
  theme: 'light' | 'dark';
  setTheme: (t: 'light' | 'dark') => void;
}

const relationshipHistory = [
  {
    name: 'Santa Claus',
    emoji: '\u{1F385}',
    borderColor: '#c0392b',
    blurb:
      'We had a good thing going until he started "checking his list" on my phone. Also, he kept leaving coal in my basket. We split holidays in the divorce.',
  },
  {
    name: 'Cupid',
    emoji: '\u{1F3F9}',
    borderColor: '#e74c3c',
    blurb:
      'He literally shot me with an arrow on the first date and called it "romantic." Filed a restraining order. He still sends arrows on Valentine\'s Day.',
  },
  {
    name: 'Tooth Fairy',
    emoji: '\u{1F9DA}',
    borderColor: '#8e44ad',
    blurb:
      'She kept putting money under my pillow every time I lost an argument. Passive-aggressive? Absolutely. Did I keep the money? Also yes.',
  },
  {
    name: 'Jack Frost',
    emoji: '\u{2744}\u{FE0F}',
    borderColor: '#3498db',
    blurb:
      'Ghosted me. Literally. He just... froze me out. Left me on read for 14 days straight. My therapist says I should "let it go" but that\'s HIS line.',
  },
];

const stats = [
  { label: 'Eggs Hidden', value: '2.3B' },
  { label: 'Matches', value: null },
  { label: 'Complaints Filed', value: '847' },
  { label: 'Complaints Received', value: '1,203' },
  { label: 'Exes With My Stuff', value: '1 (KRIS)' },
  { label: 'Therapy Sessions', value: '"I\'m fine"' },
  { label: 'Ghosted by Frost', value: '14' },
  { label: 'Read-Receipt Standoff', value: '11 days' },
];

export default function Profile({ theme, setTheme }: ProfileProps) {
  const matches = useGameStore((state) => state.matches);

  return (
    <div className="profile-page">
      <div className="profile-avatar" role="img" aria-label="Easter Bunny avatar">
        {'\u{1F430}'}
      </div>

      <h2 className="profile-name">The Easter Bunny</h2>
      <p className="profile-handle">@EggsOverEasy</p>

      <p className="profile-bio">
        Professional egg hider. Seasonal worker with trust issues. Looking for
        someone who won't ghost me like Frost did. Swipe right if you can handle
        a bunny with baggage (emotional, not carry-on). Yes, I'm in therapy. No,
        it's not going well.
      </p>

      <div className="theme-toggle" role="radiogroup" aria-label="Theme selection">
        <button
          className={theme === 'light' ? 'active' : ''}
          onClick={() => setTheme('light')}
          role="radio"
          aria-checked={theme === 'light'}
        >
          Light
        </button>
        <button
          className={theme === 'dark' ? 'active' : ''}
          onClick={() => setTheme('dark')}
          role="radio"
          aria-checked={theme === 'dark'}
        >
          Dark
        </button>
      </div>

      <div className="profile-stats" role="list" aria-label="Profile statistics">
        {stats.map((stat) => (
          <div className="profile-stat" key={stat.label} role="listitem">
            <div className="profile-stat-value">
              {stat.value === null ? matches.length : stat.value}
            </div>
            <div className="profile-stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <section style={{ width: '100%' }} aria-label="Relationship history">
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '18px',
            fontWeight: 700,
            marginBottom: 'var(--space-md)',
          }}
        >
          Relationship History
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
          {relationshipHistory.map((ex) => (
            <div
              key={ex.name}
              style={{
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-md)',
                borderLeft: `4px solid ${ex.borderColor}`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-sm)',
                  marginBottom: 'var(--space-xs)',
                }}
              >
                <span style={{ fontSize: '20px' }} role="img" aria-label={ex.name}>
                  {ex.emoji}
                </span>
                <strong
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '14px',
                    fontWeight: 700,
                  }}
                >
                  {ex.name}
                </strong>
              </div>
              <p
                style={{
                  fontSize: '13px',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5,
                }}
              >
                {ex.blurb}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
