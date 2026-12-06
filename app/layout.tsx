import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Onest } from "next/font/google";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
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
      className={`${onest.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll />
        <ScrollProgress /> 
        {children}
      </body>
    </html>
  );
  
}
