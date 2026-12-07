import Image from "next/image";
import { Smartphone, Globe, Laptop } from "lucide-react";
import GithubContributions from "@/components/GithubContributions";

export default function About() {
  return (
    <div className="w-full text-left space-y-8">
      {/* Education Section */}
      <section>
        <h2 className="text-lg font-medium tracking-normal text-zinc-900 dark:text-zinc-100 mb-3">
          Education
        </h2>
        <p className="text-[16px] leading-relaxed text-zinc-500 dark:text-zinc-400">
          Currently learning as an{" "}
          <span className="text-zinc-500 dark:text-zinc-400">
            Information Technology
          </span>{" "}
          student at{" "}
          <span className="font-medium text-zinc-900 dark:text-zinc-100 whitespace-nowrap">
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

      <div className="border-t border-zinc-200/70 dark:border-zinc-800/70" />

      {/* What I Do Section */}
      <section>
        <h2 className="text-lg font-medium tracking-normal text-zinc-900 dark:text-zinc-100 mb-3">
          Services I Offer
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-800/40 p-4">
            <h3 className="flex items-center gap-2 text-[14px] font-medium text-zinc-900 dark:text-zinc-100">
              <Smartphone className="h-4 w-4 shrink-0 text-zinc-700 dark:text-zinc-300" strokeWidth={1.8} />
              <span>Mobile Apps</span>
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              Fast, reliable mobile applications and everyday utilities built for smooth efficient use.
            </p>
          </div>


          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-800/40 p-4">
            <h3 className="flex items-center gap-2 text-[14px] font-medium text-zinc-900 dark:text-zinc-100">
              <Globe className="h-4 w-4 shrink-0 text-zinc-700 dark:text-zinc-300" strokeWidth={1.8} />
              <span>Websites</span>
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              Landing pages, portfolios, and full-stack web platforms designed to be clean and responsive.
            </p>
          </div>

          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-800/40 p-4">
            <h3 className="flex items-center gap-2 text-[14px] font-medium text-zinc-900 dark:text-zinc-100">
              <Laptop className="h-4 w-4 shrink-0 text-zinc-700 dark:text-zinc-300" strokeWidth={1.8} />
              <span>Softwares</span>
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              Dashboards, custom systems, and desktop utilities that make managing data effortless.
            </p>
          </div>
        </div>
      </section>

      <div className="border-t border-zinc-200/70 dark:border-zinc-800/70" />

      {/* Know Me Section */}
      <section>
        <h2 className="text-lg font-medium tracking-normal text-zinc-900 dark:text-zinc-100 mb-3">
          Know Me
        </h2>
        <div className="space-y-3 text-[16px] leading-relaxed text-zinc-500 dark:text-zinc-400">
          <p>
            Outside of school and building projects, I spend time looking for new modern tools, studying apps, websites, system, UX principles, and exploring different ideas to see what makes real product feels natural.
          </p>
          <p>
            I like keeping things simple, clean layouts, fast load times, and lightweight apps that work without unnecessary bloat.
          </p>
        </div>
      </section>

      <div className="border-t border-zinc-200/70 dark:border-zinc-800/70" />

      {/* Contributions Section */}
      <section>
        <h2 className="text-lg font-medium tracking-normal text-zinc-900 dark:text-zinc-100 mb-3">
          Github Contributions
        </h2>
        <GithubContributions />
      </section>
    </div>
  );
}