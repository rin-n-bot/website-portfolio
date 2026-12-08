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
      {/* Top diamond face — symmetric around x = 16 */}
      <polygon
        points="16,2.5 28.5,7.2 16,12 3.5,7.2"
        className="fill-zinc-300 dark:fill-zinc-400"
      />
      {/* Left tapered face */}
      <polygon
        points="3.3,8.9 15.1,13.4 15.1,29.5 6.8,24.7"
        className="fill-zinc-600 dark:fill-zinc-600"
      />
      {/* Right tapered face */}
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
      {/* 1. Top bright-red main cap */}
      <path
        d="M49 5C39.5 11.2 31.8 18.8 26.5 27.2C36.8 33.8 44.5 41.2 49 48.5C55.5 53.5 64 57.5 73.5 60.5L88.5 53.5C82.5 34.5 68.5 16.8 49 5Z"
        fill="#E8251E"
      />
      {/* Right crimson shading along the top cap's outer curve */}
      <path
        d="M49 5C58 18.5 62.5 36.5 61.5 55.8C65.5 57.6 69.5 59.2 73.5 60.5L88.5 53.5C82.5 34.5 68.5 16.8 49 5Z"
        fill="#D11920"
      />
      {/* 2. Upper-left dark maroon wing */}
      <path
        d="M26.5 27.2C17.2 41.5 11.5 57.5 9.5 72.5C19.5 60.5 33.5 51.8 49 48.5C44.5 41.2 36.8 33.8 26.5 27.2Z"
        fill="#5C0E1B"
      />
      {/* 3. Lower-left crimson wedge (below the white slash) */}
      <path
        d="M49 48.5C33.8 55.5 20.2 66.5 9.2 80.5C16.2 83.8 23.8 86.2 31.8 87.8C34.2 74.5 40.2 60.5 49 48.5Z"
        fill="#9E141D"
      />
      {/* 4. Bottom silver-gray base (lighter upper fold) */}
      <path
        d="M38.5 64.5C47.5 66.8 57.5 66.5 67.5 63.5L88.5 53.5L92.5 78.5C75.5 85.2 58.5 88.2 41.5 88.5C38.5 80.5 37.5 72.2 38.5 64.5Z"
        fill="#B3B6B9"
      />
      {/* Bottom silver-gray base (darker lower curve) */}
      <path
        d="M38.5 64.5C50.5 75.5 68.5 81.2 92.5 78.5C73.5 87.8 52.5 90.8 31.8 87.8C33.5 79.5 35.8 71.8 38.5 64.5Z"
        fill="#94979A"
      />
    </svg>
  );
}

