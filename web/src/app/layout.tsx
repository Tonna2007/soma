import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Link from "next/link";
import OfflineBanner from "@/components/OfflineBanner";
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
              <Link href="/search" className="hover:text-soma-gold">
                Search
              </Link>
              <Link href="/about" className="hover:text-soma-gold">
                About
              </Link>
              <Link href="/help" className="hover:text-soma-gold">
                Help
              </Link>
              <Link href="/signin" className="hover:text-soma-gold">
                Sign in
              </Link>
            </nav>
          </div>
        </header>
        <OfflineBanner />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>

        <footer className="border-t-2 border-soma-dark/10 bg-white">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-stone-600 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p>
                <strong className="text-soma-dark">Soma</strong> — the sum of what campus knows.
              </p>
              <p className="mt-1">Free at launch · KAAF only · Sign-in is email + password, no confirmation</p>
            </div>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2 font-semibold">
              <Link href="/search" className="text-soma-green underline-offset-2 hover:underline">
                Search
              </Link>
              <Link href="/about" className="text-soma-green underline-offset-2 hover:underline">
                About
              </Link>
              <Link href="/help" className="text-soma-green underline-offset-2 hover:underline">
                Help
              </Link>
              <Link href="/privacy" className="text-soma-green underline-offset-2 hover:underline">
                Privacy
              </Link>
              <Link href="/terms" className="text-soma-green underline-offset-2 hover:underline">
                Terms
              </Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
