"use client";

import { useEffect, useRef, useState } from "react";

interface Track {
  title: string;
  artist: string;
  src: string;
}

const playlist: Track[] = [
  {
    title: "Midnight Coding",
    artist: "Lo-Fi Beats",
    src: "/audio/track-1.mp3",
  },
  {
    title: "Davao Rain",
    artist: "Chillhop Sessions",
    src: "/audio/track-2.mp3",
  },
  {
    title: "Late Night Build",
    artist: "Synth & Keys",
    src: "/audio/track-3.mp3",
  },
];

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

function SpotifyLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  );
}

const tooltipBadgeClass =
  "pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-zinc-950 px-2.5 py-0.5 text-[12px] font-medium text-white opacity-0 shadow-sm ring-1 ring-white/10 transition-all duration-150 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100";

export default function Footer() {
  const [time, setTime] = useState("");
  const [visitors, setVisitors] = useState<number | null>(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = playlist[trackIndex];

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

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying, trackIndex]);

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleNext = () => {
    setTrackIndex((prev) => (prev + 1) % playlist.length);
    setIsPlaying(true);
  };

  return (
    <footer className="w-full text-left flex flex-col items-start">
      {/* Borderless Spotify Mini Player Card */}
      <div className="mb-4 w-full max-w-[300px] flex items-center justify-between gap-3 rounded-2xl bg-slate-100/90 paper:bg-[#eae4d7]/55 dark:bg-zinc-900/90 midnight:bg-slate-800/50 px-3 py-2.5">
        <audio
          ref={audioRef}
          src={currentTrack.src}
          onEnded={handleNext}
          preload="none"
        />

        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/80 paper:bg-[#f5f2eb] dark:bg-zinc-800 midnight:bg-slate-800 text-zinc-900 paper:text-stone-900 dark:text-white midnight:text-slate-100">
            <SpotifyLogo className="h-6 w-6" />
          </div>

          <div className="min-w-0">
            <p className="truncate text-[14px] font-medium leading-snug text-zinc-900 paper:text-stone-900 dark:text-zinc-100 midnight:text-slate-100">
              {currentTrack.title}
            </p>
            <p className="truncate text-[14px] font-medium leading-snug text-zinc-500 paper:text-stone-500 dark:text-zinc-400 midnight:text-slate-400">
              {currentTrack.artist}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Pause" : "Play"}
            className="group relative flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 hover:bg-black/5 hover:text-zinc-950 paper:text-stone-700 paper:hover:bg-stone-900/5 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white midnight:text-slate-300 midnight:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <span role="tooltip" className={tooltipBadgeClass}>
              {isPlaying ? "Pause" : "Play"}
            </span>
            {isPlaying ? (
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                <rect x="6" y="4.5" width="4.2" height="15" rx="2" />
                <rect x="13.8" y="4.5" width="4.2" height="15" rx="2" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4.5 w-4.5 ml-0.5"
                aria-hidden="true"
              >
                <polygon points="7 5 18 12 7 19 7 5" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next track"
            className="group relative flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 hover:bg-black/5 hover:text-zinc-950 paper:text-stone-700 paper:hover:bg-stone-900/5 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white midnight:text-slate-300 midnight:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <span role="tooltip" className={tooltipBadgeClass}>
              Next
            </span>
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4.5 w-4.5"
              aria-hidden="true"
            >
              <polygon points="5 5.5 14 12 5 18.5 5 5.5" />
              <rect x="17.5" y="5.5" width="2" height="13" rx="1" />
            </svg>
          </button>
        </div>
      </div>

      <a
        href="/cv.pdf"
        download
        className="text-[18px] sm:text-[17px] font-normal tracking-tight text-zinc-900 paper:text-stone-900 dark:text-zinc-100 midnight:text-slate-100 hover:text-blue-900 dark:hover:text-sky-400 midnight:hover:text-sky-400 underline underline-offset-4 decoration-zinc-300 paper:decoration-stone-300 dark:decoration-zinc-700 midnight:decoration-slate-700 hover:decoration-blue-900 dark:hover:decoration-sky-400 midnight:hover:decoration-sky-400 transition-colors"
      >
        resume.pdf
      </a>

      <p className="mt-0.5 text-[18px] font-normal sm:text-[17px] text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
        {visitors !== null ? `${visitors.toLocaleString()} visitors` : "\u00A0"}
      </p>

      <p className="mt-0.5 text-[18px] font-normal sm:text-[17px] text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
        {time ? (
          <>
            <span className="text-zinc-900 paper:text-stone-900 dark:text-zinc-100 midnight:text-slate-100">
              {time}
            </span>{" "}
            in Davao City, Philippines
          </>
        ) : (
          "\u00A0"
        )}
      </p>
    </footer>
  );
}