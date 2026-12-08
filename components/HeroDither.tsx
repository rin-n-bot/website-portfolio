"use client";

import { useEffect, useState } from "react";
import { Dithering } from "@paper-design/shaders-react";

export default function HeroDither() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      className={`w-full h-full transition-all duration-1200 ease-out motion-reduce:transition-none ${
        ready ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-2 scale-[1.02]"
      }`}
    >
      {/* 1. Light Mode Dithering */}
      <Dithering
        className="w-full h-full dark:hidden paper:hidden"
        colorBack="#f8fafc"
        colorFront="#2563eb"
        speed={0.2}
        scale={0.6}
        type="4x4"
        shape="simplex"
        size={3}
        offsetX={0}
        offsetY={0}
        rotation={0}
      />

      {/* 2. Warm Paper Dithering */}
      <Dithering
        className="w-full h-full hidden paper:block"
        colorBack="#f5f2eb"
        colorFront="#ea580c"
        speed={0.2}
        scale={0.6}
        type="4x4"
        shape="simplex"
        size={3}
        offsetX={0}
        offsetY={0}
        rotation={0}
      />

      {/* 3. Dark Mode Dithering */}
      <Dithering
        className="w-full h-full hidden dark:block midnight:hidden"
        colorBack="#000000"
        colorFront="#00b2ff"
        speed={0.2}
        scale={0.6}
        type="4x4"
        shape="simplex"
        size={3}
        offsetX={0}
        offsetY={0}
        rotation={0}
      />

      {/* 4. Midnight Cobalt Dithering */}
      <Dithering
        className="w-full h-full hidden midnight:block"
        colorBack="#0b1120"
        colorFront="#38bdf8"
        speed={0.2}
        scale={0.6}
        type="4x4"
        shape="simplex"
        size={3}
        offsetX={0}
        offsetY={0}
        rotation={0}
      />
    </div>
  );
}