# EggDrop -- Technical Architecture & UX Foundation

## 1. App Screen Map / Information Architecture

### Screen Inventory

```
[Splash]
   |
[Onboarding] -- 3 panels: "You are the Easter Bunny", "Swipe on mascots", "Send egg-grams"
   |
[Main Shell] -- bottom tab navigation
   |--- [Swipe Deck]        (home / default tab)
   |--- [Matches List]      (egg carton grid of matched mascots)
   |--- [Egg Messages]      (conversation threads)
   |--- [Neighborhood Feed] (Nextdoor-style complaint board)
   |--- [Bunny Profile]     (your passive-aggressive profile editor)
```

### Screen Descriptions

| Screen | Purpose | Key Elements |
|--------|---------|--------------|
| **Splash** | Brand moment, load data | Animated cracking egg revealing logo |
| **Onboarding** | Teach the joke | 3 swipeable cards explaining the premise |
| **Swipe Deck** | Core loop entry | Profile cards, swipe left/right, "Egg It" super-like |
| **Match Popup** | Dopamine hit on match | Cracking egg animation, mascot reveal, "Send an Egg" CTA |
| **Matches List** | Browse matches | Egg carton grid (2x3 or 3x4), each egg = one match |
| **Egg Messages** | Conversation thread | Egg-shaped message bubbles, "crack to read" mechanic |
| **Neighborhood Feed** | Nextdoor parody content | Complaint posts, local alerts, mascot drama |
| **Bunny Profile** | User identity | Easter Bunny customization, passive-aggressive bio editor |

### Navigation Model

```
Bottom Tab Bar (5 tabs):
  [Swipe]  [Matches]  [Messages]  [Hood]  [Profile]
    |          |           |         |         |
  Deck     Egg Carton   Threads   Feed    Settings
              |           |         |
           Match Detail  Chat     Post Detail
```

**Modal overlays** (not tab destinations):
- Match popup (appears on successful match)
- Egg crack animation (appears when opening a message)
- Profile detail (appears when tapping "i" on a swipe card)
- Compose egg (appears when writing a message)

---

## 2. UX Flow -- Core Swipe-Match-Message Loop

### Primary Loop

```
SWIPE DECK
  |
  |-- Swipe Right (interested) ---> Check for match
  |       |                              |
  |       |-- MATCH! ---------> [Match Popup]
  |       |                         |
  |       |                    "Send an Egg" CTA
  |       |                         |
  |       |                    [Egg Composer]
  |       |                         |
  |       |                    Egg delivered to [Messages]
  |       |
  |       |-- No match yet ---> Next card
  |
  |-- Swipe Left (nope) ----------> Next card
  |
  |-- Swipe Up ("Egg It") -------> Super-like, guaranteed match,
  |                                 sends a golden egg
  |
  |-- Tap card ---------> [Profile Detail] (expanded view)
```

### Egg Messaging Flow

```
[Messages Tab] -- list of egg threads
  |
  Tap thread --> [Conversation View]
  |
  |-- Incoming egg (unread): shows sealed egg icon
  |     |
  |     Tap egg --> crack animation --> message revealed
  |
  |-- Compose: tap "Lay an Egg" button
        |
        [Egg Composer]
          |-- Pick egg color/pattern
          |-- Write passive-aggressive note
          |-- Preview inside egg
          |-- Send --> egg rolls into thread
```

### Swipe Card Interaction Spec

| Gesture | Action | Visual Feedback |
|---------|--------|-----------------|
| Drag right | Like | Green glow, heart icon overlay |
| Drag left | Nope | Red tint, "X" icon overlay |
| Drag up | Egg It (super-like) | Gold sparkle, egg icon overlay |
| Tap | Expand profile | Card flips to detail view |
| Drag down | Dismiss detail | Card slides back to stack |

---

## 3. Key UI Components & Patterns

### A. Profile Card (Swipe Deck)

```
+---------------------------------------+
|  [Mascot Illustration]                |
|                                       |
|  Santa Claus, 1,754 yrs              |
|  0.3 miles away -- North Pole Heights |
|                                       |
|  "Still has some of your stuff."      |
|                                       |
|  [Neighborhood Badge: "Frequent       |
|   Chimney Trespasser"]               |
|                                       |
|  [Nextdoor Alert: "Reported for      |
|   excessive HO-HO-HOing after 10pm"] |
+---------------------------------------+
     [X]        [i]        [Egg]
```

**Card anatomy:**
- Hero image (mascot illustration, 60% of card height)
- Name + age + distance badge
- Bio quote (one-liner, the joke)
- Neighborhood context badge (Nextdoor parody)
- Local alert snippet (community complaint)
- Action buttons: Nope (X), Info (i), Egg It (golden egg)

### B. Egg Carton (Matches Grid)

