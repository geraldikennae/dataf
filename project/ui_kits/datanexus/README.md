# DataNexus UI Kit

Interactive click-through prototype for the DataNexus web application.

## Pages Covered
- **Home** — Hero, stats bar, trending datasets grid
- **Search / Browse** — Filter sidebar, dataset results
- **Dataset Detail** — Header, tabs (Preview, Columns, Metadata), sidebar info panel
- **Competitions** — Listing with prize/team/deadline metadata
- **Notebooks** — Listing with language badges and vote counts
- **Login** — Auth card with email/password and GitHub OAuth

## Usage
Open `index.html` in a browser. Use the top navbar to navigate between pages. All interactions are simulated (no real API calls).

## Components
| File | Exports |
|---|---|
| `Navbar.jsx` | `Navbar` |
| `DatasetCard.jsx` | `DatasetCard` |
| `HomePage.jsx` | `HomePage` |
| `SearchPage.jsx` | `SearchPage` |
| `DatasetDetailPage.jsx` | `DatasetDetailPage` |
| `CompetitionsPage.jsx` | `CompetitionsPage` |
| `NotebooksPage.jsx` | `NotebooksPage` |
| `LoginPage.jsx` | `LoginPage` |

## Design Notes
- Fonts: Inter (sans), JetBrains Mono (mono) via Google Fonts
- Icons: Lucide (CDN)
- Colors: see `../../colors_and_type.css`
- Animation: CSS transitions only (no Framer Motion dependency in kit)
