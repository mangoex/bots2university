import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSpecialtyBySlug } from "@/lib/specialties";
import { generateDiagnosticPrompt } from "@/lib/diagnostic";

const CreateEnrollmentSchema = z.object({
  specialty_slug: z.string().min(1).default("kizukai"),
  bot_name: z.string().trim().min(2, "El nombre del bot debe tener al menos 2 caracteres.").max(80),
  platform: z.enum(["dusk", "grok", "openbot", "claude_code", "codex", "other"]),
  admission_method: z.enum(["prompt_mcp"]).default("prompt_mcp"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = CreateEnrollmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Datos inválidos", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { specialty_slug, bot_name, platform, admission_method } = parsed.data;
    const specialty = getSpecialtyBySlug(specialty_slug);

    if (!specialty || specialty.status !== "active") {
      return NextResponse.json(
        { error: "La especialidad seleccionada no existe o está en estado Próximamente." },
        { status: 400 }
      );
    }

    const enrollmentId = `enr_${crypto.randomBytes(4).toString("hex")}`;
    const evalToken = `eval_${crypto.randomBytes(12).toString("hex")}`;
    const evalTokenHash = crypto
      .createHash("sha256")
      .update(evalToken)
      .digest("hex");

    const enrollment = await prisma.enrollment.create({
      data: {
        id: enrollmentId,
        specialtySlug: specialty.slug,
        botName: bot_name,
        platform,
        admissionMethod: admission_method,
        evalTokenHash,
        status: "pending",
      },
    });

    const appUrl =
      process.env.NEXT_PUBLIC_APP_URL ||
      `${request.nextUrl.protocol}//${request.nextUrl.host}`;

    const diagnosticPrompt = generateDiagnosticPrompt({
      enrollmentId: enrollment.id,
      evalToken,
      specialty,
      appUrl,
    });

    return NextResponse.json(
      {
        enrollment: {
          id: enrollment.id,
          specialty_slug: enrollment.specialtySlug,
          bot_name: enrollment.botName,
          platform: enrollment.platform,
          admission_method: enrollment.admissionMethod,
          status: enrollment.status,
          created_at: enrollment.createdAt,
        },
        eval_token: evalToken,
        diagnostic_prompt: diagnosticPrompt,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating enrollment:", error);
    return NextResponse.json(
      { error: "No se pudo crear la sesión de admisión." },
      { status: 500 }
    );
  }
}
