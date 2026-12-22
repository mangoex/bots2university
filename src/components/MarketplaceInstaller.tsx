"use client";

import { useState } from "react";
import {
  Download,
  FileArchive,
  FileCode2,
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
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden">
      <div className="border-b border-slate-800 bg-slate-950/60 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-white">
            Instalador Dual — Bot Especialista
          </h2>
          <p className="text-xs text-slate-400">
            Elige conexión directa vía Executor MCP o descarga del paquete
            estándar (.zip).
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-800 bg-slate-900 p-1">
          <button
            type="button"
            onClick={() => setActiveTab("mcp")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === "mcp"
                ? "bg-emerald-500 text-slate-950"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <PlugZap className="h-3.5 w-3.5" />
            Conexión MCP (Recomendada)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("zip")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === "zip"
                ? "bg-sky-500 text-slate-950"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <FileArchive className="h-3.5 w-3.5" />
            Paquete estándar (.zip)
          </button>
        </div>
      </div>

      {activeTab === "mcp" ? (
        <div className="p-6 space-y-6">
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4 flex items-start gap-3">
            <Lock className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
            <p className="text-xs text-emerald-200 leading-relaxed">
              <strong>Aislamiento estricto (Least Privilege):</strong> Este
              snippet conecta únicamente el servidor{" "}
              <code>{mcpServerName}</code>. Reemplaza{" "}
              <code>YOUR_SCOPED_EXECUTOR_TOKEN</code> con tu token scoped en
              Executor; nunca uses credenciales personales.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                1. Endpoint MCP Aislado (Executor)
              </span>
              <CopyButton text={mcpEndpointUrl} label="Copiar URL" />
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 font-mono text-xs text-emerald-300 overflow-x-auto">
              {mcpEndpointUrl}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <FileCode2 className="h-3.5 w-3.5" />
                2. Configuración JSON MCP (mcp.config.json)
              </span>
              <CopyButton text={mcpConfigJson} label="Copiar JSON" />
            </div>
            <pre className="rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-slate-200 overflow-x-auto max-h-72">
              {mcpConfigJson}
            </pre>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5" />
                3. System Prompt de Arranque (Mapa / README.md)
              </span>
              <CopyButton text={systemPrompt} label="Copiar Prompt" />
            </div>
            <pre className="rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-slate-300 whitespace-pre-wrap max-h-72 overflow-y-auto">
              {systemPrompt}
            </pre>
          </div>
        </div>
      ) : (
        <div className="p-6 space-y-6">
          <p className="text-sm text-slate-300 leading-relaxed">
            Descarga el paquete estándar listo para importar en{" "}
            <strong>OpenBot</strong>, <strong>Claude Code</strong>,{" "}
            <strong>Codex</strong>, <strong>Dusk Bot</strong> o{" "}
            <strong>Grok Bot</strong>.
          </p>

          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-5 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Archivos incluidos en bots2me-{slug}-bundle.zip
            </h3>
            <ul className="grid gap-2 sm:grid-cols-2 text-xs font-mono text-slate-200">
              <li className="rounded-lg bg-slate-900 px-3 py-2 border border-slate-800">
                README.md (Mapa de arranque)
              </li>
              <li className="rounded-lg bg-slate-900 px-3 py-2 border border-slate-800">
                mcp.config.example.json
              </li>
              <li className="rounded-lg bg-slate-900 px-3 py-2 border border-slate-800">
                GUIA_RAPIDA.md
              </li>
              {skillsList.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg bg-slate-900 px-3 py-2 border border-slate-800 text-emerald-300"
                >
                  skills/{skill}
                </li>
              ))}
            </ul>
          </div>

          <a
            href={`/api/specialties/${slug}/bundle.zip`}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors"
          >
            <Download className="h-4 w-4" />
            Descargar paquete {slug.toUpperCase()} (.zip)
          </a>
        </div>
      )}
    </div>
  );
}
