import HeroDither from "@/components/HeroDither";
import PortfolioShell from "@/components/PortfolioShell";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center pt-0 text-gray-900 dark:text-gray-100">
      <div className="relative w-full h-[45vh] sm:h-[60vh] -z-10 overflow-hidden">
        <HeroDither />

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