"use client";

import { MoonStar, SunDim } from "lucide-react";
import { useEffect, useState } from "react";
import { useHasMounted } from "@/lib/useHasMounted";

const THEME_STORAGE_KEY = "lume-theme";
type Theme = "light" | "dark";

function readDocumentTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function ThemeToggle() {
  const hasMounted = useHasMounted();
  const [theme, setTheme] = useState<Theme>(() => readDocumentTheme());

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (event: MediaQueryListEvent) => {
      try {
        const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (stored === "light" || stored === "dark") return;
      } catch {
        // Ignore storage errors
      }
      const nextTheme: Theme = event.matches ? "dark" : "light";
      document.documentElement.classList.toggle("dark", nextTheme === "dark");
      setTheme(nextTheme);
    };

    media.addEventListener("change", handleSystemChange);
    return () => media.removeEventListener("change", handleSystemChange);
  }, []);

  const isDark = hasMounted && theme === "dark";

  const handleToggle = () => {
    const nextTheme: Theme = isDark ? "light" : "dark";
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage errors
    }
    setTheme(nextTheme);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex size-11 items-center justify-center rounded-full bg-surface text-primary transition-colors hover:bg-surface/80 cursor-pointer"
    >
      {isDark ? <SunDim className="size-5" /> : <MoonStar className="size-5" />}
    </button>
  );
}
