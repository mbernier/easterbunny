# EggDrop -- Project Instructions

## Overview
A Tinder/Nextdoor mashup parody where the Easter Bunny is a passive-aggressive jerk who swipes on holiday mascots. Prototype-scope, fun project.

## Architecture
- See `docs/architecture.md` for full technical architecture, UX flows, data model, and implementation plan.
- CSS design system at `css/design-system.css` -- all components use CSS custom properties for theming.
- Theme toggle (light/dark/system) is required on all screens.

## Tech Stack (Prototype)
- Vite + React 18 + TypeScript
- CSS Modules + CSS Custom Properties (no Tailwind)
- react-spring + use-gesture for swipe mechanics
- Zustand for state management
- Framer Motion for animations
- Static JSON data files (no backend)

## Key Conventions
- Mobile-first responsive design, max-width 640px app shell
- 4px spacing grid, 8px rhythm
- BEM-ish class naming in CSS, component-scoped via CSS Modules
- Fonts: Nunito (display), Inter (body), Caveat (egg messages)
- All mascot content is hand-written static data, not AI-generated at runtime

## File Structure
```
css/design-system.css     -- design tokens and base component styles
js/theme-manager.js       -- vanilla JS theme manager (for reference/non-React use)
src/data/mascots.json     -- mascot profile seed data
src/data/posts.json       -- neighborhood feed seed data
docs/architecture.md      -- full architecture and UX spec
```

## Testing
- All tests run without --watch flag
- Mocks must have validation tests to verify they match real systems
- Test what we own directly, do not mock internal systems
