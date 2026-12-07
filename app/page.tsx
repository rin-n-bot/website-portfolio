import { Dithering } from "@paper-design/shaders-react";
import PortfolioShell from "@/components/PortfolioShell";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center pt-0 text-gray-900 dark:text-gray-100">
      <div className="relative w-full h-[45vh] sm:h-[60vh] -z-10 overflow-hidden">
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

        {/* Slightly Raised Shadow Fade (Light Mode) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 dark:hidden"
          style={{
            background:
              "linear-gradient(to bottom, rgba(248,250,252,0.05) 0%, rgba(248,250,252,0.32) 22%, rgba(248,250,252,0.75) 44%, rgba(248,250,252,0.95) 56%, #f8fafc 64%, #f8fafc 100%)",
          }}
        />

        {/* Slightly Raised Shadow Fade (Dark Mode) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden dark:block"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.38) 22%, rgba(0,0,0,0.8) 44%, rgba(0,0,0,0.96) 56%, #000000 64%, #000000 100%)",
          }}
        />
      </div>

      <PortfolioShell />
    </div>
  );
}