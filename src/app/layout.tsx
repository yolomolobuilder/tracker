import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/components/providers";
import { GlassTabBar, NowTrackingBar } from "@/components/layout/tab-bar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Glass Tracker | Apple Glass Media Tracker",
  description: "iOS 26 Inspired Media Tracking with Liquid Glass UI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-black text-white antialiased selection:bg-white/20`}>
        <Providers>
          {/* Now Tracking Mini-Bar */}
          <NowTrackingBar />
          
          {/* Main Content */}
          <main className="pb-24">{children}</main>
          
          {/* Floating Tab Bar */}
          <GlassTabBar />
        </Providers>
      </body>
    </html>
  );
}
