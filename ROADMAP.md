# Aether - 6-Phase Implementation Roadmap

## Overview
A unified, distraction-free personal media tracker with Apple Glass (iOS 26 Liquid Glass) UI.

---

## Phase 1: Movies (Foundation)
**Status**: 🟡 In Progress

### Main Goal
Establish the core Apple Glass UI, authentication, TMDB integration, and Pattern A/B screen architectures.

### Acceptance Criteria
- [ ] Sign in via magic link + Google + Apple; RLS enforced
- [ ] Search TMDB for movies; results render in a virtualized glass grid at 120fps
- [ ] Open a movie → Pattern A screen: ambient-tinted hero, action cluster, cast/crew + similar rails
- [ ] Set status (Backlog / In Progress / Completed), rate (stars, half-steps), add notes — optimistic UI with rollback + offline queue
- [ ] Open any actor/director → Pattern B screen with works grid
- [ ] "Now Tracking" mini-bar shows the current In Progress movie with quick actions
- [ ] Light + dark glass themes; WCAG AA contrast; reduced-motion fallbacks

### Technical Tasks
1. Initialize Next.js 15 project with TypeScript, Tailwind CSS v4
2. Setup Supabase project with RLS policies
3. Implement Drizzle ORM schema (users, media_items, persons, credits)
4. Build Glass Primitives (`GlassSurface`, `GlassButton`, `GlassCard`)
5. Implement `useGlassLegibility` hook for WCAG contrast
6. Integrate TMDB API (movies, people, search)
7. Build Pattern A: Item Detail Screen component
8. Build Pattern B: Creator Page component
9. Implement color extraction (`node-vibrant`) for ambient tinting
10. Build virtualized movie grid with `@tanstack/react-virtual`
11. Implement Zustand store for user state + offline queue
12. Build "Now Tracking" mini-bar component
13. Add light/dark theme toggle with glass variants
14. Implement reduced-motion media query fallbacks

### External APIs
- TMDB (The Movie Database) - Movies, People, Search, Images

### UI Components to Build
- `GlassSurface`, `GlassButton`, `GlassCard` (Primitives)
- `PatternA_ItemDetail` (Movie detail screen)
- `PatternB_CreatorPage` (Actor/Director page)
- `MovieGrid` (Virtualized list)
- `SearchOverlay` (Full-screen glass blur)
- `NowTrackingBar` (Persistent mini-player)
- `RatingInput` (Star rating with half-steps)
- `StatusSelector` (Backlog/InProgress/Completed pills)
- `FloatingTabBar` (Home, Discover, Library, Search)

---

## Phase 2: TV Series (Bulgarian Localization)
**Status**: ⚪ Not Started

### Main Goal
Handle complex season/episode hierarchy with robust Bulgarian TV series support.

### Technical Tasks
1. Extend schema for seasons/episodes (or use JSONB metadata)
2. Configure TMDB API with `language=bg-BG` and `region=BG`
3. Implement fallback for missing Bulgarian metadata (manual override)
4. Support custom episode naming conventions (BNT, bTV, Nova)
5. Build "Next Episode" countdown logic
6. Implement Pattern A variant for TV Series
7. Build Season Selector (horizontal scroll)
8. Build Episode List (virtualized)
9. Extend Pattern B for TV Directors/Actors

### External APIs
- TMDB (TV Shows, Seasons, Episodes, People)
- Optional: Local network scrapers (BNT, bTV) if API fails

### UI Components
- `SeasonSelector` (Glass capsule horizontal scroll)
- `EpisodeList` (Virtualized with progress indicators)
- `ProgressRing` (Episode completion)
- `NextEpisodeCard` (Countdown timer)

---

## Phase 3: Books
**Status**: ⚪ Not Started

### Main Goal
Track reading sessions, formats, and author bibliographies.

### Technical Tasks
1. Integrate Open Library / Google Books API
2. Map authors to `persons` table (source: 'openlibrary')
3. Add book formats to metadata (Audiobook, Ebook, Physical)
4. Implement reading session logger with timestamps
5. Build page progress tracker
6. Extend Pattern A for books
7. Extend Pattern B for authors

### External APIs
- Open Library API
- Google Books API

### UI Components
- `ReadingSessionModal`
- `FormatBadge`
- `PageSlider`
- `AuthorLink` (Opens Pattern B)

---

## Phase 4: Manga & Comics
**Status**: ⚪ Not Started

### Main Goal
Support RTL layouts, chapter/volume tracking, and artist profiles.

### Technical Tasks
1. Integrate MangaDex API
2. Map mangaka/artists to `persons` table
3. Implement RTL toggle for comic viewing mode
4. Differentiate chapter vs volume progress
5. Extend Pattern A for manga/comics
6. Extend Pattern B for mangaka/artists

### External APIs
- MangaDex API
- ComicVine API

### UI Components
- `RTLViewerContainer`
- `VolumeTracker`
- `ArtistCreditChip`
- `ChapterList` (RTL support)

---

## Phase 5: Recipes
**Status**: ⚪ Not Started

### Main Goal
Interactive cooking mode with chef profiles and ingredient tracking.

### Technical Tasks
1. Integrate Spoonacular / Edamam API
2. Map chefs/authors to `persons` table
3. Build "Cooking Mode" (fullscreen, high contrast, prevent sleep)
4. Implement ingredient checklist with sub-tasks
5. Build step-by-step navigation
6. Add prep/cook timers
7. Extend Pattern A for recipes
8. Extend Pattern B for chefs

### External APIs
- Spoonacular API
- Edamam API

### UI Components
- `CookingModeOverlay`
- `IngredientChecklist`
- `StepByStepCard`
- `TimerOverlay`
- `ChefProfileCard` (Pattern B variant)

---

## Phase 6: Custom "Other" Lists (Sofa Killer Feature)
**Status**: ⚪ Not Started

### Main Goal
Allow users to create custom categories with user-defined fields and local creators.

### Technical Tasks
1. Build "Category Builder" UI (define custom fields)
2. Save field schemas to `custom_categories.field_schema` (JSONB)
3. Build dynamic form generator based on schema
4. Implement dynamic list columns
5. Allow local creator authoring (`persons.source = 'local'`)
6. Build CRUD for custom items
7. Extend Pattern A/B for arbitrary custom types

### UI Components
- `SchemaBuilderWizard`
- `DynamicFormGenerator`
- `LocalCreatorEditor`
- `CustomFieldInput` (Text, Number, Date, Select, Boolean)
- `DynamicGrid` (Configurable columns)

---

## Cross-Phase Requirements

### Performance
- Maintain 120fps on all list views
- Use `will-change: transform` on animated elements
- Virtualize all lists > 20 items
- Lazy load images with blur-up placeholders

### Accessibility
- WCAG AA contrast ratios on all text
- Reduced motion support via `prefers-reduced-motion`
- Keyboard navigation support
- Screen reader labels on all interactive elements

### Offline Support
- Queue mutations when offline
- Sync on reconnection
- Optimistic UI updates with rollback

### Theming
- Light and dark glass themes
- Dynamic ambient color per item
- Respect system theme preference

---

**Last Updated**: 2025-01-01
**Current Phase**: 1 (Movies)
