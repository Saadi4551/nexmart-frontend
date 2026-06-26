import { createContext, useState, useEffect } from "react";

// ─── ThemeContext ─────────────────────────────────────────────────────────────
// Detects browser preference (prefers-color-scheme) on first load.
// Persists user's manual override in localStorage.
// Exposes { isDark, toggleTheme } to all children.
// ─────────────────────────────────────────────────────────────────────────────

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // Check localStorage first, then browser preference
  const getInitialTheme = () => {
    const stored = localStorage.getItem("nexmart-theme");
    if (stored) return stored === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  };

  const [isDark, setIsDark] = useState(getInitialTheme);

  // Persist to localStorage on change
  useEffect(() => {
    localStorage.setItem("nexmart-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
