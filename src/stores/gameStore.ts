import { create } from 'zustand';
import type { SwipeAction, Match, Conversation, EggMessage } from '../types';
import { mascots } from '../data/mascots';

interface GameState {
  // Swipe state
  currentIndex: number;
  swipeActions: SwipeAction[];
  matches: Match[];
  conversations: Conversation[];

  // Actions
  swipe: (direction: 'left' | 'right' | 'up') => void;
  openEgg: (messageId: string, conversationId: string) => void;
  sendEgg: (conversationId: string, content: string) => void;
  getMascotById: (id: string) => typeof mascots[0] | undefined;
  getConversation: (matchId: string) => Conversation | undefined;
}

export const useGameStore = create<GameState>((set, get) => ({
  currentIndex: 0,
  swipeActions: [],
  matches: [],
  conversations: [],

  swipe: (direction) => {
    const { currentIndex, swipeActions, matches, conversations } = get();
    if (currentIndex >= mascots.length) return;

    const mascot = mascots[currentIndex];
    const isSuper = direction === 'up';
    const isMatch = isSuper || (direction === 'right' && Math.random() < mascot.matchChance);

    const action: SwipeAction = {
      id: `swipe-${Date.now()}`,
      mascotId: mascot.id,
      direction,
      timestamp: Date.now(),
      isMatch,
    };

    const newMatches = [...matches];
    const newConversations = [...conversations];

    if (isMatch) {
      const match: Match = {
        id: `match-${Date.now()}`,
        mascotId: mascot.id,
        matchedAt: Date.now(),
        isSuper,
        lastMessage: null,
        unreadCount: 0,
      };
      newMatches.push(match);

      // Auto-create conversation with first mascot message
      const firstResponse = mascot.responses[0];
      const conv: Conversation = {
        id: `conv-${Date.now()}`,
        matchId: match.id,
        mascotId: mascot.id,
        messages: [
          {
            id: `msg-${Date.now()}`,
            conversationId: `conv-${Date.now()}`,
            sender: 'mascot',
            content: firstResponse,
            eggStyle: { color: mascot.accentColor, pattern: 'solid' },
            isOpened: false,
            sentAt: Date.now(),
          },
        ],
      };
      newConversations.push(conv);
    }

    set({
      currentIndex: currentIndex + 1,
      swipeActions: [...swipeActions, action],
      matches: newMatches,
      conversations: newConversations,
    });

    return isMatch;
  },

  openEgg: (messageId, conversationId) => {
    set((state) => ({
      conversations: state.conversations.map((conv) =>
        conv.id === conversationId
          ? {
              ...conv,
              messages: conv.messages.map((msg) =>
                msg.id === messageId ? { ...msg, isOpened: true } : msg
              ),
            }
          : conv
      ),
    }));
  },

  sendEgg: (conversationId, content) => {
    const conv = get().conversations.find((c) => c.id === conversationId);
    if (!conv) return;

    const mascot = mascots.find((m) => m.id === conv.mascotId);
    if (!mascot) return;

    const userMsg: EggMessage = {
      id: `msg-${Date.now()}`,
      conversationId,
      sender: 'bunny',
      content,
      eggStyle: { color: '#9b59b6', pattern: 'stripe' },
      isOpened: true,
      sentAt: Date.now(),
    };

    // Auto-reply from mascot
    const usedResponses = conv.messages.filter((m) => m.sender === 'mascot').length;
    const responseIndex = Math.min(usedResponses, mascot.responses.length - 1);
    const mascotMsg: EggMessage = {
      id: `msg-${Date.now() + 1}`,
      conversationId,
      sender: 'mascot',
      content: mascot.responses[responseIndex],
      eggStyle: { color: mascot.accentColor, pattern: 'solid' },
      isOpened: false,
      sentAt: Date.now() + 1000,
    };

    set((state) => ({
      conversations: state.conversations.map((c) =>
        c.id === conversationId
          ? { ...c, messages: [...c.messages, userMsg, mascotMsg] }
          : c
      ),
    }));
  },

  getMascotById: (id) => mascots.find((m) => m.id === id),
  getConversation: (matchId) => get().conversations.find((c) => c.matchId === matchId),
}));
