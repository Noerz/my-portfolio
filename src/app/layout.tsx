

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { LanguageToggle } from "@/components/LanguageToggle";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mustaqim Pratama Rahmadi — Backend Developer",
  description: "Portfolio Mustaqim Pratama Rahmadi, backend developer dari Indonesia.",
  keywords: ["Mustaqim Pratama Rahmadi", "backend developer", "Node.js", "Golang", "portfolio"],
  authors: [{ name: "Mustaqim Pratama Rahmadi" }],
  openGraph: {
    title: "Portfolio - Full-Stack Developer",
    description: "Portfolio website menampilkan proyek-proyek web development, skills, dan pengalaman",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('theme');
                if (!theme) {
                  document.documentElement.classList.add('dark');
                  localStorage.setItem('theme', 'dark');
                } else if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
                
                if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider>
          <CustomCursor />
          {children}
          <section className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 p-3 pb-1 border border-[var(--line)] bg-[var(--surface)] transition-colors" aria-label="Theme settings">
            <AnimatedThemeToggler />
          </section>
          {/* Language toggle above theme toggle */}
          <div className="fixed bottom-20 right-4 sm:bottom-24 sm:right-8 z-[60]">
            <LanguageToggle />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
