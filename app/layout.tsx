import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "@/styles/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeProviderClient from "@/components/ThemeProviderClient";
import Chatbot from "@/components/Chatbot";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins"
});

export const metadata: Metadata = {
  title: "typeNtest - Premium Typing Speed Test & Analytics Platform",
  description: "Master your typing with real-time analytics, progress tracking, keyboard diagnostics, and gamified learning. Test your WPM, improve accuracy, and compete on global leaderboards.",
  keywords: "typing test, typing speed, WPM, typing practice, typing game, keyboard, typing improvement",
  viewport: "width=device-width, initial-scale=1",
  openGraph: {
    title: "TypenTest - Premium Typing Speed Test",
    description: "Master your typing with real analytics and gamified learning",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='75' font-size='75' fill='%23A855F7'>⚡</text></svg>" />
      </head>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased min-h-screen flex flex-col`}>
        <ThemeProviderClient>
          <div className="bg-gradient-to-br from-slate-50 via-pastel-blue-light to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
            <Chatbot />
          </div>
        </ThemeProviderClient>
      </body>
    </html>
  );
}

