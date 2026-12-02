import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Link from "next/link";
import "../styles/globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Soma — the sum of what campus knows",
  description:
    "Soma is exam practice for campus: pick a programme, a level, a semester and a course, then practise real question banks.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <header className="bg-soma-dark text-white">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
            <Link href="/" className="flex items-baseline gap-2">
              <span className="font-display text-2xl font-bold tracking-tight">Soma</span>
              <span className="hidden text-sm text-soma-gold sm:inline">
                the sum of what campus knows
              </span>
            </Link>
            <nav aria-label="Main" className="flex items-center gap-4 text-sm font-semibold">
              <Link href="/" className="hover:text-soma-gold">
                Home
              </Link>
              <Link href="/programmes" className="hover:text-soma-gold">
                Programmes
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>

        <footer className="border-t-2 border-soma-dark/10 bg-white">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-stone-600 sm:flex-row sm:items-center sm:justify-between">
            <p>
              <strong className="text-soma-dark">Soma</strong> — the sum of what campus knows.
            </p>
            <p>Free at launch · KAAF only · Accounts arrive in Phase 2</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
