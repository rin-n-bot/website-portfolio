"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight as NextChevron,
  ArrowUpRight,
  Smartphone,
  Globe,
  Laptop,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/Reveal";

type ProjectId = "taskflow" | "crossrent" | "world-chess" | "sf-credit";
type ProjectType = "Mobile App" | "Website" | "Software";

const categoryIcons: Record<ProjectType, LucideIcon> = {
  "Mobile App": Smartphone,
  Website: Globe,
  Software: Laptop,
};

interface ProjectItem {
  id: ProjectId;
  label: string;
  description: string;
  type: ProjectType;
  /** Fallback background tint before image sampling completes. */
  stageBg: string;
  /** Preview images shown inside the stage & lightbox. */
  images: { src: string; alt: string }[];
  /** Optional external link. */
  href?: string;
  /** Renders mobile-proportioned preview frames instead of a wide browser/app window. */
  isMobile?: boolean;
}

const projects: ProjectItem[] = [
  {
    id: "taskflow",
    label: "TaskFlow",
    description:
      "Role-based team task management system with project tracking, submissions, and review workflows.",
    type: "Software",
    stageBg: "bg-zinc-100 dark:bg-zinc-900",
    images: [{ src: "/tfmu.png", alt: "TaskFlow team task manager dashboard" }],
  },
  {
    id: "crossrent",
    label: "CrossRent",
    description:
      "Peer-to-peer academic item rental mobile app built for HCDC students.",
    type: "Mobile App",
    stageBg: "bg-zinc-100 dark:bg-zinc-900",
    isMobile: true,
    images: [
      { src: "/cross rent dash.png", alt: "CrossRent dashboard" },
      { src: "/cross rent msg.png", alt: "CrossRent messages" },
      { src: "/cross rent transc.png", alt: "CrossRent transactions" },
    ],
  },
  {
    id: "world-chess",
    label: "World Chess Leaderboard",
    description:
      "Live chess rankings, player ratings, and competitive standings tracker.",
    type: "Website",
    stageBg: "bg-zinc-100 dark:bg-zinc-900",
    href: "https://worldchessldb.vercel.app",
    images: [{ src: "/worldchesslb.png", alt: "World Chess Leaderboard preview" }],
  },
  {
    id: "sf-credit",
    label: "SF Credit Management System",
    description:
      "End-to-end credit tracking, payment schedules, and account management dashboard.",
    type: "Software",
    stageBg: "bg-zinc-100 dark:bg-zinc-900",
    images: [{ src: "/sf dashboard.png", alt: "SF Credit Management System dashboard" }],
  },
];

const TOUCH_MEDIA_QUERY = "(hover: none), (pointer: coarse)";
let hasPlayedInitialProjectsReveal = false;

function subscribeTouchDevice(callback: () => void) {
  const mq = window.matchMedia(TOUCH_MEDIA_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getTouchDeviceSnapshot() {
  return window.matchMedia(TOUCH_MEDIA_QUERY).matches;
}

function getTouchDeviceServerSnapshot() {
  return false;
}

/**
- Samples the primary accent color from an image by ignoring near-white,
- near-black, and low-saturation gray background pixels, then returns
- soft light-mode and deep dark-mode RGB tints.
 */
function extractStageColors(
  src: string
): Promise<{ light: string; dark: string } | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(null);

        const size = 64;
        canvas.width = size;
        canvas.height = size;
        ctx.drawImage(img, 0, 0, size, size);

        const { data } = ctx.getImageData(0, 0, size, size);
        let rTotal = 0;
        let gTotal = 0;
        let bTotal = 0;
        let weightTotal = 0;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];
          if (a < 128) continue;

          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const chroma = max - min;
          const brightness = (r + g + b) / 3;

          if (brightness > 240 || brightness < 20 || chroma < 24) continue;

          const weight = chroma * chroma;
          rTotal += r * weight;
          gTotal += g * weight;
          bTotal += b * weight;
          weightTotal += weight;
        }

        if (weightTotal === 0) {
          for (let i = 0; i < data.length; i += 4) {
            rTotal += data[i];
            gTotal += data[i + 1];
            bTotal += data[i + 2];
            weightTotal += 1;
          }
        }

        const r = Math.round(rTotal / weightTotal);
        const g = Math.round(gTotal / weightTotal);
        const b = Math.round(bTotal / weightTotal);

        const mix = (base: number, target: number, ratio: number) =>
          Math.round(base * (1 - ratio) + target * ratio);

        const light = `rgb(${mix(255, r, 0.16)}, ${mix(255, g, 0.16)}, ${mix(255, b, 0.16)})`;
        const dark = `rgb(${mix(20, r, 0.18)}, ${mix(20, g, 0.18)}, ${mix(23, b, 0.18)})`;

        resolve({ light, dark });
      } catch {
        resolve(null);
      }
    };

    img.onerror = () => resolve(null);
  });
}

