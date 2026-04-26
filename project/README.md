# DataNexus Design System

**DataNexus** (repo: `geraldikennae/DateForge`) is a Kaggle-style data platform for discovering, sharing, and collaborating on datasets, notebooks, ML models, and competitions. It is a full-stack web application built with React, TypeScript, Tailwind CSS v4, shadcn/ui (Radix UI primitives), Framer Motion, TanStack Query, and a Node/Express + PostgreSQL/Neon backend.

## Sources
- **Codebase:** `github.com/geraldikennae/DateForge` (private). No Figma file was provided.
- **Hero image:** `attached_assets/generated_images/abstract_digital_data_visualization.png` — abstract blue/cyan digital data visualization used as the home page hero background.

---

## Products / Surfaces

| Surface | Description |
|---|---|
| **Web App (DataNexus)** | Single-page React app at the root. Includes Home, Search, Dataset Detail, Competitions, Models, Notebooks, Discussions, Crawler, API Docs, Login. |

---

## Content Fundamentals

### Tone
- **Professional, clear, and data-forward.** Language is direct and functional — no fluff.
- **"We" is not used; "you" is implicit.** UI text is action-oriented ("Discover the World's Data", "Grow your data science skills by competing").
- Copywriting is in **sentence case** for descriptions and **Title Case** for section headers and nav items.
- Numbers are prominently displayed (50,000+ datasets, team counts, prize sizes, download counts).
- **No emoji are used anywhere** in the product.

### Examples
- Hero headline: *"Discover the World's Data"*
- Subheadline: *"The comprehensive platform for finding, sharing, and collaborating on datasets from global sources."*
- CTA copy: *"View All"*, *"Join"*, *"Download"*, *"Sign In"*, *"New Notebook"*, *"Host a Competition"*
- Toast messages: *"Welcome back! You have successfully signed in."*
- Empty states are action-prompting: *"Explore, analyze, and share code with the community."*

---

## Visual Foundations

### Colors
- **Primary:** `#1565C0` — HSL 212 79% 42% — Bold blue. Used for CTAs, links, focus rings, left-border accents.
- **Secondary:** `#2E7D32` — HSL 123 46% 34% — Forest green. Used for secondary actions, verified badges.
- **Accent:** `#FF8F00` — HSL 34 100% 50% — Amber/orange. Used for notification dots, competition prize highlights, active nav highlight.
- **Background:** `#FAFAFA` — near-white. Page background.
- **Card:** `#FFFFFF` — pure white card surfaces.
- **Foreground:** `#212121` — near-black for primary text.
- **Muted:** HSL 210 40% 96.1% — light blue-gray for secondary sections, empty containers.
- **Muted Foreground:** HSL 215.4 16.3% 46.9% — medium gray for supporting text.
- **Border:** HSL 214.3 31.8% 91.4% — subtle blue-gray borders.
- **Destructive:** HSL 0 84.2% 60.2% — red for errors.

Dark mode is fully supported: background shifts to `#212121`, cards to `#333`, borders go dark.

### Typography
- **Sans:** `Inter` (primary), `Roboto` (fallback), system sans-serif.
- **Mono:** `JetBrains Mono` — used for file sizes, format badges, API code snippets, column type labels.
- Scale: `text-xs` (12px) to `text-6xl` (60px). Hero headline is `text-4xl md:text-6xl font-bold tracking-tight`.
- H1 pages: `text-3xl font-bold`. Section titles: `text-2xl font-bold`. Card titles: `text-lg font-semibold`.