```
+---+---+---+
| O | O | O |   Each "O" is an egg in a carton divot
+---+---+---+   Tap egg --> cracks open to reveal mascot face
| O | O | O |   Golden eggs = super-liked matches
+---+---+---+   New matches pulse/wobble
| O |   |   |
+---+---+---+
```

### C. Egg Message Bubble

```
Incoming (sealed):
  +-------------+
  |   (egg)     |  <-- oval shape, decorative pattern
  |  tap to     |
  |  crack      |
  +-------------+

Incoming (opened):
  +-------------+
  | Cracked top |
  |             |
  | "I see you  |
  | still can't |
  | find pants  |
  | that fit."  |
  +-------------+

Outgoing:
  +-------------+
  | "Must be    |
  | nice having |
  | a holiday   |
  | people      |
  | actually    |  <-- your color, right-aligned
  | enjoy."     |
  +-------------+
```

### D. Neighborhood Feed Post

```
+---------------------------------------+
|  [Mascot avatar]  Cupid               |
|  Heartbreak Hills -- 2 hrs ago        |
|                                       |
|  Has anyone else noticed the Easter   |
|  Bunny leaving passive-aggressive     |
|  eggs on their lawn? One said "Nice   |
|  diaper" and I am a PROFESSIONAL.     |
|                                       |
|  [Like] [Comment] [Report to HOA]     |
+---------------------------------------+
```

### E. Theme Toggle

Placed in Profile/Settings screen header. Three options: Light, Dark, System. Light mode uses the pastel Easter palette. Dark mode shifts to a moody "late night swiping" vibe with deep purples and muted pastels.

---

## 4. Data Model

### Entities & Relationships

```
User (Easter Bunny -- singleton, the player)
  - id: string
  - displayName: string (default: "The Easter Bunny")
  - bio: string (passive-aggressive tagline)
  - avatar: string (bunny customization)
  - neighborhood: string
  - theme: "light" | "dark" | "system"
  - preferences: UserPreferences

Mascot (swipeable profile)
  - id: string
  - name: string
  - holiday: string
  - age: number | string (e.g. "1,754", "Ageless")
  - distance: string (e.g. "0.3 miles")
  - neighborhood: string
  - bio: string (one-liner joke)
  - personality: string[] (tags like "cold", "flashy", "nervous")
  - neighborhoodBadge: string (Nextdoor-style label)
  - localAlert: string (community complaint)
  - imageUrl: string
  - responses: MascotResponse[] (pre-written reply templates)

SwipeAction
  - id: string
  - mascotId: string
  - direction: "left" | "right" | "up"
  - timestamp: Date
  - isMatch: boolean

Match
  - id: string
  - mascotId: string
  - matchedAt: Date
  - isSuper: boolean (Egg It)
  - lastMessage: string | null
  - unreadCount: number

Conversation
  - id: string
  - matchId: string
  - messages: EggMessage[]

EggMessage
  - id: string
  - conversationId: string
  - sender: "bunny" | "mascot"
  - content: string
  - eggStyle: EggStyle
  - isOpened: boolean
  - sentAt: Date

EggStyle
  - color: string (hex)
  - pattern: "solid" | "polka" | "stripe" | "zigzag" | "gold"

NeighborhoodPost
  - id: string
  - authorMascotId: string
  - content: string
  - neighborhood: string
  - postedAt: Date
  - likes: number
  - comments: Comment[]
  - category: "complaint" | "alert" | "lost_and_found" | "drama"

Comment
  - id: string
  - postId: string
  - authorMascotId: string | "bunny"
  - content: string
  - postedAt: Date
```

### Entity Relationship Diagram

```
User (1) ---swipes---> (many) SwipeAction ---references---> (1) Mascot
User (1) ---has------> (many) Match ---references--------> (1) Mascot
Match (1) ---has-----> (1) Conversation ---has------------> (many) EggMessage
Mascot (1) ---authors-> (many) NeighborhoodPost ---has---> (many) Comment
```

### Pre-seeded Data

All mascot profiles, neighborhood posts, and mascot message responses are **pre-written static data** for the prototype. No AI generation at runtime. The humor is in the writing, so this content is hand-crafted.

---

## 5. Tech Stack Recommendation (Prototype)

### Recommendation: Vite + React + TypeScript

| Layer | Choice | Rationale |
|-------|--------|-----------|
| **Build tool** | Vite | Instant HMR, zero config, fast |
| **Framework** | React 18 | Largest ecosystem for swipe/gesture libs |
| **Language** | TypeScript | Type safety for data model, low overhead |
| **Styling** | CSS Modules + CSS Custom Properties | Scoped styles, native theming, no runtime cost |
| **Gestures** | react-spring + use-gesture | Smooth physics-based swipe animations |
| **Routing** | React Router v6 | Tab navigation, modal routes |
| **State** | Zustand | Minimal boilerplate, perfect for prototype |
| **Data** | Static JSON files | No backend needed, all content pre-seeded |
| **Animations** | Framer Motion | Egg crack, card flip, match reveal |
| **Icons** | Lucide React | Clean, lightweight icon set |
| **Deployment** | Vercel or Netlify | One-click deploy from git |

