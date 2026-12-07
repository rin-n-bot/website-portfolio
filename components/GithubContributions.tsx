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
};

const LEVEL_STYLES: Record<number, string> = {
  0: "bg-zinc-200/80 dark:bg-zinc-900",
  1: "bg-[#00b2ff]/25",
  2: "bg-[#00b2ff]/50",
  3: "bg-[#00b2ff]/75",
  4: "bg-[#00b2ff]",
};

export default function GithubContributions() {
  const [data, setData] = useState<ApiResponse | null>(null);

  useEffect(() => {
    fetch("/api/contributions")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.contributions) setData(json);
      })
      .catch(() => {});
  }, []);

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
        <span className="text-[14px] font-medium text-zinc-900 dark:text-zinc-100">
          {data ? `${data.total.lastYear} contributions in the last year` : "GitHub Contributions"}
        </span>
        <a
          href="https://github.com/rin-n-bot"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-100 transition-colors"
        >
          @rin-n-bot
        </a>
      </div>

      {/* Scrollable Heatmap Grid */}
      <div className="overflow-x-auto pb-1">
        <div className="inline-flex gap-[3px] min-w-full justify-between">
          {(weeks.length > 0 ? weeks : Array.from({ length: 53 }, () => Array(7).fill(null))).map(
            (week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[3px]">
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
                      className={`h-[10px] w-[10px] rounded-[2px] transition-colors ${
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
      <div className="mt-2.5 flex items-center justify-end gap-1.5 text-xs text-zinc-400 dark:text-zinc-500">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((lvl) => (
          <span
            key={lvl}
            className={`inline-block h-[10px] w-[10px] rounded-[2px] ${LEVEL_STYLES[lvl]}`}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}