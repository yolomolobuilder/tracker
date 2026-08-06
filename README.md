# Glass Tracker

**iOS 26 Liquid Glass Media Tracking Application**

A unified, distraction-free personal media tracker with Apple Glass (Liquid Glass) design language. Track movies, TV series, books, manga, recipes, and custom lists in one beautiful interface.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm
- Supabase account (for database)
- TMDB API key (for movie data)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/glass-tracker.git
cd glass-tracker

# Install dependencies
pnpm install

# Copy environment variables template
cp .env.example .env.local

# Edit .env.local with your credentials
# - SUPABASE_URL
# - SUPABASE_ANON_KEY
# - DATABASE_URL
# - TMDB_API_KEY
```

### Development

```bash
# Start development server
pnpm dev

# Open http://localhost:3000
```

### Build & Production

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

## 📁 Project Structure

```
glass-tracker/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout with Glass Tab Bar
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global CSS with Glass tokens
│   │   ├── design-system/      # Design system showcase
│   │   ├── item-demo/          # Pattern A: Item Detail demo
│   │   └── creator-demo/       # Pattern B: Creator Page demo
│   ├── components/
│   │   ├── ui/                 # Glass primitives
│   │   │   ├── glass.tsx       # GlassSurface, GlassButton, etc.
│   │   │   └── ambient-background.tsx
│   │   └── layout/             # Layout components
│   │       └── tab-bar.tsx     # Glass Tab Bar + Now Tracking
│   └── lib/
│       ├── utils.ts            # Utility functions
│       ├── db.ts               # Database connection
│       └── palette.ts          # Color extraction
├── drizzle.config.ts           # Drizzle ORM config
├── tailwind.config.ts          # Tailwind with Glass theme
├── tsconfig.json               # TypeScript config
└── package.json
```

## 🎨 Design System

### Glass Primitives
- `GlassSurface` - Base glass panel with variants (base/elevated/inset/floating)
- `GlassButton` - Tactile buttons with spring physics
- `GlassCard` - Media cards with image support
- `GlassChip` - Status/category chips
- `GlassSheet` - Bottom sheet modals

### Screen Patterns
- **Pattern A**: Item Detail Screen (Movies, Books, etc.)
- **Pattern B**: Creator Page (Actors, Directors, Authors)

### Features
- 🌗 Light & Dark themes
- 🎨 Dynamic ambient color extraction from artwork
- ♿ WCAG AA contrast compliance
- 🎭 Reduced motion support
- ⚡ 120fps optimized virtualization

## 📦 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v3
- **Animation**: Framer Motion
- **Database**: PostgreSQL via Drizzle ORM
- **Backend**: Supabase
- **State**: Zustand
- **Color**: node-vibrant

## 🛠️ Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm db:generate` | Generate Drizzle migrations |
| `pnpm db:migrate` | Run database migrations |
| `pnpm db:push` | Push schema to database |
| `pnpm db:test` | Test database connection |

## 📄 License

MIT

---

**Phase 1 Status**: 🟢 Foundation Complete
- ✅ Glass Design System
- ✅ Pattern A & B Screens
- ✅ Ambient Background System
- ⏳ Authentication (Coming Soon)
- ⏳ TMDB Integration (Coming Soon)
