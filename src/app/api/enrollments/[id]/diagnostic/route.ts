import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSpecialtyBySlug } from "@/lib/specialties";
import { parseAndEvaluateDiagnostic } from "@/lib/diagnostic";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const enrollment = await prisma.enrollment.findUnique({
      where: { id },
      include: { certificate: true },
    });

    if (!enrollment) {
      return NextResponse.json(
        { error: "Sesión de admisión no encontrada." },
        { status: 404 }
      );
    }

    const specialty = getSpecialtyBySlug(enrollment.specialtySlug);
    if (!specialty) {
      return NextResponse.json(
        { error: "Especialidad asociada no encontrada." },
        { status: 404 }
      );
    }

    const body = await request.json();
    const { boleta, leveling_patch } = parseAndEvaluateDiagnostic(
      body,
      specialty
    );

    const isCertified =
      boleta.score === boleta.max_score && boleta.isolation_ok === true;

    const nextStatus = isCertified
      ? "certified"
      : enrollment.status === "pending"
        ? "diagnosed"
        : "leveled";

    const updated = await prisma.enrollment.update({
      where: { id: enrollment.id },
      data: {
        status: nextStatus,
        score: boleta.score,
        isolationOk: boleta.isolation_ok,
        unauthorizedConnectors: JSON.stringify(boleta.unauthorized_connectors),
        gaps: JSON.stringify(boleta.gaps),
        fourMChecklist: JSON.stringify(boleta.four_m_checklist),
        testResults: JSON.stringify(boleta.test_results),
        rawReport: typeof body === "string" ? body : JSON.stringify(body),
      },
    });

    let certificate = enrollment.certificate;
    if (isCertified && !certificate) {
      const certId = `CERT-KZK-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
      certificate = await prisma.certificate.create({
        data: {
          id: certId,
          enrollmentId: enrollment.id,
          botName: enrollment.botName,
          platform: enrollment.platform,
          specialtySlug: specialty.slug,
          specialtyName: specialty.name,
          score: boleta.score,
          isolationOk: boleta.isolation_ok,
          verified: true,
        },
      });
    }

    return NextResponse.json({
      enrollment: {
        id: updated.id,
        specialty_slug: updated.specialtySlug,
        bot_name: updated.botName,
        platform: updated.platform,
        status: updated.status,
        score: updated.score,
        isolation_ok: updated.isolationOk,
      },
      boleta,
      leveling_patch,
      certificate,
      certificate_url: certificate ? `/cert/${certificate.id}` : null,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "No se pudo procesar el reporte de diagnóstico.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
