// Owner: Bhawni - app shell, routing, loading screen

import { lazy, Suspense, useContext, useEffect, useState } from "react";
import { AppContext } from "./context/AppContext.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import PageLoader from "./components/PageLoader.jsx";
import LoadingScreen from "./components/LoadingScreen.jsx";
import { users } from "./data/mockUsers.js";
import "./App.css";
import "./orbit.css";
import "./home.css";
import "./pages.css";

const Overview = lazy(() => import("./pages/Overview.jsx"));
const Users = lazy(() => import("./pages/Users.jsx"));
const Events = lazy(() => import("./pages/Events.jsx"));
const Approvals = lazy(() => import("./pages/Approvals.jsx"));
const Reports = lazy(() => import("./pages/Reports.jsx"));
const Directory = lazy(() => import("./pages/Directory.jsx"));
const Settings = lazy(() => import("./pages/Settings.jsx"));
const Home = lazy(() => import("./pages/Home.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));

export default function App() {
  const [collapsed, setCollapsed] = useState(false);

  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  function handleToggleSidebar() {
    if (window.innerWidth <= 768) {
      setMobileNavOpen((prev) => !prev);
    } else {
      setCollapsed((prev) => !prev);
    }
  }

  const { theme, toggleTheme, role, setRole, toggleRole } = useContext(AppContext);
  const { user } = useAuth();

  const [pageName, setPageName] = useState("Overview");

  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const isLogin = pathname === "/login";
  const [booted, setBooted] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    }
    function handlePointerMove(e) {
      const card = e.target.closest?.(".spot");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - box.left}px`);
      card.style.setProperty("--my", `${e.clientY - box.top}px`);
    }
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointermove", handlePointerMove);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  useEffect(() => {
    if (user) setRole(user.role);
  }, [user, setRole]);

  useEffect(() => {
    if (isHome || isLogin || !user || booted) return;
    const serverCall = new Promise((resolve, reject) => {
      setTimeout(() => {
        if (users.length > 0) {
          resolve(users);
        } else {
          reject("No users found");
        }
      }, 1800);
    });
    serverCall.then(() => setBooted(true)).catch((err) => console.log(err));
  }, [isHome, isLogin, user, booted]);

  if (isLogin) {
    if (user) return <Navigate to="/overview" replace />;
    return (
      <Suspense fallback={<PageLoader />}>
        <Login />
      </Suspense>
    );
  }

  if (!isHome && !user) {
    return <Navigate to="/login" replace state={{ from: pathname }} />;
  }

  if (isHome) {
    return (
      <Suspense fallback={<PageLoader />}>
        <Home />
      </Suspense>
    );
  }

  return (
    <div className="app-shell">
      {!booted && <LoadingScreen />}
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileNavOpen}
        onNavigate={() => setMobileNavOpen(false)}
      />
      {mobileNavOpen && (
        <div className="sidebar-backdrop" onClick={() => setMobileNavOpen(false)} />
      )}

      <div className="app-shell__main">
        <Topbar
          onToggleSidebar={handleToggleSidebar}
          pageName={pageName}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main className="page-content">
          <div className="page-anim" key={pathname}>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/overview" element={<Overview setPageName={setPageName} />} />
                <Route path="/users" element={<Users setPageName={setPageName} role={role} />} />
                <Route path="/events" element={<Events setPageName={setPageName} role={role} />} />
                <Route path="/approvals" element={<Approvals setPageName={setPageName} role={role} />} />
                <Route path="/reports" element={<Reports setPageName={setPageName} />} />
                <Route path="/directory" element={<Directory setPageName={setPageName} />} />
                <Route path="/settings" element={<Settings setPageName={setPageName} />} />
                <Route path="*" element={<Navigate to="/overview" />} />
              </Routes>
            </Suspense>
          </div>
        </main>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
