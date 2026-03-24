export interface Mascot {
  id: string;
  name: string;
  holiday: string;
  handle: string;
  age: string;
  distance: string;
  neighborhood: string;
  bio: string;
  fullBio: string;
  personality: string[];
  neighborhoodBadge: string;
  localAlert: string;
  imageEmoji: string;
  matchChance: number;
  responses: string[];
  redFlag: string;
  accentColor: string;
}

export interface SwipeAction {
  id: string;
  mascotId: string;
  direction: 'left' | 'right' | 'up';
  timestamp: number;
  isMatch: boolean;
}

export interface Match {
  id: string;
  mascotId: string;
  matchedAt: number;
  isSuper: boolean;
  lastMessage: string | null;
  unreadCount: number;
}

export interface EggMessage {
  id: string;
  conversationId: string;
  sender: 'bunny' | 'mascot';
  content: string;
  eggStyle: EggStyle;
  isOpened: boolean;
  sentAt: number;
}

export interface EggStyle {
  color: string;
  pattern: 'solid' | 'polka' | 'stripe' | 'zigzag' | 'gold';
}

export interface Conversation {
  id: string;
  matchId: string;
  mascotId: string;
  messages: EggMessage[];
}

export interface NeighborhoodPost {
  id: string;
  authorMascotId: string;
  content: string;
  neighborhood: string;
  postedAt: string;
  likes: number;
  comments: PostComment[];
  category: 'complaint' | 'alert' | 'lost_and_found' | 'drama';
}

export interface PostComment {
  id: string;
  postId: string;
  authorMascotId: string | 'bunny';
  content: string;
  postedAt: string;
}
