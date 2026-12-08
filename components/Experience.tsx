"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const tourPhotos = [
  { src: "/10724.jpg", alt: "Industry visit at JairoSoft and PLDT 1" },
  { src: "/10728.jpg", alt: "Industry visit at JairoSoft and PLDT 2" },
  { src: "/10739.jpg", alt: "Industry visit at JairoSoft and PLDT 3" },
  { src: "/10743.jpg", alt: "Industry visit at JairoSoft and PLDT 4" },
  { src: "/10745.jpg", alt: "Industry visit at JairoSoft and PLDT 5" },
];

function JairoSoftLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-label="JairoSoft logo"
      className={className}
    >
      <polygon
        points="16,2.5 28.5,7.2 16,12 3.5,7.2"
        className="fill-zinc-300 dark:fill-zinc-400"
      />
      <polygon
        points="3.3,8.9 15.1,13.4 15.1,29.5 6.8,24.7"
        className="fill-zinc-600 dark:fill-zinc-600"
      />
      <polygon
        points="28.7,8.9 16.9,13.4 16.9,29.5 25.2,24.7"
        className="fill-zinc-400 dark:fill-zinc-500"
      />
    </svg>
  );
}

function PldtLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 92"
      fill="none"
      aria-label="PLDT logo"
      className={className}
    >
      <path
        d="M49 5C39.5 11.2 31.8 18.8 26.5 27.2C36.8 33.8 44.5 41.2 49 48.5C55.5 53.5 64 57.5 73.5 60.5L88.5 53.5C82.5 34.5 68.5 16.8 49 5Z"
        fill="#E8251E"
      />
      <path
        d="M49 5C58 18.5 62.5 36.5 61.5 55.8C65.5 57.6 69.5 59.2 73.5 60.5L88.5 53.5C82.5 34.5 68.5 16.8 49 5Z"
        fill="#D11920"
      />
      <path
        d="M26.5 27.2C17.2 41.5 11.5 57.5 9.5 72.5C19.5 60.5 33.5 51.8 49 48.5C44.5 41.2 36.8 33.8 26.5 27.2Z"
        fill="#5C0E1B"
      />
      <path
        d="M49 48.5C33.8 55.5 20.2 66.5 9.2 80.5C16.2 83.8 23.8 86.2 31.8 87.8C34.2 74.5 40.2 60.5 49 48.5Z"
        fill="#9E141D"
      />
      <path
        d="M38.5 64.5C47.5 66.8 57.5 66.5 67.5 63.5L88.5 53.5L92.5 78.5C75.5 85.2 58.5 88.2 41.5 88.5C38.5 80.5 37.5 72.2 38.5 64.5Z"
        fill="#B3B6B9"
      />
      <path
        d="M38.5 64.5C50.5 75.5 68.5 81.2 92.5 78.5C73.5 87.8 52.5 90.8 31.8 87.8C33.5 79.5 35.8 71.8 38.5 64.5Z"
        fill="#94979A"
      />
    </svg>
  );
}

