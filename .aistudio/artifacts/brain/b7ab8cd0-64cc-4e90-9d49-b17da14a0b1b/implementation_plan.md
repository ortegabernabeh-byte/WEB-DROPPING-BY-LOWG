# Interactive Fortnite Dropmap Overlay for Dashboard

An interactive tactical Fortnite island map overlay integrated into the player dashboard, enabling competitive players to select named POIs or place custom drop pins, configure full competitive metadata (priority tier, game mode, chest count, contested risk, and loot routes), simulate Battle Bus trajectories, and persist or export their personalized dropmap portfolio.

## User Review & Critical Decisions

> [!IMPORTANT]
> The interactive map overlay and tactical planning workflow below incorporates all preferences confirmed during clarification. Review the architecture and visual design before execution begins.

- **Confirmed Spot Selection Mode**: Hybrid selection supporting both pre-defined competitive Fortnite POIs (with baseline chest counts and coordinates) and freeform click-to-drop custom coordinates anywhere on the island canvas.
- **Confirmed Tactical Metadata**: Each saved landing spot stores a Priority Tier (`Primary`, `Backup`, `Contested`), Game Mode tag (`Solo`, `Duo`, `Trio`, `Squads`), Estimated Chest Count & Contested Risk Rating (`Low`, `Medium`, `High`, `Extreme`), and custom tactical notes / loot route summary.
- **Confirmed Interactive Map Tools**: Smooth zoom and pan viewport controls with a toggleable alphanumeric tactical grid (`A1`–`H8`), a Battle Bus route drawing tool that calculates perpendicular glider release points and optimal drop angles to saved pins, and one-click export/copy of the saved dropmap configuration to the clipboard.
- **Recommended Default — Per-User Persistence**: Saved landing spots and active bus routes persist automatically in browser storage scoped to the authenticated user's profile ID, pre-seeded with realistic competitive Fortnite Island POIs so the map is immediately actionable on arrival.

---

## 1. Overview & Core Concept

- **What It Does**: Transforms the authenticated player dashboard from a static welcome screen into an interactive competitive Fortnite dropmap workstation. Players can inspect major island POIs, drop custom tactical markers, draw Battle Bus flight paths to visualize optimal jump markers and glider pull distances, and manage a saved roster of landing spots.
- **Target Audience / Persona**: Competitive Fortnite players, IGLs (In-Game Leaders), and esports coaches using Dropping by Lowg to prepare tournament drop strategies across Solo, Duo, and Trio formats.
- **Key Value**: Gives players an immediate, hands-on tactical planning workspace inside their account dashboard where they can organize primary and backup landing spots, evaluate chest density vs. contest risk, and copy structured dropmap briefs to share with teammates on Discord or bring into a custom Lowg coaching session.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Map Exploration & Spot Selection**: Upon entering the Dashboard, the user sees the Interactive Fortnite Map Overlay alongside their Saved Drop Spots panel. Clicking any pre-defined POI marker on the island loads its tactical preset (name, coordinates, baseline chest count, and default risk level) into the Spot Inspector, while clicking any open terrain drops a custom coordinate pin (`X, Y` / grid sector).
  2. **Tactical Configuration & Saving**: In the Spot Inspector, the player customizes the spot name, selects a Priority Tier (`Primary`, `Backup`, `Contested`), assigns a Game Mode (`Solo`, `Duo`, `Trio`), adjusts the Estimated Chest Count slider/input and Contested Risk Rating, and writes custom loot route / surge notes before saving to their collection.
  3. **Battle Bus Route & Drop Angle Simulation**: Switching to the Bus Route Tool lets the user click-and-drag (or set start/end edge points) across the island to place the Battle Bus trajectory arrow. The overlay automatically computes and draws the shortest perpendicular jump vector and optimal glider deploy marker from the bus line to the currently selected or Primary landing spot.
  4. **Filtering, Management & Export**: Users can filter their saved spots by Game Mode or Priority Tier, click a saved card to focus and center the map on that spot, edit or delete existing spots, and click **Export Dropmap** to copy a formatted competitive summary to their clipboard with toast confirmation.

