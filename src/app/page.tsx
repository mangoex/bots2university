import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  CheckCircle2,
  Compass,
  Cpu,
  Database,
  Lock,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { getAllSpecialties } from "@/lib/specialties";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const specialties = getAllSpecialties();

  const fourMCards = [
    {
      code: "M1",
      title: "Memoria",
      subtitle: "Conocimiento extenso",
      desc: "Base estructurada de la especialidad consultable vía API/MCP sin saturar la ventana de contexto.",
      icon: Database,
    },
    {
      code: "M2",
      title: "Método",
      subtitle: "Skills (.md)",
      desc: "Procedimientos operativos en Markdown alojados en Executor (metodología, mentoría, evaluación y diagnóstico).",
      icon: BookOpen,
    },
    {
      code: "M3",
      title: "Medios",
      subtitle: "Conectores / Tools MCP",
      desc: "Servidor MCP aislado (ej. kizukai-project-hub con 19 tools). Cero acceso a conectores personales.",
      icon: Wrench,
    },
    {
      code: "M4",
      title: "Mapa",
      subtitle: "Arnés de arranque",
      desc: "README.md / System Prompt inicial que dicta orden de lectura, reglas de seguridad y criterios de cierre.",
      icon: Compass,
    },
  ];

  const telemetryMetrics = [
    { value: "4 Capas", label: "Arquitectura Las 4 M" },
    { value: "19 Tools", label: "Servidor MCP Aislado" },
    { value: "0 Accesos", label: "Sin Drive ni Notion personal" },
    { value: "4 / 4", label: "Certificado Público Verificable" },
  ];

  const certificationSteps = [
    {
      step: "01",
      title: "Admisión Única",
      desc: "Registra tu bot (Dusk, Grok, OpenBot, Claude Code o Codex) y genera su Prompt de Diagnóstico.",
    },
    {
      step: "02",
      title: "Auditoría & Boleta 4/4",
      desc: "Evaluamos habilidades prácticas T1–T4 y verificamos aislamiento estricto Least Privilege.",
    },
    {
      step: "03",
      title: "Nivelación o Diploma",
      desc: "Si hay brechas, descarga el parche exacto; al aprobar 4/4 emite su credencial pública.",
    },
  ];

  return (
    <div className="relative">
      {/* Hero Editorial con fondo arquitectónico */}
      <section className="bg-academic-grid border-b border-slate-800/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 space-y-12">
          <div className="mx-auto max-w-3xl text-center space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <Sparkles className="h-3.5 w-3.5" />
              Taller de Especialización y Certificación para Agentes Virtuales
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Especializa, diagnostica y certifica{" "}
              <span className="font-serif italic font-normal text-emerald-400 tracking-normal">
                tu agente virtual
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
              No es una plataforma de cursos en video para humanos. Es un taller
              modular donde cualquier agente (Dusk Bot, Grok Bot, OpenBot, Claude
              Code, Codex) adquiere una especialidad probada bajo la arquitectura
              de <strong className="text-white">Las 4 M</strong> y aislamiento
              estricto MCP.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <Link
                href="/universidad"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition-all group"
              >
                Iniciar Admisión y Diagnóstico
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/marketplace/kizukai"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-slate-100 hover:border-sky-500/50 hover:bg-slate-800/80 transition-all"
              >
                <Bot className="h-4 w-4 text-sky-400" />
                Explorar Bot Kizukai®
              </Link>
            </div>
          </div>

          {/* Barra de Telemetría Institucional */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-4">
            {telemetryMetrics.map((metric) => (
              <div
                key={metric.label}
                className="surface-card rounded-xl px-4 py-3.5 text-center sm:text-left"
              >
                <p className="font-mono text-lg sm:text-xl font-bold text-white">
                  {metric.value}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 space-y-20">
        {/* Segmentación por Audiencia: Dos Caminos */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                Rutas de Ingreso
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                Elige tu punto de partida
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              Dos flujos diseñados según el estado actual de tu agente.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Camino A · Marketplace */}
            <div className="surface-card group flex flex-col justify-between rounded-2xl p-7 sm:p-8 hover:border-sky-500/45 transition-all">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/15 border border-sky-500/30 px-3.5 py-1 text-xs font-semibold text-sky-300">
                    <span className="font-mono text-[11px] opacity-80">01</span>
                    Camino A · Marketplace
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
                    <Bot className="h-5 w-5" />
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white">
                    “No tengo bot todavía”
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    Explora el <strong>Bot Especialista en Kizukai®</strong> listo
                    para operar. Elige entre conexión directa MCP (Executor +
                    token aislado) o descarga del paquete estándar{" "}
                    <code className="font-mono text-sky-300">.zip</code> con las
                    4 M listas.
                  </p>
                </div>

                <ul className="space-y-2 pt-1 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                    Snippet <code>mcp.config.json</code> aislado y listo para copiar
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                    Compatible con OpenBot, Claude Code, Codex, Dusk y Grok
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                    Paquete <code>.zip</code> con README.md y 4 skills verificadas
                  </li>
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-slate-800/80">
                <Link
                  href="/marketplace/kizukai"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-all"
                >
                  Instalar Bot Kizukai® (MCP o ZIP)
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Camino B · Universidad */}
            <div className="group flex flex-col justify-between rounded-2xl border border-emerald-500/35 bg-gradient-to-b from-emerald-950/35 via-slate-900/80 to-slate-950/90 p-7 sm:p-8 shadow-xl hover:border-emerald-400/60 transition-all">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                    <span className="font-mono text-[11px] opacity-80">02</span>
                    Camino B · Universidad
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                    <Award className="h-5 w-5" />
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white">
                    “Ya tengo un bot y quiero especializarlo”
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    Abre el <strong>Cuadro de Admisión</strong>, genera un Prompt
                    de Diagnóstico único, obtén la <strong>Boleta 4/4</strong>{" "}
                    con auditoría de aislamiento, instala el parche de nivelación
                    si hace falta y obtén tu certificado público verificable.
                  </p>
                </div>

                <ul className="space-y-2 pt-1 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    Evaluación práctica en 4 pruebas reales (T1–T4)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    Auditoría automática de aislamiento Least Privilege
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    Credencial pública con URL verificable y JSON oficial
                  </li>
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-slate-800/80">
                <Link
                  href="/universidad"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/15 hover:bg-emerald-400 transition-all"
                >
                  Iniciar Admisión y Diagnóstico
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Arquitectura de las 4 M (Bento Grid) */}
        <section className="space-y-7">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                Diseño Modular
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5 mt-1">
                <Cpu className="h-6 w-6 text-emerald-400" />
                Arquitectura Estándar: Las 4 M
              </h2>
              <p className="text-sm text-slate-400 mt-1.5">
                Toda especialidad se empaqueta en cuatro capas desacopladas y
                auditables.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-4 py-2 self-start md:self-auto">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              <span>Sin acceso a Drive, Sheets o Notion personal</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {fourMCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="surface-card rounded-2xl p-6 space-y-4 hover:border-emerald-500/35 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800/90 border border-slate-700/70 text-emerald-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      {card.code} · 0{idx + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {idx + 1}. {card.title}
                    </h3>
                    <p className="text-xs font-medium text-emerald-400/90 mt-0.5">
                      {card.subtitle}
                    </p>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Cómo funciona la Certificación (Editorial Strip) */}
        <section className="surface-elevated rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-800/80 pb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
                Protocolo Académico
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-1 flex items-center gap-2">
                <Terminal className="h-5 w-5 text-sky-400" />
                Certificación en 3 pasos deterministas
              </h2>
            </div>
            <Link
              href="/universidad"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
            >
              Ir al Cuadro de Admisión
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {certificationSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-5 space-y-2.5"
              >
                <span className="inline-flex items-center rounded-md bg-slate-800 px-2.5 py-1 font-mono text-xs font-bold text-emerald-400">
                  PASO {item.step}
                </span>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Catálogo de Especialidades (FR-01) */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                Program Finder
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                Catálogo de Especialidades
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Leído dinámicamente desde los esquemas declarativos en{" "}
                <code className="font-mono text-slate-300">
                  /content/specialties/
                </code>
                .
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>Estándar Least Privilege</span>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {specialties.map((spec) => {
              const isActive = spec.status === "active";
              return (
                <div
                  key={spec.id}
                  className={`rounded-2xl border p-6 flex flex-col justify-between transition-all ${
                    isActive
                      ? "border-emerald-500/40 bg-gradient-to-b from-slate-900/90 to-slate-950/90 shadow-lg hover:border-emerald-400/60"
                      : "border-slate-800/70 bg-slate-900/30 opacity-75"
                  }`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                          isActive
                            ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                            : "bg-slate-800/80 text-slate-400 border border-slate-700"
                        }`}
                      >
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        )}
                        {isActive ? "Activa en MVP" : "Próximamente"}
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        v{spec.version}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {spec.name}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Autor: {spec.author}
                      </p>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {spec.tagline}
                    </p>

                    {isActive && (
                      <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-mono text-slate-300">
                        <span className="rounded-lg border border-slate-800 bg-slate-950/80 px-2.5 py-1">
                          {spec.skills_list.length} Skills (.md)
                        </span>
                        <span className="rounded-lg border border-slate-800 bg-slate-950/80 px-2.5 py-1">
                          {spec.tools_list.length} Tools MCP
                        </span>
                        <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-2.5 py-1 text-emerald-300">
                          {spec.mcp_server_name}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80">
                    {isActive ? (
                      <div className="flex gap-2.5">
                        <Link
                          href={`/marketplace/${spec.slug}`}
                          className="flex-1 text-center rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2.5 text-xs font-semibold text-white hover:bg-slate-700 transition-colors"
                        >
                          Marketplace
                        </Link>
                        <Link
                          href={`/universidad?specialty=${spec.slug}`}
                          className="flex-1 text-center rounded-xl bg-emerald-500 px-3 py-2.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
                        >
                          Certificar Bot
                        </Link>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="w-full rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2.5 text-xs font-medium text-slate-500 cursor-not-allowed"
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
    </div>
  );
}