export default function Projects() {
  const [isInitialMount] = useState(() => !hasPlayedInitialProjectsReveal);
  const [stageColors, setStageColors] = useState<
    Partial<Record<ProjectId, { light: string; dark: string }>>
  >({});
  const [isDark, setIsDark] = useState(false);

  // Mobile/touch scroll-active card tracking (SSR-safe, zero effect setState)
  const isTouchDevice = useSyncExternalStore(
    subscribeTouchDevice,
    getTouchDeviceSnapshot,
    getTouchDeviceServerSnapshot
  );
  const [inViewCards, setInViewCards] = useState<Partial<Record<ProjectId, boolean>>>({});
  const cardRefs = useRef<Partial<Record<ProjectId, HTMLElement | null>>>({});

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxImages, setLightboxImages] = useState<
    { src: string; alt: string }[]
  >([]);

  useEffect(() => {
    hasPlayedInitialProjectsReveal = true;
  }, []);

  // Track active dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setIsDark(root.classList.contains("dark"));
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  // Expand cards automatically as they scroll into focus on touch/mobile viewports
  useEffect(() => {
    if (!isTouchDevice) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setInViewCards((prev) => {
          const next = { ...prev };
          for (const entry of entries) {
            const id = (entry.target as HTMLElement).dataset
              .projectId as ProjectId;
            if (id) next[id] = entry.isIntersecting;
          }
          return next;
        });
      },
      {
        rootMargin: "-28% 0px -28% 0px",
        threshold: 0.15,
      }
    );

    projects.forEach((p) => {
      const el = cardRefs.current[p.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isTouchDevice]);

  // Extract primary color from each project's first screenshot
  useEffect(() => {
    let active = true;
    projects.forEach(async (project) => {
      const firstImg = project.images[0]?.src;
      if (!firstImg) return;
      const extracted = await extractStageColors(firstImg);
      if (active && extracted) {
        setStageColors((prev) => ({ ...prev, [project.id]: extracted }));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Close lightbox on Escape, navigate with ArrowLeft / ArrowRight
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft" && lightboxImages.length > 1) {
        setLightboxIndex(
          (prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length
        );
      }
      if (e.key === "ArrowRight" && lightboxImages.length > 1) {
        setLightboxIndex((prev) => (prev + 1) % lightboxImages.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, lightboxImages.length]);

  const openLightbox = (images: { src: string; alt: string }[], index = 0) => {
    if (images.length === 0) return;
    setLightboxImages(images);
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const prevImage = () => {
    if (lightboxImages.length === 0) return;
    setLightboxIndex(
      (prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length
    );
  };

  const nextImage = () => {
    if (lightboxImages.length === 0) return;
    setLightboxIndex((prev) => (prev + 1) % lightboxImages.length);
  };

  return (
    <>
      <div className="flex w-full min-w-0 flex-col gap-12">
        {projects.map((project, index) => {
          const hasScreenshots = project.images.length > 0;
          const CategoryIcon = categoryIcons[project.type];
          const sampled = stageColors[project.id];
          const dynamicBg = sampled
            ? isDark
              ? sampled.dark
              : sampled.light
            : undefined;
          const isScrollExpanded = isTouchDevice && Boolean(inViewCards[project.id]);

          const cardStage = (
            <div
              style={dynamicBg ? { backgroundColor: dynamicBg } : undefined}
              className={`group relative flex w-full flex-col items-center overflow-hidden rounded-2xl ${project.stageBg} transition-colors duration-300 ${
                hasScreenshots
                  ? "h-85 sm:h-105 pt-12 sm:pt-14"
                  : "h-60 sm:h-70 justify-center"
              }`}
            >
              {/* Centered Category Lucide Badge — slides up & fades out on hover or mobile scroll */}
              <div
                className={`relative z-10 flex shrink-0 items-center justify-center transition-all duration-500 ease-out ${
                  hasScreenshots
                    ? isScrollExpanded
                      ? "-translate-y-6 opacity-0"
                      : "group-hover:-translate-y-6 group-hover:opacity-0"
                    : "group-hover:scale-105"
                }`}
              >
                <div
                  aria-label={project.type}
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-900"
                >
                  <CategoryIcon className="h-5 w-5" strokeWidth={1.8} />
                </div>
              </div>

              {/* Preview Container — rises and expands to cover 100% of the stage on hover or mobile scroll */}
              {hasScreenshots && (
                <div
                  className={`absolute inset-x-0 bottom-0 z-20 flex items-end justify-center transition-all duration-500 ease-out ${
                    isScrollExpanded
                      ? "h-full px-0"
                      : "h-[56%] px-6 sm:px-12 group-hover:h-full group-hover:px-0"
                  }`}
                >
                  {project.isMobile ? (
                    /* Side-by-side mobile screens expanding to full box height */
                    <div
                      className={`flex h-full w-full items-end justify-center transition-all duration-500 ease-out ${
                        isScrollExpanded
                          ? "translate-y-0 gap-0"
                          : "gap-3 sm:gap-5 translate-y-4 group-hover:translate-y-0 group-hover:gap-0"
                      }`}
                    >
                      {project.images.map((screen, idx) => (
                        <div
                          key={screen.src}
                          className={`relative h-full overflow-hidden bg-white dark:bg-zinc-950 shadow-2xl transition-all duration-500 ease-out ${
                            isScrollExpanded
                              ? "flex-1 w-auto rounded-none border-0"
                              : "w-35 sm:w-45 rounded-t-2xl border-t-4 border-x-4 border-zinc-900/90 dark:border-zinc-700 group-hover:flex-1 group-hover:w-auto group-hover:rounded-none group-hover:border-0"
                          } ${idx === 2 ? "hidden sm:block" : ""}`}
                        >
                          <Image
                            src={screen.src}
                            alt={screen.alt}
                            width={400}
                            height={800}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* Wide desktop window expanding to cover the entire stage */
                    <div
                      className={`h-full w-full overflow-hidden bg-white dark:bg-zinc-950 shadow-2xl transition-all duration-500 ease-out ${
                        isScrollExpanded
                          ? "max-w-full translate-y-0 rounded-none border-0"
                          : "max-w-2xl rounded-t-xl border-t border-x border-black/10 dark:border-white/10 translate-y-3 group-hover:max-w-full group-hover:translate-y-0 group-hover:rounded-none group-hover:border-0"
                      }`}
                    >
                      <Image
                        src={project.images[0].src}
                        alt={project.images[0].alt}
                        width={1280}
                        height={800}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          );

          return (
            <Reveal
              key={project.id}
              delay={
                index === 0
                  ? isInitialMount
                    ? 100
                    : 0
                  : Math.min(index * 160, 320)
              }
              duration={index === 0 ? (isInitialMount ? 1250 : 650) : 800}
              className="w-full min-w-0"
            >
              <article
                data-project-id={project.id}
                ref={(el) => {
                  cardRefs.current[project.id] = el;
                }}
                className="flex w-full min-w-0 flex-col"
              >
                {/* Interactive Stage (opens lightbox if screenshots exist, or external URL if link-only) */}
                {hasScreenshots ? (
                  <button
                    type="button"
                    onClick={() => openLightbox(project.images, 0)}
                    className="w-full text-left cursor-zoom-in focus:outline-none"
                    aria-label={`Inspect ${project.label} screenshots`}
                  >
                    {cardStage}
                  </button>
                ) : (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full block focus:outline-none"
                    aria-label={`Open ${project.label}`}
                  >
                    {cardStage}
                  </a>
                )}

                {/* Metadata Footer below card (Title + Category/Link on top row, Description below) */}
                <div className="mt-4 flex min-w-0 flex-col gap-1">
                  <div className="flex items-center justify-between gap-4">
                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link inline-flex min-w-0 items-center gap-1 truncate text-lg font-medium text-zinc-900 dark:text-zinc-100 hover:underline underline-offset-4"
                      >
                        <span className="truncate">{project.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </a>
                    ) : (
                      <h3 className="truncate text-[18px] sm:text-[16px] font-medium text-zinc-900 dark:text-zinc-100">
                        {project.label}
                      </h3>
                    )}

                    <span className="shrink-0 text-[16px] sm:text-[14px] font-normal text-zinc-400 dark:text-zinc-500">
                      {project.type}
                    </span>
                  </div>

                  <p className="line-clamp-2 text-[18px] sm:text-[16px] text-zinc-500 dark:text-zinc-400">
                    {project.description}
                  </p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && lightboxImages.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Project image lightbox"
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 cursor-pointer"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          {lightboxImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 cursor-pointer"
                aria-label="Next image"
              >
                <NextChevron className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="flex max-h-[90vh] max-w-[90vw] flex-col items-center justify-center gap-3 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxImages[lightboxIndex].src}
              alt={lightboxImages[lightboxIndex].alt}
              width={1280}
              height={800}
              className="max-h-[84vh] max-w-[90vw] rounded-lg object-contain"
            />
            {lightboxImages.length > 1 && (
              <span className="text-xs text-zinc-300">
                {lightboxIndex + 1} / {lightboxImages.length}
              </span>
            )}
          </div>
        </div>
      )}
    </>
  );
}