- **Visual Identity & Theme**:
  - *Aesthetic Direction*: High-precision esports tactical HUD aligned with the existing **Dropping by Lowg** dark cyber-marine identity.
  - *Color Palette & Mood*:
    - Dominant Canvas (`60%`): Deep obsidian navy (`#050810` / `--background`) and elevated slate-navy panels (`#0A1120` and `bg-white/[0.02]`).
    - Structural Surfaces (`30%`): Crisp hairline borders (`border-white/10`), subtle tactical coordinate grids (`stroke-sky-400/15`), and muted slate telemetry labels (`text-slate-400`).
    - Focal Accents (`10%`): Electric sky blue (`#0EA5E9` / `sky-400` / `--primary`) for primary POIs and active controls, paired with semantic priority cues always accompanied by explicit text labels (`Primary · Emerald #10B981`, `Backup · Amber #F59E0B`, `Contested · Rose #F43F5E`).
  - *Typography & Hierarchy*: Display headings in bold geometric sans (`Inter` 700/900, `tracking-tight`) matching the existing app, paired with `font-mono tabular-nums` for grid coordinates (`D4 · 48.2%, 61.5%`), chest counts, bus angles, and distance metrics to prevent layout jitter.
  - *Component Styling & Layout*: Single-elevation dark glass panels (`rounded-2xl border border-white/10 bg-white/[0.02]`) arranged in a responsive 12-column desktop workspace (8 columns for the interactive map viewport and toolbar, 4 columns for the Spot Inspector and Saved Spots roster) that stacks cleanly on mobile viewports.

- **Interactive Feedback & Motion**:
  - Smooth compositor-only pan/zoom transforms (`transform: translate3d(...) scale(...)`) settling within `150ms`.
  - Hovering a POI or saved pin highlights its sector and displays a crisp tooltip with chest count and risk level.
  - Toast notifications confirm spot saves, updates, deletions, and clipboard exports.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: High-Contrast Tactical SVG/Canvas Island Map with Authentic Topographical Contours & Named Competitive POIs**
  - *Chosen Approach*: Render a rich, multi-layered interactive SVG/Canvas Fortnite island map featuring distinct biome regions, coastal contours, river networks, elevation rings, named competitive POI nodes, and a toggleable `A1`–`H8` tactical coordinate grid.
  - *Why*: Scales with razor-sharp clarity at any zoom level (`1x` to `3x`), never suffers from pixelation or external image host failures, and allows dynamic vector overlays (bus trajectory line, perpendicular jump vectors, glider release rings, and custom pins) to bind directly to coordinate space.
  - *Alternatives Considered*: Static low-resolution raster screenshots, which blur when zoomed and cannot dynamically highlight individual POI hitboxes or compute exact vector geometry.

- **Decision 2: Real-Time Geometric Drop Angle Calculation on Battle Bus Routes**
  - *Chosen Approach*: When a Battle Bus line segment is active, project each saved or selected landing spot onto the bus vector to display the exact optimal jump point on the bus path, the glider open waypoint, and the travel distance metric.
  - *Why*: Directly reflects the core value proposition of **Dropping by Lowg** (mathematical dropmap optimization), turning the map into a functional tactical calculator rather than a static pinboard.
  - *Alternatives Considered*: Decorative line drawing without geometric projection, which offers less competitive utility.

- **Decision 3: User-Scoped Local Persistence with Multi-Language Support**
  - *Chosen Approach*: Store saved landing spots and bus route state in `localStorage` keyed by `dh_dropspots_${user.id}`, while integrating UI labels with `LanguageContext` (supporting Spanish, English, and all active site languages).
  - *Why*: Matches the existing `AuthContext` architecture seamlessly, persists across refreshes and sessions without requiring external database setup, and maintains full bilingual/multilingual consistency.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Diagram**:

