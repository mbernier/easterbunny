import { useState, useRef, useEffect, useCallback } from 'react';
import { useGameStore } from '../../stores/gameStore';
import { mascots } from '../../data/mascots';
import type { Conversation, EggMessage } from '../../types';

export default function MessageList() {
  const store = useGameStore();
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [composerText, setComposerText] = useState('');
  const [crackingEggs, setCrackingEggs] = useState<Set<string>>(new Set());
  const [openingEggs, setOpeningEggs] = useState<Set<string>>(new Set());
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConversation = store.conversations.find(
    (c) => c.id === activeConversationId
  );

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (activeConversation) {
      scrollToBottom();
    }
  }, [activeConversation, scrollToBottom]);

  const handleCrackEgg = useCallback(
    (message: EggMessage, conversationId: string) => {
      if (message.isOpened || crackingEggs.has(message.id) || openingEggs.has(message.id)) {
        return;
      }

      // Step 1: cracking animation (400ms shake)
      setCrackingEggs((prev) => new Set(prev).add(message.id));

      setTimeout(() => {
        // Step 2: opening animation (300ms scale down)
        setCrackingEggs((prev) => {
          const next = new Set(prev);
          next.delete(message.id);
          return next;
        });
        setOpeningEggs((prev) => new Set(prev).add(message.id));

        setTimeout(() => {
          // Step 3: mark opened in store
          setOpeningEggs((prev) => {
            const next = new Set(prev);
            next.delete(message.id);
            return next;
          });
          store.openEgg(message.id, conversationId);
        }, 300);
      }, 400);
    },
    [crackingEggs, openingEggs, store]
  );

  const handleSend = useCallback(() => {
    const trimmed = composerText.trim();
    if (!trimmed || !activeConversationId) return;
    store.sendEgg(activeConversationId, trimmed);
    setComposerText('');
  }, [composerText, activeConversationId, store]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        handleSend();
      }
    },
    [handleSend]
  );

  const getMascotForConversation = (conv: Conversation) => {
    return mascots.find((m) => m.id === conv.mascotId);
  };

  const getUnreadCount = (conv: Conversation) => {
    return conv.messages.filter((m) => !m.isOpened && m.sender === 'mascot').length;
  };

  const getLastPreview = (conv: Conversation) => {
    const lastMsg = conv.messages[conv.messages.length - 1];
    if (!lastMsg) return '';
    if (!lastMsg.isOpened && lastMsg.sender === 'mascot') return null;
    return lastMsg.content.length > 40
      ? lastMsg.content.substring(0, 40) + '...'
      : lastMsg.content;
  };

  // Empty state
  if (store.conversations.length === 0) {
    return (
      <div className="message-list" role="region" aria-label="Messages">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '80px 20px',
            textAlign: 'center',
          }}
        >
          <span style={{ fontSize: '64px', marginBottom: '16px' }} role="img" aria-label="Empty mailbox">
            📭
          </span>
          <h3 style={{ margin: '0 0 8px' }}>The Carton is empty</h3>
          <p style={{ color: 'var(--text-tertiary)', margin: 0 }}>
            No one has cracked one open for you yet.
          </p>
        </div>
      </div>
    );
  }

  // Conversation view
  if (activeConversation) {
    const mascot = getMascotForConversation(activeConversation);

    return (
      <div className="conversation" role="region" aria-label={`Conversation with ${mascot?.name ?? 'Unknown'}`}>
        <div className="conversation-header">
          <button
            className="conversation-back"
            onClick={() => setActiveConversationId(null)}
            aria-label="Back to conversations"
          >
            ←
          </button>
          <span>{mascot?.name ?? 'Unknown'}</span>
        </div>

        <div className="conversation-messages" role="log" aria-live="polite">
          {activeConversation.messages.map((msg) => {
            const isIncoming = msg.sender === 'mascot';
            const isCracking = crackingEggs.has(msg.id);
            const isOpening = openingEggs.has(msg.id);

            return (
              <div
                key={msg.id}
                className={`egg-bubble ${isIncoming ? 'incoming' : 'outgoing'}`}
              >
                {!msg.isOpened && !isOpening ? (
                  <div
                    className={`egg-sealed ${isCracking ? 'egg-cracking' : ''}`}
                    style={{ backgroundColor: msg.eggStyle.color }}
                    onClick={() => handleCrackEgg(msg, activeConversation.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleCrackEgg(msg, activeConversation.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Sealed egg from ${isIncoming ? mascot?.name : 'you'}. Tap to open.`}
                  >
                    Tap
                  </div>
                ) : isOpening ? (
                  <div
                    className="egg-sealed egg-opening"
                    style={{ backgroundColor: msg.eggStyle.color }}
                    aria-label="Egg opening"
                  >
                    Tap
                  </div>
                ) : (
                  <div className="egg-opened">{msg.content}</div>
                )}
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        <div className="egg-composer">
          <input
            type="text"
            placeholder="Write a passive-aggressive note..."
            value={composerText}
            onChange={(e) => setComposerText(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Message input"
          />
          <button
            className="egg-send-btn"
            onClick={handleSend}
            disabled={!composerText.trim()}
            aria-label="Send egg message"
          >
            🥚
          </button>
        </div>
      </div>
    );
  }

  // Thread list view
  return (
    <div className="message-list" role="region" aria-label="Conversations">
      {store.conversations.map((conv) => {
        const mascot = getMascotForConversation(conv);
        if (!mascot) return null;

        const unread = getUnreadCount(conv);
        const preview = getLastPreview(conv);

        return (
          <div
            key={conv.id}
            className="message-thread"
            onClick={() => setActiveConversationId(conv.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveConversationId(conv.id);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Conversation with ${mascot.name}${unread > 0 ? `, ${unread} unread` : ''}`}
          >
            <div
              className="thread-avatar"
              style={{ backgroundColor: mascot.accentColor }}
            >
              {mascot.imageEmoji}
            </div>
            <div className="thread-info">
              <div className="thread-name">{mascot.name}</div>
              {unread > 0 ? (
                <div className="thread-unread">
                  {unread} sealed egg{unread !== 1 ? 's' : ''} waiting
                </div>
              ) : preview ? (
                <div className="thread-preview">{preview}</div>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
