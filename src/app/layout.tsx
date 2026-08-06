import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GlassTabBar, NowTrackingBar } from "@/components/layout/tab-bar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Glass Tracker | Apple Glass Media Tracker",
  description: "iOS 26 Inspired Media Tracking with Liquid Glass UI",
};

// Create a new QueryClient instance for each render (safe for SSR)
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-black text-white antialiased selection:bg-white/20`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <QueryClientProvider client={queryClient}>
            {/* Now Tracking Mini-Bar */}
            <NowTrackingBar />
            
            {/* Main Content */}
            <main className="pb-24">{children}</main>
            
            {/* Floating Tab Bar */}
            <GlassTabBar />
          </QueryClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