export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [showIndicators, setShowIndicators] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [hasEntered, setHasEntered] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  const dragStartXRef = useRef<number | null>(null);
  const draggedRef = useRef(false);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const total = tourPhotos.length;

  // Trigger smooth staggered pop-up on tab mount
  useEffect(() => {
    let raf1 = 0;
    let raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setHasEntered(true);
      });
    });

    const timer = setTimeout(() => {
      setIntroDone(true);
    }, 480);

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(timer);
    };
  }, []);

  const triggerIndicators = () => {
    setShowIndicators(true);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      setShowIndicators(false);
    }, 2500);
  };

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  // Keyboard navigation for lightbox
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

  const selectSlide = (nextIndex: number) => {
    setIntroDone(true);
    triggerIndicators();
    setActiveIndex(nextIndex);
  };

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff <= -total / 2) diff += total;
    return diff;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIntroDone(true);
    dragStartXRef.current = e.clientX;
    draggedRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    if (Math.abs(e.clientX - dragStartXRef.current) > 8) {
      draggedRef.current = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;

    if (Math.abs(deltaX) > 36) {
      triggerIndicators();
      if (deltaX < 0) {
        setActiveIndex((prev) => (prev + 1) % total);
      } else {
        setActiveIndex((prev) => (prev - 1 + total) % total);
      }
    }
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <div className="w-full text-left">
        <section>
          {/* Section Header & Description */}
          <Reveal delay={0}>
            <div className="flex items-baseline justify-between gap-4 mb-3">
              <h2 className="text-lg font-medium tracking-normal text-zinc-900 paper:text-stone-900 dark:text-zinc-100">
                Educational Tour
              </h2>
              <span className="shrink-0 text-sm text-zinc-400 paper:text-stone-500 dark:text-zinc-500">
                2026
              </span>
            </div>

            <p className="text-[16px] leading-relaxed text-zinc-500 paper:text-stone-600 dark:text-zinc-400 max-w-3xl mb-6">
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
              in Davao City to see how software
              <br /> development teams, enterprise network infrastructure, and
              production operations run day to day.
            </p>
          </Reveal>

          {/* Zero-Dependency 3D Coverflow Gallery — Each Picture in Its Own Card Container */}
          <Reveal delay={180}>
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={() => {
                dragStartXRef.current = null;
              }}
              className="relative mx-auto flex h-62.5 sm:h-76.25 w-full select-none items-center justify-center overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
              style={{ perspective: "1100px" }}
            >
              {tourPhotos.map((photo, index) => {
                const offset = getRelativeOffset(index);
                const absOffset = Math.abs(offset);
                const isCenter = offset === 0;
                const delay = absOffset * 40;

                const translateX = offset * 105;
                const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.7;
                const rotateY = offset * -14;
                const rotateZ = offset * 4;
                const blurPx = isCenter ? 0 : absOffset === 1 ? 2 : 4;
                const zIndex = 20 - absOffset;

                const activeTransform = `translateX(${translateX}px) translateY(0px) scale(${scale}) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`;
                const initialTransform = `translateX(${translateX * 0.6}px) translateY(32px) scale(${scale * 0.78}) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`;

                return (
                  <button
                    key={photo.src}
                    type="button"
                    aria-label={
                      isCenter ? `Expand ${photo.alt}` : `View ${photo.alt}`
                    }
                    onClick={() => {
                      if (draggedRef.current) return;
                      if (isCenter) {
                        openLightbox(index);
                      } else {
                        selectSlide(index);
                      }
                    }}
                    style={{
                      transform: hasEntered ? activeTransform : initialTransform,
                      opacity: hasEntered ? 1 : 0,
                      filter: `blur(${blurPx}px)`,
                      zIndex,
                      transition: introDone
                        ? "transform 450ms cubic-bezier(0.22, 1, 0.36, 1) 0ms, filter 350ms ease 0ms"
                        : `transform 360ms cubic-bezier(0.34, 1.25, 0.64, 1) ${delay}ms, opacity 280ms ease-out ${delay}ms, filter 280ms ease ${delay}ms`,
                    }}
                    className={`group absolute aspect-square w-48.75 sm:w-61.25 rounded-2xl border border-zinc-200/70 bg-zinc-50 paper:border-[#dcd5c7] paper:bg-[#ebe6da] dark:border-zinc-800/80 dark:bg-zinc-900/90 midnight:border-slate-800/90 midnight:bg-[#131c31] p-1.5 shadow-[0_14px_22px_-10px_rgba(0,0,0,0.22)] dark:shadow-[0_14px_22px_-10px_rgba(0,0,0,0.65)] focus:outline-none ${
                      isCenter ? "cursor-zoom-in" : "cursor-pointer"
                    }`}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-xl">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 640px) 195px, 245px"
                        draggable={false}
                        className="object-cover pointer-events-none"
                      />
                      {!isCenter && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-black/15 transition-opacity duration-300 group-hover:bg-black/5"
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Minimal Slide Indicators — Appears on scroll/click, auto-hides after 2.5s */}
            <div
              aria-hidden={!showIndicators}
              className={`mt-2 flex items-center justify-center gap-1.5 transition-opacity duration-500 ${
                showIndicators
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              {tourPhotos.map((photo, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    tabIndex={showIndicators ? 0 : -1}
                    aria-label={`Go to slide ${index + 1}`}
                    onClick={() => selectSlide(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-5 bg-zinc-900 paper:bg-stone-900 dark:bg-zinc-100"
                        : "w-1.5 bg-zinc-300 paper:bg-[#d6cfc0] dark:bg-zinc-700 midnight:bg-slate-700 hover:bg-zinc-400 dark:hover:bg-zinc-600"
                    }`}
                  />
                );
              })}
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