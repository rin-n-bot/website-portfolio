"use client";

import Image from "next/image";
import Reveal from "@/components/Reveal";

interface StackItem {
  name: string;
  lightIcon: string;
  darkIcon?: string;
}

interface StackCategory {
  title: string;
  items: StackItem[];
}

const stackCategories: StackCategory[] = [
  {
    title: "Build",
    items: [
      {
        name: "React",
        lightIcon: "/React_light.svg",
        darkIcon: "/React_dark.svg",
      },
      {
        name: "TailwindCSS",
        lightIcon: "/tailwindcss.svg",
      },
      {
        name: "Next.js",
        lightIcon: "/nextjs_icon_dark.svg",
      },
      {
        name: "TypeScript",
        lightIcon: "/typescript.svg",
      },
      {
        name: "JavaScript",
        lightIcon: "/javascript.svg",
      },
    ],
  },
  {
    title: "Design",
    items: [
      {
        name: "Figma",
        lightIcon: "/figma (1).svg",
      },
      {
        name: "Paper",
        lightIcon: "/paper.svg",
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
      },
      {
        name: "Supabase",
        lightIcon: "/supabase.svg",
      },
      {
        name: "Polar",
        lightIcon: "/Polar_light.svg",
        darkIcon: "/Polar_dark.svg",
      },
    ],
  },
  {
    title: "AI",
    items: [
      {
        name: "Gemini",
        lightIcon: "/gemini.svg",
      },
      {
        name: "Codex",
        lightIcon: "/Codex_light.svg",
        darkIcon: "/codex_dark.svg",
      },
      {
        name: "Deepseek",
        lightIcon: "/deepseek (1).svg",
      },
    ],
  },
];

function StackLogo({ item }: { item: StackItem }) {
  if (item.darkIcon) {
    return (
      <>
        <Image
          src={item.lightIcon}
          alt={`${item.name} logo`}
          width={16}
          height={16}
          className="h-4 w-4 shrink-0 object-contain dark:hidden"
        />
        <Image
          src={item.darkIcon}
          alt={`${item.name} logo`}
          width={16}
          height={16}
          className="hidden h-4 w-4 shrink-0 object-contain dark:block"
        />
      </>
    );
  }

  return (
    <Image
      src={item.lightIcon}
      alt={`${item.name} logo`}
      width={16}
      height={16}
      className="h-5 w-5 shrink-0 object-contain"
    />
  );
}

export default function TechStacks() {
  return (
    <div className="w-full text-left">
      <section>
        <Reveal delay={400}>
          <h2 className="text-[18px] sm:text-[16px] font-medium tracking-normal text-zinc-900 paper:text-stone-900 dark:text-zinc-100 mb-3">
            Tech Stack
          </h2>
          <p className="text-[18px] sm:text-[16px] leading-relaxed text-zinc-500 paper:text-stone-600 dark:text-zinc-400 max-w-3xl">
            Technologies I use to build products across mobile, web, and desktop apps with room to evolve when the project calls for something else.
          </p>
        </Reveal>

        {/* Vertical Stack of Categories */}
        <div className="mt-8 flex flex-col gap-5">
          {stackCategories.map((category, index) => (
            <Reveal key={category.title} delay={480 + index * 80}>
              <div>
                <h3 className="text-[18px] sm:text-[16px] font-medium text-zinc-900 paper:text-stone-900 dark:text-zinc-100">
                  {category.title}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
                  {category.items.map((item) => (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-1.5 text-[18px] sm:text-[16px] text-zinc-500 paper:text-stone-600 dark:text-zinc-400"
                    >
                      <StackLogo item={item} />
                      <span>{item.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}