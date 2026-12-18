"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export type ProjectId = "taskflow" | "crossrent" | "world-chess" | "sf-credit";
export type ProjectType = "Mobile App" | "Website" | "Software";

export const REPO_URLS: Record<ProjectId, string> = {
  taskflow: "https://github.com/rin-n-bot/taskflow-task-management-system",
  crossrent: "https://github.com/rin-n-bot/CrossRent",
  "world-chess": "https://github.com/rin-n-bot/chess-leaderboard-public-api",
  "sf-credit": "https://github.com/rin-n-bot/SF-Credit-Management-System",
};

export interface ProjectItem {
  id: ProjectId;
  label: string;
  subtitle: string;
  description: string;
  type: ProjectType;
  overview: string[];
  features: string[];
  stack: string;
  images: { src: string; alt: string }[];
  href?: string;
}

export function ProjectLogo({
  id,
  size = "md",
}: {
  id: ProjectId;
  size?: "sm" | "md";
}): ReactNode {
  const isSm = size === "sm";
  const wrapperClass = isSm
    ? "relative flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[6px] overflow-hidden bg-gradient-to-b from-[#38383d] via-[#222226] to-[#141417]"
    : "relative flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] overflow-hidden bg-gradient-to-b from-[#38383d] via-[#222226] to-[#141417]";

  const topLight = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-white/18 to-transparent"
    />
  );

  const svgSize = isSm ? "relative h-3.5 w-3.5" : "relative h-4.5 w-4.5";
  const crossSvgSize = isSm ? "relative h-3.5 w-3.5" : "relative h-5 w-5";

  switch (id) {
    case "taskflow":
      return (
        <span aria-hidden="true" className={wrapperClass}>
          {topLight}
          <svg viewBox="0 0 24 24" className={svgSize} fill="none">
            <rect
              x="4"
              y="4"
              width="16"
              height="16"
              rx="4.5"
              stroke="#e4e4e7"
              strokeWidth="1.9"
            />
            <path
              d="m8.2 12.2 2.5 2.5 5.1-5.4"
              stroke="#e4e4e7"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );

    case "crossrent":
      return (
        <span aria-hidden="true" className={wrapperClass}>
          {topLight}
          <svg viewBox="0 0 24 24" className={crossSvgSize} fill="none">
            <path
              d="M9.4 18.6 4.8 15.1V8.9L10.8 4.4v10.8"
              stroke="#e4e4e7"
              strokeWidth="2"
              strokeLinecap="butt"
              strokeLinejoin="miter"
            />
            <path
              d="M7.3 10.6h6.6"
              stroke="#e4e4e7"
              strokeWidth="2"
              strokeLinecap="butt"
            />
            <path
              d="M12.9 4.9 18.4 8.9v5.4l-2.3 1.7"
              stroke="#a1a1aa"
              strokeWidth="2"
              strokeLinecap="butt"
              strokeLinejoin="miter"
            />
            <path
              d="M8.3 17.8 13.4 13.9l5.1 3.9"
              stroke="#a1a1aa"
              strokeWidth="2"
              strokeLinecap="butt"
              strokeLinejoin="miter"
            />
            <rect x="11.9" y="16.9" width="1.25" height="1.25" fill="#e4e4e7" />
            <rect x="13.65" y="16.9" width="1.25" height="1.25" fill="#e4e4e7" />
            <rect x="11.9" y="18.65" width="1.25" height="1.25" fill="#e4e4e7" />
            <rect x="13.65" y="18.65" width="1.25" height="1.25" fill="#e4e4e7" />
          </svg>
        </span>
      );

    case "world-chess":
      return (
        <span aria-hidden="true" className={wrapperClass}>
          {topLight}
          <svg viewBox="0 0 24 24" className={svgSize} fill="none">
            <rect x="3" y="10" width="5" height="10" rx="1.2" fill="#52525b" />
            <text
              x="5.5"
              y="15.2"
              textAnchor="middle"
              fill="#e4e4e7"
              fontSize="4.6"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              2
            </text>
            <rect x="9.5" y="4" width="5" height="16" rx="1.2" fill="#d4d4d8" />
            <text
              x="12"
              y="10.2"
              textAnchor="middle"
              fill="#18181b"
              fontSize="4.8"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              1
            </text>
            <rect x="16" y="12.5" width="5" height="7.5" rx="1.2" fill="#3f3f46" />
            <text
              x="18.5"
              y="17.8"
              textAnchor="middle"
              fill="#d4d4d8"
              fontSize="4.6"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              3
            </text>
          </svg>
        </span>
      );

    case "sf-credit":
      return (
        <span aria-hidden="true" className={wrapperClass}>
          {topLight}
          <svg
            viewBox="0 0 24 24"
            className={svgSize}
            fill="none"
            stroke="#e4e4e7"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4.5 9.5 6 5.5h12l1.5 4" />
            <path d="M4.5 9.5a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0" />
            <path d="M6 12.2v6.3h12v-6.3" />
            <path d="M10.2 18.5v-3.8h3.6v3.8" />
          </svg>
        </span>
      );
  }
}

