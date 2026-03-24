import { useState, useEffect } from 'react';
import SwipeDeck from './components/swipe/SwipeDeck';
import EggCarton from './components/matches/EggCarton';
import MessageList from './components/messages/MessageList';
import Feed from './components/neighborhood/Feed';
import Profile from './components/profile/Profile';
import MatchPopup from './components/modals/MatchPopup';

type Tab = 'swipe' | 'matches' | 'messages' | 'hood' | 'profile';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('swipe');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('nestdoor-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [showMatch, setShowMatch] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('nestdoor-theme', theme);
  }, [theme]);

  const tabs: { id: Tab; icon: string; label: string }[] = [
    { id: 'swipe', icon: '\u{1F48C}', label: 'Forage' },
    { id: 'matches', icon: '\u{1F95A}', label: 'Carton' },
    { id: 'messages', icon: '\u{1F4AC}', label: 'Carton' },
    { id: 'hood', icon: '\u{1F3D8}\u{FE0F}', label: 'The Yard' },
    { id: 'profile', icon: '\u{1F430}', label: 'My Hutch' },
  ];

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>NestDoor</h1>
        <div className="theme-toggle">
          <button
            className={theme === 'light' ? 'active' : ''}
            onClick={() => setTheme('light')}
          >
            Light
          </button>
          <button
            className={theme === 'dark' ? 'active' : ''}
            onClick={() => setTheme('dark')}
          >
            Dark
          </button>
        </div>
      </header>

      <div className="app-content">
        {activeTab === 'swipe' && <SwipeDeck onMatch={setShowMatch} />}
        {activeTab === 'matches' && <EggCarton onSelectMatch={(id) => { setShowMatch(null); setActiveTab('messages'); }} />}
        {activeTab === 'messages' && <MessageList />}
        {activeTab === 'hood' && <Feed />}
        {activeTab === 'profile' && <Profile theme={theme} setTheme={setTheme} />}
      </div>

      <nav className="tab-bar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-item ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>

      {showMatch && (
        <MatchPopup
          mascotId={showMatch}
          onClose={() => setShowMatch(null)}
          onSendEgg={() => {
            setShowMatch(null);
            setActiveTab('messages');
          }}
        />
      )}
    </div>
  );
}