```
┌───────────────────────────────────────────────────────────────────────────┐
│                              DashboardPage                                │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │               Header & Quick Summary KPI Strip                      │  │
│  │  (User Profile · Saved Spots Count · Primary POI · Quick Book CTA)  │  │
│  └──────────────────────────────────┬──────────────────────────────────┘  │
│                                     │                                     │
│  ┌──────────────────────────────────▼──────────────────────────────────┐  │
│  │                   FortniteMapOverlay Workspace                      │  │
│  │                                                                     │  │
│  │  ┌───────────────────────────────────────┐  ┌────────────────────┐  │  │
│  │  │         Interactive Map Canvas        │  │   Spot Inspector   │  │  │
│  │  │  ┌─────────────────────────────────┐  │  │   & Editor Form    │  │  │
│  │  │  │ Top HUD Toolbar                 │  │  │  • Name & Sector   │  │  │
│  │  │  │ • Mode: Select POI / Custom Pin │  │  │  • Priority Tier   │  │  │
│  │  │  │ • Tool: Bus Route Drawer        │  │  │  • Game Mode Tag   │  │  │
│  │  │  │ • Toggle: Tactical Grid (A1-H8) │  │  │  • Chests & Risk   │  │  │
│  │  │  │ • Zoom (+ / - / Reset 100%)     │  │  │  • Loot Route Note │  │  │
│  │  │  └────────────────┬────────────────┘  │  └─────────┬──────────┘  │  │
│  │  │                   │                   │            │             │  │
│  │  │  ┌────────────────▼────────────────┐  │  ┌─────────▼──────────┐  │  │
│  │  │  │ Vector Island & Tactical Layers │  │  │ Saved Spots Roster │  │  │
│  │  │  │ • Biome & Topography Layer      │  │  │ • Mode/Tier Filter │  │  │
│  │  │  │ • Alphanumeric Grid Layer       │◄─┼──┤ • Spot Cards List  │  │  │
│  │  │  │ • Competitive POI Nodes         │  │  │ • Focus / Delete   │  │  │
│  │  │  │ • Bus Flight & Jump Vector      │  │  │ • Export Clipboard │  │  │
│  │  │  │ • Saved User Drop Pins          │  │  └────────────────────┘  │  │
│  │  │  └─────────────────────────────────┘  │                          │  │
│  │  └───────────────────────────────────────┘                          │  │
│  └──────────────────────────────────┬──────────────────────────────────┘  │
└─────────────────────────────────────┼─────────────────────────────────────┘
                                      │
                     ┌────────────────▼────────────────┐
                     │   Local Persistence & Context   │
                     │ • localStorage (dh_dropspots_*) │
                     │ • AuthContext (User Scope)      │
                     │ • LanguageContext (i18n Labels) │
                     │ • Toast Feedback System         │
                     └─────────────────────────────────┘
```

- **Data Model & State**:
  - **Pre-defined Competitive POIs (`COMPETITIVE_POIS`)**: Static catalog of 14 iconic competitive island locations with `id`, `name`, `x` (0–100%), `y` (0–100%), `sector` (e.g., `D4`), `baseChests` (numeric), `defaultRisk` (`Low` | `Medium` | `High` | `Extreme`), and `biome`.
  - **Saved Drop Spot (`SavedDropSpot`)**:
    - `id`: Unique string identifier
    - `name`: Spot or POI title
    - `isCustom`: Boolean indicating custom coordinate pin vs. named POI
    - `poiId`: Optional reference to base POI
    - `x`, `y`: Normalized island coordinates (`0`–`100`)
    - `sector`: Computed grid coordinate (`A1`–`H8`)
    - `priority`: `'Primary' | 'Backup' | 'Contested'`
    - `gameMode`: `'Solo' | 'Duo' | 'Trio' | 'Squads'`
    - `chests`: Estimated chest count (`1`–`45`)
    - `risk`: `'Low' | 'Medium' | 'High' | 'Extreme'`
    - `notes`: Tactical loot route, surge positions, and rotation notes
    - `updatedAt`: ISO timestamp
  - **Battle Bus Trajectory (`BusRouteState`)**:
    - `enabled`: Boolean toggle
    - `start`: `{ x, y }` entry point on island perimeter
    - `end`: `{ x, y }` exit point on island perimeter
    - Computed perpendicular projection `{ jumpX, jumpY, gliderX, gliderY, distanceMeters, angleDeg }` for the active landing spot.

- **Interactive Component & State Mapping**:
  - **Map Canvas Click / Drag Handler**:
    - In *Select / Pin Mode*: Clicking a named POI node selects that POI and populates the Inspector form; clicking open terrain places a temporary draft pin at `(x, y)`, computes its `A1`–`H8` sector, and opens it in the Inspector form for immediate saving.
    - In *Bus Route Mode*: Clicking two points (or choosing preset compass trajectories / dragging endpoints) updates `busRoute.start` and `busRoute.end` and live-renders the optimal jump line to the active spot.
    - In *Pan / Zoom*: Zoom buttons (`+`, `-`, `Reset`), mouse wheel (with modifier or inside canvas controls), and drag-to-pan when zoomed (`scale > 1`) update `viewport { scale, offsetX, offsetY }` within clamped bounds.
  - **Spot Inspector Form Handler**: Validates required fields (spot name, chest range), saves new or edited spots into `savedSpots` state + `localStorage`, and fires a confirmation toast via `useToast`.
  - **Roster Filter & Export Handler**: Filters displayed spots by selected `gameMode` and `priority` tabs; clicking **Export Dropmap** serializes the filtered or full spot list (including grid sectors, chest counts, risk levels, bus jump coordinates, and tactical notes) to `navigator.clipboard.writeText` and triggers a success toast.
