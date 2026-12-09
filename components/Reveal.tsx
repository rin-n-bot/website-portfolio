"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  yOffset?: number;
  initialScale?: number;
  initialBlur?: number;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export default function Reveal({
  children,
  delay = 0,
  duration = 800,
  className = "",
  yOffset = 10,
  initialScale = 0.97,
  initialBlur = 6,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [hasIntersected, setHasIntersected] = useState(false);
  const [hasTransitionEnded, setHasTransitionEnded] = useState(false);

  const isVisible = prefersReducedMotion || hasIntersected;
  const isSettled = prefersReducedMotion || hasTransitionEnded;

  useEffect(() => {
    if (prefersReducedMotion) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasIntersected(true);
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const easing = "cubic-bezier(0.22, 1, 0.36, 1)";

  return (
    <div
      ref={ref}
      onTransitionEnd={(e) => {
        if (e.target === ref.current && isVisible) {
          setHasTransitionEnded(true);
        }
      }}
      style={
        isSettled
          ? undefined
          : {
              opacity: isVisible ? 1 : 0,
              filter: isVisible ? "blur(0px)" : `blur(${initialBlur}px)`,
              transform: isVisible
                ? "translate3d(0, 0, 0) scale(1)"
                : `translate3d(0, ${yOffset}px, 0) scale(${initialScale})`,
              transition: `opacity ${duration}ms ${easing} ${delay}ms, filter ${duration}ms ${easing} ${delay}ms, transform ${duration}ms ${easing} ${delay}ms`,
              willChange: "opacity, filter, transform",
            }
      }
      className={className}
    >
      {children}
    </div>
  );
}