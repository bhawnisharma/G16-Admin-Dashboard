# v3 changes (look + home page)

- New sunset colour palette: only the CSS variables in `index.css` changed, so the whole app re-coloured itself.
- New fonts (Syne + DM Sans) and a gradient glow theme in `orbit.css`.
- New React landing page at `/` (`pages/Home.jsx`): typing effect, counters calculated from `users[]`, reusable `Card` with props, `useRef` scroll.
- Dashboard moved to `/overview` (old `/` now shows the home page).
- Loading screen: a Promise with `setTimeout` runs the first time you enter the dashboard.
- Live clock + greeting in the topbar (`useState`, `useEffect`, `setInterval`).
- Charts recoloured; new "Newest users" list on Overview.
- Sidebar has icons and a link back to the home page.
