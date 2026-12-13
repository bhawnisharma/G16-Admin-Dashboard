// Owner: Bhawni - topbar, live clock

import { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext.jsx";
import { useStore } from "../store/useStore.js";
import { useAuth } from "../context/AuthContext.jsx";
import Icon from "./Icons.jsx";
import timeAgo from "../utils/timeAgo.js";

function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hour = now.getHours();
  let word = "evening";
  if (hour < 12) {
    word = "morning";
  } else if (hour < 17) {
    word = "afternoon";
  }

  return (
    <div className="clock">
      <span className="clock__greeting">Good {word}, team</span>
      <b className="clock__time">{now.toLocaleTimeString()}</b>
    </div>
  );
}

function Bell() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const activity = useStore((s) => s.activity);
  const pending = useStore((s) => s.approvals.filter((a) => a.status === "pending").length);

  useEffect(() => {
    function handleClick(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="bell" ref={wrapRef}>
      <button className="icon-btn" onClick={() => setOpen((o) => !o)} aria-label="Notifications">
        <Icon name="bell" />
        {pending > 0 && <span className="bell__dot">{pending}</span>}
      </button>
      {open && (
        <div className="bell__panel">
          <div className="bell__head">
            <b>Notifications</b>
            <Link to="/approvals" onClick={() => setOpen(false)}>
              {pending} pending
            </Link>
          </div>
          <ul>
            {activity.slice(0, 5).map((a) => (
              <li key={a.id}>
                <i className={`dot dot--${a.tone}`} />
                <span>{a.text}</span>
                <small>{timeAgo(a.time)}</small>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function Topbar({ onToggleSidebar, pageName, onOpenPalette }) {
  const { theme, toggleTheme, role, toggleRole } = useContext(AppContext);
  const { user, signOut } = useAuth();
  return (
    <header className="topbar">
      <div className="topbar__left">
        <button className="icon-btn" onClick={onToggleSidebar} aria-label="Toggle sidebar">
          <Icon name="menu" />
        </button>
        <span className="breadcrumb">
          Dashboard <i>/</i> <b>{pageName}</b>
        </span>
      </div>

      <button className="topbar__search" onClick={onOpenPalette}>
        <Icon name="search" size={16} />
        <span>Search or jump to...</span>
        <kbd>Ctrl K</kbd>
      </button>

      <div className="topbar__right">
        <Clock />
        <Bell />
        <button className="pill-btn" onClick={toggleRole}>
          Role: {role}
        </button>
        <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
          <Icon name={theme === "dark" ? "sun" : "moon"} />
        </button>
        <button className="icon-btn" onClick={signOut} aria-label="Sign out" title={`Sign out ${user?.name || ""}`}>
          <Icon name="logout" />
        </button>
      </div>
    </header>
  );
}
