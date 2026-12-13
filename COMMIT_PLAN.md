# Commit plan (make each commit when you really finish that step)

Rule: one small task = one commit, from your own account, with the message below.
Do not squash. Do not commit all at once at the end.

## Bhawni (setup, layout, routing, context)
1. init vite react project
2. add react-router-dom and BrowserRouter in main.jsx
3. add index.css theme variables (dark)
4. add light theme variables
5. create Sidebar component
6. create Topbar component
7. add collapsible sidebar state
8. add mobile drawer for sidebar
9. add AppContext for theme and role
10. wrap app with AppState in main.jsx
11. connect Topbar and Settings to context
12. add LoadingScreen with Promise and setTimeout
13. add live clock and greeting in Topbar
14. add Home route at "/"

## Harshpreet (overview, charts, home page)
1. create KpiCard component
2. calculate KPI numbers with filter and reduce
3. add LineChart (SVG)
4. add BarChart (SVG)
5. add DonutChart (SVG)
6. add StackedAreaChart (SVG)
7. make charts responsive with grid
8. recolour charts to sunset palette
9. add Newest users list
10. add Last 3/5/7 days selector
11. create Home page layout
12. add typing effect with useEffect
13. add Counter component
14. add Card component with props
15. add useRef scroll button
16. add home.css styles

## Manya (data grid)
1. create mockUsers data
2. create UserTable with rows
3. add global search
4. add column filters
5. add sorting
6. add pagination
7. add row selection
8. add exportCsv utility
9. add "/" shortcut for search
10. add skeleton loading state
11. add error state
12. add quick filter chips
13. add row hover and chip styles

## Priyanshi (forms, settings, delete/undo)
1. create UserForm modal
2. add form validation
3. reuse form for edit
4. add Add user button for admin only
5. add Delete button
6. add Undo toast with timer
7. highlight row after Edit
8. create Settings page
9. add theme and role toggles in Settings
10. style buttons, modal and focus rings
11. check light theme on every page
12. write README run steps

Tip: if a task is already in the code, re-do it yourself in a fresh branch step by step
and commit as you go. That is real work you can explain in the viva.
