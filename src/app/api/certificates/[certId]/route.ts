import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ certId: string }> }
) {
  const { certId } = await context.params;
  const certificate = await prisma.certificate.findUnique({
    where: { id: certId },
  });

  if (!certificate) {
    return NextResponse.json(
      { error: "Certificado no encontrado." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    certificate: {
      id: certificate.id,
      enrollment_id: certificate.enrollmentId,
      bot_name: certificate.botName,
      platform: certificate.platform,
      specialty_slug: certificate.specialtySlug,
      specialty_name: certificate.specialtyName,
      score: certificate.score,
      isolation_ok: certificate.isolationOk,
      issued_at: certificate.issuedAt,
      verified: certificate.verified,
    },
  });
}
