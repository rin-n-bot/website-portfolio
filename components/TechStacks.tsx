"use client";

import { useState } from "react";
import Image from "next/image";

interface StackItem {
  name: string;
  lightIcon?: string;
  darkIcon?: string;
  customSvg?: "nextjs" | "typescript" | "javascript";
  note: string;
}

interface StackGroup {
  title: string;
  items: StackItem[];
}

const STACK_GROUPS: StackGroup[] = [
  {
    title: "Build",
    items: [
      {
        name: "React",
        lightIcon: "/React_light.svg",
        darkIcon: "/React_dark.svg",
        note: "Interactive UIs & components",
      },
      {
        name: "TailwindCSS",
        lightIcon: "/tailwindcss.svg",
        note: "Styling & design systems",
      },
      {
        name: "Next.js",
        customSvg: "nextjs",
        note: "wclb & this portfolio",
      },
      {
        name: "TypeScript",
        customSvg: "typescript",
        note: "Type-safe web & mobile apps",
      },
      {
        name: "JavaScript",
        customSvg: "javascript",
        note: "Core logic & taskflow interactions",
      },
    ],
  },
  {
    title: "Design",
    items: [
      {
        name: "Figma",
        lightIcon: "/figma (1).svg",
        note: "UI/UX mockups & layouts",
      },
      {
        name: "Paper",
        lightIcon: "/paper.svg",
        note: "Design exploration & references",
      },
    ],
  },
  {
    title: "Ship",
    items: [
      {
        name: "Vercel",
        lightIcon: "/Vercel_light.svg",
        darkIcon: "/vercel_dark.svg",
        note: "Deployments & previews",
      },
      {
        name: "Supabase",
        lightIcon: "/supabase.svg",
        note: "Auth, database & backend",
      },
      {
        name: "Polar",
        lightIcon: "/Polar_light.svg",
        darkIcon: "/Polar_dark.svg",
        note: "Payments & licensing",
      },
    ],
  },
  {
    title: "AI",
    items: [
      {
        name: "Gemini",
        lightIcon: "/gemini.svg",
        note: "Research, brainstorming & code",
      },
      {
        name: "Codex",
        lightIcon: "/Codex_light.svg",
        darkIcon: "/codex_dark.svg",
        note: "Coding assistant & refactors",
      },
      {
        name: "Deepseek",
        lightIcon: "/deepseek (1).svg",
        note: "Problem-solving & debugging",
      },
    ],
  },
];

function StackMarkSvg({
  type,
}: {
  type: "nextjs" | "typescript" | "javascript";
}) {
  if (type === "nextjs") {
    return (
      <svg viewBox="0 0 24 24" className="relative h-4 w-4" fill="none">
        <circle
          cx="12"
          cy="12"
          r="9"
          className="fill-[#e4e4e7] dark:fill-neutral-200 midnight:fill-neutral-200"
        />
        <path
          d="M9.2 15.6V8.4l6.4 8.6V8.4"
          className="stroke-[#18181b] dark:stroke-neutral-900 midnight:stroke-neutral-900"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "typescript") {
    return (
      <svg viewBox="0 0 24 24" className="relative h-4 w-4" fill="none">
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="3"
          className="fill-[#e4e4e7] dark:fill-neutral-300 midnight:fill-neutral-300"
        />
        <path
          d="M6.8 11.2h5.2M9.4 11.2v6.6"
          className="stroke-[#18181b] dark:stroke-neutral-900 midnight:stroke-neutral-900"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M17.4 12.1c-.4-.5-1.1-.8-1.9-.8-1.2 0-2 .6-2 1.5 0 2.1 4.1 1.1 4.1 3.7 0 1-.9 1.7-2.2 1.7-1.1 0-1.9-.4-2.4-1.1"
          className="stroke-[#18181b] dark:stroke-neutral-900 midnight:stroke-neutral-900"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="relative h-4 w-4" fill="none">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="3"
        className="fill-[#e4e4e7] dark:fill-neutral-300 midnight:fill-neutral-300"
      />
      <path
        d="M11.6 11.2v4.8c0 1.2-.7 1.9-1.8 1.9-.8 0-1.4-.4-1.7-1"
        className="stroke-[#18181b] dark:stroke-neutral-900 midnight:stroke-neutral-900"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.4 12.1c-.4-.5-1.1-.8-1.9-.8-1.2 0-2 .6-2 1.5 0 2.1 4.1 1.1 4.1 3.7 0 1-.9 1.7-2.2 1.7-1.1 0-1.9-.4-2.4-1.1"
        className="stroke-[#18181b] dark:stroke-neutral-900 midnight:stroke-neutral-900"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StackLogo({ item }: { item: StackItem }) {
  const tileClass =
    "relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-gradient-to-b from-[#38383d] via-[#222226] to-[#141417]";

  const topLight = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-white/18 to-transparent"
    />
  );

  const monoImgClass = "relative h-4 w-4 object-contain brightness-0 invert";

  if (item.customSvg) {
    return (
      <span aria-hidden="true" className={tileClass}>
        {topLight}
        <StackMarkSvg type={item.customSvg} />
      </span>
    );
  }

  const iconSrc = item.lightIcon ?? item.darkIcon!;

  return (
    <span aria-hidden="true" className={tileClass}>
      {topLight}
      <Image
        src={iconSrc}
        alt=""
        width={16}
        height={16}
        className={monoImgClass}
      />
    </span>
  );
}

export default function TechStacks() {
  const [hovered, setHovered] = useState<StackItem | null>(null);

  return (
    <div
      className="tracking-[-0.015em]"
      onMouseLeave={() => setHovered(null)}
    >
      <div className="space-y-8">
        {STACK_GROUPS.map((group) => {
          const groupHasHover =
            hovered !== null &&
            group.items.some((item) => item.name === hovered.name);

          return (
            <div
              key={group.title}
              className="grid grid-cols-1 gap-3 sm:grid-cols-[96px_1fr] sm:items-start sm:gap-5"
            >
              <div
                className={`text-base font-bold transition-colors duration-200 sm:pt-1.5 ${
                  groupHasHover ? "text-ink" : "text-faint"
                }`}
              >
                {group.title}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                {group.items.map((item) => {
                  const isFocused = hovered?.name === item.name;
                  const isDimmed = hovered !== null && !isFocused;

                  return (
                    <button
                      key={item.name}
                      type="button"
                      onMouseEnter={() => setHovered(item)}
                      onFocus={() => setHovered(item)}
                      onBlur={() => setHovered(null)}
                      onClick={() =>
                        setHovered((prev) =>
                          prev?.name === item.name ? null : item
                        )
                      }
                      className={`inline-flex cursor-pointer items-center gap-2 text-[15px] font-bold tracking-[-0.015em] transition-all duration-200 ease-out focus:outline-none ${
                        isFocused ? "text-ink" : "text-mute hover:text-ink"
                      } ${isDimmed ? "opacity-30" : "opacity-100"}`}
                    >
                      <StackLogo item={item} />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Subtle status line at the bottom */}
      <div className="mt-10 flex min-h-5 items-center text-[13px] font-bold tracking-[-0.015em]">
        {hovered ? (
          <p key={hovered.name} className="text-[15px] text-mute">
            <span className="text-[15px] text-ink">{hovered.name}</span>
            <span className="mx-1.5 text-[15px] text-faint"> - </span>
            <span className="text-[15px] text-faint">{hovered.note}</span>
          </p>
        ) : (
          <p className="text-[15px] text-faint">Hover a tool to see how I use it.</p>
        )}
      </div>
    </div>
  );
}