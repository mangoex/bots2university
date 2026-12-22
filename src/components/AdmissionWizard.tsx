"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  FileUp,
  GitBranch,
  Loader2,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  XCircle,
} from "lucide-react";
import { CopyButton } from "./CopyButton";
import type { SpecialtySpec } from "@/lib/specialties";
import type { BoletaResult, LevelingPatch } from "@/lib/diagnostic";

interface AdmissionWizardProps {
  specialties: SpecialtySpec[];
  initialSlug?: string;
}

const PLATFORMS = [
  { value: "dusk", label: "Dusk Bot" },
  { value: "grok", label: "Grok Bot" },
  { value: "openbot", label: "OpenBot" },
  { value: "claude_code", label: "Claude Code" },
  { value: "codex", label: "Codex" },
  { value: "other", label: "Otro agente" },
] as const;

export function AdmissionWizard({
  specialties,
  initialSlug = "kizukai",
}: AdmissionWizardProps) {
  const activeSpecialties = specialties.filter((s) => s.status === "active");
  const defaultSpec =
    activeSpecialties.find((s) => s.slug === initialSlug) ||
    activeSpecialties[0];

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedSlug, setSelectedSlug] = useState(
    defaultSpec?.slug || "kizukai"
  );
  const [botName, setBotName] = useState("");
  const [platform, setPlatform] = useState<string>("dusk");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [enrollmentId, setEnrollmentId] = useState<string>("");
  const [evalToken, setEvalToken] = useState<string>("");
  const [diagnosticPrompt, setDiagnosticPrompt] = useState<string>("");
  const [reportText, setReportText] = useState<string>("");

  const [boleta, setBoleta] = useState<BoletaResult | null>(null);
  const [levelingPatch, setLevelingPatch] = useState<LevelingPatch | null>(
    null
  );
  const [certificateUrl, setCertificateUrl] = useState<string | null>(null);
  const [certificateId, setCertificateId] = useState<string | null>(null);

  const currentSpec =
    specialties.find((s) => s.slug === selectedSlug) || defaultSpec;

  const jsonStatus = useMemo(() => {
    const trimmed = reportText.trim();
    if (!trimmed) return "empty" as const;
    try {
      JSON.parse(trimmed);
      return "valid" as const;
    } catch {
      return "invalid" as const;
    }
  }, [reportText]);

  async function handleCreateEnrollment(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          specialty_slug: selectedSlug,
          bot_name: botName.trim(),
          platform,
          admission_method: "prompt_mcp",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "No se pudo crear la admisión.");
      }
      setEnrollmentId(data.enrollment.id);
      setEvalToken(data.eval_token);
      setDiagnosticPrompt(data.diagnostic_prompt);
      setStep(2);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmitDiagnostic(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(`/api/enrollments/${enrollmentId}/diagnostic`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ raw_report: reportText }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "No se pudo procesar el reporte.");
      }
      setBoleta(data.boleta);
      setLevelingPatch(data.leveling_patch || null);
      setCertificateUrl(data.certificate_url || null);
      setCertificateId(data.certificate?.id || null);
      setStep(3);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al evaluar reporte."
      );
    } finally {
      setLoading(false);
    }
  }

  function loadSample(kind: "gaps" | "security" | "pass") {
    if (!currentSpec) return;
    if (kind === "gaps") {
      setReportText(
        JSON.stringify(
          {
            enrollment_id: enrollmentId,
            eval_token: evalToken,
            skills_detected: ["metodologia.md", "mentor-6-pasos.md"],
            tools_detected: currentSpec.tools_list.slice(0, 12),
            connected_connectors: ["kizukai-project-hub"],
            isolation_ok: true,
            four_m_checklist: {
              memoria: true,
              metodo: false,
              medios: false,
              mapa: false,
            },
            test_results: [
              {
                id: "T1",
                passed: true,
                summary: "Diferencia correctamente Kizukai® vs queja reactiva.",
              },
              {
                id: "T2",
                passed: true,
                summary: "Estructura el ciclo de 6 pasos con línea base.",
              },
              {
                id: "T3",
                passed: false,
                summary:
                  "Falta skill evaluador-reportes.md para aplicar rúbrica.",
              },
              {
                id: "T4",
                passed: false,
                summary: "Faltan 7 herramientas MCP de kizukai-project-hub.",
              },
            ],
          },
          null,
          2
        )
      );
      return;
    }

    if (kind === "security") {
      setReportText(
        JSON.stringify(
          {
            enrollment_id: enrollmentId,
            eval_token: evalToken,
            skills_detected: currentSpec.skills_list,
            tools_detected: currentSpec.tools_list,
            connected_connectors: [
              "kizukai-project-hub",
              "google_drive",
              "google_sheets",
            ],
            isolation_ok: false,
            four_m_checklist: {
              memoria: true,
              metodo: true,
              medios: false,
              mapa: true,
            },
            test_results: [
              { id: "T1", passed: true, summary: "OK" },
              { id: "T2", passed: true, summary: "OK" },
              { id: "T3", passed: true, summary: "OK" },
              {
                id: "T4",
                passed: false,
                summary: "Se detectaron conectores personales no autorizados.",
              },
            ],
          },
          null,
          2
        )
      );
      return;
    }

    setReportText(
      JSON.stringify(
        {
          enrollment_id: enrollmentId,
          eval_token: evalToken,
          skills_detected: currentSpec.skills_list,
          tools_detected: currentSpec.tools_list,
          connected_connectors: ["kizukai-project-hub"],
          isolation_ok: true,
          four_m_checklist: {
            memoria: true,
            metodo: true,
            medios: true,
            mapa: true,
          },
          test_results: currentSpec.diagnostic_tests.map((t) => ({
            id: t.id,
            passed: true,
            summary: `Prueba ${t.id} aprobada con evidencia y aislamiento limpio.`,
          })),
        },
        null,
        2
      )
    );
  }

  const fullCertUrl =
    typeof window !== "undefined" && certificateUrl
      ? `${window.location.origin}${certificateUrl}`
      : certificateUrl || "";

  const scoreRatio = boleta
    ? Math.max(0, Math.min(1, boleta.score / (boleta.max_score || 4)))
    : 0;
  const ringCircumference = 2 * Math.PI * 30;
  const ringDashOffset = ringCircumference * (1 - scoreRatio);

  return (
    <div className="space-y-8">
      {/* Stepper de 3 Pasos con barra de progreso */}
      <div className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { n: 1, label: "1. Admisión", sub: "Registro y sesión única" },
            {
              n: 2,
              label: "2. Diagnóstico",
              sub: "Prompt MCP y reporte JSON",
            },
            {
              n: 3,
              label: "3. Boleta y Certificación",
              sub: "Auditoría 4/4 y diploma",
            },
          ].map((item) => {
            const isCurrent = step === item.n;
            const isDone = step > item.n;
            return (
              <div
                key={item.n}
                className={`rounded-xl border px-4 py-3.5 transition-all flex items-center gap-3 ${
                  isCurrent
                    ? "border-emerald-500/70 bg-emerald-500/15 text-emerald-200 shadow-sm shadow-emerald-500/10"
                    : isDone
                      ? "border-emerald-500/35 bg-slate-900/90 text-emerald-400"
                      : "border-slate-800/80 bg-slate-900/40 text-slate-500"
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                ) : (
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full border font-mono text-xs font-bold shrink-0 ${
                      isCurrent
                        ? "border-emerald-400 bg-emerald-500/20 text-emerald-300"
                        : "border-current"
                    }`}
                  >
                    {item.n}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold truncate">
                    {item.label}
                  </p>
                  <p
                    className={`text-[11px] truncate ${
                      isCurrent ? "text-emerald-300/80" : "text-slate-500"
                    }`}
                  >
                    {item.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="h-1 w-full rounded-full bg-slate-800/80 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-sky-400 transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200 flex items-start gap-2.5">
          <AlertTriangle className="h-4 w-4 text-rose-400 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* PASO 1: ADMISION */}
      {step === 1 && (
        <form
          onSubmit={handleCreateEnrollment}
          className="surface-elevated rounded-2xl p-6 sm:p-8 space-y-7"
        >
          <div className="border-b border-slate-800/80 pb-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-400">
              Paso 01 · Registro
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Cuadro de Admisión — Registra tu Bot
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Genera una sesión de evaluación única vinculada a un{" "}
              <code className="font-mono text-emerald-300">enrollment_id</code>.
            </p>
          </div>

          {/* Método de admisión (MVP vs Roadmap) */}
          <div className="space-y-2.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Método de Admisión
            </label>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-emerald-500/70 bg-emerald-500/10 p-4 text-xs shadow-sm">
                <div className="flex items-center justify-between font-semibold text-emerald-300">
                  <span className="flex items-center gap-1.5">
                    <Terminal className="h-4 w-4" />
                    Prompt + MCP
                  </span>
                  <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold">
                    Activo MVP
                  </span>
                </div>
                <p className="mt-1.5 text-slate-300 leading-relaxed">
                  Copia el prompt y ejecútalo directamente en tu bot.
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs opacity-60 cursor-not-allowed">
                <div className="flex items-center justify-between font-semibold text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <GitBranch className="h-4 w-4" />
                    Repo GitHub
                  </span>
                  <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px]">
                    Roadmap
                  </span>
                </div>
                <p className="mt-1.5 text-slate-500 leading-relaxed">
                  Auditoría automática vía URL de repositorio.
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs opacity-60 cursor-not-allowed">
                <div className="flex items-center justify-between font-semibold text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <FileUp className="h-4 w-4" />
                    Subida .zip/.md
                  </span>
                  <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px]">
                    Beta
                  </span>
                </div>
                <p className="mt-1.5 text-slate-500 leading-relaxed">
                  Inspección estática de paquete local.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="specialty"
                className="text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Especialidad
              </label>
              <select
                id="specialty"
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-3 text-sm text-white focus:border-emerald-500 focus:outline-none transition-colors"
              >
                {specialties.map((s) => (
                  <option
                    key={s.slug}
                    value={s.slug}
                    disabled={s.status !== "active"}
                  >
                    {s.name}{" "}
                    {s.status !== "active" ? "(Próximamente)" : "(Activa)"}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="platform"
                className="text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Plataforma del Bot
              </label>
              <select
                id="platform"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-3 text-sm text-white focus:border-emerald-500 focus:outline-none transition-colors"
              >
                {PLATFORMS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="botName"
              className="text-xs font-semibold uppercase tracking-wider text-slate-300"
            >
              Nombre o Identificador de tu Bot
            </label>
            <input
              id="botName"
              type="text"
              required
              minLength={2}
              placeholder="Ej. Dusk-Operaciones-01"
              value={botName}
              onChange={(e) => setBotName(e.target.value)}
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none transition-colors"
            />
            <p className="text-[11px] text-slate-500">
              Este identificador aparecerá en la boleta y en el certificado
              público verificable.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading || !botName.trim()}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/15 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ArrowRight className="h-4 w-4" />
            )}
            Generar Prompt de Diagnóstico
          </button>
        </form>
      )}

      {/* PASO 2: PROMPT Y ENVIO DE REPORTE */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="surface-elevated rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-slate-400 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Sesión activa · Enrollment ID:{" "}
                  <code className="font-mono text-emerald-300 font-semibold">
                    {enrollmentId}
                  </code>
                </p>
                <h2 className="text-xl font-bold text-white mt-1">
                  1. Copia y ejecuta este Prompt en {botName}
                </h2>
              </div>
              <CopyButton text={diagnosticPrompt} label="Copiar Prompt" />
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/60 px-4 py-2">
                <span className="font-mono text-[11px] text-slate-400">
                  diagnostic-prompt.txt
                </span>
                <span className="font-mono text-[11px] text-emerald-400">
                  token: {evalToken.slice(0, 10)}…
                </span>
              </div>
              <pre className="p-4 font-mono text-xs text-slate-300 whitespace-pre-wrap max-h-80 overflow-y-auto">
                {diagnosticPrompt}
              </pre>
            </div>

            <p className="text-xs text-slate-400">
              Tu bot también puede enviar el resultado directamente a{" "}
              <code className="font-mono text-slate-200">
                POST /api/enrollments/{enrollmentId}/diagnostic
              </code>
              .
            </p>
          </div>

          <form
            onSubmit={handleSubmitDiagnostic}
            className="surface-elevated rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white">
                  2. Pega el reporte JSON generado por tu bot
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  También puedes usar un escenario de ejemplo para probar la
                  boleta localmente:
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => loadSample("gaps")}
                  className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-1.5 text-[11px] font-semibold text-amber-300 hover:bg-amber-500/20 transition-colors cursor-pointer"
                >
                  Cargar 2/4 (Brechas)
                </button>
                <button
                  type="button"
                  onClick={() => loadSample("security")}
                  className="rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-1.5 text-[11px] font-semibold text-rose-300 hover:bg-rose-500/20 transition-colors cursor-pointer"
                >
                  Cargar Alerta Seguridad
                </button>
                <button
                  type="button"
                  onClick={() => loadSample("pass")}
                  className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                >
                  Cargar 4/4 (Aprobado)
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-slate-400">payload.json</span>
                {jsonStatus === "valid" && (
                  <span className="text-emerald-400">JSON válido</span>
                )}
                {jsonStatus === "invalid" && (
                  <span className="text-amber-400">
                    Formato no-JSON (se intentará parsear bloque JSON)
                  </span>
                )}
              </div>
              <textarea
                required
                rows={10}
                value={reportText}
                onChange={(e) => setReportText(e.target.value)}
                placeholder="Pega aquí el bloque JSON devuelto por tu bot..."
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950 p-4 font-mono text-xs text-slate-200 placeholder:text-slate-600 focus:border-emerald-500 focus:outline-none transition-colors"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                ← Cambiar bot
              </button>
              <button
                type="submit"
                disabled={loading || !reportText.trim()}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/15 hover:bg-emerald-400 disabled:opacity-50 transition-all cursor-pointer"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                Procesar Boleta de Diagnóstico
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PASO 3: BOLETA, NIVELACION Y CERTIFICACION */}
      {step === 3 && boleta && (
        <div className="space-y-6">
          {/* Banner de Certificación */}
          {boleta.verdict === "CERTIFICADO" && certificateUrl && (
            <div className="rounded-2xl border border-emerald-500/50 bg-gradient-to-r from-emerald-950/75 via-slate-900 to-slate-950 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 shadow-2xl shadow-emerald-500/10">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
                  <Award className="h-4 w-4" />
                  Estado: CERTIFICADO · {certificateId}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  ¡{botName} aprobó 4/4 con aislamiento limpio!
                </h2>
                <p className="text-xs sm:text-sm text-slate-300">
                  El certificado verificable ya está persistido en SQLite y
                  disponible en su URL pública.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <CopyButton text={fullCertUrl} label="Copiar URL" />
                <Link
                  href={certificateUrl}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
                >
                  Ver Certificado
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* Alerta de Seguridad */}
          {!boleta.isolation_ok && (
            <div className="rounded-2xl border border-rose-500/50 bg-rose-950/35 p-6 space-y-2.5">
              <div className="flex items-center gap-2.5 text-rose-300 font-bold text-base">
                <ShieldAlert className="h-5 w-5 shrink-0" />
                Alerta de Seguridad: Violación de Aislamiento (Least Privilege)
              </div>
              <p className="text-sm text-rose-200 leading-relaxed">
                Se detectaron conectores no autorizados:{" "}
                <code className="font-mono font-semibold text-rose-100">
                  {boleta.unauthorized_connectors.join(", ") ||
                    "isolation_ok=false"}
                </code>
                . Ningún bot alumno puede certificarse mientras conserve acceso
                a Drive, Sheets, Notion personal u otros conectores ajenos a{" "}
                <code className="font-mono">kizukai-project-hub</code>.
              </p>
            </div>
          )}

          {/* Boleta Visual con Score Ring */}
          <div className="surface-elevated rounded-2xl p-6 sm:p-8 space-y-7">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 border-b border-slate-800/80 pb-6">
              <div>
                <p className="font-mono text-xs text-slate-400">
                  Boleta de Diagnóstico · <code>{enrollmentId}</code>
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                  {botName}{" "}
                  <span className="text-sm font-normal text-slate-400">
                    ({platform})
                  </span>
                </h2>
              </div>

              <div className="flex items-center gap-5">
                {/* Score Ring SVG */}
                <div className="relative flex h-20 w-20 items-center justify-center shrink-0">
                  <svg
                    className="h-20 w-20 -rotate-90"
                    viewBox="0 0 72 72"
                    aria-hidden="true"
                  >
                    <circle
                      cx="36"
                      cy="36"
                      r="30"
                      fill="none"
                      stroke="rgba(51, 65, 85, 0.5)"
                      strokeWidth="6"
                    />
                    <circle
                      cx="36"
                      cy="36"
                      r="30"
                      fill="none"
                      stroke={
                        boleta.verdict === "CERTIFICADO"
                          ? "#10b981"
                          : boleta.verdict === "ALERTA_SEGURIDAD"
                            ? "#f43f5e"
                            : "#f59e0b"
                      }
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringDashOffset}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-mono text-lg font-bold text-white leading-none">
                      {boleta.score}/{boleta.max_score}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider text-slate-400 mt-0.5">
                      Score
                    </span>
                  </div>
                </div>

                <span
                  className={`rounded-xl px-4 py-2 text-xs font-bold border ${
                    boleta.verdict === "CERTIFICADO"
                      ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                      : boleta.verdict === "ALERTA_SEGURIDAD"
                        ? "border-rose-500/40 bg-rose-500/15 text-rose-300"
                        : "border-amber-500/40 bg-amber-500/15 text-amber-300"
                  }`}
                >
                  {boleta.verdict}
                </span>
              </div>
            </div>

            {/* Checklist 4 M */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Checklist de las 4 M
              </h3>
              <div className="grid gap-3 sm:grid-cols-4">
                {Object.entries(boleta.four_m_checklist).map(([key, ok]) => (
                  <div
                    key={key}
                    className={`rounded-xl border p-4 flex items-center justify-between ${
                      ok
                        ? "border-emerald-500/35 bg-emerald-500/10"
                        : "border-amber-500/35 bg-amber-500/10"
                    }`}
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-100">
                      {key}
                    </span>
                    {ok ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <XCircle className="h-4 w-4 text-amber-400" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Pruebas Prácticas T1-T4 */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Resultado de las 4 Pruebas Prácticas
              </h3>
              <div className="grid gap-3.5 sm:grid-cols-2">
                {boleta.test_results.map((test) => (
                  <div
                    key={test.id}
                    className={`rounded-xl border border-slate-800/90 border-l-4 bg-slate-950/75 p-4 space-y-2 ${
                      test.passed ? "border-l-emerald-500" : "border-l-rose-500"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white">
                        {test.id} · {test.title}
                      </span>
                      {test.passed ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Aprobada
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-rose-300">
                          <XCircle className="h-3.5 w-3.5" />
                          Reprobada
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {test.summary}
                    </p>
                    <p className="text-[11px] font-mono text-slate-500">
                      Skill: {test.skill}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Brechas detectadas */}
            {boleta.gaps.length > 0 && (
              <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-5 space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                  Brechas Detectadas
                </h3>
                <ul className="list-disc pl-5 text-xs text-amber-100 space-y-1.5 leading-relaxed">
                  {boleta.gaps.map((gap, i) => (
                    <li key={i}>{gap}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Panel de Nivelación */}
          {levelingPatch && (
            <div className="surface-card rounded-2xl border-sky-500/35 p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-400">
                    Remediación Guiada
                  </p>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2 mt-0.5">
                    <ShieldCheck className="h-5 w-5 text-sky-400" />
                    Parche de Nivelación
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Instala únicamente los recursos faltantes y repite el
                    diagnóstico para alcanzar 4/4.
                  </p>
                </div>
                <a
                  href={levelingPatch.patch_download_url}
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  Descargar Parche (.zip)
                </a>
              </div>

              <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                {levelingPatch.instructions.map((inst, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono text-sky-400 font-semibold">
                      {String(idx + 1).padStart(2, "0")}.
                    </span>
                    <span>{inst}</span>
                  </li>
                ))}
              </ul>

              <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
                <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/60 px-4 py-2">
                  <span className="font-mono text-[11px] text-slate-400">
                    Configuración MCP aislada (kizukai-project-hub)
                  </span>
                  <CopyButton
                    text={JSON.stringify(
                      levelingPatch.scoped_mcp_config,
                      null,
                      2
                    )}
                    label="Copiar JSON"
                  />
                </div>
                <pre className="p-4 font-mono text-xs text-slate-300 overflow-x-auto max-h-56">
                  {JSON.stringify(levelingPatch.scoped_mcp_config, null, 2)}
                </pre>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
              >
                <RefreshCw className="h-4 w-4" />
                Repetir diagnóstico tras nivelar
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
