import { Smartphone, Globe, Laptop } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <div className="w-full text-left space-y-8">
      {/* 1. Intro / Approach Section */}
      <Reveal delay={0}>
        <section>
          <h2 className="text-[18px] sm:text-[16px] font-medium tracking-normal text-zinc-900 paper:text-stone-900 dark:text-zinc-100 mb-3">
            Philosophy
          </h2>
          <div className="space-y-3 text-[18px] sm:text-[16px] leading-relaxed text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
            <p>
              I believe the best products are built around how people actually use them, with clean interfaces, intuitive flows, and fast that solve real problems without unnecessary bloat.
            </p>
          </div>
        </section>
      </Reveal>

      <div className="border-t border-slate-200/70 paper:border-[#e2dcd0]/80 dark:border-zinc-800/70 midnight:border-slate-800/60" />

      {/* 2. Services Section */}
      <section>
        <Reveal delay={80}>
          <h2 className="text-[18px] sm:text-[16px] font-medium tracking-normal text-zinc-900 paper:text-stone-900 dark:text-zinc-100 mb-3">
            Services I Offer
          </h2>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-3">
          <Reveal delay={160} className="h-full">
            <div className="h-full rounded-2xl bg-slate-100/90 paper:bg-[#eae4d7]/55 dark:bg-zinc-800/40 midnight:bg-slate-800/40 px-6 py-6 transition-colors">
              <h3 className="flex items-center gap-2 text-[16px] sm:text-[14px] font-medium text-zinc-900 paper:text-stone-900 dark:text-zinc-100">
                <Smartphone
                  className="h-4 w-4 shrink-0 text-zinc-700 paper:text-stone-700 dark:text-zinc-300"
                  strokeWidth={1.8}
                />
                <span>Mobile Apps</span>
              </h3>
              <p className="mt-1.5 text-[16px] sm:text-[14px] leading-relaxed text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
                Android, offline-first, cloud-synced, daily utilities
              </p>
            </div>
          </Reveal>

          <Reveal delay={240} className="h-full">
            <div className="h-full rounded-2xl bg-slate-100/90 paper:bg-[#eae4d7]/55 dark:bg-zinc-800/40 midnight:bg-slate-800/40 px-6 py-6 transition-colors">
              <h3 className="flex items-center gap-2 text-[16px] sm:text-[14px] font-medium text-zinc-900 paper:text-stone-900 dark:text-zinc-100">
                <Globe
                  className="h-4 w-4 shrink-0 text-zinc-700 paper:text-stone-700 dark:text-zinc-300"
                  strokeWidth={1.8}
                />
                <span>Websites</span>
              </h3>
              <p className="mt-1.5 text-[16px] sm:text-[14px] leading-relaxed text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
                Landing pages, portfolios, responsive, full-stack
              </p>
            </div>
          </Reveal>

          <Reveal delay={320} className="h-full">
            <div className="h-full rounded-2xl bg-slate-100/90 paper:bg-[#eae4d7]/55 dark:bg-zinc-800/40 midnight:bg-slate-800/40 px-6 py-6 transition-colors">
              <h3 className="flex items-center gap-2 text-[16px] sm:text-[14px] font-medium text-zinc-900 paper:text-stone-900 dark:text-zinc-100">
                <Laptop
                  className="h-4 w-4 shrink-0 text-zinc-700 paper:text-stone-700 dark:text-zinc-300"
                  strokeWidth={1.8}
                />
                <span>Custom Software</span>
              </h3>
              <p className="mt-1.5 text-[16px] sm:text-[14px] leading-relaxed text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
                Dashboards, management systems, desktop utilities
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}