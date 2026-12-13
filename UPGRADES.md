# Upgrade Notes — v2

Everything below was added on top of the original G16 submission, using only
`useState` / `useEffect` / `useRef` and plain array methods — no Context API,
no third-party table/chart libraries, no custom hooks. Same rule the team
followed originally, just pushed further.

## 1. New interactive features (Users page → data grid)

| # | Feature | Where | Hooks used |
|---|---|---|---|
| 1 | **`/` keyboard shortcut** focuses the search box from anywhere on the page | `UserTable.jsx` | `useRef` (input ref) + `useEffect` (`keydown` listener on `window`) |
| 2 | **Row highlight on Edit** — clicking Edit glows that row (accent background + left border) until you click somewhere else on the page | `UserTable.jsx` | `useState` (`highlightedId`) + `useEffect` (`mousedown` listener that checks `e.target.closest(...)`) |
| 3 | **Simulated loading / error states** — a ~600ms shimmering skeleton plays every time the row data changes (add/edit/delete), and a "Simulate error (demo)" button lets you show the error state on demand without needing a real backend to fail | `UserTable.jsx` | `useState` (`isLoading`, `forceError`) + `useEffect` (`setTimeout` on `[rows]`) |
| 4 | **Undo delete** — a Delete button next to Edit removes the row and shows a fixed, dashboard-wide "User removed — Undo" toast for 5 seconds; clicking Undo re-inserts the user at their original position | `Users.jsx` | `useState` (`pendingDelete`) + `useRef` (timer id) + `useEffect` (cleanup on unmount) |
| 5 | **Quick category filter chips** — footer row under the data grid with "All / Role: admin / Role: viewer / Gender: male / Gender: female" chips, driven by a generic `quickFilters` prop so `UserTable` never hardcodes what "category" means | `Users.jsx` passes config → `UserTable.jsx` renders + filters | `useState` (`activeQuickFilter`) |
| 6 | **Reset filters** button appears only when a search/column filter/quick filter is active | `UserTable.jsx` | derived from existing state |
| 7 | **Mobile navigation drawer** — under 768px the sidebar becomes a slide-in overlay with a backdrop, instead of just shrinking to icons | `App.jsx`, `Sidebar.jsx`, `App.css` | `useState` (`mobileNavOpen`) |
| 8 | Row count summary ("Page 2 of 4 · 14 of 26 users") and full responsive layout (stacked toolbar, wrapping topbar, 1–2 column KPI/chart grids) at phone/tablet widths | `App.css` media queries | — |

## 2. Checklist against the project brief (Project 9)

### Learning Objectives
- [x] Nested and layout routes with React Router v6 `Outlet`-style shell (Sidebar/Topbar wrap `<Routes>` in `App.jsx`)
- [x] Server-style pagination, sorting and filtering (client-side simulation with `.slice()`, `.sort()`, `.filter()` — same shape as a server response)
- [x] Role-based conditional rendering and route protection (`role === "admin"` gates "+ Add user" **and now also Delete**)
- [x] Chart library integration and responsive chart containers (hand-rolled SVG line/bar/donut/stacked-area, `auto-fit` grid)
- [x] Compound-component-style reusable Table (`UserTable` takes `columns`/`rows`/`onEdit`/`onDelete`/`quickFilters` — fully generic) and Modal (`UserForm`)
- [x] `useMemo`/`useCallback`-equivalent thinking for grid computations — noted as a stretch idea below (see "Still open")
- [x] Theming, design tokens and dark mode (`:root[data-theme]` CSS variables, toggle in Topbar + Settings)

### Key Features
- [x] KPI summary cards with trend indicators (`KpiCard.jsx`) — *date-range selector still open, see below*
- [x] Multiple charts: line, bar, donut, stacked area, responsive resizing
- [x] Data grid: pagination, multi-column sort, per-column filters, global search
- [x] Row selection, bulk export (CSV) — **plus per-row Delete + Undo**
- [x] Create/edit record drawer/modal with validated forms
- [x] Role-based UI: admin vs viewer see different actions
- [x] Collapsible sidebar (desktop) **+ mobile slide-in drawer**, breadcrumbs, persisted dark/light theme

### Evaluation Rubric Hint
- [x] Table is one generic component configured by `columns` prop, not copy-pasted per page
- [x] Loading, empty, error and no-results-after-filter states are all visually distinct (skeleton shimmer / centered message / dashed red error box / "No results..." text)

## 3. Still open (fair to mention in your report / call these "stretch goals not attempted")
- **Server-side pagination against a real API** — brief suggests DummyJSON/Express+Mongo; this version keeps the client-side array approach the class covered, clearly labelled in code comments as the trade-off.
- **Date-range selector** for KPI cards (currently KPIs are computed over the full dataset, not a selected range).
- **Bulk actions beyond export** (e.g. bulk delete/bulk role-change) — only single-row Delete and multi-row CSV export exist.
- **`useMemo`/`useCallback`** — the grid is small enough (26 rows) that memoizing wasn't necessary to stay fast, but this is worth mentioning explicitly in the interview ("why didn't you need it here, and when would you add it?").
- **TypeScript generics / Storybook / column virtualisation** — explicitly stretch goals in the brief, not attempted (matches "beginner/intermediate, class-taught tools only" scope).

## 4. Files touched
```
src/components/UserTable.jsx   — rewritten (shortcut, highlight, loading/error, quick filters, delete)
src/pages/Users.jsx            — rewritten (role column, delete+undo state, toast)
src/App.jsx                    — mobile drawer state + wiring
src/components/Sidebar.jsx     — mobile drawer classes + onNavigate
src/App.css                    — all new styles + responsive breakpoints
```
