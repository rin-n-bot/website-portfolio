"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import TourPhotoModal, { type TourSlideItem } from "@/components/TourPhotoModal";

const TILT_Y = 12; // degrees
const TILT_Z = 8; // degrees
const VISIBLE_RANGE = 2; // cards shown on each side
const BLUR_STEP = 2; // px per step away from center

function getCircularOffset(index: number, active: number, total: number) {
  let offset = index - active;
  const half = total / 2;
  if (offset > half) offset -= total;
  if (offset < -half) offset += total;
  return offset;
}

export default function CoverflowGallery({ slides }: { slides: string[] }) {
  const [activeIndex, setActiveIndex] = useState(
    Math.floor(slides.length / 2)
  );
  const [selectedSlide, setSelectedSlide] = useState<TourSlideItem | null>(
    null
  );

  const total = slides.length;
  if (total === 0) return null;

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + total) % total);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % total);
    }
  };

  return (
    <>
      <div
        role="region"
        aria-label="Experience gallery"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="relative flex h-72 w-full items-center justify-center overflow-x-clip overflow-y-visible py-6 focus:outline-none sm:h-84 sm:py-8"
        style={{ perspective: "1000px" }}
      >
        {slides.map((src, index) => {
          const offset = getCircularOffset(index, activeIndex, total);
          const abs = Math.abs(offset);
          const isActive = offset === 0;
          const isVisible = abs <= VISIBLE_RANGE;

          const translateX = offset * 48; // % of card width
          const translateZ = -abs * 70; // px
          const rotateY = -Math.sign(offset) * Math.min(abs, 2) * TILT_Y;
          const rotateZ = Math.sign(offset) * Math.min(abs, 2) * TILT_Z;
          const scale = isActive ? 1 : Math.max(0.76, 1 - abs * 0.12);
          const opacity = isVisible ? 1 : 0;
          const blur = isActive ? 0 : abs * BLUR_STEP;

          return (
            <button
              key={src}
              type="button"
              onClick={() => {
                if (!isActive) {
                  setActiveIndex(index);
                  return;
                }
                const ordered = [
                  ...slides.slice(index),
                  ...slides.slice(0, index),
                ];
                setSelectedSlide({
                  src,
                  title: "Visits / Tour",
                  subtitle: "Jairosoft & PLDT",
                  tag: "2026",
                  gallery: ordered,
                });
              }}
              aria-label={`View photo ${index + 1}`}
              aria-current={isActive ? "true" : undefined}
              tabIndex={isVisible ? 0 : -1}
              className="absolute aspect-square w-48 cursor-pointer overflow-hidden rounded-2xl bg-page shadow-[0_18px_40px_rgba(0,0,0,0.38)] will-change-transform focus:outline-none sm:w-56"
              style={{
                zIndex: total - abs,
                opacity,
                pointerEvents: isVisible ? "auto" : "none",
                filter: `blur(${blur}px)`,
                transform: `translate3d(${translateX}%, 0, ${translateZ}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
                transition:
                  "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms cubic-bezier(0.22, 1, 0.36, 1), filter 520ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 640px) 192px, 224px"
                priority={isActive}
                draggable={false}
                className="object-cover select-none"
              />
            </button>
          );
        })}

        {/* Seamless bottom blend into page background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-page via-page/60 to-transparent"
        />
      </div>

      <TourPhotoModal
        slide={selectedSlide}
        onClose={() => setSelectedSlide(null)}
      />
    </>
  );
}