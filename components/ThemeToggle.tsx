"use client";

import { useState, useEffect, useRef } from "react";
import { Check, Monitor, Palette } from "lucide-react";

type ThemeMode = "light" | "paper" | "dark" | "midnight" | "system";

function ThemeArtwork({ id }: { id: Exclude<ThemeMode, "system"> }) {
  if (id === "light") {
    // Centered Blue Disc
    return (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="h-4.5 w-4.5 shrink-0 rounded-[6px] shadow-[inset_0_0_0_1px_rgba(37,99,235,0.18)]"
      >
        <rect width="20" height="20" rx="6" fill="#f8fafc" />
        <circle cx="10" cy="10" r="5" fill="#2563eb" />
      </svg>
    );
  }

  if (id === "paper") {
    // Terracotta Diagonal Cut
    return (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="h-4.5 w-4.5 shrink-0 rounded-[6px] shadow-[inset_0_0_0_1px_rgba(234,88,12,0.22)]"
      >
        <rect width="20" height="20" rx="6" fill="#f5f2eb" />
        <path d="M0 20L20 4V20H0Z" fill="#ea580c" />
        <circle cx="6.5" cy="6.5" r="2.2" fill="#fb923c" />
      </svg>
    );
  }

  if (id === "dark") {
    // Cyan Eclipse
    return (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="h-4.5 w-4.5 shrink-0 rounded-[6px] shadow-[inset_0_0_0_1px_rgba(0,178,255,0.28)]"
      >
        <rect width="20" height="20" rx="6" fill="#050505" />
        <circle cx="10" cy="10" r="5.2" fill="#00b2ff" />
        <circle cx="12.2" cy="8.2" r="4.2" fill="#050505" />
      </svg>
    );
  }

  // Cobalt Monolith ("midnight")
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="h-4.5 w-4.5 shrink-0 rounded-[6px] shadow-[inset_0_0_0_1px_rgba(56,189,248,0.28)]"
    >
      <rect width="20" height="20" rx="6" fill="#0b1120" />
      <rect x="4" y="4" width="5.2" height="12" rx="2" fill="#1d4ed8" />
      <rect x="10.8" y="4" width="5.2" height="12" rx="2" fill="#38bdf8" />
    </svg>
  );
}

const THEME_OPTIONS: {
  id: Exclude<ThemeMode, "system">;
  label: string;
  tag?: string;
}[] = [
  { id: "light", label: "Light", tag: "(Default)" },
  { id: "paper", label: "Terracotta" },
  { id: "dark", label: "Dark" },
  { id: "midnight", label: "Cobalt" },
];

function resolveThemeClasses(mode: ThemeMode): {
  isDark: boolean;
  isMidnight: boolean;
  isPaper: boolean;
} {
  if (mode === "paper") {
    return { isDark: false, isMidnight: false, isPaper: true };
  }
  if (mode === "midnight") {
    return { isDark: true, isMidnight: true, isPaper: false };
  }
  if (mode === "system") {
    return {
      isDark: window.matchMedia("(prefers-color-scheme: dark)").matches,
      isMidnight: false,
      isPaper: false,
    };
  }
  return { isDark: mode === "dark", isMidnight: false, isPaper: false };
}

