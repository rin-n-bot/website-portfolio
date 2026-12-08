import HeroDither from "@/components/HeroDither";
import PortfolioShell from "@/components/PortfolioShell";

const HERO_FADE_MASK =
  "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.68) 22%, rgba(0,0,0,0.25) 44%, rgba(0,0,0,0.05) 56%, transparent 64%, transparent 100%)";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center pt-0 overflow-x-clip text-gray-900 dark:text-gray-100">
      <div
        className="relative w-full h-[40vh] sm:h-[50vh] lg:h-[60vh] -z-10 overflow-hidden"
        style={{
          maskImage: HERO_FADE_MASK,
          WebkitMaskImage: HERO_FADE_MASK,
        }}
      >
        <HeroDither />
      </div>

      <PortfolioShell />
    </div>
  );
}