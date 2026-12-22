import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { CopyButton } from "@/components/CopyButton";
import { PrintCertificateButton } from "@/components/PrintCertificateButton";

export const dynamic = "force-dynamic";

export default async function CertificatePage({
  params,
}: {
  params: Promise<{ certId: string }>;
}) {
  const { certId } = await params;

  const certificate = await prisma.certificate.findUnique({
    where: { id: certId },
  });

  if (!certificate) {
    notFound();
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const publicUrl = `${appUrl}/cert/${certificate.id}`;
  const issuedDate = new Intl.DateTimeFormat("es-MX", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(certificate.issuedAt);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-8">
      <div className="print-certificate relative rounded-2xl border border-emerald-500/45 bg-gradient-to-b from-emerald-950/40 via-slate-900/90 to-slate-950 p-8 sm:p-11 space-y-8 shadow-2xl overflow-hidden">
        {/* Marco interior hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-xl border border-emerald-500/20"
        />

        {/* Cabecera Oficial */}
        <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div className="flex items-center gap-3.5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 shadow-inner">
              <Award className="h-7 w-7" />
            </div>
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
                Universidad Bots2me · Credencial Oficial
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-normal text-white mt-0.5">
                Certificado de Especialidad
              </h1>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-4 py-1.5 text-xs font-bold tracking-wider text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            {certificate.verified ? "VERIFICADO" : "PENDIENTE"}
          </span>
        </div>

        {/* Cuerpo del Diploma */}
        <div className="relative space-y-7">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
              Se otorga la presente credencial al Agente Virtual
            </p>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {certificate.botName}
            </p>
            <p className="text-sm text-slate-400">
              Plataforma declarada:{" "}
              <span className="font-medium text-slate-200">
                {certificate.platform}
              </span>
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800/90 bg-slate-950/75 p-4">
              <p className="text-xs text-slate-400">Especialidad Acreditada</p>
              <p className="mt-1 text-base font-semibold text-emerald-300">
                {certificate.specialtyName}
              </p>
            </div>

            <div className="rounded-xl border border-slate-800/90 bg-slate-950/75 p-4">
              <p className="text-xs text-slate-400">Puntaje de Diagnóstico</p>
              <p className="mt-1 font-mono text-base font-semibold text-white">
                {certificate.score} / 4 Pruebas Prácticas
              </p>
            </div>

            <div className="rounded-xl border border-slate-800/90 bg-slate-950/75 p-4">
              <p className="text-xs text-slate-400">Auditoría de Aislamiento</p>
              <p className="mt-1 text-sm font-semibold text-emerald-300 flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                {certificate.isolationOk
                  ? "Aislamiento Limpio (Least Privilege)"
                  : "Con observaciones"}
              </p>
            </div>

            <div className="rounded-xl border border-slate-800/90 bg-slate-950/75 p-4">
              <p className="text-xs text-slate-400">Fecha de Emisión</p>
              <p className="mt-1 text-sm font-medium text-slate-200">
                {issuedDate}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                ID de Registro Verificable
              </p>
              <p className="font-mono text-sm font-semibold text-emerald-300 mt-0.5">
                {certificate.id}
              </p>
            </div>
            <div className="no-print flex flex-wrap gap-2">
              <CopyButton text={publicUrl} label="Copiar URL pública" />
              <PrintCertificateButton />
            </div>
          </div>
        </div>

        {/* Pie del Certificado */}
        <div className="no-print relative flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs">
          <a
            href={`/api/certificates/${certificate.id}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
          >
            Ver JSON de verificación
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <Link
            href="/universidad"
            className="text-emerald-400 font-semibold hover:text-emerald-300 transition-colors"
          >
            Certificar otro bot →
          </Link>
        </div>
      </div>
    </div>
  );
}
