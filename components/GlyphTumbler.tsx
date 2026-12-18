"use client";

import { useEffect, useRef, useState } from "react";

interface GlyphTumblerProps {
  glyphs?: string[];
  size?: number;
  holdMs?: number;
  scrambleSteps?: number;
  className?: string;
}

type Axis = "x" | "y" | "z";
type Mat3 = [
  number, number, number,
  number, number, number,
  number, number, number,
];

interface Move {
  axis: Axis;
  layer: -1 | 1;
  dir: -1 | 1;
}

interface Sticker {
  char: string;
  col: 0 | 1;
  row: 0 | 1;
}

interface Cubie {
  id: number;
  x: -1 | 1;
  y: -1 | 1;
  z: -1 | 1;
  rot: Mat3;
  stickers: {
    front?: Sticker;
    back?: Sticker;
    right?: Sticker;
    left?: Sticker;
    top?: Sticker;
    bottom?: Sticker;
  };
}

interface ActiveMove extends Move {
  turning: boolean;
  durationMs: number;
}

const DEFAULT_GLYPHS = ["A", "S", "A", "K", "A", "4"];
const DEFAULT_VIEW_ROT = { x: -18, y: -35 };

const IDENTITY: Mat3 = [
  1, 0, 0,
  0, 1, 0,
  0, 0, 1,
];

const NORMAL_TURN_MS = 480;
const FAST_REWIND_MS = 160;
const SOLVED_PAUSE_MS = 1100;
const PHASE_SWITCH_PAUSE_MS = 450;

function getRotationMatrix(axis: Axis, dir: -1 | 1): Mat3 {
  if (axis === "x") {
    return dir === 1
      ? [1, 0, 0, 0, 0, -1, 0, 1, 0]
      : [1, 0, 0, 0, 0, 1, 0, -1, 0];
  }
  if (axis === "y") {
    return dir === 1
      ? [0, 0, 1, 0, 1, 0, -1, 0, 0]
      : [0, 0, -1, 0, 1, 0, 1, 0, 0];
  }
  return dir === 1
    ? [0, -1, 0, 1, 0, 0, 0, 0, 1]
    : [0, 1, 0, -1, 0, 0, 0, 0, 1];
}

function mulMat3(a: Mat3, b: Mat3): Mat3 {
  return [
    a[0] * b[0] + a[1] * b[3] + a[2] * b[6],
    a[0] * b[1] + a[1] * b[4] + a[2] * b[7],
    a[0] * b[2] + a[1] * b[5] + a[2] * b[8],
    a[3] * b[0] + a[4] * b[3] + a[5] * b[6],
    a[3] * b[1] + a[4] * b[4] + a[5] * b[7],
    a[3] * b[2] + a[4] * b[5] + a[5] * b[8],
    a[6] * b[0] + a[7] * b[3] + a[8] * b[6],
    a[6] * b[1] + a[7] * b[4] + a[8] * b[7],
    a[6] * b[2] + a[7] * b[5] + a[8] * b[8],
  ];
}

function applyMat3Vec(
  m: Mat3,
  x: -1 | 1,
  y: -1 | 1,
  z: -1 | 1
): [-1 | 1, -1 | 1, -1 | 1] {
  const nx = m[0] * x + m[1] * y + m[2] * z;
  const ny = m[3] * x + m[4] * y + m[5] * z;
  const nz = m[6] * x + m[7] * y + m[8] * z;
  return [nx as -1 | 1, ny as -1 | 1, nz as -1 | 1];
}

function toCssMatrix3d(m: Mat3): string {
  return `matrix3d(${m[0]},${m[3]},${m[6]},0,${m[1]},${m[4]},${m[7]},0,${m[2]},${m[5]},${m[8]},0,0,0,0,1)`;
}

function createInitialCubies(glyphs: string[]): Cubie[] {
  const g = (i: number) => glyphs[i % glyphs.length] ?? "A";
  const coords: (-1 | 1)[] = [-1, 1];
  const list: Cubie[] = [];
  let id = 0;

  for (const x of coords) {
    for (const y of coords) {
      for (const z of coords) {
        list.push({
          id: id++,
          x,
          y,
          z,
          rot: IDENTITY,
          stickers: {
            front:
              z === 1
                ? { char: g(0), col: x === -1 ? 0 : 1, row: y === -1 ? 0 : 1 }
                : undefined,
            back:
              z === -1
                ? { char: g(1), col: x === 1 ? 0 : 1, row: y === -1 ? 0 : 1 }
                : undefined,
            right:
              x === 1
                ? { char: g(2), col: z === 1 ? 0 : 1, row: y === -1 ? 0 : 1 }
                : undefined,
            left:
              x === -1
                ? { char: g(3), col: z === -1 ? 0 : 1, row: y === -1 ? 0 : 1 }
                : undefined,
            top:
              y === -1
                ? { char: g(4), col: x === -1 ? 0 : 1, row: z === -1 ? 0 : 1 }
                : undefined,
            bottom:
              y === 1
                ? { char: g(5), col: x === -1 ? 0 : 1, row: z === 1 ? 0 : 1 }
                : undefined,
          },
        });
      }
    }
  }

  return list;
}

