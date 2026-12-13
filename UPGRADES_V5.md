# v5 changes (final evaluation: new look + campus features)

## Look
- Brand new colours: forest-black with lime and aqua (Aurora). Only the CSS variables in `index.css` hold colours, so the whole app follows them.
- Four palettes (Aurora, Ember, Ocean, Violet) x dark/light. Chosen in Settings, on the Home page dots, or in the command palette. Saved with `useLocalStorage`.
- New fonts: Unbounded (headings) and Manrope (text).
- Floating glass sidebar and topbar, cursor spotlight on cards (class `spot`), page slide-in animation.

## Admin dashboard
- Welcome banner with a progress ring, six KPI cards with counting numbers and sparklines.
- Charts redrawn with gradients and hover tooltips. Same four charts, same props.
- Live activity feed and "Up next on campus" list, both from the Zustand store.
- Command palette (Ctrl K), notification bell, role pill, theme toggle.

## New pages (from the PPT)
- Events: tabs, search with debounce, seat meter, add / edit / delete in a modal, Register button.
- Approvals: Pending / Approved / Rejected tabs, Approve and Reject with toast feedback.
- Reports: charts, heatmap, CSV export for events and approvals.
- Directory: Fetch API with loading, error + Retry and Load more.
- Home page: orbit animation, tech ticker, journey, folders, demo flow, team and supervisor.

## Architecture (matches slides 6 to 13)
- `src/store/useStore.js`: Zustand store (users, events, approvals, activity), saved in the browser.
- `src/context/AppContext.jsx`: theme, role and colour palette. `ToastContext.jsx`: toasts.
- `src/hooks`: useDebounce, useLocalStorage, useFetch, useCountUp.
- `src/services/api.js`: Fetch API calls. API address comes from `.env` (`VITE_API_URL`).
- `src/components`: Modal, Tabs, Icons, CommandPalette, PageLoader.
- `React.lazy` + `Suspense` for every page (code splitting), `React.memo` on KpiCard, `useMemo` for stats.
- `src/tests`: `npm test` runs 6 tests (validation, form UI, tabs, debounce hook).
- `vercel.json`: makes page refresh work on Vercel.

## Kept from v4
Users page, data grid, undo delete, roles, theme toggle, loading screen, Home counters and typing effect all still work. Users now live in the store so Overview updates when you add or delete one.

## Sign in / Create account (added later in v5)
- New page `/login` (`pages/Login.jsx`, `auth.css`) with Sign in and Create account tabs, validation, show-password button and demo account buttons.
- `context/AuthContext.jsx`: Context API holds accounts and the current session in localStorage (`useLocalStorage`).
- Dashboard pages need a login. Without one you are sent to `/login` and come back to the page you wanted after signing in.
- The role (admin / viewer) comes from the account. Home page shows Sign in / Get started, or Dashboard / Sign out. Top bar has a sign out button.
- Demo accounts: `admin@orbit.com` / `admin123` and `viewer@orbit.com` / `viewer123`.
- This is a UI demo only: passwords are kept in the browser and nothing is secure. Say this clearly in the viva (matches the project boundary slide).
