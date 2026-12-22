import type { Metadata } from "next";
import Link from "next/link";
import { GraduationCap, ShieldCheck } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Universidad Bots2me — Especialización y Certificación de Agentes",
  description:
    "Plataforma web y capa de servicios MCP para especializar, diagnosticar y certificar agentes virtuales. Vertical inicial: Metodología Kizukai®.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col bg-[#090d16] text-slate-100 antialiased">
        <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#090d16]/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 group-hover:bg-emerald-500/25 transition-colors">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <span className="text-base font-semibold tracking-tight text-white">
                  Universidad Bots2me
                </span>
                <span className="ml-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                  MVP Kizukai®
                </span>
              </div>
            </Link>

            <nav className="flex items-center gap-2 sm:gap-5 text-sm font-medium">
              <Link
                href="/"
                className="rounded-md px-2.5 py-1.5 text-slate-300 hover:bg-slate-800/70 hover:text-white transition-colors"
              >
                Inicio
              </Link>
              <Link
                href="/marketplace/kizukai"
                className="rounded-md px-2.5 py-1.5 text-slate-300 hover:bg-slate-800/70 hover:text-white transition-colors"
              >
                Marketplace Kizukai
              </Link>
              <Link
                href="/universidad"
                className="rounded-lg bg-emerald-500 px-3.5 py-1.5 text-slate-950 font-semibold hover:bg-emerald-400 transition-colors"
              >
                Universidad
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-slate-800/80 bg-[#070a12] py-8 mt-16">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>
                Arquitectura de Las 4 M (Memoria · Método · Medios · Mapa) — Aislamiento estricto Least Privilege.
              </span>
            </div>
            <span>Universidad Bots2me · Vertical Kizukai® (Alejandro Kasuga Sakai)</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
