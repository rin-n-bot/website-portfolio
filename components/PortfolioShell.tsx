"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  Home,
  Layers,
  Mail,
  X,
  type LucideIcon,
} from "lucide-react";
import { Send } from "jiggicons-react";
import Projects, {
  ProjectHoverModal,
  ProjectLogo,
  REPO_URLS,
  projects,
  type ProjectItem,
} from "@/components/Projects";
import CoverflowGallery from "@/components/CoverflowGallery";
import ThemeToggle from "@/components/ThemeToggle";
import Reveal from "@/components/Reveal";
import TechStacks from "@/components/TechStacks";
import GlyphTumbler from "@/components/GlyphTumbler";

const CONTACT_EMAIL = "rinnmntzk@gmail.com";

type SideTabId = "home" | "services" | "journey" | "skills";
type ServiceId = "web" | "mobile" | "ui";

const SIDE_TABS: {
  id: SideTabId;
  label: string;
  icon: LucideIcon;
}[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "services", label: "Services", icon: Briefcase },
  { id: "journey", label: "Journey", icon: BookOpen },
  { id: "skills", label: "Skills", icon: Layers },
];

interface ServiceSpec {
  id: ServiceId;
  title: string;
}

const SERVICE_SPECS: ServiceSpec[] = [
  {
    id: "web",
    title: "Web Apps",
  },
  {
    id: "mobile",
    title: "Mobile Apps",
  },
  {
    id: "ui",
    title: "UI & Prototyping",
  },
];

interface ProcessStep {
  step: string;
  label: string;
  detail: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    label: "Scope",
    detail: "Clarify goals, core features, and timeline.",
  },
  {
    step: "02",
    label: "Wireframe",
    detail: "Map screens and layout structure before coding.",
  },
  {
    step: "03",
    label: "Build",
    detail: "Develop clean, tested features in steady steps.",
  },
  {
    step: "04",
    label: "Ship",
    detail: "Polish details, verify flows, and hand off ready.",
  },
];

interface EducationEntry {
  school: string;
  period: string;
  note: string;
}

const EDUCATION_ITEMS: EducationEntry[] = [
  {
    school: "Holy Cross of Davao College",
    period: "2024 - Present",
    note: "I'm currently pursuing a Bachelor of Science in Information Technology, picking up useful skills along the way.",
  },
];

interface JournalEntry {
  company: string;
  year: string;
  role: string;
  note: string;
}

const TOUR_JOURNAL: JournalEntry[] = [
  {
    company: "Jairosoft",
    year: "2026",
    role: "Software engineering team visit",
    note: "They walked us through their day-to-day workflow, how tasks move, and how code gets reviewed, what stood out most was how a remote team still pulls off real teamwork and steady shipping without meeting each other in person.",
  },
  {
    company: "PLDT",
    year: "2026",
    role: "Telecom & network operations visit",
    note: "We got a closer look at how a data center is physically and operationally secured, how teams run daily checks behind the scenes, and the layers of redundancy that keep everyday connectivity up.",
  },
];

interface FaqItem {
  question: string;
  tag: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What am I usually up to when I'm offline?",
    tag: "Offline",
    answer:
      "Exploring new things, tools and modern practices, also doing chores and errands, or even watching anime and playing games like Dota 2. I like staying curious without being glued to a code editor all day.",
  },
  {
    question: "What matters to me when building?",
    tag: "Style",
    answer:
      "UX-driven decisions, making the product easy to use with minimal UI and fast performance so nothing gets in the user's way, while keeping solid security baked in from the start.",
  },
  {
    question: "Solo or team?",
    tag: "Workflow",
    answer:
      "Either works. Solo lets me focus deeply on the details, while small teams are great when everyone has a clear role.",
  },
  {
    question: "How do we usually stay in touch during a project?",
    tag: "Updates",
    answer:
      "We can keep things simple over email or X. I'll send quick check-ins with screenshots or a preview link as things come together, no long meetings or unnecessary back and forth unless needed.",
  },
  {
    question: "How does pricing work?",
    tag: "Pricing",
    answer:
      "It depends on what you need and how big the project is. Tell me what you're aiming for and your budget, and we can agree on something fair upfront. I'd rather tell you plainly what fits your budget or if something isn't worth building yet, than sell you on things you don't actually need.",
  },
];

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type ApiResponse = {
  total: { lastYear: number };
  contributions: ContributionDay[];
  fallback?: boolean;
};

const CACHE_KEY = "github_contributions_fallback_v1";

const TOUR_SLIDES: string[] = [
  "/10724.jpg",
  "/10728.jpg",
  "/10739.jpg",
  "/10743.jpg",
  "/10745.jpg",
];

const GREEN_LEVELS: Record<number, string> = {
  0: "bg-ink/8",
  1: "bg-[#bbf7d0] dark:bg-[#165b33]",
  2: "bg-[#86efac] dark:bg-[#1b8a46]",
  3: "bg-[#4ade80] dark:bg-[#26a641]",
  4: "bg-[#22c55e] dark:bg-[#39d353]",
};

