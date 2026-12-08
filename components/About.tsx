import Image from "next/image";
import { Smartphone, Globe, Laptop } from "lucide-react";
import GithubContributions from "@/components/GithubContributions";
import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <div className="w-full text-left space-y-8">
      {/* 1. Intro / Approach Section */}
      <Reveal delay={0}>
        <section>
          <h2 className="text-[16px] font-medium tracking-normal text-zinc-900 paper:text-stone-900 dark:text-zinc-100 mb-3">
            Know me
          </h2>
          <div className="space-y-3 text-[16px] leading-relaxed text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
            <p>
              Outside of school and building projects, I spend time exploring modern tools and studying apps, websites, systems, and UX principles to see what makes a real product feel natural.
            </p>
            <p>
              I believe the best products stay simple with clean interfaces, fast load times, and lightweight builds that solve real problems without unnecessary bloat.
            </p>
          </div>
        </section>
      </Reveal>

      <div className="border-t border-slate-200/70 paper:border-[#e2dcd0]/80 dark:border-zinc-800/70 midnight:border-slate-800/60" />

      {/* 2. Services Section */}
      <section>
        <Reveal delay={80}>
          <h2 className="text-[16px] font-medium tracking-normal text-zinc-900 paper:text-stone-900 dark:text-zinc-100 mb-3">
            Services I Offer
          </h2>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-3">
          <Reveal delay={120} className="h-full">
            <div className="h-full rounded-2xl bg-slate-100/90 paper:bg-[#eae4d7]/55 dark:bg-zinc-800/40 midnight:bg-slate-800/40 px-6 py-6 transition-colors">
              <h3 className="flex items-center gap-2 text-[14px] font-medium text-zinc-900 paper:text-stone-900 dark:text-zinc-100">
                <Smartphone className="h-4 w-4 shrink-0 text-zinc-700 paper:text-stone-700 dark:text-zinc-300" strokeWidth={1.8} />
                <span>Mobile Apps</span>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
                Android, offline-first, cloud-synced, daily utilities
              </p>
            </div>
          </Reveal>

          <Reveal delay={160} className="h-full">
            <div className="h-full rounded-2xl bg-slate-100/90 paper:bg-[#eae4d7]/55 dark:bg-zinc-800/40 midnight:bg-slate-800/40 px-6 py-6 transition-colors">
              <h3 className="flex items-center gap-2 text-[14px] font-medium text-zinc-900 paper:text-stone-900 dark:text-zinc-100">
                <Globe className="h-4 w-4 shrink-0 text-zinc-700 paper:text-stone-700 dark:text-zinc-300" strokeWidth={1.8} />
                <span>Websites</span>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
                Landing pages, portfolios, responsive, full-stack
              </p>
            </div>
          </Reveal>

          <Reveal delay={200} className="h-full">
            <div className="h-full rounded-2xl bg-slate-100/90 paper:bg-[#eae4d7]/55 dark:bg-zinc-800/40 midnight:bg-slate-800/40 px-6 py-6 transition-colors">
              <h3 className="flex items-center gap-2 text-[14px] font-medium text-zinc-900 paper:text-stone-900 dark:text-zinc-100">
                <Laptop className="h-4 w-4 shrink-0 text-zinc-700 paper:text-stone-700 dark:text-zinc-300" strokeWidth={1.8} />
                <span>Custom Software</span>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
                Dashboards, management systems, desktop utilities
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="border-t border-slate-200/70 paper:border-[#e2dcd0]/80 dark:border-zinc-800/70 midnight:border-slate-800/60" />

      {/* 3. Contributions Section */}
      <Reveal delay={250}>
        <section>
          <h2 className="text-[16px] font-medium tracking-normal text-zinc-900 paper:text-stone-900 dark:text-zinc-100 mb-3">
            GitHub Contributions
          </h2>
          <GithubContributions />
        </section>
      </Reveal>

      <div className="border-t border-slate-200/70 paper:border-[#e2dcd0]/80 dark:border-zinc-800/70 midnight:border-slate-800/60" />

      {/* 4. Education Section */}
      <Reveal delay={310}>
        <section>
          <h2 className="text-[16px] font-medium tracking-normal text-zinc-900 paper:text-stone-900 dark:text-zinc-100 mb-3">
            Education
          </h2>
          <p className="text-[16px] leading-relaxed text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
            Currently studying{" "}
            <span className="text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
              Information Technology
            </span>{" "}
            at{" "}
            <span className="font-medium text-zinc-900 paper:text-stone-900 dark:text-zinc-100 whitespace-nowrap">
              <Image
                src="/NicePng_cross-logo-png_784544.png"
                alt="Holy Cross of Davao College logo"
                width={20}
                height={20}
                className="inline-block h-5 w-5 object-contain align-[-4px] mr-1.5"
              />
              <span className="underline-offset-4 hover:underline">
                Holy Cross of Davao College
              </span>
            </span>
            . Not finished learning. Not planning to be, either.
          </p>
        </section>
      </Reveal>
    </div>
  );
}