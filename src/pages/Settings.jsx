// Owner: Priyanshi - settings page

import { useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext.jsx";
import { useStore } from "../store/useStore.js";
import { useToast } from "../context/ToastContext.jsx";

const palettes = [
  { id: "aurora", name: "Aurora", colors: ["#c8ff3e", "#35e0c2"] },
  { id: "ember", name: "Ember", colors: ["#ff7a45", "#ffc247"] },
  { id: "ocean", name: "Ocean", colors: ["#3fd0ff", "#5b8cff"] },
  { id: "violet", name: "Violet", colors: ["#a78bfa", "#4fd1ff"] },
];

export default function Settings({ setPageName }) {
  const { theme, toggleTheme, role, toggleRole, accent, setAccent } = useContext(AppContext);
  const resetDemo = useStore((s) => s.resetDemo);
  const toast = useToast();

  useEffect(() => {
    setPageName("Settings");
  }, [setPageName]);

  function handleReset() {
    resetDemo();
    toast("Demo data restored");
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Settings</h2>
          <p className="page-sub">Make Orbit look and behave the way you like.</p>
        </div>
      </div>

      <div className="settings-grid">
        <div className="settings-card spot">
          <div className="settings-card__row">
            <div>
              <strong>Theme</strong>
              <p>Currently: {theme}</p>
            </div>
            <button className="btn" onClick={toggleTheme}>
              Switch to {theme === "dark" ? "light" : "dark"}
            </button>
          </div>

          <div className="settings-card__row">
            <div>
              <strong>Role (for demo purposes)</strong>
              <p>Currently: {role}. Admins see extra actions like "+ Add user".</p>
            </div>
            <button className="btn" onClick={toggleRole}>
              Switch to {role === "admin" ? "viewer" : "admin"}
            </button>
          </div>

          <div className="settings-card__row">
            <div>
              <strong>Demo data</strong>
              <p>Users, events and approvals are saved in this browser only.</p>
            </div>
            <button className="btn btn--danger" onClick={handleReset}>
              Reset data
            </button>
          </div>
        </div>

        <div className="settings-card spot">
          <div>
            <strong>Colour palette</strong>
            <p className="settings-card__hint">Pick a mood. It is remembered next time.</p>
          </div>
          <div className="swatches">
            {palettes.map((p) => (
              <button
                key={p.id}
                className={`swatch ${accent === p.id ? "swatch--active" : ""}`}
                onClick={() => setAccent(p.id)}
              >
                <span style={{ background: `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})` }} />
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <div className="settings-card spot">
          <strong>Project boundary</strong>
          <ul className="plain-list">
            <li>Frontend only, no backend database.</li>
            <li>Admin / Viewer is a UI demo, not real security.</li>
            <li>Shortcuts: press Ctrl K to jump anywhere, press / in the Users table to search.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
