import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { getAllSpecialties } from "@/lib/specialties";
import { AdmissionWizard } from "@/components/AdmissionWizard";

export const dynamic = "force-dynamic";

export default async function UniversidadPage({
  searchParams,
}: {
  searchParams: Promise<{ specialty?: string }>;
}) {
  const { specialty } = await searchParams;
  const specialties = getAllSpecialties();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver al inicio
        </Link>
        <div className="inline-flex items-center gap-2 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-3.5 py-1.5">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span>Protocolo de Admisión vía Prompt + MCP</span>
        </div>
      </div>

      <div className="space-y-3 border-b border-slate-800/70 pb-7">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
          Camino B · Evaluación y Credencial
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Universidad Bots2me —{" "}
          <span className="font-serif italic font-normal text-emerald-400">
            Admisión y Certificación
          </span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
          Evalúa tu agente existente en 3 pasos: genera el Prompt de
          Diagnóstico, procesa la Boleta 4/4 con auditoría de aislamiento y
          obtén tu certificado público verificable.
        </p>
      </div>

      <AdmissionWizard
        specialties={specialties}
        initialSlug={specialty || "kizukai"}
      />
    </div>
  );
}
