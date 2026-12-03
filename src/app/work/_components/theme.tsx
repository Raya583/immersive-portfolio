"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

/**
 * The page's light/dark switch. "Dusk" (black) is the default; "golden hour" is the
 * paper version of the same palette. The choice is remembered, and the whole
 * theme lives in CSS variables on the wrapper, so nothing else needs to know
 * which one is active.
 */

type Theme = "light" | "dark";
const KEY = "work-theme";

const Ctx = createContext<{ theme: Theme; toggle: () => void }>({
  theme: "dark",
  toggle: () => {},
});

export function WorkShell({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");

  // Read the saved choice after mount, so the server and first client render
  // agree. Reading it during render would mismatch on hydration.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "light" || saved === "dark") setTheme(saved);
    } catch {
      /* storage blocked: stay on the default */
    }
  }, []);

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next: Theme = t === "light" ? "dark" : "light";
      try {
        localStorage.setItem(KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const value = useMemo(() => ({ theme, toggle }), [theme, toggle]);

  return (
    <Ctx.Provider value={value}>
      <div className="work" data-theme={theme}>
        {children}
      </div>
    </Ctx.Provider>
  );
}

export function ThemeToggle() {
  const { theme, toggle } = useContext(Ctx);
  const dark = theme === "dark";
  return (
    <button
      type="button"
      className="w-icon-btn"
      onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? "Switch to the light theme" : "Switch to the dark theme"}
      title={dark ? "Switch to paper" : "Switch to black"}
    >
      <span aria-hidden="true">{dark ? "☀" : "☾"}</span>
    </button>
  );
}
