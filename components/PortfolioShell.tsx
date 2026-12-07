"use client";

import { useState } from "react";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import About from "@/components/About";
import TechStacks from "@/components/TechStacks";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import HeroText from "@/components/HeroText";
import Reveal from "@/components/Reveal";

type Tab = "projects" | "experience" | "about" | "skills" | "collaboration";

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
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "collaboration", label: "Collaboration" },
];

export default function PortfolioShell() {
  const [activeTab, setActiveTab] = useState<Tab>("projects");

  return (
    <main className="mx-auto w-full max-w-7xl px-6 sm:px-10 -mt-32 sm:-mt-52 pb-16">
      {/* Top-right ThemeToggle */}
      <Reveal delay={0} yOffset={12} className="flex justify-end mb-8">
        <ThemeToggle />
      </Reveal>

      {/* Two-column layout: Sticky Left Sidebar + Wide Right Content Feed */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[340px_1fr] lg:gap-16 xl:gap-20 items-start">
        {/* LEFT COLUMN: Name, HeroText, and bottom-anchored Footer */}
        <aside className="flex flex-col justify-between lg:sticky lg:top-16 lg:min-h-[calc(100vh-8rem)]">
          <Reveal delay={80} className="text-left">
            <h1 className="text-xl font-medium tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
              Ahrone Ambasan
              <VerifiedBadge className="h-4.5 w-4.5 shrink-0" />
            </h1>
            <p className="mt-0.5 text-[16px] text-zinc-500 dark:text-zinc-400">
              Software Dev &amp; UX Designer
            </p>

            {/* Bio / HeroText */}
            <HeroText />
          </Reveal>

          {/* Bottom-pinned Footer on Left Column */}
          <Reveal delay={240} className="mt-12 lg:mt-16 pt-6">
            <Footer />
          </Reveal>
        </aside>

        {/* RIGHT COLUMN: Pill Tab Navigation + Active View */}
        <section className="w-full min-w-0">
          {/* Tab Switcher Pills */}
          <Reveal delay={140} yOffset={14}>
            <div
              role="tablist"
              aria-label="Portfolio sections"
              className="flex flex-wrap items-center gap-2 mb-10"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-slate-200/65 text-zinc-900 dark:bg-zinc-800 dark:text-white"
                        : "text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-200"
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
            {activeTab === "projects" && <Projects />}

            {activeTab === "experience" && <Experience />}

            {activeTab === "about" && <About />}

            {activeTab === "skills" && <TechStacks />}

            {activeTab === "collaboration" && <Contact />}
          </div>
        </section>
      </div>
    </main>
  );
}