function FaqSection({ onAskDirectly }: { onAskDirectly: () => void }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [indicator, setIndicator] = useState({
    top: 0,
    height: 0,
    visible: false,
  });

  const listRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  const toggleIdx = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  useEffect(() => {
    const container = listRef.current;
    const row = hoveredIdx !== null ? rowRefs.current[hoveredIdx] : null;

    if (!container || !row) {
      setIndicator((prev) => ({ ...prev, visible: false }));
      return;
    }

    let rafId = 0;

    const sync = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const containerRect = container.getBoundingClientRect();
        const rowRect = row.getBoundingClientRect();

        setIndicator({
          top: rowRect.top - containerRect.top,
          height: rowRect.height,
          visible: true,
        });
      });
    };

    sync();

    const observer = new ResizeObserver(sync);
    observer.observe(row);
    observer.observe(container);
    window.addEventListener("resize", sync);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, [hoveredIdx, openIdx]);

  return (
    <section
      aria-labelledby="faq-heading"
      className="mt-16 space-y-6 tracking-[-0.015em]"
    >
      <h2
        id="faq-heading"
        className="text-base font-bold tracking-[-0.02em] text-ink"
      >
        Good to know
      </h2>

      <div
        ref={listRef}
        onMouseLeave={() => setHoveredIdx(null)}
        className="relative -mx-3.5 flex flex-col gap-1.5"
      >
        {/* Height tracks the row directly; transform glides between rows */}
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(0, ${indicator.top}px, 0)`,
            height: `${indicator.height}px`,
          }}
          className={`pointer-events-none absolute top-0 left-0 w-full rounded-xl bg-ink/6 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            indicator.visible ? "opacity-100" : "opacity-0"
          }`}
        />

        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;

          return (
            <div
              key={item.question}
              ref={(el) => {
                rowRefs.current[idx] = el;
              }}
              onMouseEnter={() => setHoveredIdx(idx)}
              className={`relative z-10 rounded-xl transition-colors duration-200 ease-out ${
                isOpen && hoveredIdx !== idx ? "bg-ink/4" : "bg-transparent"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                className="flex w-full cursor-pointer items-center justify-start px-3.5 py-3 text-left text-[15px] font-bold leading-[1.55] tracking-[-0.015em] text-ink focus:outline-none"
              >
                <span className="inline-flex items-center gap-1.5">
                  <span>{item.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 shrink-0 text-mute transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-3.5 pb-3.5 text-sm font-bold leading-[1.65] tracking-[-0.015em] text-mute">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className="pt-2 text-base font-bold leading-[1.65] tracking-[-0.015em] text-mute">
        Something specific on your mind?{" "}
        <button
          type="button"
          onClick={onAskDirectly}
          className="cursor-pointer text-base font-bold tracking-[-0.015em] text-ink underline decoration-mute/50 underline-offset-4 transition-colors hover:decoration-ink"
        >
          You can ask me.
        </button>
      </p>
    </section>
  );
}