export default function Experience() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const movedRef = useRef(false);

  const total = tourPhotos.length;
  const loopPhotos = [...tourPhotos, ...tourPhotos];

  // Slow continuous horizontal auto-scroll (pauses on hover, drag, or open lightbox)
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();
    let carry = 0;
    const speedPxPerSec = 24;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!isHoveredRef.current && !isDraggingRef.current && !lightboxOpen) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          carry += speedPxPerSec * dt;
          const step = Math.floor(carry);
          if (step >= 1) {
            el.scrollLeft += step;
            carry -= step;
          }
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [lightboxOpen]);

  // Keep manual trackpad/wheel/touch scrolling looping seamlessly in both directions
  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth <= 0) return;

    if (el.scrollLeft >= halfWidth) {
      el.scrollLeft -= halfWidth;
    } else if (el.scrollLeft <= 0 && isDraggingRef.current) {
      el.scrollLeft += halfWidth;
    }
  };

  // Mouse click-and-drag scrolling support
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    movedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = scrollerRef.current;
    if (!el) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 5) {
      movedRef.current = true;
    }
    el.scrollLeft = dragStartScrollRef.current - dx;
  };

  const stopDragging = () => {
    isDraggingRef.current = false;
  };

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev - 1 + total) % total);
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % total);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, total]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index % total);
    setLightboxOpen(true);
  };

  return (
    <>
      <div className="w-full text-left space-y-8">
        {/* 1. Education Section */}
        <Reveal delay={540}>
          <section>
            <h2 className="text-[16px] font-medium tracking-normal text-zinc-900 paper:text-stone-900 dark:text-zinc-100 mb-3">
              Education
            </h2>
            <p className="text-[16px] leading-relaxed text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
              Currently studying Information Technology at{" "}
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

        <div className="border-t border-slate-200/70 paper:border-[#e2dcd0]/80 dark:border-zinc-800/70 midnight:border-slate-800/60" />

        {/* 2. Experience Section */}
        <section>
          <Reveal delay={600}>
            <h2 className="text-[16px] font-medium tracking-normal text-zinc-900 paper:text-stone-900 dark:text-zinc-100">
              Experience
            </h2>

            <div className="mt-8 flex items-baseline justify-between gap-4 mb-1.5">
              <h3 className="text-[16px] font-medium text-zinc-900 paper:text-stone-900 dark:text-zinc-100">
                Educational Tour - World of Adventures Travel and Tours
              </h3>
              <span className="shrink-0 text-sm text-zinc-400 paper:text-stone-500 dark:text-zinc-500">
                2026
              </span>
            </div>

            <p className="text-[16px] leading-relaxed text-zinc-500 paper:text-stone-600 dark:text-zinc-400 max-w-2xl mb-5">
              Visited tech companies like{" "}
              <span className="font-medium text-zinc-900 paper:text-stone-900 dark:text-zinc-100 whitespace-nowrap">
                <JairoSoftLogo className="inline-block h-5 w-5 align-[-4px] mr-1.5" />
                <span className="underline-offset-4 hover:underline">Jairosoft</span>
              </span>{" "}
              and{" "}
              <span className="font-medium text-zinc-900 paper:text-stone-900 dark:text-zinc-100 whitespace-nowrap">
                <PldtLogo className="inline-block h-5 w-5 align-[-4px] mr-1.5" />
                <span className="underline-offset-4 hover:underline">PLDT</span>
              </span>{" "}
              in Davao City to see how software development teams, enterprise network infrastructure, and production operations run day to day.
            </p>
          </Reveal>

          {/* Horizontal Looping & Scrollable Photo Container */}
          <Reveal delay={660}>
            <div className="pb-2">
              <div className="w-full overflow-hidden rounded-xl">
                <div
                  ref={scrollerRef}
                  onMouseEnter={() => {
                    isHoveredRef.current = true;
                  }}
                  onMouseLeave={() => {
                    isHoveredRef.current = false;
                    stopDragging();
                  }}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={stopDragging}
                  onTouchStart={() => {
                    isHoveredRef.current = true;
                  }}
                  onTouchEnd={() => {
                    isHoveredRef.current = false;
                  }}
                  onScroll={handleScroll}
                  className="w-full overflow-x-auto rounded-xl select-none cursor-grab active:cursor-grabbing"
                >
                  <div className="flex w-max items-center gap-3">
                    {loopPhotos.map((photo, index) => (
                      <button
                        key={`${photo.src}-${index}`}
                        type="button"
                        aria-label={`View ${photo.alt}`}
                        onClick={() => {
                          if (movedRef.current) return;
                          openLightbox(index);
                        }}
                        className="group relative aspect-4/3 w-56 sm:w-64 shrink-0 overflow-hidden rounded-xl bg-zinc-100 paper:bg-[#ebe6da] dark:bg-zinc-900/90 midnight:bg-[#131c31] focus:outline-none cursor-pointer"
                      >
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(max-width: 640px) 224px, 256px"
                          draggable={false}
                          className="object-cover pointer-events-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Tour photo lightbox"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 cursor-pointer"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev - 1 + total) % total);
            }}
            className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 cursor-pointer"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev + 1) % total);
            }}
            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 cursor-pointer"
            aria-label="Next photo"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            className="flex max-h-[90vh] max-w-[90vw] flex-col items-center justify-center gap-3 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={tourPhotos[lightboxIndex].src}
              alt={tourPhotos[lightboxIndex].alt}
              width={1280}
              height={960}
              className="max-h-[84vh] max-w-[90vw] rounded-lg object-contain"
            />
            <span className="text-xs text-zinc-300">
              {lightboxIndex + 1} / {total}
            </span>
          </div>
        </div>
      )}
    </>
  );
}