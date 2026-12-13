import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext.jsx";
import Icon from "./Icons.jsx";

export default function CommandPalette({ open, onClose }) {
  const navigate = useNavigate();
  const { toggleTheme, toggleRole, setAccent } = useContext(AppContext);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(
    () => [
      { label: "Go to Overview", hint: "Page", icon: "overview", run: () => navigate("/overview") },
      { label: "Go to Users", hint: "Page", icon: "users", run: () => navigate("/users") },
      { label: "Go to Events", hint: "Page", icon: "events", run: () => navigate("/events") },
      { label: "Go to Approvals", hint: "Page", icon: "approvals", run: () => navigate("/approvals") },
      { label: "Go to Reports", hint: "Page", icon: "reports", run: () => navigate("/reports") },
      { label: "Go to Directory", hint: "Page", icon: "directory", run: () => navigate("/directory") },
      { label: "Go to Settings", hint: "Page", icon: "settings", run: () => navigate("/settings") },
      { label: "Go to Home page", hint: "Page", icon: "home", run: () => navigate("/") },
      { label: "Toggle dark / light mode", hint: "Action", icon: "moon", run: toggleTheme },
      { label: "Switch admin / viewer role", hint: "Action", icon: "users", run: toggleRole },
      { label: "Colours: Aurora", hint: "Palette", icon: "spark", run: () => setAccent("aurora") },
      { label: "Colours: Ember", hint: "Palette", icon: "spark", run: () => setAccent("ember") },
      { label: "Colours: Ocean", hint: "Palette", icon: "spark", run: () => setAccent("ocean") },
      { label: "Colours: Violet", hint: "Palette", icon: "spark", run: () => setAccent("violet") },
    ],
    [navigate, toggleTheme, toggleRole, setAccent]
  );

  const results = items.filter((i) => i.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  if (!open) return null;

  function choose(item) {
    item.run();
    onClose();
  }

  function handleKeyDown(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[index]) {
      choose(results[index]);
    } else if (e.key === "Escape") {
      onClose();
    }
  }

  return (
    <div className="modal-overlay palette-overlay" onMouseDown={onClose}>
      <div className="palette" onMouseDown={(e) => e.stopPropagation()}>
        <div className="palette__input">
          <Icon name="search" />
          <input
            ref={inputRef}
            value={query}
            placeholder="Type a page or action..."
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            onKeyDown={handleKeyDown}
          />
          <kbd>Esc</kbd>
        </div>
        <ul className="palette__list">
          {results.length === 0 && <li className="palette__empty">Nothing matches "{query}"</li>}
          {results.map((item, i) => (
            <li
              key={item.label}
              className={i === index ? "palette__item palette__item--active" : "palette__item"}
              onMouseEnter={() => setIndex(i)}
              onClick={() => choose(item)}
            >
              <Icon name={item.icon} size={17} />
              <span>{item.label}</span>
              <small>{item.hint}</small>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