function ServiceIllustration({ id }: { id: ServiceId }) {
  if (id === "web") {
    return (
      <svg
        viewBox="0 0 180 104"
        className="h-24 w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="8"
          y="10"
          width="164"
          height="84"
          rx="10"
          className="fill-ink/6 stroke-ink/15"
          strokeWidth="1.2"
        />
        <circle cx="21" cy="22" r="2.5" className="fill-ink/35" />
        <circle cx="29" cy="22" r="2.5" className="fill-ink/20" />
        <circle cx="37" cy="22" r="2.5" className="fill-ink/20" />
        <line
          x1="8"
          y1="32"
          x2="172"
          y2="32"
          className="stroke-ink/12"
          strokeWidth="1"
        />
        <rect
          x="18"
          y="40"
          width="36"
          height="44"
          rx="5"
          className="fill-ink/8"
        />
        <rect
          x="24"
          y="47"
          width="24"
          height="4"
          rx="2"
          className="fill-ink/35"
        />
        <rect
          x="24"
          y="56"
          width="18"
          height="4"
          rx="2"
          className="fill-ink/20"
        />
        <rect
          x="24"
          y="65"
          width="21"
          height="4"
          rx="2"
          className="fill-ink/20"
        />
        <rect
          x="62"
          y="40"
          width="100"
          height="20"
          rx="5"
          className="fill-ink/8"
        />
        <rect
          x="70"
          y="47"
          width="42"
          height="6"
          rx="3"
          className="fill-ink/45"
        />
        <circle cx="148" cy="50" r="4" className="fill-ink/30" />
        <rect
          x="62"
          y="66"
          width="47"
          height="18"
          rx="5"
          className="fill-ink/8"
        />
        <rect
          x="115"
          y="66"
          width="47"
          height="18"
          rx="5"
          className="fill-ink/12"
        />
        <path
          d="M70 77h22M123 75h30"
          className="stroke-ink/30"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === "mobile") {
    return (
      <svg
        viewBox="0 0 180 104"
        className="h-24 w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="58"
          y="8"
          width="64"
          height="88"
          rx="12"
          className="fill-ink/8 stroke-ink/20"
          strokeWidth="1.4"
        />
        <rect
          x="78"
          y="14"
          width="24"
          height="3"
          rx="1.5"
          className="fill-ink/25"
        />
        <rect
          x="66"
          y="24"
          width="48"
          height="24"
          rx="5"
          className="fill-ink/12"
        />
        <rect
          x="72"
          y="30"
          width="24"
          height="4"
          rx="2"
          className="fill-ink/45"
        />
        <rect
          x="72"
          y="38"
          width="34"
          height="4"
          rx="2"
          className="fill-ink/20"
        />
        <rect
          x="66"
          y="54"
          width="22"
          height="26"
          rx="5"
          className="fill-ink/10"
        />
        <rect
          x="92"
          y="54"
          width="22"
          height="26"
          rx="5"
          className="fill-ink/10"
        />
        <path
          d="M20 34h28M132 68h28"
          className="stroke-ink/20"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <circle cx="20" cy="34" r="3.5" className="fill-ink/35" />
        <circle cx="160" cy="68" r="3.5" className="fill-ink/35" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 104"
      className="h-24 w-full"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="16"
        y="14"
        width="148"
        height="76"
        rx="10"
        className="fill-ink/6 stroke-ink/15"
        strokeWidth="1.2"
      />
      <path
        d="M16 52h148M90 14v76"
        className="stroke-ink/10"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <rect
        x="28"
        y="25"
        width="52"
        height="20"
        rx="5"
        className="fill-ink/12 stroke-ink/35"
        strokeWidth="1.2"
      />
      <rect x="26" y="23" width="4" height="4" className="fill-ink/60" />
      <rect x="78" y="23" width="4" height="4" className="fill-ink/60" />
      <rect x="26" y="43" width="4" height="4" className="fill-ink/60" />
      <rect x="78" y="43" width="4" height="4" className="fill-ink/60" />
      <rect x="102" y="26" width="48" height="8" rx="4" className="fill-ink/25" />
      <rect x="102" y="39" width="32" height="6" rx="3" className="fill-ink/15" />
      <rect
        x="28"
        y="61"
        width="122"
        height="18"
        rx="5"
        className="fill-ink/10"
      />
    </svg>
  );
}

function VerifiedBadge({
  className = "h-4.25 w-4.25",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-label="Verified"
      className={`${className} shrink-0`}
      fill="none"
    >
      <path
        transform="translate(0 -0.5)"
        d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484Z"
        fill="#1d9bf0"
      />
      <path
        d="m8.4 12.3 2.4 2.4 4.9-5.1"
        stroke="#ffffff"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function XHoverCard() {
  return (
    <div
      role="tooltip"
      className="pointer-events-none invisible absolute bottom-full left-1/2 z-50 w-72 -translate-x-1/2 pb-3 opacity-0 transition-all duration-200 ease-out group-hover:visible group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:visible group-focus-within:pointer-events-auto group-focus-within:opacity-100"
    >
      <div className="translate-y-1.5 overflow-hidden rounded-2xl bg-page shadow-[0_8px_20px_rgba(0,0,0,0.12)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.45)] transition-transform duration-200 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0">
        <div className="flex items-stretch bg-ink/6">
          <div className="relative w-24 shrink-0 overflow-hidden">
            <img
              src="ahrone.png"
              alt="Ahrone Ambasan"
              className="h-full w-full object-cover [mask-image:linear-gradient(to_right,black_55%,transparent_100%)]"
            />
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="absolute bottom-2.5 left-2.5 h-3.5 w-3.5 text-black"
              fill="currentColor"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-between px-3.5 py-3 text-left tracking-[-0.015em]">
            <div>
              <div className="flex items-center gap-1 text-[13px] font-bold leading-tight tracking-[-0.015em] text-ink">
                <span className="truncate tracking-[-0.015em]">rin-n-bot</span>
                <VerifiedBadge className="h-3.5 w-3.5" />
              </div>
              <div className="text-[13px] font-bold tracking-[-0.015em] text-mute">
                @mntzkrin
              </div>

              <div className="mt-2.5 space-y-0.5 text-[13px] font-bold leading-[1.4] tracking-[-0.015em]">
                <div className="text-ink tracking-[-0.015em]">
                  wanna build something?
                </div>
                <a
                  href="https://github.com/rin-n-bot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-[#1d9bf0] tracking-[-0.015em] hover:underline"
                >
                  github.com/rin-n-bot
                </a>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-3 border-t border-ink/10 pt-2.5 text-xs tracking-[-0.015em] tabular-nums">
              <span className="tracking-[-0.015em]">
                <strong className="font-bold text-ink tracking-[-0.015em]">
                  9
                </strong>{" "}
                <span className="font-bold text-mute tracking-[-0.015em]">
                  Following
                </span>
              </span>
              <span className="tracking-[-0.015em]">
                <strong className="font-bold text-ink tracking-[-0.015em]">
                  0
                </strong>{" "}
                <span className="font-bold text-mute tracking-[-0.015em]">
                  Followers
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GitHubHoverCard() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;

    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached) as ApiResponse;
          if (parsed?.contributions?.length) {
            setData((prev) => prev ?? parsed);
          }
        }
      } catch {
        // Ignore storage read errors
      }
    });

    fetch("/api/contributions")
      .then((res) =>
        res.ok ? res.json() : Promise.reject(new Error("API error"))
      )
      .then((json: ApiResponse) => {
        if (!active) return;
        if (json?.contributions?.length) {
          setData(json);
          const live = !json.fallback;
          setIsLive(live);
          if (live) {
            try {
              localStorage.setItem(CACHE_KEY, JSON.stringify(json));
            } catch {
              // Ignore storage quota errors
            }
          }
        } else {
          setIsLive(false);
        }
      })
      .catch(() => {
        if (active) setIsLive(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const allWeeks: (ContributionDay | null)[][] = [];
  if (data?.contributions?.length) {
    const firstDay = new Date(data.contributions[0].date).getUTCDay();
    const padded: (ContributionDay | null)[] = [
      ...Array(firstDay).fill(null),
      ...data.contributions,
    ];
    for (let i = 0; i < padded.length; i += 7) {
      allWeeks.push(padded.slice(i, i + 7));
    }
  }

  const visibleWeeks =
    allWeeks.length > 0
      ? allWeeks.slice(-18)
      : Array.from({ length: 18 }, () =>
          Array<ContributionDay | null>(7).fill(null)
        );

  const totalText =
    isLive && data
      ? `${data.total.lastYear.toLocaleString()} contributions this year`
      : "GitHub Contributions";

  return (
    <div
      role="tooltip"
      className="pointer-events-none invisible absolute bottom-full left-1/2 z-50 w-76 -translate-x-1/2 pb-3 opacity-0 transition-all duration-200 ease-out group-hover:visible group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:visible group-focus-within:pointer-events-auto group-focus-within:opacity-100"
    >
      <div className="translate-y-1.5 overflow-hidden rounded-2xl bg-page shadow-[0_8px_20px_rgba(0,0,0,0.12)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.45)] transition-transform duration-200 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0">
        <div className="bg-ink/6 p-3.5">
          <div className="grid w-full grid-flow-col auto-cols-fr gap-1 [mask-image:linear-gradient(to_right,transparent_0%,black_20%)]">
            {visibleWeeks.map((week, wIdx) => (
              <div key={wIdx} className="grid grid-rows-7 gap-1">
                {Array.from({ length: 7 }).map((_, dIdx) => {
                  const day = week[dIdx];
                  const level = day?.level ?? 0;
                  return (
                    <div
                      key={dIdx}
                      title={
                        day
                          ? `${day.count} contribution${
                              day.count === 1 ? "" : "s"
                            } on ${day.date}`
                          : ""
                      }
                      className={`aspect-square w-full rounded-xs transition-colors ${
                        day ? GREEN_LEVELS[level] : "bg-ink/8"
                      }`}
                    />
                  );
                })}
              </div>
            ))}
          </div>

          <a
            href="https://github.com/rin-n-bot"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center gap-2.5 text-left transition-opacity hover:opacity-85"
          >
            <img
              src="https://github.com/rin-n-bot.png"
              alt="rin-n-bot GitHub avatar"
              className="h-7 w-7 shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0 leading-tight tracking-[-0.015em]">
              <div className="truncate text-[13px] font-bold tracking-[-0.015em] text-ink">
                @rin-n-bot
              </div>
              <div className="text-xs font-bold tracking-[-0.015em] tabular-nums text-mute">
                {totalText}
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}

function InlineProjectPill({ project }: { project: ProjectItem }) {
  return (
    <span className="group relative inline-flex align-middle">
      <a
        href={REPO_URLS[project.id]}
        target="_blank"
        rel="noreferrer"
        className=" inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-sm font-bold tracking-[-0.015em] text-ink transition-colors"
      >
        <ProjectLogo id={project.id} size="sm" />
        <span className="tracking-[-0.015em]">{project.label}</span>
      </a>
      <ProjectHoverModal project={project} />
    </span>
  );
}

function ContactModal({
  open,
  initialSubject,
  onClose,
}: {
  open: boolean;
  initialSubject?: string;
  onClose: () => void;
}) {
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(initialSubject ?? "");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    if (open) {
      rafId = requestAnimationFrame(() => {
        rafId = requestAnimationFrame(() => {
          setVisible(true);
        });
      });
    } else {
      timerId = setTimeout(() => {
        setVisible(false);
      }, 0);
    }

    return () => {
      cancelAnimationFrame(rafId);
      if (timerId) clearTimeout(timerId);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanSubject =
      subject.trim() || `Project Inquiry from ${name.trim() || "Visitor"}`;
    const bodyLines = [
      name.trim() ? `From: ${name.trim()}` : "",
      email.trim() ? `Email: ${email.trim()}` : "",
      "",
      message.trim(),
    ]
      .filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""))
      .join("\n");

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      CONTACT_EMAIL
    )}&su=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(bodyLines)}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const handleResetAndClose = () => {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setSent(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      aria-hidden={!open}
      onClick={handleResetAndClose}
      className={`fixed inset-0 z-50 flex items-center justify-center px-6 py-10 transition-all duration-300 ease-out ${
        open && visible
          ? "bg-black/40 dark:bg-black/60 backdrop-blur-[2px] opacity-100"
          : "bg-black/0 backdrop-blur-none opacity-0 pointer-events-none invisible"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-115 overflow-hidden rounded-2xl bg-page shadow-[0_12px_28px_rgba(0,0,0,0.14)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.45)] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open && visible
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-2 scale-[0.985] opacity-0"
        }`}
      >
        <div className="bg-ink/6 p-6 tracking-[-0.015em]">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-0.5">
              <h2
                id="contact-modal-title"
                className="text-base font-bold tracking-[-0.02em] text-ink"
              >
                Work with me
              </h2>
              <p className="text-sm font-bold tracking-[-0.015em] text-mute">
                Send a quick note about your project or idea.
              </p>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close modal"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-mute transition-colors hover:bg-ink/14 hover:text-ink cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {sent ? (
            <div className="mt-6 space-y-5 py-2 tracking-[-0.015em]">
              <div className="flex items-start gap-3 rounded-xl bg-ink/8 p-4">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-page">
                  <Check className="h-3 w-3" />
                </span>
                <div className="space-y-1 text-sm tracking-[-0.015em]">
                  <div className="font-bold tracking-[-0.015em] text-ink">
                    Compose window opened
                  </div>
                  <p className="font-bold leading-normal tracking-[-0.015em] text-mute">
                    Your message details were prefilled for{" "}
                    <span className="text-ink tracking-[-0.015em]">
                      {CONTACT_EMAIL}
                    </span>
                    . Finish sending whenever you&rsquo;re ready.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="rounded-full px-3.5 py-1.5 text-sm font-bold tracking-[-0.015em] text-mute transition-colors hover:bg-ink/14 hover:text-ink cursor-pointer"
                >
                  Edit message
                </button>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="rounded-full bg-ink px-4 py-1.5 text-sm font-bold tracking-[-0.015em] text-page transition-opacity hover:opacity-90 cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-5 space-y-3.5 tracking-[-0.015em]"
            >
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="space-y-1">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold tracking-[-0.015em] text-mute"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-ink/8 px-3 py-2 text-sm font-medium tracking-[-0.015em] text-ink placeholder:tracking-[-0.015em] placeholder:text-muted transition-colors hover:bg-ink/14 focus:bg-ink/14 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold tracking-[-0.015em] text-mute"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-ink/8 px-3 py-2 text-sm font-medium tracking-[-0.015em] text-ink placeholder:tracking-[-0.015em] placeholder:text-muted transition-colors hover:bg-ink/14 focus:bg-ink/14 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-bold tracking-[-0.015em] text-mute"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Web app, mobile build, or collaboration"
                  className="w-full rounded-xl bg-ink/8 px-3 py-2 text-sm font-medium tracking-[-0.015em] text-ink placeholder:tracking-[-0.015em] placeholder:text-muted transition-colors hover:bg-ink/14 focus:bg-ink/14 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold tracking-[-0.015em] text-mute"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me a bit about what you're building, timeline, or goals..."
                  className="w-full resize-none rounded-xl bg-ink/8 px-3 py-2 text-[14px] font-medium leading-normal tracking-[-0.015em] text-ink placeholder:tracking-[-0.015em] placeholder:text-muted transition-colors hover:bg-ink/14 focus:bg-ink/14 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                    subject.trim() || "Project Inquiry"
                  )}`}
                  className="text-xs font-bold tracking-[-0.015em] text-muted transition-colors hover:text-ink"
                >
                  Open Mail App
                </a>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="rounded-full px-3.5 py-1.5 text-sm font-bold tracking-[-0.015em] text-mute transition-colors hover:bg-ink/14 hover:text-ink cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-sm font-bold tracking-[-0.015em] text-page transition-opacity hover:opacity-90 cursor-pointer"
                  >
                    <Send className="h-4.5 w-4.5" />
                    <span className="tracking-[-0.015em]">Send</span>
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function ServicesVisualShowcase() {
  return (
    <div className="tracking-[-0.015em]">
      {/* 3 static non-clickable service cards with SVG illustrations and stack tags */}
      <Reveal delay={120} duration={850}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {SERVICE_SPECS.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between gap-3 rounded-2xl bg-ink/6 p-3.5 text-left"
            >
              <div className="space-y-3">
                <ServiceIllustration id={service.id} />

                <div className="space-y-0.5 px-0.5">
                  <div className="text-[15px] font-bold leading-[1.55] tracking-[-0.015em] text-ink">
                    {service.title}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* How I work steps without line or dots */}
      <Reveal delay={200} duration={850}>
        <div className="mt-16 space-y-6">
          <h3 className="text-base font-bold tracking-[-0.02em] text-ink">
            How I work
          </h3>
          <p className="text-base font-bold leading-[1.65] tracking-[-0.015em] text-mute">
            Every project moves in clear stages. I define the scope upfront, check
            in often as screens and features come together, wrap up with a tested
            and ready-to-use.
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="space-y-1">
                <div className="flex items-center gap-2 text-[15px] font-bold leading-[1.55] tracking-[-0.015em]">
                  <span className="text-faint tabular-nums">{item.step}</span>
                  <span className="text-ink">{item.label}</span>
                </div>
                <p className="text-sm font-bold leading-[1.65] tracking-[-0.015em] text-mute">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function JourneySection() {
  const [openVisit, setOpenVisit] = useState<number | null>(null);
  const [hoveredVisit, setHoveredVisit] = useState<number | null>(null);
  const [indicator, setIndicator] = useState({
    top: 0,
    height: 0,
    visible: false,
  });

  const listRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  const toggleVisit = (idx: number) => {
    setOpenVisit((prev) => (prev === idx ? null : idx));
  };

  useEffect(() => {
    const container = listRef.current;
    const row = hoveredVisit !== null ? rowRefs.current[hoveredVisit] : null;

    if (!container || !row) {
      setIndicator((prev) => ({ ...prev, visible: false }));
      return;
    }

    let rafId = 0;

    const sync = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const containerRect = container.getBoundingClientRect();
        const rowRect = row.getBoundingClientRect();

        setIndicator({
          top: rowRect.top - containerRect.top,
          height: rowRect.height,
          visible: true,
        });
      });
    };

    sync();

    const observer = new ResizeObserver(sync);
    observer.observe(row);
    observer.observe(container);
    window.addEventListener("resize", sync);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, [hoveredVisit, openVisit]);

  return (
    <section className="space-y-14">
      <Reveal delay={60} duration={850}>
        <header className="space-y-6">
          <h2 className="text-base font-bold tracking-[-0.02em] text-ink">
            Journey
          </h2>
          <p className="text-base font-bold leading-[1.65] tracking-[-0.015em] text-mute">
            Where I&apos;ve been, what I&apos;ve learned, and where it&apos;s
            heading. Not finished learning, Not planning to be either.
          </p>
        </header>
      </Reveal>

      {/* Education: index-ledger row */}
      <Reveal delay={130} duration={850}>
        <div className="space-y-4">
          <h3 className="text-base font-bold tracking-[-0.02em] text-ink">
            My Education
          </h3>

          <div className="divide-y divide-ink/10">
            {EDUCATION_ITEMS.map((item) => (
              <div
                key={item.school}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[7.5rem_1fr] sm:gap-6"
              >
                <div className="pt-0.5 text-[15px] font-bold tracking-[-0.015em] text-faint tabular-nums">
                  {item.period}
                </div>
                <div className="space-y-1">
                  <div className="text-[15px] font-bold leading-[1.55] tracking-[-0.015em] text-ink">
                    {item.school}
                  </div>
                  <p className="text-sm font-bold leading-[1.65] tracking-[-0.015em] text-mute">
                    {item.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Visits / Tour: gliding-indicator disclosure matching Good to know, keeping ledger indent */}
      <Reveal delay={200} duration={850}>
        <div className="space-y-5">
          <h3 className="text-base font-bold tracking-[-0.02em] text-ink">
            Visits / Tour
          </h3>

          <div
            ref={listRef}
            onMouseLeave={() => setHoveredVisit(null)}
            className="relative -mx-3.5 flex flex-col gap-1.5"
          >
            <div
              aria-hidden="true"
              style={{
                transform: `translate3d(0, ${indicator.top}px, 0)`,
                height: `${indicator.height}px`,
              }}
              className={`pointer-events-none absolute top-0 left-0 w-full rounded-xl bg-ink/6 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                indicator.visible ? "opacity-100" : "opacity-0"
              }`}
            />

            {TOUR_JOURNAL.map((entry, idx) => {
              const isOpen = openVisit === idx;

              return (
                <div
                  key={entry.company}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setHoveredVisit(idx)}
                  className={`relative z-10 rounded-xl transition-colors duration-200 ease-out ${
                    isOpen && hoveredVisit !== idx
                      ? "bg-ink/4"
                      : "bg-transparent"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleVisit(idx)}
                    onFocus={() => setHoveredVisit(idx)}
                    onBlur={() => setHoveredVisit(null)}
                    className="grid w-full cursor-pointer grid-cols-1 items-baseline gap-1.5 px-3.5 py-3 text-left sm:grid-cols-[7.5rem_1fr] sm:gap-6 focus:outline-none"
                  >
                    <span className="text-[15px] font-bold tracking-[-0.015em] text-faint tabular-nums">
                      {entry.year}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[15px] font-bold leading-[1.55] tracking-[-0.015em] text-ink">
                      <span>{entry.company}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 shrink-0 text-mute transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-3.5 pb-3.5 text-sm font-bold leading-[1.65] tracking-[-0.015em] text-mute sm:pl-[9.875rem]">
                        {entry.note}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <Reveal delay={260} duration={900}>
            <CoverflowGallery slides={TOUR_SLIDES} />
          </Reveal>
        </div>
      </Reveal>
    </section>
  );
}

