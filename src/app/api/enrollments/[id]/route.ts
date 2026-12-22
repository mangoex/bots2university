import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const enrollment = await prisma.enrollment.findUnique({
    where: { id },
    include: { certificate: true },
  });

  if (!enrollment) {
    return NextResponse.json(
      { error: "Admisión no encontrada." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    enrollment: {
      id: enrollment.id,
      specialty_slug: enrollment.specialtySlug,
      bot_name: enrollment.botName,
      platform: enrollment.platform,
      admission_method: enrollment.admissionMethod,
      status: enrollment.status,
      score: enrollment.score,
      isolation_ok: enrollment.isolationOk,
      unauthorized_connectors: JSON.parse(enrollment.unauthorizedConnectors),
      gaps: JSON.parse(enrollment.gaps),
      four_m_checklist: JSON.parse(enrollment.fourMChecklist),
      test_results: JSON.parse(enrollment.testResults),
      created_at: enrollment.createdAt,
      updated_at: enrollment.updatedAt,
    },
    certificate: enrollment.certificate,
  });
}
