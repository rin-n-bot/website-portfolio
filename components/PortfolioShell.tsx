"use client";

import { useState } from "react";
import Image from "next/image";
import Projects from "@/components/Projects";
import About from "@/components/About";
import TechStacks from "@/components/TechStacks";
import GithubContributions from "@/components/GithubContributions";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import HeroText from "@/components/HeroText";
import Reveal from "@/components/Reveal";

type Tab = "work" | "mind" | "connect";

function VerifiedBadge({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Verified">
      <path
        d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34z"
        fill="#1D9BF0"
      />
      <path
        d="M8 12l2.5 2.5L16 9"
        stroke="white"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const tabs: { id: Tab; label: string }[] = [
  { id: "work", label: "Work" },
  { id: "mind", label: "Mind" },
  { id: "connect", label: "Connect" },
];

const dividerClass =
  "border-t border-slate-200/70 paper:border-[#e2dcd0]/80 dark:border-zinc-800/70 midnight:border-slate-800/60";

export default function PortfolioShell() {
  const [activeTab, setActiveTab] = useState<Tab>("work");

  return (
    <main className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 -mt-40 sm:-mt-52 lg:-mt-64 pb-14 sm:pb-16">
      {/* Top-right ThemeToggle — relative z-40 keeps the floating menu above the content grid */}
      <Reveal delay={100} duration={1250} className="relative z-40 flex justify-end mb-4">
        <ThemeToggle />
      </Reveal>

      {/* Two-column layout: Sticky Left Sidebar + Wide Right Content Feed */}
      <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-[340px_1fr] lg:gap-16 xl:gap-20 items-start">
        {/* LEFT COLUMN: Name, HeroText, and bottom-anchored Footer (Desktop) */}
        <aside className="flex flex-col justify-between lg:sticky lg:top-10 lg:min-h-[calc(100vh-5rem)]">
          <Reveal delay={100} duration={1250} className="text-left">
            <div className="flex items-center gap-3.5">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-slate-200/70 paper:bg-[#e3dccb]/60 dark:bg-zinc-800 midnight:bg-slate-800 ring-1 ring-black/5 dark:ring-white/10">
                <Image
                  src="/ahrone.png"
                  alt="Ahrone Ambasan"
                  width={48}
                  height={48}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0">
                <h1 className="text-[18px] sm:text-[16px] font-medium tracking-tight text-zinc-900 paper:text-stone-900 dark:text-zinc-100 flex items-center gap-1.5">
                  Ahrone Ambasan
                  <VerifiedBadge className="h-4.5 w-4.5 shrink-0" />
                </h1>
              </div>
            </div>

            {/* Bio / HeroText */}
            <HeroText />
          </Reveal>

          {/* Bottom-pinned Footer on Left Column (Desktop only) */}
          <Reveal delay={100} duration={1250} className="hidden lg:block mt-12 lg:mt-16 pt-6">
            <Footer />
          </Reveal>
        </aside>

        {/* RIGHT COLUMN: Pill Tab Navigation + Active View */}
        <section className="w-full min-w-0">
          {/* Tab Switcher Pills */}
          <Reveal delay={100} duration={1250}>
            <div
              role="tablist"
              aria-label="Portfolio sections"
              className="flex items-center gap-2 mb-8 sm:mb-10"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-lg px-3.5 py-1.5 text-[16px] sm:text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-slate-200/65 text-zinc-900 paper:bg-[#e3dccb]/60 paper:text-stone-900 dark:bg-zinc-800 dark:text-white midnight:bg-slate-800/65 midnight:text-slate-100"
                        : "text-zinc-400 hover:text-zinc-900 paper:text-stone-500 paper:hover:text-stone-900 dark:text-zinc-500 dark:hover:text-zinc-200 midnight:text-slate-400 midnight:hover:text-slate-100"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Active Tab Content */}
          <div key={activeTab} className="w-full">
            {activeTab === "work" && <Projects />}

            {activeTab === "mind" && (
              <div className="space-y-8">
                {/* 1. Know Me & Services */}
                <About />

                <div className={dividerClass} />

                {/* 2. Tech Stack */}
                <TechStacks />

                <div className={dividerClass} />

                {/* 3. GitHub Contributions */}
                <Reveal delay={800}>
                  <section className="w-full text-left">
                    <h2 className="text-[18px] sm:text-[16px] font-medium tracking-normal text-zinc-900 paper:text-stone-900 dark:text-zinc-100 mb-3">
                      GitHub Contributions
                    </h2>
                    <GithubContributions />
                  </section>
                </Reveal>

                <div className={dividerClass} />

                {/* 4. Merged Education & Educational Tour */}
                <Experience />
              </div>
            )}

            {activeTab === "connect" && <Contact />}
          </div>
        </section>
      </div>

      {/* Bottom Footer (Mobile & Tablet only) */}
      <Reveal
        delay={100}
        duration={1250}
        className={`lg:hidden mt-14 pt-8 ${dividerClass}`}
      >
        <Footer />
      </Reveal>
    </main>
  );
}