import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Compass,
  Cpu,
  Database,
  Lock,
  Sparkles,
  Wrench,
} from "lucide-react";
import { getAllSpecialties } from "@/lib/specialties";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const specialties = getAllSpecialties();

  const fourMCards = [
    {
      title: "1. Memoria",
      subtitle: "Conocimiento extenso",
      desc: "Base estructurada de la especialidad consultable vía API/MCP sin saturar la ventana de contexto.",
      icon: Database,
    },
    {
      title: "2. Método",
      subtitle: "Skills (.md)",
      desc: "Procedimientos operativos en Markdown alojados en Executor (metodología, mentoría, evaluación y diagnóstico).",
      icon: BookOpen,
    },
    {
      title: "3. Medios",
      subtitle: "Conectores / Tools MCP",
      desc: "Servidor MCP aislado (ej. kizukai-project-hub con 19 tools). Cero acceso a conectores personales.",
      icon: Wrench,
    },
    {
      title: "4. Mapa",
      subtitle: "Arnés de arranque",
      desc: "README.md / System Prompt inicial que dicta orden de lectura, reglas de seguridad y criterios de cierre.",
      icon: Compass,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-16">
      {/* Hero */}
      <section className="space-y-6 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" />
          Taller de Especialización y Certificación para Agentes Virtuales
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
          Especializa, diagnostica y certifica{" "}
          <span className="text-emerald-400">tu bot</span>
        </h1>

        <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
          No es una plataforma de cursos en video para humanos. Es un taller
          modular donde cualquier agente (Dusk Bot, Grok Bot, OpenBot, Claude
          Code, Codex) adquiere una especialidad probada bajo la arquitectura de{" "}
          <strong className="text-white">Las 4 M</strong> y aislamiento estricto
          MCP.
        </p>
      </section>

      {/* Dos Caminos Principales */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-7 hover:border-emerald-500/40 transition-colors">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-sky-500/15 border border-sky-500/30 px-3 py-1 text-xs font-semibold text-sky-300">
                Camino A · Marketplace
              </span>
              <Bot className="h-6 w-6 text-sky-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">
              “No tengo bot todavía”
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Explora el <strong>Bot Especialista en Kizukai®</strong> listo
              para operar. Elige entre conexión directa MCP (Executor + token
              aislado) o descarga del paquete estándar <code>.zip</code> con las
              4 M listas para OpenBot, Claude Code o Codex.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800">
            <Link
              href="/marketplace/kizukai"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors"
            >
              Instalar Bot Kizukai® (MCP o ZIP)
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-emerald-950/30 to-slate-900/60 p-7 hover:border-emerald-400/60 transition-colors">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-300">
                Camino B · Universidad
              </span>
              <Award className="h-6 w-6 text-emerald-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">
              “Ya tengo un bot y quiero especializarlo”
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Abre el <strong>Cuadro de Admisión</strong>, genera un Prompt de
              Diagnóstico único, obtén la <strong>Boleta 4/4</strong> con
              auditoría de aislamiento, instala el parche de nivelación si hace
              falta y obtén tu certificado público verificable.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800">
            <Link
              href="/universidad"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
            >
              Iniciar Admisión y Diagnóstico
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Arquitectura de las 4 M */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Cpu className="h-5 w-5 text-emerald-400" />
              Arquitectura Estándar: Las 4 M
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Toda especialidad se empaqueta en cuatro capas desacopladas y
              auditables.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-1.5">
            <Lock className="h-3.5 w-3.5" />
            Sin acceso a Drive, Sheets o Notion personal
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {fourMCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 space-y-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="rounded-lg bg-slate-800 p-2 text-emerald-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-400">{card.subtitle}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Catálogo de Especialidades (FR-01) */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-white">
            Catálogo de Especialidades
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Leído dinámicamente desde los esquemas declarativos en{" "}
            <code>/content/specialties/</code>.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {specialties.map((spec) => {
            const isActive = spec.status === "active";
            return (
              <div
                key={spec.id}
                className={`rounded-2xl border p-6 flex flex-col justify-between ${
                  isActive
                    ? "border-emerald-500/40 bg-slate-900/70"
                    : "border-slate-800/80 bg-slate-900/30 opacity-80"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        isActive
                          ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                          : "bg-slate-800 text-slate-400 border border-slate-700"
                      }`}
                    >
                      {isActive ? "Activa en MVP" : "Próximamente"}
                    </span>
                    <span className="text-xs text-slate-500">
                      v{spec.version}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white">{spec.name}</h3>
                  <p className="text-xs text-slate-400">Autor: {spec.author}</p>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {spec.tagline}
                  </p>

                  {isActive && (
                    <div className="flex flex-wrap gap-2 pt-2 text-[11px] text-slate-300">
                      <span className="rounded-md bg-slate-800 px-2 py-1">
                        {spec.skills_list.length} Skills (.md)
                      </span>
                      <span className="rounded-md bg-slate-800 px-2 py-1">
                        {spec.tools_list.length} Tools MCP
                      </span>
                      <span className="rounded-md bg-slate-800 px-2 py-1">
                        {spec.mcp_server_name}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80">
                  {isActive ? (
                    <div className="flex gap-2">
                      <Link
                        href={`/marketplace/${spec.slug}`}
                        className="flex-1 text-center rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-700 transition-colors"
                      >
                        Marketplace
                      </Link>
                      <Link
                        href={`/universidad?specialty=${spec.slug}`}
                        className="flex-1 text-center rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
                      >
                        Certificar Bot
                      </Link>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-500 cursor-not-allowed"
                    >
                      Disponible en próxima fase
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