export function ProjectHoverModal({ project }: { project: ProjectItem }) {
  const previewImage = project.images[0];
  if (!previewImage) return null;

  return (
    <div
      role="tooltip"
      className="pointer-events-none invisible fixed-none absolute bottom-full left-1/2 z-50 -translate-x-1/2 pb-3 opacity-0 transition-all duration-200 ease-out group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
    >
      <div className="relative h-48 w-76 translate-y-1.5 scale-95 overflow-hidden rounded-xl shadow-[0_16px_40px_rgba(0,0,0,0.45)] transition-transform duration-200 ease-out group-hover:translate-y-0 group-hover:scale-100 group-focus-within:translate-y-0 group-focus-within:scale-100">
        <Image
          src={previewImage.src}
          alt={previewImage.alt}
          fill
          sizes="304px"
          className="object-cover"
        />
      </div>
    </div>
  );
}

export const projects: ProjectItem[] = [
  {
    id: "taskflow",
    label: "Taskflow",
    subtitle: "Team Task Manager",
    description: "Team task manager for tracking projects and file reviews.",
    type: "Software",
    href: "https://tflow.freedev.app",
    overview: [
      "Small teams often coordinate work across messy group chats, making it easy to lose track of who owns a task, which file is the latest version, and what still needs approval.",
      "TaskFlow gives admins, team leads, and members one shared workspace where tasks are assigned with clear deadlines, finished files are uploaded directly inside each task, and reviewers approve work or request changes in one thread.",
    ],
    features: [
      "Separate views for admins, managers, and team members.",
      "Built-in file uploads and revision review history on every task.",
      "Task board organized by overdue, due today, upcoming, and completed.",
    ],
    stack: "PHP, MySQL, JavaScript, CSS",
    images: [{ src: "/tfmu.png", alt: "TaskFlow team task manager dashboard" }],
  },
  {
    id: "crossrent",
    label: "Crossrent",
    subtitle: "Campus Rental App",
    description: "Campus item rental mobile app for HCDC students.",
    type: "Mobile App",
    overview: [
      "Students regularly need calculators, lab gear, or tech accessories for a single class or week, yet buying everything brand new is expensive and items sit unused afterward.",
      "CrossRent lets verified Holy Cross of Davao College students list idle items, message owners directly, and rent what they need safely on campus from pickup to return.",
    ],
    features: [
      "Restricted to verified HCDC student accounts for campus trust.",
      "Direct in-app chat to coordinate quick meetups between classes.",
      "Rental history tracking active, pending, and returned items.",
    ],
    stack: "React Native, Expo, TypeScript, Firebase",
    images: [
      { src: "/cross rent dash.png", alt: "CrossRent dashboard" },
      { src: "/cross rent msg.png", alt: "CrossRent messages" },
      { src: "/cross rent transc.png", alt: "CrossRent transactions" },
    ],
  },
  {
    id: "world-chess",
    label: "WCLB",
    subtitle: "Live Chess Standings",
    description: "Live chess player ratings and competitive standings tracker.",
    type: "Website",
    href: "https://worldchessldb.vercel.app",
    overview: [
      "Built out of a personal interest in competitive chess. Most rating sites feel crowded and dated, so this started as a weekend project to make following top players feel fast and modern.",
      "Live player ratings, rank movements, and competitive standings are laid out in a clean, readable table that works effortlessly on both desktop and phone screens.",
    ],
    features: [
      "High-contrast leaderboard designed for quick scanning.",
      "Live standings and rating updates without heavy page loads.",
    ],
    stack: "Next.js, TypeScript, Tailwind CSS",
    images: [{ src: "/worldchesslb.png", alt: "World Chess Leaderboard preview" }],
  },
  {
    id: "sf-credit",
    label: "SF Credit",
    subtitle: "Credit & Account Tracker",
    description: "Credit tracking, payment schedules, and account manager.",
    type: "Software",
    overview: [
      "Managing borrower balances, installment due dates, and partial payments on paper or scattered spreadsheets leads to calculation errors and missed follow-ups.",
      "This system keeps every customer account, payment schedule, and remaining balance organized in one dashboard that updates automatically whenever a payment is logged.",
    ],
    features: [
      "Clear overview of active accounts, collections, and upcoming due dates.",
      "Automatic balance updates for partial or full payments.",
      "Structured customer records built for fast daily lookup.",
    ],
    stack: "SQL",
    images: [{ src: "/sf dashboard.png", alt: "SF Credit Management System dashboard" }],
  },
];