### Spacing & Layout
- Container: `mx-auto px-4`, max constrained by Tailwind defaults.
- Sections alternate `bg-white` and `bg-slate-50` / `bg-muted/30` for visual rhythm.
- Grid layouts: 1→2→3 columns responsive (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`).
- Card gap: `gap-6`.

### Backgrounds
- **Hero sections:** Full-bleed dark image with `bg-gradient-to-b from-slate-900/60 to-slate-900/90` overlay. Text is white on dark.
- **Section backgrounds:** Alternating `bg-white` and `bg-slate-50` / `bg-muted/30`.
- **No gradients** used for non-hero backgrounds.
- **No patterns or textures** — clean, flat backgrounds only.
- Competition "image" placeholders use CSS gradients (purple→indigo, gold→orange, green→blue, lavender→pink).

### Animation
- Powered by **Framer Motion**.
- Entry animations: `opacity: 0 → 1`, `y: 20 → 0`, `duration: 0.5s`, staggered with `delay: index * 0.1`.
- Card hover: `y: -4px` spring lift (`stiffness: 300`).
- No bounces, no aggressive easing — smooth, professional.
- Button loading states use a `Loader2` spinner with `animate-spin`.

### Cards
- White background, `border`, `rounded-lg`, `hover:shadow-lg transition-shadow`.
- Dataset cards specifically have `border-l-4 border-l-transparent hover:border-l-primary` — a blue left-border accent appears on hover.
- Card footer uses `bg-muted/30 border-t` — a subtle tinted footer strip.

### Buttons
- **Primary:** `bg-primary text-white hover:bg-primary/90` — solid blue.
- **Outline:** `border bg-transparent hover:bg-muted` — ghost with border.
- **Ghost:** no border, `hover:bg-muted`.
- Rounded: `rounded-md` (default), `rounded-full` for search pill inputs/buttons.
- Icon+label pattern: `gap-2` between icon and text.

### Hover / Press States
- Buttons: opacity via `/90` modifier. No shrink/scale.
- Cards: `y: -4` spring lift + `shadow-lg`.
- Links: `hover:text-primary` with `hover:underline`.
- Nav items: `hover:bg-muted` background fill, `transition-colors`.

### Borders & Radius
- Base radius: `0.5rem` (`rounded-md`).
- `rounded-lg` for cards and dialogs.
- `rounded-full` for avatar circles, pills, search bar CTAs.
- `rounded-xl` not used prominently.
- Borders are thin `1px` using the `--border` color — very subtle.

### Shadows
- Default cards: no shadow.
- Hover cards: `shadow-lg`.
- Primary CTA button: `shadow-lg shadow-primary/20` — colored shadow on the download button.
- No inner shadows, no heavy elevation.

### Transparency & Blur
- Navbar uses `bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60`.
- Hero search input uses `bg-white/10 border-white/20 backdrop-blur-sm`.
- Subtle `bg-muted/30` and `bg-blue-50` tinted containers.

### Iconography
See the ICONOGRAPHY section below.

### Corner Radii Summary
- `rounded-full`: Avatars, notification dots, search pill.
- `rounded-lg`: Cards, login form, icon containers in stats.
- `rounded-md`: Buttons, badges, inputs (default).
- `rounded-sm`: Smaller internal elements.

---

## ICONOGRAPHY

- **Icon system:** [Lucide React](https://lucide.dev) — stroke-based, 1.5px weight, consistent 24px grid. Available via CDN: `https://unpkg.com/lucide-react` or the Lucide web CDN.
- **No SVG sprites or icon fonts** in the codebase.
- **No PNG icons** — all icons are inline Lucide components.
- **No emoji** used as icons or decoration.

### Icons in Use
| Icon | Usage |
|---|---|
| `Database` | Brand logo mark, Datasets nav, login logo |
| `Search` | Search bar prefix |
| `Trophy` | Competitions nav |
| `Box` | Models nav |
| `Code` | Notebooks nav |
| `MessageSquare` | Discussions nav |
| `Globe` | Crawler nav, datasets count stat |
| `Bell` | Notifications (with amber dot) |
| `User` | Profile |
| `Download` | Dataset download action |
| `Eye` | View count |
| `Clock` | Last updated |
| `Star` | Rating |
| `Share2` | Share |
| `Heart` | Notebook vote |
| `ArrowRight` | View All CTA |
| `Shield` | Verified / License |
| `TrendingUp` | Updates stat |
| `Loader2` | Loading spinner (animated) |
| `Github` | GitHub login |
| `DollarSign` | Prize amount |
| `Users` | Team count |

### Assets
- `assets/hero-bg.png` — abstract blue/cyan digital data visualization (hero background)

---

## File Index

```
README.md                    — This file
SKILL.md                     — Agent skill definition
colors_and_type.css          — CSS design tokens (colors, type, spacing)
assets/
  hero-bg.png                — Hero background image
preview/
  colors-primary.html        — Primary / secondary / accent color swatches
  colors-semantic.html       — Semantic color tokens (bg, fg, muted, border)
  colors-dark.html           — Dark mode palette
  type-scale.html            — Typography scale specimen
  type-mono.html             — Monospace type specimen
  spacing-radius.html        — Border radius tokens
  spacing-shadow.html        — Shadow/elevation system
  component-buttons.html     — Button variants
  component-badges.html      — Badge variants
  component-cards.html       — Dataset card component
  component-inputs.html      — Input / form elements
  component-nav.html         — Navbar component
  component-tabs.html        — Tab component
  brand-logo.html            — Logo / brand mark
  brand-hero.html            — Hero section pattern
ui_kits/
  datanexus/
    README.md                — UI kit guide
    index.html               — Interactive app prototype
    Navbar.jsx               — Navbar component
    DatasetCard.jsx          — Dataset card component
    HomePage.jsx             — Home page
    SearchPage.jsx           — Search / browse page
    DatasetDetailPage.jsx    — Dataset detail page
    CompetitionsPage.jsx     — Competitions listing
    NotebooksPage.jsx        — Notebooks listing
    LoginPage.jsx            — Login page
```
