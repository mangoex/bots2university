import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Database,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import {
  buildScopedMcpConfig,
  getExecutorMcpUrl,
  getSpecialtyBySlug,
  getSpecialtyMarkdownFile,
} from "@/lib/specialties";
import { MarketplaceInstaller } from "@/components/MarketplaceInstaller";
import { ToolsExplorer } from "@/components/ToolsExplorer";

export const dynamic = "force-dynamic";

const FOUR_M_ICONS: Record<string, typeof Database> = {
  memoria: Database,
  metodo: BookOpen,
  medios: Wrench,
  mapa: Compass,
};

export default async function MarketplaceSpecialtyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const specialty = getSpecialtyBySlug(slug);

  if (!specialty || specialty.status !== "active") {
    notFound();
  }

  const mcpConfig = buildScopedMcpConfig(specialty);
  const mcpEndpointUrl = getExecutorMcpUrl(specialty);
  const systemPrompt =
    getSpecialtyMarkdownFile(specialty.slug, "README.md") || "";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-10">
      {/* Breadcrumb & Cross-link */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver al inicio
        </Link>
        <Link
          href={`/universidad?specialty=${specialty.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          ¿Ya tienes un bot? Diagnostícalo en la Universidad
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Cabecera Editorial de Ficha */}
      <section className="surface-elevated rounded-2xl p-7 sm:p-9 space-y-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Especialidad Activa · v{specialty.version}
            </span>
            <span className="rounded-full border border-slate-700/80 bg-slate-800/80 px-3.5 py-1 text-xs text-slate-300">
              Autor: {specialty.author}
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>
              Sello Least Privilege (
              <code className="font-mono">{specialty.mcp_server_name}</code>)
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
            Marketplace · Bot Especialista
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Bot Especialista en{" "}
            <span className="font-serif italic font-normal text-emerald-400">
              {specialty.name}
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {specialty.description}
          </p>
        </div>

        {/* Las 4 M incluidas */}
        <div className="space-y-3 pt-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Paquete Completo — Arquitectura Las 4 M
          </p>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(specialty.four_m).map(([key, value], idx) => {
              const Icon = FOUR_M_ICONS[key] || Database;
              return (
                <div
                  key={key}
                  className="rounded-xl border border-slate-800/90 bg-slate-950/75 p-4 space-y-2 hover:border-emerald-500/35 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                      <Icon className="h-4 w-4" />
                      {key}
                    </div>
                    <span className="font-mono text-[10px] text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Instalador Dual (MCP + ZIP) */}
      <MarketplaceInstaller
        slug={specialty.slug}
        mcpServerName={specialty.mcp_server_name}
        mcpEndpointUrl={mcpEndpointUrl}
        mcpConfigJson={JSON.stringify(mcpConfig, null, 2)}
        systemPrompt={systemPrompt}
        skillsList={specialty.skills_list}
      />

      {/* Explorador interactivo de Tools MCP */}
      <ToolsExplorer
        tools={specialty.tools_list}
        mcpServerName={specialty.mcp_server_name}
      />
    </div>
  );
}