export default function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>("system");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;

    Promise.resolve().then(() => {
      if (!active) return;
      const saved = localStorage.getItem("theme") as ThemeMode | null;
      const initialMode: ThemeMode =
        saved === "light" ||
        saved === "paper" ||
        saved === "dark" ||
        saved === "midnight" ||
        saved === "system"
          ? saved
          : "system";
      setMode(initialMode);
    });

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleMediaChange = (e: MediaQueryListEvent) => {
      const current =
        (localStorage.getItem("theme") as ThemeMode | null) ?? "system";
      if (current === "system") {
        document.documentElement.classList.toggle("dark", e.matches);
        document.documentElement.classList.remove("midnight", "paper");
      }
    };

    media.addEventListener("change", handleMediaChange);
    return () => {
      active = false;
      media.removeEventListener("change", handleMediaChange);
    };
  }, []);

  // Close floating modal on outside click or Escape key
  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const applyTheme = (
    e: React.MouseEvent<HTMLButtonElement>,
    nextMode: ThemeMode
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    document.documentElement.style.setProperty("--origin-x", `${x}px`);
    document.documentElement.style.setProperty("--origin-y", `${y}px`);

    const { isDark, isMidnight, isPaper } = resolveThemeClasses(nextMode);

    const commit = () => {
      document.documentElement.classList.toggle("dark", isDark);
      document.documentElement.classList.toggle("midnight", isMidnight);
      document.documentElement.classList.toggle("paper", isPaper);
      try {
        localStorage.setItem("theme", nextMode);
      } catch {
        // Ignore storage errors
      }
      setMode(nextMode);
      setOpen(false);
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

  const paletteAccentClass =
    mode === "paper"
      ? "text-[#ea580c]"
      : mode === "midnight"
        ? "text-[#38bdf8]"
        : open
          ? "text-[#00b2ff] paper:text-[#ea580c] midnight:text-[#38bdf8]"
          : "text-gray-500 paper:text-stone-500 dark:text-gray-400";

  return (
    <div ref={containerRef} className="relative z-40 flex items-center gap-1.5 pr-3">
      {/* Borderless Side Floating Theme Modal with Theme-Adaptive Bottom Shadow */}
      <div
        role="menu"
        aria-label="Select theme"
        aria-hidden={!open}
        className={`absolute right-full -top-1 mr-2.5 z-50 w-48 origin-top-right rounded-2xl bg-white/95 p-1.5 backdrop-blur-md transition-all duration-200 ease-out shadow-[0_14px_28px_-6px_rgba(37,99,235,0.14),0_6px_14px_-4px_rgba(15,23,42,0.08)] paper:bg-[#faf7f0]/95 paper:shadow-[0_14px_28px_-6px_rgba(234,88,12,0.16),0_6px_14px_-4px_rgba(120,53,15,0.1)] dark:bg-zinc-900/95 dark:shadow-[0_16px_32px_-6px_rgba(0,0,0,0.9),0_8px_20px_-6px_rgba(0,178,255,0.18)] midnight:bg-[#0f172a]/95 midnight:shadow-[0_16px_32px_-6px_rgba(2,6,23,0.92),0_8px_20px_-6px_rgba(56,189,248,0.22)] ${
          open
            ? "pointer-events-auto scale-100 translate-x-0 opacity-100"
            : "pointer-events-none scale-95 translate-x-1.5 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-0.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = mode === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                tabIndex={open ? 0 : -1}
                onClick={(e) => applyTheme(e, option.id)}
                className={`flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-slate-100/90 text-zinc-900 paper:bg-[#ebe6da] paper:text-stone-900 dark:bg-zinc-800 dark:text-white midnight:bg-slate-800/80 midnight:text-slate-100"
                    : "text-zinc-600 hover:bg-slate-100/60 hover:text-zinc-900 paper:text-stone-600 paper:hover:bg-[#ebe6da]/60 paper:hover:text-stone-900 dark:text-zinc-400 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-100 midnight:text-slate-400 midnight:hover:bg-slate-800/50 midnight:hover:text-slate-100"
                }`}
              >
                <span className="flex items-center gap-2.5 pointer-events-none">
                  <ThemeArtwork id={option.id} />
                  <span>
                    {option.label}
                    {option.tag && (
                      <span className="ml-1 font-normal text-zinc-400 dark:text-zinc-500">
                        {option.tag}
                      </span>
                    )}
                  </span>
                </span>

                {isSelected && (
                  <Check className="h-3.5 w-3.5 shrink-0 pointer-events-none text-blue-600 paper:text-[#ea580c] dark:text-[#00b2ff] midnight:text-[#38bdf8]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* System Theme Button */}
      <button
        type="button"
        onClick={handleSystem}
        title="Use device theme"
        aria-label="Use device theme"
        aria-pressed={mode === "system"}
        className={`relative flex h-6 w-6 items-center justify-center rounded-lg transition-colors cursor-pointer hover:text-[#00b2ff] paper:hover:text-[#ea580c] midnight:hover:text-[#38bdf8] ${
          mode === "system"
            ? "text-[#00b2ff] paper:text-[#ea580c] midnight:text-[#38bdf8]"
            : "text-gray-500 paper:text-stone-500 dark:text-gray-400"
        }`}
      >
        <Monitor className="h-4.5 w-4.5" />
      </button>

      {/* Palette Button (Opens Side Floating Modal) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        title="Choose theme"
        aria-label="Choose theme"
        aria-expanded={open}
        aria-haspopup="menu"
        className={`relative flex h-6 w-6 items-center justify-center rounded-lg transition-colors cursor-pointer hover:text-[#00b2ff] paper:hover:text-[#ea580c] midnight:hover:text-[#38bdf8] ${paletteAccentClass}`}
      >
        <span
          key={`icon-${mode}`}
          className="animate-icon-swap flex items-center justify-center"
        >
          <Palette className="h-4.5 w-4.5" />
        </span>
      </button>
    </div>
  );
}