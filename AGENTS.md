# Aether - Apple Glass Media Tracker
## Technical Blueprint & Agent Instructions

### 🎨 Glass Design Tokens (iOS 26 Liquid Glass)

```css
/* Core Variables - Set in globals.css */
:root {
  --ambient-color: #3b82f6; /* Dynamic per-item */
  --glass-blur-base: 24px;
  --glass-blur-deep: 48px;
  --glass-saturation: 140%;
}

/* Color Palette */
--glass-surface: rgba(20, 20, 20, 0.65);
--glass-elevated: rgba(30, 30, 30, 0.85);
--glass-highlight: rgba(255, 255, 255, 0.15);
--glass-border: rgba(255, 255, 255, 0.08);
--glass-shadow: rgba(0, 0, 0, 0.4);

/* Specular Borders */
border-top: 1px solid rgba(255,255,255,0.15);
border-bottom: 1px solid rgba(0,0,0,0.2);

/* Animation Physics */
spring-damping: 24;
spring-stiffness: 300;
transition-duration: 300ms;
```

### 🗄️ Schema Conventions

#### Core Tables
- `users`: UUID primary key, email unique
- `media_items`: Polymorphic core with JSONB metadata
- `persons`: Unified creator graph (actors, directors, authors, chefs, local creators)
- `credits`: Junction table linking persons ↔ media_items
- `custom_categories`: Phase 6 custom field schemas

#### Naming Conventions
- All tables: snake_case plural (e.g., `media_items`, `persons`)
- All columns: snake_case
- Timestamps: `created_at`, `updated_at`
- Foreign keys: `{table}_id` (e.g., `user_id`, `person_id`)
- JSONB columns: `meta` or `metadata`

#### RLS Policies
- All user data tables require `user_id` matching auth.uid()
- System cache tables (if any) are read-public, write-service-only

### 📐 NormalizedMedia Interface

```typescript
interface NormalizedMedia {
  // Core Identity
  id: string; // UUID
  title: string;
  mediaType: 'movie' | 'series' | 'book' | 'manga' | 'recipe' | 'custom';
  
  // External Data (Cached)
  externalId?: string;
  externalSource?: 'tmdb' | 'openlibrary' | 'mangadex' | 'spoonacular' | 'manual';
  posterUrl?: string;
  backdropUrl?: string;
  dominantColor?: string; // Hex for ambient tint
  
  // User State
  status: 'backlog' | 'in_progress' | 'completed' | 'dropped' | 'paused';
  progressCurrent: number; // Pages, episodes, chapters
  progressTotal?: number;
  rating?: number; // 0-100 scale
  notes?: string;
  
  // Polymorphic Metadata
  meta: Record<string, any>;
  
  // Relations
  credits?: Credit[];
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

interface Credit {
  id: string;
  personId: string;
  role: 'actor' | 'director' | 'author' | 'writer' | 'mangaka' | 'artist' | 'chef' | 'creator';
  characterName?: string;
  orderIndex: number;
}

interface Person {
  id: string;
  name: string;
  bio?: string;
  portraitUrl?: string;
  source: 'tmdb' | 'openlibrary' | 'mangadex' | 'local';
  externalId?: string;
  meta: Record<string, any>;
}
```

### 🏗️ Architecture Principles

1. **Separation of Concerns**: System Data (cached API) vs User Data (status, notes)
2. **Optimistic UI**: All user actions update immediately, rollback on error
3. **Offline-First**: Queue mutations when offline, sync when online
4. **120fps Target**: Virtualize long lists, use `will-change`, minimize re-renders
5. **WCAG AA**: Dynamic legibility hooks for text over complex backgrounds
6. **Polymorphic Design**: JSONB for type-specific data, rigid schema for shared state

### 📱 Screen Patterns

#### Pattern A: Item Detail Screen
- Full-bleed hero artwork with ambient tint
- Floating glass controls (back, share, more)
- Centered action cluster (info, primary action, favorite)
- "Latest/Next" floating card
- Related content rails (cast, similar, etc.)
- Persistent "Now Tracking" mini-bar
- Floating glass tab bar

#### Pattern B: Creator/Artist Page
- Full-bleed portrait with ambient tint
- Large bold name header
- Two-column metadata grid
- Category chips
- About biography section
- Works grid (filmography/bibliography)

### 🚀 Phase Roadmap Reference

See `ROADMAP.md` for detailed phase breakdown.

---

**Last Updated**: 2025-01-01
**Version**: 1.0.0
**Status**: Phase 1 Initialization
