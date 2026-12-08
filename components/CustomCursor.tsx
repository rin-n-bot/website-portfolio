"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const el = cursorRef.current;
    if (!el) return;

    // Safely hide native OS cursor only while custom cursor is active
    document.documentElement.classList.add("custom-cursor-active");

    let mouseX = -100;
    let mouseY = -100;
    let rafId = 0;
    let isVisible = false;
    let isInteractive = false;

    const updatePosition = () => {
      el.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      rafId = 0;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        el.style.opacity = "1";
      }

      const target = e.target as HTMLElement | null;
      const hoveringClickable = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, select, label, [data-cursor='pointer']")
      );

      if (hoveringClickable !== isInteractive) {
        isInteractive = hoveringClickable;
        el.dataset.pointer = hoveringClickable ? "true" : "false";
      }

      if (!rafId) {
        rafId = requestAnimationFrame(updatePosition);
      }
    };

    const onMouseDown = () => {
      el.dataset.pressed = "true";
    };

    const onMouseUp = () => {
      el.dataset.pressed = "false";
    };

    const onMouseLeave = () => {
      isVisible = false;
      el.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      data-pointer="false"
      data-pressed="false"
      style={{ opacity: 0 }}
      className="group pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block will-change-transform transition-opacity duration-150"
    >
      <div className="relative transition-transform duration-150 ease-out group-data-[pressed=true]:scale-90">
        {/* Default Geometric Triangle / Arrow Pointer */}
        <svg
          width="24"
          height="24"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block overflow-visible drop-shadow-[0_1.5px_3px_rgba(0,0,0,0.2)] transition-all duration-150 ease-out group-data-[pointer=true]:opacity-0 group-data-[pointer=true]:scale-75"
        >
          <path
            d="M1.75 1.75L16.5 8.15L9.85 10.35L7.65 17L1.75 1.75Z"
            className="fill-zinc-900 stroke-slate-50 paper:fill-stone-900 paper:stroke-[#f5f2eb] dark:fill-zinc-50 dark:stroke-black midnight:fill-slate-100 midnight:stroke-[#0b1120]"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>

        {/* Interactive Minimal Hand Pointer (full rounded thumb + even closed fingers) */}
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute left-0 top-0 overflow-visible drop-shadow-[0_1.5px_3px_rgba(0,0,0,0.2)] opacity-0 scale-75 transition-all duration-150 ease-out group-data-[pointer=true]:opacity-100 group-data-[pointer=true]:scale-100"
        >
          <path
            d="M5.5 3.25A1.75 1.75 0 0 1 9.0 3.25V9.5A1.6 1.6 0 0 1 12.2 9.5V10.3A1.6 1.6 0 0 1 15.4 10.3V11.2A1.5 1.5 0 0 1 18.4 11.2V15.4C18.4 18.7 16.0 21.1 12.7 21.1H9.7C6.8 21.1 5.1 19.3 4.15 17.23L1.46 14.54A1.9 1.9 0 0 1 4.14 11.86L5.5 13.22V3.25Z"
            transform="translate(-5.2, -0.5)"
            className="fill-zinc-900 stroke-slate-50 paper:fill-stone-900 paper:stroke-[#f5f2eb] dark:fill-zinc-50 dark:stroke-black midnight:fill-slate-100 midnight:stroke-[#0b1120]"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}