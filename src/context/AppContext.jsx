// Owner: Bhawni - Context API for theme and role

import { createContext, useEffect, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";

export const AppContext = createContext();

export default function AppState(props) {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const [role, setRole] = useState("admin");
  const [accent, setAccent] = useLocalStorage("accent", "aurora");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-accent", accent);
  }, [accent]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  const toggleRole = () => setRole((r) => (r === "admin" ? "viewer" : "admin"));

  return (
    <AppContext.Provider value={{ theme, toggleTheme, role, setRole, toggleRole, accent, setAccent }}>
      {props.children}
    </AppContext.Provider>
  );
}
