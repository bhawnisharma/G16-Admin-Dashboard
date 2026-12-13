// Owner: Bhawni - sidebar

import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AppContext } from "../context/AppContext.jsx";
import { useStore } from "../store/useStore.js";
import { useAuth } from "../context/AuthContext.jsx";
import Icon from "./Icons.jsx";

const groups = [
  {
    title: "Workspace",
    links: [
      { to: "/overview", label: "Overview", icon: "overview" },
      { to: "/users", label: "Users", icon: "users" },
      { to: "/events", label: "Events", icon: "events" },
      { to: "/approvals", label: "Approvals", icon: "approvals", badge: true },
      { to: "/reports", label: "Reports", icon: "reports" },
    ],
  },
  {
    title: "Explore",
    links: [{ to: "/directory", label: "Directory", icon: "directory" }],
  },
  {
    title: "System",
    links: [
      { to: "/settings", label: "Settings", icon: "settings" },
      { to: "/", label: "Home page", icon: "home" },
    ],
  },
];

export default function Sidebar({ collapsed, mobileOpen, onNavigate }) {
  const { role } = useContext(AppContext);
  const { user } = useAuth();
  const pending = useStore((s) => s.approvals.filter((a) => a.status === "pending").length);

  return (
    <aside
      className={`sidebar ${collapsed ? "sidebar--collapsed" : ""} ${
        mobileOpen ? "sidebar--mobile-open" : ""
      }`}
    >
      <div className="sidebar__logo">
        <span className="orbit-dot"></span>
        {!collapsed && <span>Orbit</span>}
      </div>

      <nav className="sidebar__nav">
        {groups.map((group) => (
          <div className="sidebar__group" key={group.title}>
            {!collapsed && <p className="sidebar__title">{group.title}</p>}
            {group.links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end
                onClick={onNavigate}
                title={l.label}
                className={({ isActive }) => `sidebar__link ${isActive ? "sidebar__link--active" : ""}`}
              >
                <span className="sidebar__icon">
                  <Icon name={l.icon} />
                </span>
                {!collapsed && <span className="sidebar__text">{l.label}</span>}
                {!collapsed && l.badge && pending > 0 && <span className="sidebar__badge">{pending}</span>}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar__me">
        <span className="sidebar__avatar">{(user?.name || role)[0].toUpperCase()}</span>
        {!collapsed && (
          <span className="sidebar__me-text">
            <b>{user?.name || role}</b>
            <small>{role === "admin" ? "Admin" : "Viewer"} · demo login</small>
          </span>
        )}
      </div>
    </aside>
  );
}
