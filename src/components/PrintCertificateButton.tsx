"use client";

import { Printer } from "lucide-react";

export function PrintCertificateButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-emerald-500/50 hover:bg-slate-800 hover:text-white transition-all cursor-pointer"
    >
      <Printer className="h-3.5 w-3.5" />
      <span>Imprimir / PDF</span>
    </button>
  );
}