### Why Not...

- **Next.js**: Overkill. No SSR needed, no API routes needed for static data.
- **Svelte/Vue**: Fine choices, but React has better gesture/animation library ecosystem for this specific swipe-card UX.
- **Native/React Native**: Prototype is web-first. Can wrap in Capacitor later if mobile is desired.
- **Tailwind**: Would work, but CSS custom properties give us the theme toggle system natively without a build step for class generation. For a small prototype, raw CSS with a design system is faster to iterate on.

### File Structure

```
easter_bunny/
  public/
    images/
      mascots/          -- mascot illustrations
      eggs/             -- egg pattern assets
      ui/               -- UI icons and decorations
  src/
    components/
      swipe/            -- SwipeCard, SwipeDeck, SwipeOverlay
      matches/          -- EggCarton, EggSlot, MatchPopup
      messages/         -- EggThread, EggBubble, EggComposer, CrackAnimation
      neighborhood/     -- FeedPost, FeedList, CommentThread
      profile/          -- BunnyProfile, ProfileEditor
      layout/           -- TabBar, Header, Modal, ThemeToggle
      shared/           -- Button, Badge, Avatar, Card
    data/
      mascots.json      -- all mascot profiles
      posts.json        -- neighborhood feed content
      responses.json    -- mascot message templates
    hooks/
      useSwipe.ts       -- swipe gesture logic
      useMatch.ts       -- match detection
      useTheme.ts       -- theme management
    stores/
      gameStore.ts      -- swipe history, matches, conversations (Zustand)
    styles/
      design-system.css -- tokens and variables
      layout.css        -- grid and container system
      components.css    -- shared component styles
      animations.css    -- keyframe animations
    App.tsx
    main.tsx
  index.html
  package.json
  tsconfig.json
  vite.config.ts
```

---

## 6. CSS Design System / Design Tokens

See the companion file at `/css/design-system.css` for the full implementation.

### Design Philosophy

**"Pastel Easter meets late-night dating app."**

Light mode: Soft pastels, playful, springtime energy. Think Easter basket meets Tinder gold.
Dark mode: Deep plum and navy, muted pastels become jewel tones, moody "swiping at 2am" energy.

### Color Strategy

The palette has three layers:
1. **Semantic tokens** (--bg-primary, --text-primary) that swap between themes
2. **Brand tokens** (--egg-pink, --bunny-purple) that are consistent across themes
3. **Mascot tokens** (--santa-red, --frost-blue) for character-specific accents

### Typography Strategy

- **Headings**: A rounded, playful sans-serif (Nunito or Baloo 2) for personality
- **Body**: A clean sans-serif (Inter) for readability on cards and messages
- **Accent**: A hand-drawn or script font (Caveat) for egg message content only

### Spacing & Layout

- 4px base grid, 8px rhythm for most spacing
- Card border-radius: 16px (playful, rounded)
- Egg message border-radius: 50% horizontal, custom clip-path for egg shape
- Bottom tab bar: 64px height, safe area padding on mobile

### Motion Design Tokens

| Animation | Duration | Easing | Purpose |
|-----------|----------|--------|---------|
| Card swipe | 300ms | ease-out | Swipe exit |
| Card enter | 400ms | spring(1, 80, 10) | Next card appearance |
| Egg crack | 600ms | ease-in-out | Message reveal, 3 stages |
| Match reveal | 800ms | spring(1, 60, 8) | Celebration moment |
| Tab switch | 200ms | ease | Navigation |
| Theme transition | 300ms | ease | Background/color shift |

---

## Implementation Priority Order

### Phase 1: Foundation (do first)
1. Project scaffolding (Vite + React + TS)
2. CSS design system with theme toggle
3. Tab navigation shell
4. Static mascot data files

### Phase 2: Core Loop
5. Swipe deck with gesture support
6. Profile card component
7. Match detection and popup
8. Matches egg carton grid

### Phase 3: Messaging
9. Conversation thread view
10. Egg bubble component with crack animation
11. Egg composer
12. Pre-written mascot responses

### Phase 4: Flavor
13. Neighborhood feed
14. Bunny profile editor
15. Onboarding flow
16. Polish animations and transitions

---

**Foundation Date**: 2026-03-23
**Status**: Architecture complete, ready for implementation
**Next Step**: Implement CSS design system, then scaffold React app
