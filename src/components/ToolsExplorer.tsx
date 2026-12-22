"use client";

import { useMemo, useState } from "react";
import { Search, ShieldAlert, Wrench, X } from "lucide-react";

interface ToolsExplorerProps {
  tools: string[];
  mcpServerName: string;
}

export function ToolsExplorer({ tools, mcpServerName }: ToolsExplorerProps) {
  const [query, setQuery] = useState("");

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tools.map((tool, index) => ({ tool, index }));
    return tools
      .map((tool, index) => ({ tool, index }))
      .filter((item) => item.tool.toLowerCase().includes(q));
  }, [tools, query]);

  return (
    <section className="surface-card rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
              <Wrench className="h-4 w-4" />
            </div>
            {tools.length} Herramientas MCP Autorizadas ({mcpServerName})
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
            Únicos medios expuestos por el servidor MCP aislado en Executor.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 text-xs text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-xl px-3.5 py-2 self-start lg:self-auto">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          <span>Prohibido: Drive, Sheets, Notion personal, Gmail</span>
        </div>
      </div>

      {/* Buscador de herramientas */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtrar herramienta por nombre (ej. project, report, task)..."
            aria-label="Filtrar herramientas MCP"
            className="w-full rounded-xl border border-slate-800 bg-slate-950/90 pl-10 pr-9 py-2.5 text-xs text-slate-200 placeholder:text-slate-500 focus:border-emerald-500/60 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Limpiar filtro"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <span className="text-xs font-mono text-slate-400">
          Mostrando {filteredTools.length} de {tools.length} tools
        </span>
      </div>

      {filteredTools.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-8 text-center text-xs text-slate-400">
          No hay herramientas que coincidan con &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map(({ tool, index }) => (
            <div
              key={tool}
              className="group flex items-center gap-3 rounded-xl border border-slate-800/90 bg-slate-950/80 px-3.5 py-2.5 font-mono text-xs text-slate-200 hover:border-emerald-500/40 hover:bg-slate-900/90 transition-colors"
            >
              <span className="text-[10px] font-semibold text-slate-500 group-hover:text-emerald-400 transition-colors w-5 shrink-0">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="truncate">{tool}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
