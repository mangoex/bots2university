import type { Metadata } from "next";
import Link from "next/link";
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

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
    <html
      lang="es"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#060911] text-slate-100 antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
        <SiteHeader />

        <main className="flex-1">{children}</main>

        <footer className="no-print border-t border-slate-800/70 bg-[#04060c] py-12 mt-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-8 md:grid-cols-3 pb-8 border-b border-slate-800/70">
              <div className="space-y-3">
                <p className="text-sm font-bold tracking-tight text-white">
                  Universidad Bots2me
                </p>
                <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
                  Taller de especialización, diagnóstico y certificación pública
                  para agentes virtuales bajo protocolo MCP y aislamiento estricto.
                </p>
                <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-medium text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                  Política Least Privilege Verificada
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Rutas Académicas
                </p>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li>
                    <Link href="/" className="hover:text-emerald-400 transition-colors">
                      Inicio & Arquitectura 4M
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/marketplace/kizukai"
                      className="hover:text-emerald-400 transition-colors"
                    >
                      Marketplace · Bot Especialista Kizukai®
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/universidad"
                      className="hover:text-emerald-400 transition-colors"
                    >
                      Cuadro de Admisión & Boleta 4/4
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Estándar Técnico
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Arquitectura de <strong className="text-slate-200">Las 4 M</strong>{" "}
                  (Memoria · Método · Medios · Mapa) diseñada para operar sin
                  acceso a conectores personales.
                </p>
                <p className="text-[11px] font-mono text-slate-500">
                  Vertical activa: Metodología Kizukai® (Alejandro Kasuga Sakai)
                </p>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] text-slate-500">
              <span>Universidad Bots2me · Credenciales Verificables</span>
              <span className="font-mono">MCP Streamable HTTP · SQLite / Prisma</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