export default function Projects({ items }: { items: ProjectItem[] }) {
  const [hoveredId, setHoveredId] = useState<ProjectId | null>(null);
  const [activeId, setActiveId] = useState<ProjectId | null>(items[0]?.id ?? null);

  const previewRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const currentTilt = useRef(0);
  const hasPosition = useRef(false);

  useEffect(() => {
    let rafId = 0;

    const animate = () => {
      const dx = targetPos.current.x - currentPos.current.x;
      const dy = targetPos.current.y - currentPos.current.y;

      currentPos.current.x += dx * 0.14;
      currentPos.current.y += dy * 0.14;

      const targetTilt = Math.max(-10, Math.min(10, dx * 0.16));
      currentTilt.current += (targetTilt - currentTilt.current) * 0.15;

      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) translate(20px, -50%) rotate(${currentTilt.current.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMouseEnter = (
    e: MouseEvent<HTMLDivElement>,
    project: ProjectItem
  ) => {
    targetPos.current = { x: e.clientX, y: e.clientY };
    if (!hasPosition.current || hoveredId === null) {
      currentPos.current = { x: e.clientX, y: e.clientY };
      hasPosition.current = true;
    }
    setHoveredId(project.id);
    setActiveId(project.id);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    targetPos.current = { x: e.clientX, y: e.clientY };
  };

  const isOpen = hoveredId !== null;

  return (
    <>
      <div
        className="flex flex-col gap-7"
        onMouseLeave={() => setHoveredId(null)}
      >
        {items.map((project) => {
          const isDimmed = hoveredId !== null && hoveredId !== project.id;
          const isLiveSite = Boolean(project.href);
          const linkUrl = project.href ?? REPO_URLS[project.id];

          return (
            <div
              key={project.id}
              className="group relative w-full"
              onMouseEnter={(e) => handleMouseEnter(e, project)}
              onMouseMove={handleMouseMove}
            >
              <a
                href={linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                onFocus={() => {
                  setHoveredId(project.id);
                  setActiveId(project.id);
                }}
                onBlur={() => setHoveredId(null)}
                className={`flex w-full items-center gap-3.5 px-3.5 text-left tracking-[-0.015em] focus:outline-none transition-all duration-300 ease-out ${
                  isDimmed ? "opacity-40 blur-[2px]" : "opacity-100 blur-0"
                }`}
              >
                <ProjectLogo id={project.id} size="md" />
                <div className="min-w-0 leading-[1.35] tracking-[-0.015em]">
                  <div className="inline-flex items-center gap-1 text-[15px] font-bold tracking-[-0.015em] text-ink">
                    <span>{project.label}</span>
                    {isLiveSite && (
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                    )}
                  </div>
                  <div className="text-sm font-bold tracking-[-0.015em] text-muted">
                    {project.subtitle}
                  </div>
                </div>
              </a>
            </div>
          );
        })}
      </div>

      {/* Fixed-size floating image with smooth follow, tilt, and crossfade */}
      <div
        ref={previewRef}
        aria-hidden={!isOpen}
        className="pointer-events-none fixed top-0 left-0 z-50 h-48 w-76 will-change-transform"
      >
        <div
          className={`relative h-full w-full overflow-hidden rounded-xl shadow-[0_16px_40px_rgba(0,0,0,0.45)] transition-all duration-300 ease-out ${
            isOpen
              ? "visible scale-100 opacity-100"
              : "invisible scale-95 opacity-0"
          }`}
        >
          {items.map((project) => {
            const isActive = activeId === project.id;
            const previewImage = project.images[0];
            if (!previewImage) return null;

            return (
              <Image
                key={project.id}
                src={previewImage.src}
                alt={previewImage.alt}
                fill
                sizes="304px"
                className={`object-cover transition-opacity duration-300 ease-out ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}