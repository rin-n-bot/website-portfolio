import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Pixel, Inter, Inter_Tight, Onest } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistPixel = Geist_Pixel({
  variable: "--font-geist-pixel",
  subsets: ["latin"],
});

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ahrone Ambasan",
  description: "Full-stack developer that loves converting ideas to a usable utility.",
  icons: {
    icon: "/9450.png",
    apple: "/9450.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${geistPixel.variable} ${onest.variable} ${inter.variable} ${interTight.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem("theme") || "system";
                  var isPaper = theme === "paper";
                  var isMidnight = theme === "midnight";
                  var isDark =
                    !isPaper &&
                    (isMidnight ||
                      theme === "dark" ||
                      (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches));
                  if (isDark) {
                    document.documentElement.classList.add("dark");
                  }
                  if (isMidnight) {
                    document.documentElement.classList.add("midnight");
                  }
                  if (isPaper) {
                    document.documentElement.classList.add("paper");
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <CustomCursor />
        <SmoothScroll />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}