function TabViewContent({
  activeTab,
  onBack,
}: {
  activeTab: Exclude<SideTabId, "home">;
  onBack: () => void;
  onContactWithSubject: (subject: string) => void;
}) {
  return (
    <div key={activeTab} className="space-y-14 tracking-[-0.015em]">
      <Reveal delay={0} duration={750}>
        <div>
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-mute transition-colors hover:bg-ink/14 hover:text-ink cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
        </div>
      </Reveal>

      {activeTab === "services" && (
        <section className="space-y-14">
          <Reveal delay={60} duration={850}>
            <div className="space-y-6">
              <h2 className="text-base font-bold tracking-[-0.02em] text-ink">
                Services
              </h2>
              <p className="text-base font-bold leading-[1.65] tracking-[-0.015em] text-mute">
                Here&apos;s what I offer, practical web apps, mobile builds, and
                clean interfaces focused on clarity and smooth performance.
              </p>
            </div>
          </Reveal>
          <ServicesVisualShowcase />
        </section>
      )}

      {activeTab === "journey" && <JourneySection />}

      {activeTab === "skills" && (
        <section className="space-y-14">
          <Reveal delay={60} duration={850}>
            <div className="space-y-6">
              <h2 className="text-base font-bold tracking-[-0.02em] text-ink">
                Skills
              </h2>
              <p className="text-base font-bold leading-[1.65] tracking-[-0.015em] text-mute">
                Tools and stacks used across web, mobile, database, and network
                work.
              </p>
            </div>
          </Reveal>
          <Reveal delay={140} duration={900}>
            <TechStacks />
          </Reveal>
        </section>
      )}
    </div>
  );
}

