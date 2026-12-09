"use client";

import { useEffect, useState } from "react";

let cachedVisitorPromise: Promise<number | null> | null = null;

function fetchVisitorCount(): Promise<number | null> {
  if (!cachedVisitorPromise) {
    cachedVisitorPromise = (async () => {
      try {
        const storageKey = "portfolio_visited";
        const alreadyCounted = sessionStorage.getItem(storageKey);

        const res = await fetch("/api/visitors", {
          method: alreadyCounted ? "GET" : "POST",
        });

        if (!res.ok) return null;
        const data = await res.json();

        if (typeof data.count === "number") {
          if (!alreadyCounted) {
            sessionStorage.setItem(storageKey, "1");
          }
          return data.count;
        }
        return null;
      } catch {
        return null;
      }
    })();
  }
  return cachedVisitorPromise;
}

export default function Footer() {
  const [time, setTime] = useState("");
  const [visitors, setVisitors] = useState<number | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Manila",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat("en-US", options).format(now));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;
    fetchVisitorCount().then((count) => {
      if (active && count !== null) {
        setVisitors(count);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <footer className="w-full text-left flex flex-col items-start">
      <a
        href="/cv.pdf"
        download
        className="text-[18px] sm:text-[16px] font-medium tracking-tight text-zinc-900 paper:text-stone-900 dark:text-zinc-100 underline-offset-4 hover:underline"
      >
        Download CV
      </a>


      <p className="mt-0.5 text-[18px] sm:text-[16px] text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
        {visitors !== null ? `${visitors.toLocaleString()} visitors` : "\u00A0"}
      </p>

      <p className="mt-0.5 text-[18px] sm:text-[16px] text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
        {time ? `${time} in Davao, Philippines` : "\u00A0"}
      </p>
    </footer>
  );
}