import { NeuroNoise } from "@paper-design/shaders-react";
import PortfolioShell from "@/components/PortfolioShell";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center pt-0 text-gray-900 dark:text-gray-100">
      <div className="relative w-full h-[32vh] sm:h-[45vh] -z-10 overflow-hidden">
        {/* Light Mode NeuroNoise */}
        <NeuroNoise
          className="w-full h-full dark:hidden"
          colorFront="#1d4ed8"
          colorMid="#93c5fd"
          colorBack="#f8fafc"
          speed={0.5}
          scale={1}
          brightness={0.35}
          contrast={0.44}
          rotation={0}
          offsetX={0}
          offsetY={0}
        />

        {/* Dark Mode NeuroNoise */}
        <NeuroNoise
          className="w-full h-full hidden dark:block"
          colorFront="#ffffff"
          colorMid="#47a6ff"
          colorBack="#000000"
          speed={0.5}
          scale={1}
          brightness={0.12}
          contrast={0.44}
          rotation={0}
          offsetX={0}
          offsetY={0}
        />

        <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#f8fafc]/85 via-35% to-[#f8fafc] to-65% dark:from-transparent dark:via-black/85 dark:via-35% dark:to-[#000000] dark:to-65%" />
      </div>

      <PortfolioShell />
    </div>
  );
}