export default function PortfolioShell() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState("");
  const [contactSession, setContactSession] = useState(0);
  const [activeSideTab, setActiveSideTab] = useState<SideTabId>("home");

  const taskflow = projects.find((p) => p.id === "taskflow")!;
  const crossrent = projects.find((p) => p.id === "crossrent")!;

  const handleOpenContact = (subject = "") => {
    setContactSubject(subject);
    setContactSession((prev) => prev + 1);
    setContactOpen(true);
  };

  const handleSelectTab = (tab: SideTabId) => {
    setActiveSideTab(tab);
  };

  const toggleOverrideClass =
    "[&>div]:!gap-3 [&>div]:!pr-0 [&>div>button]:!h-7 [&>div>button]:!w-7 [&>div>button]:!text-faint [&>div>button:hover]:!text-ink [&>div>button[aria-pressed='true']]:!text-ink [&>div>button_svg]:!h-5 [&>div>button_svg]:!w-5 [&>div>button_svg]:!transition-colors [&>div>button_svg]:!duration-200 [&>div>button:hover_svg]:!text-ink";

  return (
    <>
      {/* Desktop top-right section switcher + theme toggle */}
      <div className="fixed top-6 right-6 z-40 hidden sm:flex items-center gap-12">
        <nav aria-label="Section switcher">
          <div className="flex items-center gap-4 tracking-[-0.015em]">
            {SIDE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeSideTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(tab.id)}
                  title={tab.label}
                  aria-label={tab.label}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex h-7 w-7 cursor-pointer items-center justify-center transition-colors duration-200 hover:text-ink focus:outline-none ${
                    isActive ? "text-ink" : "text-faint"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </nav>

        <div className={toggleOverrideClass}>
          <ThemeToggle />
        </div>
      </div>

      {/* Added pb-28 on mobile so content & footer clear the floating bottom bar */}
      <div className="mx-auto flex w-full max-w-156 flex-col items-center px-6 pt-16 sm:pt-24 pb-28 sm:pb-20">
        <main className="w-full text-[15px] leading-[1.55] tracking-[-0.015em] font-medium text-mute text-pretty antialiased">
          {activeSideTab !== "home" ? (
            <TabViewContent
              activeTab={activeSideTab}
              onBack={() => setActiveSideTab("home")}
              onContactWithSubject={(subj) => handleOpenContact(subj)}
            />
          ) : (
            <>
              {/* 1. HERO / IDENTITY */}
              <header className="w-full">
                <Reveal delay={0} duration={850}>
                  <div className="space-y-0.5">
                    <h1 className="inline-flex items-center gap-1.5 text-base font-bold tracking-[-0.02em] text-ink">
                      <span className="tracking-[-0.02em]">Ahrone Ambasan</span>
                    </h1>
                    <p className="text-base font-bold leading-[1.65] tracking-[-0.015em] text-mute">
                      Full-Stack Developer
                    </p>
                  </div>
                </Reveal>

                {/* 2. ACTION BAR (Status Pill + Icons with Hover Cards) */}
                <Reveal delay={70} duration={850}>
                  <div className="mt-14 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleOpenContact("")}
                      className="inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-1 text-sm font-bold tracking-[-0.015em] text-page transition-opacity hover:opacity-90 cursor-pointer"
                    >
                      <span className="tracking-[-0.015em]">Work with me</span>
                    </button>

                    {/* X Icon + Floating Profile Card */}
                    <div className="group relative flex items-center">
                      <a
                        href="https://x.com"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="X"
                        className="text-ink hover:opacity-75 transition-opacity"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4.25 w-4.25"
                          fill="currentColor"
                        >
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      </a>
                      <XHoverCard />
                    </div>

                    {/* GitHub Icon + Floating Live Contribution Card */}
                    <div className="group relative flex items-center">
                      <a
                        href="https://github.com/rin-n-bot"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                        className="text-ink hover:opacity-75 transition-opacity"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4.5 w-4.5"
                          fill="currentColor"
                        >
                          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                        </svg>
                      </a>
                      <GitHubHoverCard />
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenContact("")}
                      aria-label="Send email"
                      className="text-ink hover:opacity-75 transition-opacity cursor-pointer"
                    >
                      <Mail className="h-4.25 w-4.25" />
                    </button>
                  </div>
                </Reveal>

                {/* 3. BIO WITH INLINE PROJECT PILLS */}
                <Reveal delay={140} duration={900}>
                  <div className="mt-14 space-y-6 text-base font-bold leading-[1.65] tracking-[-0.015em] text-mute">
                    <p className="tracking-[-0.015em]">
                      I build simple and lightweight web and mobile apps focused
                      on clean design and smooth performance.
                    </p>
                    <div className="tracking-[-0.015em]">
                      Couple of things I&rsquo;ve built on my own are{" "}
                      <InlineProjectPill project={taskflow} /> a team task
                      tracking and file reviews,{" "}
                      <InlineProjectPill project={crossrent} /> a campus
                      rental app and more.
                    </div>
                  </div>
                </Reveal>
              </header>

              {/* 4. PROJECTS SECTION */}
              <Reveal delay={200} duration={900}>
                <section className="mt-16 space-y-7">
                  <h2 className="text-base font-bold tracking-[-0.02em] text-ink">
                    Things I&apos;ve Built
                  </h2>
                  <Projects items={projects} />
                </section>
              </Reveal>

              {/* 5. FAQ SECTION */}
              <Reveal delay={260} duration={900}>
                <FaqSection onAskDirectly={() => handleOpenContact("Question")} />
              </Reveal>

              {/* 6. QUOTE SECTION */}
              <Reveal delay={320} duration={900}>
                <section className="mt-16">
                  <p className="text-base font-bold leading-[1.65] tracking-[-0.015em] text-mute">
                    &ldquo;Perfection is achieved, not when there is nothing more
                    to add, but when there is nothing left to take away.&rdquo;
                    -{" "}
                    <span className="text-ink">Antoine de Saint-Exupéry</span>
                  </p>
                </section>
              </Reveal>

              {/* 7. FOOTER */}
              <Reveal delay={380} duration={900}>
                <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 text-[13px] font-bold tracking-[-0.015em] text-faint">
                  <GlyphTumbler
                    size={32}
                    glyphs={["A", "S", "A", "K", "A", "4"]}
                    className="-translate-y-0.5"
                  />

                  <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1">
                    <span>© 2026 Ahrone Ambasan</span>
                  </div>
                </footer>
              </Reveal>
            </>
          )}
        </main>
      </div>

      {/* Mobile floating bottom bar (tabs + theme toggle, safe-area aware) */}
      <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 pb-[env(safe-area-inset-bottom)] sm:hidden pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-4 rounded-full border border-ink/10 bg-page/85 px-4 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.16)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.55)] backdrop-blur-md">
          <nav aria-label="Section switcher">
            <div className="flex items-center gap-3 tracking-[-0.015em]">
              {SIDE_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeSideTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelectTab(tab.id)}
                    title={tab.label}
                    aria-label={tab.label}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex h-7 w-7 cursor-pointer items-center justify-center transition-colors duration-200 hover:text-ink focus:outline-none ${
                      isActive ? "text-ink" : "text-faint"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </nav>

          <span aria-hidden="true" className="h-4 w-px bg-ink/15" />

          <div className={toggleOverrideClass}>
            <ThemeToggle placement="top" />
          </div>
        </div>
      </div>

      <ContactModal
        key={contactSession}
        open={contactOpen}
        initialSubject={contactSubject}
        onClose={() => setContactOpen(false)}
      />
    </>
  );
}