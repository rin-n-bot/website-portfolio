"use client";

import { Phone, Globe, Laptop } from "jiggicons-react";
import Reveal from "@/components/Reveal";

const services = [
  {
    title: "Mobile Apps",
    description: "Android, offline-first, cloud-synced, daily utilities",
    icon: Phone,
    delay: 160,
  },
  {
    title: "Websites",
    description: "Landing pages, portfolios, web apps, e-commerce, blogs",
    icon: Globe,
    delay: 240,
  },
  {
    title: "Custom Software",
    description: "Dashboards, management systems, desktop utilities, business tools",
    icon: Laptop,
    delay: 320,
  },
];

export default function About() {
  return (
    <div className="w-full text-left space-y-8">
      {/* 1. Intro / Approach Section */}
      <Reveal delay={0}>
        <section>
          <h2 className="text-[18px] sm:text-[15px] font-medium tracking-normal text-zinc-900 paper:text-stone-900 dark:text-zinc-100 mb-1">
            Philosophy
          </h2>
          <div className="space-y-3 text-[16px] sm:text-[15px] font-medium leading-relaxed text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
            <p>
              I believe the best products are built around how people actually use them, with clean interfaces, intuitive flows, and fast performance that solve real problems without unnecessary bloat.
            </p>
          </div>
        </section>
      </Reveal>

      <div className="border-t border-slate-200/70 paper:border-[#e2dcd0]/80 dark:border-zinc-800/70 midnight:border-slate-800/60" />

      {/* 2. Services Section */}
      <section>
        <Reveal delay={80}>
          <div className="mb-6">
            <h2 className="text-[18px] sm:text-[15px] font-medium tracking-normal text-zinc-900 paper:text-stone-900 dark:text-zinc-100 mb-1">
              Services I Offer
            </h2>
            <p className="mt-1.5 text-[16px] sm:text-[15px] font-medium leading-relaxed text-zinc-500 paper:text-stone-600 dark:text-zinc-400 midnight:text-slate-400">
              Here is how I can help bring your next idea from concept to launch.
            </p>
          </div>
        </Reveal>

        <ul className="space-y-5 mt-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={service.delay}>
                <li>
                  <h3 className="flex items-center gap-2.5 text-[16px] sm:text-[15px] font-medium text-zinc-900 paper:text-stone-900 dark:text-zinc-100 midnight:text-slate-100">
                    <Icon
                      size={18}
                      variant="solid"
                      className="shrink-0 text-zinc-700 paper:text-stone-700 dark:text-zinc-300 midnight:text-slate-300"
                      aria-hidden="true"
                    />
                    <span>{service.title}</span>
                  </h3>
                  <p className="mt-1 text-[16px] sm:text-[15px] font-medium leading-relaxed text-zinc-500 paper:text-stone-600 dark:text-zinc-400 midnight:text-slate-400">
                    {service.description}
                  </p>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </section>
    </div>
  );
}