"use client";

import { useState, useEffect } from "react";
import { Monitor, Palette } from "lucide-react";

type ThemeMode = "light" | "dark" | "system";

function resolveDark(mode: ThemeMode): boolean {
  if (mode === "system") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  return mode === "dark";
}

export default function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>("system");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    let active = true;

    Promise.resolve().then(() => {
      if (!active) return;
      const saved = localStorage.getItem("theme") as ThemeMode | null;
      const initialMode: ThemeMode =
        saved === "dark" || saved === "light" || saved === "system"
          ? saved
          : "system";
      setMode(initialMode);
      setIsDark(resolveDark(initialMode));
    });

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleMediaChange = (e: MediaQueryListEvent) => {
      const current =
        (localStorage.getItem("theme") as ThemeMode | null) ?? "system";
      if (current === "system") {
        document.documentElement.classList.toggle("dark", e.matches);
        setIsDark(e.matches);
      }
    };

    media.addEventListener("change", handleMediaChange);
    return () => {
      active = false;
      media.removeEventListener("change", handleMediaChange);
    };
  }, []);

  const applyTheme = (
    e: React.MouseEvent<HTMLButtonElement>,
    nextMode: ThemeMode
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    document.documentElement.style.setProperty("--origin-x", `${x}px`);
    document.documentElement.style.setProperty("--origin-y", `${y}px`);

    const nextDark = resolveDark(nextMode);

    const commit = () => {
      document.documentElement.classList.toggle("dark", nextDark);
      try {
        localStorage.setItem("theme", nextMode);
      } catch {
        // Ignore storage errors
      }
      setMode(nextMode);
      setIsDark(nextDark);
    };

    if (document.startViewTransition) {
      document.startViewTransition(commit);
    } else {
      commit();
    }
  };

  const handleSystem = (e: React.MouseEvent<HTMLButtonElement>) => {
    applyTheme(e, "system");
  };

  const handleManualToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextMode: ThemeMode = isDark ? "light" : "dark";
    applyTheme(e, nextMode);
  };

  return (
    <div className="flex items-center gap-1.5 pr-3">
      <button
        type="button"
        onClick={handleSystem}
        title="Use device theme"
        aria-label="Use device theme"
        aria-pressed={mode === "system"}
        className={`relative flex h-6 w-6 items-center justify-center rounded-lg transition-colors cursor-pointer hover:text-[#00b2ff] ${
          mode === "system"
            ? "text-[#00b2ff]"
            : "text-gray-500 dark:text-gray-400"
        }`}
      >
        <Monitor className="h-4.5 w-4.5" />
      </button>

      <button
        type="button"
        onClick={handleManualToggle}
        title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="relative flex h-6 w-6 items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 transition-colors cursor-pointer hover:text-[#00b2ff]"
      >
        <span
          key={`icon-${isDark ? "sun" : "moon"}`}
          className="animate-icon-swap flex items-center justify-center"
        >
          <Palette className="h-4.5 w-4.5" />
        </span>
      </button>
    </div>
  );
}