const FACE_DEFS: {
  key: keyof Cubie["stickers"];
  transform: (half: number) => string;
}[] = [
  { key: "front", transform: (h) => `translateZ(${h}px)` },
  { key: "back", transform: (h) => `rotateY(180deg) translateZ(${h}px)` },
  { key: "right", transform: (h) => `rotateY(90deg) translateZ(${h}px)` },
  { key: "left", transform: (h) => `rotateY(-90deg) translateZ(${h}px)` },
  { key: "top", transform: (h) => `rotateX(90deg) translateZ(${h}px)` },
  { key: "bottom", transform: (h) => `rotateX(-90deg) translateZ(${h}px)` },
];

export default function GlyphTumbler({
  glyphs = DEFAULT_GLYPHS,
  size = 44,
  holdMs = 380,
  scrambleSteps = 4,
  className = "",
}: GlyphTumblerProps) {
  const [cubies, setCubies] = useState<Cubie[]>(() =>
    createInitialCubies(glyphs)
  );
  const [activeMove, setActiveMove] = useState<ActiveMove | null>(null);
  const [viewRot, setViewRot] = useState(DEFAULT_VIEW_ROT);
  const [isDragging, setIsDragging] = useState(false);

  const phaseRef = useRef<"scrambling" | "solving">("scrambling");
  const moveStackRef = useRef<Move[]>([]);
  const fastRewindRef = useRef(false);
  const isAnimatingRef = useRef(false);
  const stepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const commitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number>(0);
  const runNextRef = useRef<(() => void) | null>(null);

  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    baseX: DEFAULT_VIEW_ROT.x,
    baseY: DEFAULT_VIEW_ROT.y,
  });

  // Scramble -> solve -> scramble loop
  useEffect(() => {
    const axes: Axis[] = ["x", "y", "z"];

    const clearIdleTimer = () => {
      if (stepTimerRef.current) {
        clearTimeout(stepTimerRef.current);
        stepTimerRef.current = null;
      }
    };

    const scheduleNext = (delay: number) => {
      clearIdleTimer();
      stepTimerRef.current = setTimeout(() => {
        runNext();
      }, delay);
    };

    const runMove = (move: Move, record: boolean, durationMs: number) => {
      isAnimatingRef.current = true;
      if (record) {
        moveStackRef.current.push(move);
      }

      setActiveMove({ ...move, turning: false, durationMs });

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = requestAnimationFrame(() => {
          setActiveMove((prev) => (prev ? { ...prev, turning: true } : null));
        });
      });

      commitTimerRef.current = setTimeout(() => {
        const rotMat = getRotationMatrix(move.axis, move.dir);
        setCubies((prev) =>
          prev.map((c) => {
            if (c[move.axis] !== move.layer) return c;
            const [nx, ny, nz] = applyMat3Vec(rotMat, c.x, c.y, c.z);
            return {
              ...c,
              x: nx,
              y: ny,
              z: nz,
              rot: mulMat3(rotMat, c.rot),
            };
          })
        );
        setActiveMove(null);
        isAnimatingRef.current = false;

        if (phaseRef.current === "scrambling") {
          if (moveStackRef.current.length >= scrambleSteps) {
            phaseRef.current = "solving";
            scheduleNext(PHASE_SWITCH_PAUSE_MS);
          } else {
            scheduleNext(holdMs);
          }
        } else {
          if (moveStackRef.current.length === 0) {
            fastRewindRef.current = false;
            phaseRef.current = "scrambling";
            scheduleNext(SOLVED_PAUSE_MS);
          } else {
            scheduleNext(fastRewindRef.current ? 40 : holdMs);
          }
        }
      }, durationMs + 25);
    };

    const runNext = () => {
      if (isAnimatingRef.current) return;

      if (phaseRef.current === "solving") {
        const last = moveStackRef.current.pop();
        if (!last) {
          fastRewindRef.current = false;
          phaseRef.current = "scrambling";
          scheduleNext(SOLVED_PAUSE_MS);
          return;
        }
        const inverse: Move = {
          axis: last.axis,
          layer: last.layer,
          dir: (last.dir * -1) as -1 | 1,
        };
        runMove(
          inverse,
          false,
          fastRewindRef.current ? FAST_REWIND_MS : NORMAL_TURN_MS
        );
        return;
      }

      // Pick a scramble move that doesn't immediately undo the previous one
      const prev = moveStackRef.current[moveStackRef.current.length - 1];
      const axis: Axis = axes[Math.floor(Math.random() * axes.length)];
      const layer: -1 | 1 = Math.random() < 0.5 ? -1 : 1;
      let dir: -1 | 1 = Math.random() < 0.5 ? -1 : 1;

      if (prev && prev.axis === axis && prev.layer === layer && prev.dir === -dir) {
        dir = prev.dir;
      }

      runMove({ axis, layer, dir }, true, NORMAL_TURN_MS);
    };

    runNextRef.current = () => {
      clearIdleTimer();
      runNext();
    };

    scheduleNext(650);

    return () => {
      clearIdleTimer();
      if (commitTimerRef.current) clearTimeout(commitTimerRef.current);
      cancelAnimationFrame(rafRef.current);
      runNextRef.current = null;
      isAnimatingRef.current = false;
    };
  }, [holdMs, scrambleSteps]);

  const handleTapReset = () => {
    // Reposition whole cube view back to default angle
    setViewRot(DEFAULT_VIEW_ROT);

    // Reverse back to the solved state quickly
    if (moveStackRef.current.length > 0) {
      phaseRef.current = "solving";
      fastRewindRef.current = true;
      if (!isAnimatingRef.current) {
        runNextRef.current?.();
      }
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      baseX: viewRot.x,
      baseY: viewRot.y,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragRef.current.moved = true;
    }
    if (dragRef.current.moved) {
      setViewRot({
        x: dragRef.current.baseX - dy * 0.85,
        y: dragRef.current.baseY + dx * 0.85,
      });
    }
  };

  const handlePointerUp = () => {
    const wasTap = dragRef.current.active && !dragRef.current.moved;
    dragRef.current.active = false;
    setIsDragging(false);

    if (wasTap) {
      handleTapReset();
    }
  };

  const cubieSize = size / 2;
  const half = cubieSize / 2;

  const renderCubie = (c: Cubie) => {
    const tx = c.x * half;
    const ty = c.y * half;
    const tz = c.z * half;

    return (
      <div
        key={c.id}
        style={{
          width: cubieSize,
          height: cubieSize,
          marginLeft: -half,
          marginTop: -half,
          transformStyle: "preserve-3d",
          transform: `translate3d(${tx}px, ${ty}px, ${tz}px) ${toCssMatrix3d(
            c.rot
          )}`,
        }}
        className="absolute top-1/2 left-1/2"
      >
        {FACE_DEFS.map(({ key, transform }) => {
          const sticker = c.stickers[key];
          return (
            <div
              key={key}
              style={{
                width: cubieSize,
                height: cubieSize,
                transform: transform(half),
                backfaceVisibility: "hidden",
              }}
              className={`absolute inset-0 overflow-hidden ${
                sticker
                  ? "border-[0.5px] border-page/75 bg-ink"
                  : "bg-page/90"
              }`}
            >
              {sticker && (
                <span
                  aria-hidden="true"
                  style={{
                    width: size,
                    height: size,
                    left: -sticker.col * cubieSize,
                    top: -sticker.row * cubieSize,
                    fontSize: size * 0.92,
                    lineHeight: 1,
                  }}
                  className="pointer-events-none absolute flex items-center justify-center font-black text-page"
                >
                  {sticker.char}
                </span>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const staticCubies = activeMove
    ? cubies.filter((c) => c[activeMove.axis] !== activeMove.layer)
    : cubies;
  const turningCubies = activeMove
    ? cubies.filter((c) => c[activeMove.axis] === activeMove.layer)
    : [];

  const sliceTransform = activeMove
    ? `rotate${activeMove.axis.toUpperCase()}(${
        activeMove.turning ? activeMove.dir * 90 : 0
      }deg)`
    : "none";

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Interactive 2x2 ASAKA4 cube. Drag to rotate, click to solve and reset view."
      title="Drag to rotate · Click to solve & reset"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleTapReset();
        }
      }}
      className={`select-none touch-none ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      } ${className}`}
      style={{
        width: size,
        height: size,
        marginLeft: size * 0.2,
        perspective: size * 4.5,
        }}
    >
      <div
        style={{
          width: size,
          height: size,
          transformStyle: "preserve-3d",
          transform: `rotateX(${viewRot.x}deg) rotateY(${viewRot.y}deg)`,
          transition: isDragging
            ? "none"
            : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative"
      >
        {staticCubies.map(renderCubie)}

        {activeMove && (
          <div
            style={{
              width: size,
              height: size,
              transformStyle: "preserve-3d",
              transform: sliceTransform,
              transition: activeMove.turning
                ? `transform ${activeMove.durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`
                : "none",
            }}
            className="absolute inset-0"
          >
            {turningCubies.map(renderCubie)}
          </div>
        )}
      </div>
    </div>
  );
}