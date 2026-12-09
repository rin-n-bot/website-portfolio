"use client";

import { useEffect, useState } from "react";

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type ApiResponse = {
  total: { lastYear: number };
  contributions: ContributionDay[];
  fallback?: boolean;
};

const CACHE_KEY = "github_contributions_fallback_v1";

const LEVEL_STYLES: Record<number, string> = {
  0: "bg-slate-200/75 paper:bg-[#e6e0d2] dark:bg-zinc-900 midnight:bg-[#162038]",
  1: "bg-[#00b2ff]/25 paper:bg-[#ea580c]/25",
  2: "bg-[#00b2ff]/50 paper:bg-[#ea580c]/50",
  3: "bg-[#00b2ff]/75 paper:bg-[#ea580c]/75",
  4: "bg-[#00b2ff] paper:bg-[#ea580c]",
};

export default function GithubContributions() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [isLive, setIsLive] = useState(false);
  const [showLiveText, setShowLiveText] = useState(false);
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    let active = true;

    // Load cached fallback asynchronously to avoid hydration mismatch and synchronous setState
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached) as ApiResponse;
          if (parsed?.contributions?.length) {
            setData((prev) => prev ?? parsed);
          }
        }
      } catch {
        // Ignore storage read errors
      }
    });

    fetch("/api/contributions")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("API error"))))
      .then((json: ApiResponse) => {
        if (!active) return;
        if (json?.contributions?.length) {
          setData(json);
          const live = !json.fallback;
          setIsLive(live);
          if (live) {
            try {
              localStorage.setItem(CACHE_KEY, JSON.stringify(json));
            } catch {
              // Ignore storage quota errors
            }
          }
        } else {
          setIsLive(false);
        }
      })
      .catch(() => {
        if (active) setIsLive(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // Fade out fallback text, fade in count text, and animate the number counting up
  useEffect(() => {
    if (!isLive || !data) return;

    const target = data.total.lastYear;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;

    // Let fallback fade out first (180ms), then fade in live label & start count-up
    const revealTimer = setTimeout(() => {
      setShowLiveText(true);

      if (prefersReducedMotion || target <= 0) {
        setDisplayCount(target);
        return;
      }

      const duration = 900;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Cubic ease-out for a smooth deceleration at the target number
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayCount(Math.round(eased * target));

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    }, 180);

    return () => {
      clearTimeout(revealTimer);
      cancelAnimationFrame(rafId);
    };
  }, [isLive, data]);

  const weeks: (ContributionDay | null)[][] = [];
  if (data?.contributions?.length) {
    const firstDay = new Date(data.contributions[0].date).getUTCDay();
    const padded: (ContributionDay | null)[] = [
      ...Array(firstDay).fill(null),
      ...data.contributions,
    ];
    for (let i = 0; i < padded.length; i += 7) {
      weeks.push(padded.slice(i, i + 7));
    }
  }

  return (
    <div className="bg-transparent">
      <div className="flex items-center justify-between mb-3">
        {/* Stacked grid cells allow smooth fade-out of fallback and fade-in of animated count */}
        <span className="inline-grid items-center text-[16px] sm:text-[14px] font-medium text-zinc-900 paper:text-stone-900 dark:text-zinc-100">
          <span
            aria-hidden={isLive}
            className={`col-start-1 row-start-1 transition-all duration-300 ease-out ${
              isLive
                ? "opacity-0 -translate-y-0.5 pointer-events-none select-none"
                : "opacity-100 translate-y-0"
            }`}
          >
            GitHub Contributions
          </span>

          <span
            aria-hidden={!showLiveText}
            className={`col-start-1 row-start-1 transition-all duration-400 ease-out ${
              showLiveText
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-0.5 pointer-events-none select-none"
            }`}
          >
            <span className="tabular-nums">{displayCount}</span> contributions in the last year
          </span>
        </span>

        <a
          href="https://github.com/rin-n-bot"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[14px] sm:text-[12px] text-zinc-400 hover:text-zinc-900 paper:text-stone-500 paper:hover:text-stone-900 dark:text-zinc-500 dark:hover:text-zinc-100 transition-colors"
        >
          @rin-n-bot
        </a>
      </div>

      {/* Scrollable Heatmap Grid */}
      <div className="overflow-x-auto pb-1">
        <div className="inline-flex gap-0.75 min-w-full justify-between">
          {(weeks.length > 0 ? weeks : Array.from({ length: 53 }, () => Array(7).fill(null))).map(
            (week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-0.75">
                {Array.from({ length: 7 }).map((_, dIdx) => {
                  const day = week[dIdx];
                  const level = day?.level ?? 0;
                  return (
                    <div
                      key={dIdx}
                      title={
                        day
                          ? `${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`
                          : ""
                      }
                      className={`h-2.5 w-2.5 rounded-xs transition-colors ${
                        day ? LEVEL_STYLES[level] : "bg-transparent"
                      }`}
                    />
                  );
                })}
              </div>
            )
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-2.5 flex items-center justify-end gap-1.5 text-[14px] sm:text-[12px] text-zinc-400 paper:text-stone-500 dark:text-zinc-500">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((lvl) => (
          <span
            key={lvl}
            className={`inline-block h-2.5 w-2.5 rounded-xs ${LEVEL_STYLES[lvl]}`}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}