"use client";

import { useState } from "react";
import {
  Download,
  FileArchive,
  FileCode2,
  FileText,
  Lock,
  PlugZap,
  Terminal,
} from "lucide-react";
import { CopyButton } from "./CopyButton";

interface MarketplaceInstallerProps {
  slug: string;
  mcpServerName: string;
  mcpEndpointUrl: string;
  mcpConfigJson: string;
  systemPrompt: string;
  skillsList: string[];
}

export function MarketplaceInstaller({
  slug,
  mcpServerName,
  mcpEndpointUrl,
  mcpConfigJson,
  systemPrompt,
  skillsList,
}: MarketplaceInstallerProps) {
  const [activeTab, setActiveTab] = useState<"mcp" | "zip">("mcp");

  return (
    <div className="surface-card rounded-2xl overflow-hidden">
      <div className="border-b border-slate-800/80 bg-slate-950/70 px-6 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-400">
            Despliegue Dual
          </p>
          <h2 className="text-xl font-bold text-white mt-0.5">
            Instalador Dual — Bot Especialista
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Elige conexión directa vía Executor MCP o descarga del paquete
            estándar (.zip).
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Método de instalación"
          className="inline-flex rounded-xl border border-slate-800 bg-slate-900/90 p-1 self-start md:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "mcp"}
            onClick={() => setActiveTab("mcp")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "mcp"
                ? "bg-emerald-500 text-slate-950 shadow-sm"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <PlugZap className="h-3.5 w-3.5" />
            Conexión MCP (Recomendada)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "zip"}
            onClick={() => setActiveTab("zip")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "zip"
                ? "bg-sky-500 text-slate-950 shadow-sm"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <FileArchive className="h-3.5 w-3.5" />
            Paquete estándar (.zip)
          </button>
        </div>
      </div>

      {activeTab === "mcp" ? (
        <div className="p-6 sm:p-8 space-y-7">
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4 flex items-start gap-3">
            <Lock className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
            <p className="text-xs text-emerald-100 leading-relaxed">
              <strong className="text-emerald-300">
                Aislamiento estricto (Least Privilege):
              </strong>{" "}
              Este snippet conecta únicamente el servidor{" "}
              <code className="font-mono text-emerald-300">{mcpServerName}</code>
              . Reemplaza{" "}
              <code className="font-mono text-emerald-300">
                YOUR_SCOPED_EXECUTOR_TOKEN
              </code>{" "}
              con tu token scoped en Executor; nunca uses credenciales
              personales.
            </p>
          </div>

          {/* Paso 1 */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/30 font-mono text-xs font-bold text-emerald-300">
                1
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Endpoint MCP Aislado (Executor)
              </span>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/60 px-4 py-2">
                <span className="font-mono text-[11px] text-slate-400">
                  streamable-http
                </span>
                <CopyButton text={mcpEndpointUrl} label="Copiar URL" />
              </div>
              <div className="px-4 py-3 font-mono text-xs text-emerald-300 overflow-x-auto">
                {mcpEndpointUrl}
              </div>
            </div>
          </div>

          {/* Paso 2 */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/30 font-mono text-xs font-bold text-emerald-300">
                2
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <FileCode2 className="h-3.5 w-3.5 text-slate-400" />
                Configuración JSON MCP (mcp.config.json)
              </span>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/60 px-4 py-2">
                <span className="font-mono text-[11px] text-slate-400">
                  mcp.config.json
                </span>
                <CopyButton text={mcpConfigJson} label="Copiar JSON" />
              </div>
              <pre className="p-4 font-mono text-xs text-slate-200 overflow-x-auto max-h-72">
                {mcpConfigJson}
              </pre>
            </div>
          </div>

          {/* Paso 3 */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/30 font-mono text-xs font-bold text-emerald-300">
                3
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-slate-400" />
                System Prompt de Arranque (Mapa / README.md)
              </span>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/60 px-4 py-2">
                <span className="font-mono text-[11px] text-slate-400">
                  README.md · Arnés de Arranque
                </span>
                <CopyButton text={systemPrompt} label="Copiar Prompt" />
              </div>
              <pre className="p-4 font-mono text-xs text-slate-300 whitespace-pre-wrap max-h-72 overflow-y-auto">
                {systemPrompt}
              </pre>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-sm text-slate-200 leading-relaxed">
              Descarga el paquete estándar listo para importar en{" "}
              <strong className="text-white">OpenBot</strong>,{" "}
              <strong className="text-white">Claude Code</strong>,{" "}
              <strong className="text-white">Codex</strong>,{" "}
              <strong className="text-white">Dusk Bot</strong> o{" "}
              <strong className="text-white">Grok Bot</strong>.
            </p>
            <p className="text-xs text-slate-400">
              Incluye arnés de arranque, configuración MCP aislada y las{" "}
              {skillsList.length} skills operativas en Markdown.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Manifiesto de bots2me-{slug}-bundle.zip
              </h3>
              <span className="font-mono text-[11px] text-sky-400">
                {skillsList.length + 3} archivos
              </span>
            </div>
            <ul className="grid gap-2.5 sm:grid-cols-2 text-xs font-mono text-slate-200">
              <li className="flex items-center gap-2 rounded-lg bg-slate-900/90 px-3 py-2.5 border border-slate-800">
                <FileText className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                <span>README.md (Mapa de arranque)</span>
              </li>
              <li className="flex items-center gap-2 rounded-lg bg-slate-900/90 px-3 py-2.5 border border-slate-800">
                <FileCode2 className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                <span>mcp.config.example.json</span>
              </li>
              <li className="flex items-center gap-2 rounded-lg bg-slate-900/90 px-3 py-2.5 border border-slate-800">
                <FileText className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                <span>GUIA_RAPIDA.md</span>
              </li>
              {skillsList.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-2 rounded-lg bg-slate-900/90 px-3 py-2.5 border border-slate-800 text-emerald-300"
                >
                  <FileText className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>skills/{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={`/api/specialties/${slug}/bundle.zip`}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/15 hover:bg-sky-400 transition-all"
          >
            <Download className="h-4 w-4" />
            Descargar paquete {slug.toUpperCase()} (.zip)
          </a>
        </div>
      )}
    </div>
  );
}
