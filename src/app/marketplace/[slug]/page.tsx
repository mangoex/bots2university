import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ShieldAlert,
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

export const dynamic = "force-dynamic";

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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver al inicio
        </Link>
        <Link
          href={`/universidad?specialty=${specialty.slug}`}
          className="text-xs font-semibold text-emerald-400 hover:text-emerald-300"
        >
          ¿Ya tienes un bot? Diagnostícalo en la Universidad →
        </Link>
      </div>

      {/* Cabecera de Ficha */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-300">
              Especialidad Activa · v{specialty.version}
            </span>
            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
              Autor: {specialty.author}
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            Sello Least Privilege ({specialty.mcp_server_name})
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-white">
            Bot Especialista en {specialty.name}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {specialty.description}
          </p>
        </div>

        {/* Las 4 M incluidas */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 pt-2">
          {Object.entries(specialty.four_m).map(([key, value]) => (
            <div
              key={key}
              className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 space-y-1.5"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {key}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{value}</p>
            </div>
          ))}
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

      {/* Las 19 Tools de Kizukai Project Hub */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Wrench className="h-5 w-5 text-emerald-400" />
              {specialty.tools_list.length} Herramientas MCP Autorizadas (
              {specialty.mcp_server_name})
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Únicos medios expuestos por el servidor MCP aislado en Executor.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-1.5">
            <ShieldAlert className="h-3.5 w-3.5" />
            Prohibido: Drive, Sheets, Notion personal, Gmail
          </div>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {specialty.tools_list.map((tool, index) => (
            <div
              key={tool}
              className="flex items-center gap-2.5 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 font-mono text-xs text-slate-200"
            >
              <span className="text-[10px] text-slate-500 w-5">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="truncate">{tool}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
