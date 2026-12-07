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
      {/* Light Mode Dithering */}
      <Dithering
        className="w-full h-full dark:hidden"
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

      {/* Dark Mode Dithering */}
      <Dithering
        className="w-full h-full hidden dark:block"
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
    </div>
  );
}