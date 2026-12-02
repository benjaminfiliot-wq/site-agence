import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Agence IA — automatisation et agents",
  description: "Automatisations, agents IA et recherche documentaire pour les entreprises.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <header className="border-b border-black/10 dark:border-white/10">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link href="/" className="font-semibold tracking-tight">Agence IA</Link>
            <div className="flex gap-6 text-sm">
              <Link href="/#services" className="hover:underline">Services</Link>
              <Link href="/portfolio/" className="hover:underline">Portfolio</Link>
              <Link href="/#contact" className="hover:underline">Contact</Link>
            </div>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-black/10 py-6 text-center text-sm opacity-70 dark:border-white/10">
          Agence IA
        </footer>
      </body>
    </html>
  );
}
