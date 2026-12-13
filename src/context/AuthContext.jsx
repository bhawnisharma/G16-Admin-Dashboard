import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";

const AuthContext = createContext();

const demoAccounts = [
  { name: "Admin Demo", email: "admin@orbit.com", password: "admin123", role: "admin" },
  { name: "Viewer Demo", email: "viewer@orbit.com", password: "viewer123", role: "viewer" },
];

export function AuthProvider({ children }) {
  const [accounts, setAccounts] = useLocalStorage("orbit-accounts", demoAccounts);
  const [session, setSession] = useLocalStorage("orbit-session", null);

  const user = accounts.find((a) => a.email === session) || null;

  function signIn(email, password) {
    const found = accounts.find((a) => a.email === email.trim().toLowerCase());
    if (!found) return { ok: false, error: "No account found with this email" };
    if (found.password !== password) return { ok: false, error: "Wrong password" };
    setSession(found.email);
    return { ok: true, user: found };
  }

  function signUp({ name, email, password, role }) {
    const cleanEmail = email.trim().toLowerCase();
    if (accounts.some((a) => a.email === cleanEmail)) {
      return { ok: false, error: "This email is already registered" };
    }
    const account = { name: name.trim(), email: cleanEmail, password, role };
    setAccounts([...accounts, account]);
    setSession(cleanEmail);
    return { ok: true, user: account };
  }

  function signOut() {
    setSession(null);
  }

  return <AuthContext.Provider value={{ user, signIn, signUp, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
