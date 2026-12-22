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
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver al inicio
        </Link>
        <div className="inline-flex items-center gap-1.5 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-1.5">
          <ShieldCheck className="h-3.5 w-3.5" />
          Protocolo de Admisión vía Prompt + MCP
        </div>
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">
          Universidad Bots2me — Admisión y Certificación
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl">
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
