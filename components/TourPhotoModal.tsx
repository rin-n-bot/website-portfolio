"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export interface TourSlideItem {
  src: string;
  title?: string;
  subtitle?: string;
  tag?: string;
  gallery?: string[];
}

const CLOSE_MS = 380;

function TourPhotoModalSheet({
  slide,
  onClose,
}: {
  slide: TourSlideItem;
  onClose: () => void;
}) {
  const [open, setOpen] = useState(false);
  const closingRef = useRef(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let raf1 = 0;
    let raf2 = 0;

    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setOpen(true);
      });
    });

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") triggerClose();
    };

    const triggerClose = () => {
      if (closingRef.current) return;
      closingRef.current = true;
      setOpen(false);
      closeTimerRef.current = setTimeout(() => {
        onClose();
      }, CLOSE_MS);
    };

    window.addEventListener("keydown", handleEscape);
    (window as unknown as { __tourModalClose?: () => void }).__tourModalClose =
      triggerClose;

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", handleEscape);
      delete (window as unknown as { __tourModalClose?: () => void })
        .__tourModalClose;
    };
  }, [onClose]);

  const handleBackdropClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setOpen(false);
    closeTimerRef.current = setTimeout(() => {
      onClose();
    }, CLOSE_MS);
  };

  const images = slide.gallery?.length ? slide.gallery : [slide.src];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={slide.title ?? "Tour photo preview"}
      onClick={handleBackdropClose}
      onWheel={(e) => e.stopPropagation()}
      className={`fixed inset-0 z-50 flex items-end justify-center px-2 pt-8 sm:px-5 sm:pt-12 transition-[background-color,backdrop-filter,opacity] duration-300 ease-out ${
        open
          ? "bg-black/40 dark:bg-black/60 backdrop-blur-[2px] opacity-100"
          : "bg-black/0 backdrop-blur-none opacity-0"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          transitionDuration: `${CLOSE_MS}ms`,
        }}
        className={`flex h-[92vh] max-h-[92vh] w-[96vw] max-w-[86rem] shrink-0 flex-col overflow-hidden rounded-t-[28px] bg-page text-ink shadow-[0_-12px_28px_rgba(0,0,0,0.14)] dark:shadow-[0_-24px_64px_rgba(0,0,0,0.45)] transition-transform ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        {/* Top grabber only (no X button) */}
        <div className="flex shrink-0 items-center justify-center bg-ink/6 px-6 pt-3.5 pb-2.5 sm:px-10">
          <span
            aria-hidden="true"
            className="h-1 w-10 rounded-full bg-ink/20"
          />
        </div>

        {/* Scrollable sheet body */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-ink/6 px-5 pt-2 pb-16 sm:px-12 sm:pt-4 sm:pb-20">
          <div className="mx-auto mb-6 flex w-full max-w-6xl flex-col leading-tight tracking-[-0.015em]">
            <div className="truncate text-sm font-bold text-ink">
              {slide.title ?? "Visits / Tour"}
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs font-bold text-mute">
              <span>{slide.subtitle ?? "Jairosoft & PLDT"}</span>
              {slide.tag && (
                <span className="rounded bg-ink/10 px-1.5 py-0.5 text-[10px] font-bold text-ink/80">
                  {slide.tag}
                </span>
              )}
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
            {images.map((imgSrc, idx) => (
              <div
                key={`${imgSrc}-${idx}`}
                className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl bg-ink/8"
              >
                <Image
                  src={imgSrc}
                  alt={slide.title ?? `Tour photo ${idx + 1}`}
                  fill
                  sizes="(max-width: 1400px) 94vw, 1280px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TourPhotoModal({
  slide,
  onClose,
}: {
  slide: TourSlideItem | null;
  onClose: () => void;
}) {
  if (!slide) return null;

  return <TourPhotoModalSheet key={slide.src} slide={slide} onClose={onClose} />;
}