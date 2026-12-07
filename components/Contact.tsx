"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const contact = {
  email: "main.ahroneambasan@gmail.com",
  location: "Philippines",
  github: "github.com/rin-n-bot",
};

const gmailSubject = "Project Inquiry";
const gmailBody = "";

const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=${encodeURIComponent(
  contact.email
)}&su=${encodeURIComponent(gmailSubject)}&body=${encodeURIComponent(gmailBody)}`;

const cursiveFontStack =
  "'Snell Roundhand', 'Apple Chancery', 'Segoe Script', 'Brush Script MT', cursive";

function MonogramMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 24L11 4H15L23 24M6.5 16.5H19.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 24L22 4H26L34 24M17.5 16.5H30.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      />
    </svg>
  );
}

export default function Contact() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [repel, setRepel] = useState({
    rotateX: 0,
    rotateY: 0,
    translateX: 0,
    translateY: 0,
  });
  const [light, setLight] = useState({ x: 30, y: 20, angle: 135 });
  const [isHovering, setIsHovering] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  // Touch gesture tracking for mobile press-and-drag tilt vs. quick tap flip
  const touchStateRef = useRef<{
    startX: number;
    startY: number;
    moved: boolean;
    longPressed: boolean;
    timer: ReturnType<typeof setTimeout> | null;
  }>({
    startX: 0,
    startY: 0,
    moved: false,
    longPressed: false,
    timer: null,
  });

  useEffect(() => {
    return () => {
      if (touchStateRef.current.timer) {
        clearTimeout(touchStateRef.current.timer);
      }
    };
  }, []);

  const applyPointerTilt = (clientX: number, clientY: number) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const x = nx - 0.5;
    const y = ny - 0.5;

    const angle = Math.atan2(y, x) * (180 / Math.PI) + 90;

    setRepel({
      rotateX: -y * 14,
      rotateY: x * 14,
      translateX: -x * 14,
      translateY: -y * 14,
    });

    setLight({
      x: nx * 100,
      y: ny * 100,
      angle,
    });
  };

  const resetTilt = () => {
    setIsHovering(false);
    setRepel({ rotateX: 0, rotateY: 0, translateX: 0, translateY: 0 });
    setLight({ x: 30, y: 20, angle: 135 });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    applyPointerTilt(e.clientX, e.clientY);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;

    if (touchStateRef.current.timer) {
      clearTimeout(touchStateRef.current.timer);
    }

    touchStateRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      moved: false,
      longPressed: false,
      timer: setTimeout(() => {
        touchStateRef.current.longPressed = true;
        setIsHovering(true);
        applyPointerTilt(touch.clientX, touch.clientY);
      }, 180),
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;

    const dx = Math.abs(touch.clientX - touchStateRef.current.startX);
    const dy = Math.abs(touch.clientY - touchStateRef.current.startY);

    if (dx > 6 || dy > 6) {
      touchStateRef.current.moved = true;
      if (touchStateRef.current.timer) {
        clearTimeout(touchStateRef.current.timer);
        touchStateRef.current.timer = null;
      }
      setIsHovering(true);
    }

    if (touchStateRef.current.moved || touchStateRef.current.longPressed) {
      applyPointerTilt(touch.clientX, touch.clientY);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStateRef.current.timer) {
      clearTimeout(touchStateRef.current.timer);
      touchStateRef.current.timer = null;
    }

    const wasDragOrHold =
      touchStateRef.current.moved || touchStateRef.current.longPressed;

    resetTilt();

    // Prevent synthetic mouse click after touch so we control flip cleanly
    e.preventDefault();

    if (!wasDragOrHold) {
      setIsFlipped((prev) => !prev);
    }
  };

  const handleTouchCancel = () => {
    if (touchStateRef.current.timer) {
      clearTimeout(touchStateRef.current.timer);
      touchStateRef.current.timer = null;
    }
    resetTilt();
  };

  // Dynamic directional rim-light & corner-bevel highlight
  const edgeHighlightStyle: React.CSSProperties = {
    background: `conic-gradient(from ${light.angle}deg at 50% 50%, rgba(255,255,255,${
      isHovering ? 0.34 : 0.12
    }) 0deg, rgba(255,255,255,0.03) 75deg, rgba(255,255,255,0.01) 180deg, rgba(255,255,255,${
      isHovering ? 0.14 : 0.05
    }) 285deg, rgba(255,255,255,${isHovering ? 0.34 : 0.12}) 360deg)`,
    WebkitMask:
      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
    WebkitMaskComposite: "xor",
    maskComposite: "exclude",
    padding: "1.25px",
  };

  // Dynamic specular surface sheen + subtle corner catchlight
  const surfaceLightStyle: React.CSSProperties = {
    background: `radial-gradient(340px circle at ${light.x}% ${light.y}%, rgba(255,255,255,${
      isHovering ? 0.13 : 0.045
    }), transparent 68%)`,
  };

  // Periodic diagonal shine sweep (top-left to bottom-right)
  const shineLoopStyle: React.CSSProperties = {
    background:
      "linear-gradient(135deg, transparent 42%, rgba(255,255,255,0.025) 47%, rgba(255,255,255,0.11) 50%, rgba(255,255,255,0.025) 53%, transparent 58%)",
  };

  // Subtle brushed anodized micro-texture
  const brushedTextureStyle: React.CSSProperties = {
    backgroundImage:
      "repeating-linear-gradient(115deg, rgba(255,255,255,0.018) 0px, rgba(255,255,255,0.018) 1px, transparent 1px, transparent 3px)",
  };

  // Dynamic directional drop-shadow that shifts opposite the light source
  const dynamicShadow = isHovering
    ? `${Math.round((50 - light.x) * 0.35)}px ${Math.round(
        (50 - light.y) * 0.35 + 18
      )}px 38px -12px rgba(0,0,0,0.58)`
    : "0 20px 38px -14px rgba(0,0,0,0.42)";

  return (
    <div className="w-full text-left">
      <style>{`
        @keyframes card-shine-loop {
          0% {
            transform: translate3d(-35%, -35%, 0);
          }
          26% {
            transform: translate3d(35%, 35%, 0);
          }
          100% {
            transform: translate3d(35%, 35%, 0);
          }
        }
        .animate-card-shine {
          animation: card-shine-loop 6s cubic-bezier(0.25, 0.1, 0.25, 1) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-card-shine {
            animation: none;
            opacity: 0;
          }
        }
      `}</style>

      <section className="flex flex-col items-start">
        {/* 1. Heading & Description */}
        <Reveal delay={0} className="w-full">
          <h2 className="text-lg font-medium tracking-normal text-zinc-900 dark:text-zinc-100 mb-3">
            Contact
          </h2>

          <p className="max-w-3xl text-[16px] leading-relaxed text-zinc-500 dark:text-zinc-400 mb-10">
            Willing to learn, build, adapt and contribute, whether it&apos;s a quick or
            long term. If you&apos;re building something, just send me a mail.
          </p>
        </Reveal>

        {/* 2. Centered Matte-Charcoal Minimalist Business Card (3D Repel Tilt + Dynamic Lighting + Flip) */}
        <Reveal delay={160} className="mx-auto w-full max-w-lg py-2">
          <div style={{ perspective: "1100px" }}>
            <div
              ref={cardRef}
              role="button"
              tabIndex={0}
              aria-label="Collab with me business card — tap or click to flip, hold and drag to tilt"
              onClick={() => setIsFlipped((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsFlipped((prev) => !prev);
                }
              }}
              onMouseEnter={() => setIsHovering(true)}
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchCancel}
              style={{
                transform: `translate3d(${repel.translateX}px, ${repel.translateY}px, 0px) rotateX(${repel.rotateX}deg) rotateY(${repel.rotateY}deg)`,
                transition: isHovering
                  ? "transform 120ms ease-out"
                  : "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
                transformStyle: "preserve-3d",
                touchAction: "none",
              }}
              className="group relative aspect-[1.72/1] w-full cursor-pointer select-none focus:outline-none"
            >
              {/* Inner 180deg Flip Wrapper */}
              <div
                style={{
                  transform: `rotateY(${isFlipped ? 180 : 0}deg)`,
                  transition: "transform 550ms cubic-bezier(0.22, 1, 0.36, 1)",
                  transformStyle: "preserve-3d",
                }}
                className="relative h-full w-full"
              >
                {/* FRONT FACE */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    boxShadow: dynamicShadow,
                  }}
                  className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl bg-linear-to-br from-[#232326] via-[#1c1c1f] to-[#141416] p-6 sm:p-8 transition-shadow duration-200"
                >
                  {/* Dynamic Bevel / Corner Rim Light */}
                  <div
                    aria-hidden="true"
                    style={edgeHighlightStyle}
                    className="pointer-events-none absolute inset-0 z-20 rounded-2xl transition-opacity duration-200"
                  />

                  {/* Periodic Top-Left to Bottom-Right Shine Loop */}
                  <div
                    aria-hidden="true"
                    style={shineLoopStyle}
                    className="animate-card-shine pointer-events-none absolute -inset-full z-15"
                  />

                  {/* Dynamic Specular Surface Light */}
                  <div
                    aria-hidden="true"
                    style={surfaceLightStyle}
                    className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
                  />

                  {/* Subtle Brushed Micro-Texture */}
                  <div
                    aria-hidden="true"
                    style={brushedTextureStyle}
                    className="pointer-events-none absolute inset-0 z-0 opacity-70"
                  />

                  {/* Fine Matte Cardstock Grain */}
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
                  >
                    <filter id="cardstock-grain-front">
                      <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.95"
                        numOctaves="3"
                        stitchTiles="stitch"
                      />
                    </filter>
                    <rect
                      width="100%"
                      height="100%"
                      filter="url(#cardstock-grain-front)"
                    />
                  </svg>

                  {/* Outer Recessed Bevel Catchlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-px rounded-[15px] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_0_rgba(0,0,0,0.65)]"
                  />

                  {/* Blind-Debossed Inner Frame Groove */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-[10px] border border-black/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.045),0_1px_0_rgba(255,255,255,0.045)]"
                  />

                  {/* Blind-Debossed Double-AA Watermark (Stamped into surface) */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 210 180"
                    preserveAspectRatio="xMaxYMid slice"
                    fill="none"
                    className="pointer-events-none absolute inset-y-0 -right-12 h-full w-[68%] translate-x-2.5 translate-y-4"
                  >
                    {/* Dark inner shadow (top-left) */}
                    <g
                      transform="translate(-0.8, -0.8)"
                      stroke="rgba(0,0,0,0.65)"
                      strokeWidth="2.2"
                    >
                      <path d="M12 178 L78 2 H108 L174 178 M42 114 H144" />
                      <path d="M84 178 L150 2 H180 L236 150 M114 114 H206" />
                    </g>
                    {/* Subtle catchlight lip (bottom-right) */}
                    <g
                      transform="translate(0.8, 0.8)"
                      stroke="rgba(255,255,255,0.065)"
                      strokeWidth="1.2"
                    >
                      <path d="M12 178 L78 2 H108 L174 178 M42 114 H144" />
                      <path d="M84 178 L150 2 H180 L236 150 M114 114 H206" />
                    </g>
                  </svg>

                  {/* Top Row: Geometric Monogram + Name & Role */}
                  <div className="relative z-20 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <MonogramMark className="h-7 w-9 shrink-0 text-zinc-100 drop-shadow-[0_-1px_0_rgba(0,0,0,0.85)]" />
                      <div className="flex flex-col">
                        <span
                          style={{
                            fontFamily: cursiveFontStack,
                            textShadow:
                              "0 -1px 0 rgba(0,0,0,0.85), 0 1px 0 rgba(255,255,255,0.08)",
                          }}
                          className="text-base sm:text-lg font-normal tracking-wide text-zinc-300 leading-tight"
                        >
                          Ahrone Ambasan
                        </span>
                        <div className="mt-0.5 flex items-center gap-2 text-[10px] sm:text-[11px] tracking-[0.22em] text-zinc-400">
                          <span className="tracking-normal normal-case text-zinc-400">
                            Software Dev &amp; UX Designer
                          </span>
                        </div>
                      </div>
                    </div>

                    <span
                      style={{
                        textShadow:
                          "0 -1px 0 rgba(0,0,0,0.9), 0 1px 0 rgba(255,255,255,0.09)",
                      }}
                      className="font-mono text-[12px] tracking-widest text-zinc-300"
                    >
                      0 9 8 · 1 4 3
                    </span>
                  </div>

                  {/* Subtle Debossed Hairline Divider */}
                  <div
                    aria-hidden="true"
                    className="relative z-20 my-auto h-px w-12 bg-black/60 shadow-[0_1px_0_rgba(255,255,255,0.06)]"
                  />

                  {/* Bottom Row: Clean muted contact lines */}
                  <div className="relative z-20 flex items-end justify-between gap-4">
                    <div
                      style={{
                        textShadow: "0 -1px 0 rgba(0,0,0,0.75)",
                      }}
                      className="flex flex-col gap-1.5 text-[10px] sm:text-[11px] tracking-[0.16em] text-zinc-400"
                    >
                      <span>{contact.location}</span>
                      <span>{contact.email}</span>
                    </div>
                  </div>
                </div>

                {/* BACK FACE (Revealed when clicked) */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    boxShadow: dynamicShadow,
                  }}
                  className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br from-[#1f1f22] via-[#18181b] to-[#121214] p-6 sm:p-8 text-center transition-shadow duration-200"
                >
                  {/* Dynamic Bevel / Corner Rim Light on Back Face */}
                  <div
                    aria-hidden="true"
                    style={edgeHighlightStyle}
                    className="pointer-events-none absolute inset-0 z-20 rounded-2xl transition-opacity duration-200"
                  />

                  {/* Periodic Top-Left to Bottom-Right Shine Loop on Back Face */}
                  <div
                    aria-hidden="true"
                    style={shineLoopStyle}
                    className="animate-card-shine pointer-events-none absolute -inset-full z-15"
                  />

                  {/* Dynamic Specular Surface Light on Back Face */}
                  <div
                    aria-hidden="true"
                    style={surfaceLightStyle}
                    className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
                  />

                  {/* Subtle Brushed Micro-Texture */}
                  <div
                    aria-hidden="true"
                    style={brushedTextureStyle}
                    className="pointer-events-none absolute inset-0 z-0 opacity-70"
                  />

                  {/* Fine Matte Cardstock Grain */}
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
                  >
                    <filter id="cardstock-grain-back">
                      <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.95"
                        numOctaves="3"
                        stitchTiles="stitch"
                      />
                    </filter>
                    <rect
                      width="100%"
                      height="100%"
                      filter="url(#cardstock-grain-back)"
                    />
                  </svg>

                  {/* Outer Recessed Bevel Catchlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-px rounded-[15px] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_0_rgba(0,0,0,0.65)]"
                  />

                  {/* Blind-Debossed Inner Frame Groove */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-[10px] border border-black/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.045),0_1px_0_rgba(255,255,255,0.045)]"
                  />

                  <MonogramMark className="relative z-20 h-8 w-10 text-zinc-200 mb-3 drop-shadow-[0_-1px_0_rgba(0,0,0,0.85)]" />
                  <p
                    style={{
                      fontFamily: cursiveFontStack,
                      textShadow:
                        "0 -1px 0 rgba(0,0,0,0.85), 0 1px 0 rgba(255,255,255,0.07)",
                    }}
                    className="relative z-20 text-lg sm:text-xl font-normal tracking-wide text-zinc-300"
                  >
                    It&apos;s good to have you.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 3. External Rounded-Full Mail Pill Button (Bottom Right of Contact Content) */}
        <Reveal delay={320} className="mt-18 flex w-full justify-end pr-4 sm:pr-6">
          <a
            href={gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/mail inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-zinc-800 active:translate-y-0 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            <Mail className="h-4 w-4 transition-transform duration-200 ease-out group-hover/mail:scale-110" />
            Mail
            <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform duration-200 ease-out group-hover/mail:translate-x-0.5 group-hover/mail:-translate-y-0.5 group-hover/mail:opacity-100" />
          </a>
        </Reveal>
      </section>
    </div>
  );
}