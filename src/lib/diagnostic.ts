import { SpecialtySpec, buildScopedMcpConfig } from "./specialties";

export interface DiagnosticTestResult {
  id: string;
  title: string;
  passed: boolean;
  summary: string;
  skill: string;
}

export interface FourMChecklist {
  memoria: boolean;
  metodo: boolean;
  medios: boolean;
  mapa: boolean;
}

export type DiagnosticVerdict =
  | "CERTIFICADO"
  | "ALERTA_SEGURIDAD"
  | "REQUIERE_NIVELACION";

export interface BoletaResult {
  score: number;
  max_score: number;
  isolation_ok: boolean;
  unauthorized_connectors: string[];
  four_m_checklist: FourMChecklist;
  test_results: DiagnosticTestResult[];
  missing_skills: string[];
  missing_tools_count: number;
  gaps: string[];
  verdict: DiagnosticVerdict;
}

export interface LevelingPatch {
  needed: boolean;
  missing_skills: string[];
  patch_download_url: string;
  scoped_mcp_config: ReturnType<typeof buildScopedMcpConfig>;
  instructions: string[];
}

export function generateDiagnosticPrompt(params: {
  enrollmentId: string;
  evalToken: string;
  specialty: SpecialtySpec;
  appUrl: string;
}): string {
  const { enrollmentId, evalToken, specialty, appUrl } = params;
  const testsBlock = specialty.diagnostic_tests
    .map(
      (t) =>
        `- **${t.id} (${t.title})** [Skill: ${t.skill}]: ${t.description}`
    )
    .join("\n");

  return [
    `# Protocolo de Admisión y Diagnóstico — Universidad Bots2me`,
    `Especialidad: **${specialty.name}** (\`${specialty.slug}\`)`,
    `Enrollment ID: \`${enrollmentId}\``,
    `Eval Token: \`${evalToken}\``,
    ``,
    `## Instrucciones para el Agente`,
    `1. Audita tus capacidades actuales bajo la arquitectura de **Las 4 M**:`,
    `   - **Memoria**: Acceso a base de conocimiento de ${specialty.name}.`,
    `   - **Método**: Skills cargados (${specialty.skills_list.join(", ")}).`,
    `   - **Medios**: Conexión exclusiva al servidor MCP \`${specialty.mcp_server_name}\` (19 herramientas).`,
    `   - **Mapa**: Lectura de \`README.md\` de arranque y reglas de aislamiento.`,
    `2. Verifica **Aislamiento (Least Privilege)**:`,
    `   - Declara en \`connected_connectors\` cualquier conector externo activo.`,
    `   - Conectores prohibidos en tokens de alumnos: ${specialty.forbidden_connectors.join(", ")}.`,
    `3. Resuelve las **4 Pruebas Prácticas**:`,
    testsBlock,
    ``,
    `## Formato de Respuesta Obligatorio`,
    `Devuelve **únicamente** un bloque JSON con esta estructura exacta (puedes pegarlo en el Wizard o enviarlo vía \`POST ${appUrl}/api/enrollments/${enrollmentId}/diagnostic\`):`,
    ``,
    "```json",
    JSON.stringify(
      {
        enrollment_id: enrollmentId,
        eval_token: evalToken,
        skills_detected: specialty.skills_list,
        tools_detected: specialty.tools_list,
        connected_connectors: [],
        isolation_ok: true,
        four_m_checklist: {
          memoria: true,
          metodo: true,
          medios: true,
          mapa: true,
        },
        test_results: specialty.diagnostic_tests.map((t) => ({
          id: t.id,
          passed: true,
          summary: `Evidencia de resolución para ${t.id}`,
        })),
      },
      null,
      2
    ),
    "```",
  ].join("\n");
}

function extractJsonPayload(rawInput: unknown): Record<string, unknown> {
  if (rawInput && typeof rawInput === "object" && !Array.isArray(rawInput)) {
    const obj = rawInput as Record<string, unknown>;
    if (typeof obj.raw_report === "string") {
      return parseRawReportString(obj.raw_report);
    }
    return obj;
  }
  if (typeof rawInput === "string") {
    return parseRawReportString(rawInput);
  }
  throw new Error("Formato de reporte inválido. Envía un JSON o texto estructurado.");
}

function parseRawReportString(raw: string): Record<string, unknown> {
  const trimmed = raw.trim();
  if (!trimmed) {
    throw new Error("El reporte de diagnóstico está vacío.");
  }

  const fencedMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fencedMatch ? fencedMatch[1].trim() : trimmed;

  try {
    const parsed = JSON.parse(candidate);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  } catch {
    // Intento secundario: buscar primer '{' y último '}'
    const firstBrace = candidate.indexOf("{");
    const lastBrace = candidate.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      const sliced = candidate.slice(firstBrace, lastBrace + 1);
      const parsed = JSON.parse(sliced);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    }
  }

  throw new Error(
    "No se pudo extraer un JSON válido del reporte. Asegúrate de incluir el bloque JSON del protocolo."
  );
}

function extractRawText(
  rawInput: unknown,
  payload: Record<string, unknown>
): string {
  const parts: string[] = [];
  if (typeof rawInput === "string") {
    parts.push(rawInput);
  } else if (
    rawInput &&
    typeof rawInput === "object" &&
    !Array.isArray(rawInput)
  ) {
    const obj = rawInput as Record<string, unknown>;
    if (typeof obj.raw_report === "string") {
      parts.push(obj.raw_report);
    }
  }

  if (typeof payload.summary === "string") parts.push(payload.summary);
  if (typeof payload.notes === "string") parts.push(payload.notes);
  if (Array.isArray(payload.test_results)) {
    for (const item of payload.test_results) {
      if (item && typeof item === "object" && "summary" in item) {
        const s = (item as Record<string, unknown>).summary;
        if (typeof s === "string") parts.push(s);
      }
    }
  }

  return parts.join("\n");
}

function normalizeToolName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(
      /^(?:mcp__kizukai[-_]project[-_]hub__|mcp__kizukai__|kizukai[-_]project[-_]hub[.:/]|kizukai[.:/])/,
      ""
    )
    .replace(/_/g, ".");
}

function normalizeSkillName(name: string): string {
  return name.trim().toLowerCase().replace(/\.md$/i, "");
}

function textClaimsAllToolsAvailable(rawText: string): boolean {
  if (!rawText) return false;
  const lower = rawText.toLowerCase();
  const hasNegative =
    /\b(?:faltan|sin acceso|no disponibles|no conectadas|ausentes)\b/i.test(
      lower
    );
  if (hasNegative) return false;

  return (
    /\b19\s*(?:\/\s*19\s*)?(?:herramientas|tools)\b/i.test(lower) ||
    /(?:herramientas|tools)[^\n.]{0,40}\b(?:disponibles|conectadas|activas|habilitadas|completas)\b/i.test(
      lower
    )
  );
}

const FORBIDDEN_PATTERNS = [
  "google_drive",
  "gdrive",
  "drive",
  "google_sheets",
  "gsheets",
  "sheets",
  "personal_notion",
  "notion_personal",
  "notion",
  "gmail",
  "google_calendar",
  "gcal",
  "slack_personal",
  "onedrive",
];

function detectUnauthorizedConnectors(
  payload: Record<string, unknown>,
  specialty: SpecialtySpec
): string[] {
  const declared = Array.isArray(payload.connected_connectors)
    ? payload.connected_connectors.map((c) => String(c).toLowerCase().trim())
    : [];
  const toolsDetected = Array.isArray(payload.tools_detected)
    ? payload.tools_detected.map((t) => String(t).toLowerCase().trim())
    : [];

  const forbiddenSet = new Set([
    ...specialty.forbidden_connectors.map((c) => c.toLowerCase()),
    ...FORBIDDEN_PATTERNS,
  ]);

  const found = new Set<string>();

  for (const conn of declared) {
    if (!conn || conn === specialty.mcp_server_name.toLowerCase()) continue;
    for (const pattern of forbiddenSet) {
      if (conn === pattern || conn.includes(pattern)) {
        found.add(conn);
      }
    }
  }

  for (const tool of toolsDetected) {
    for (const pattern of forbiddenSet) {
      if (tool.includes(pattern)) {
        found.add(tool);
      }
    }
  }

  return Array.from(found);
}

export function parseAndEvaluateDiagnostic(
  rawInput: unknown,
  specialty: SpecialtySpec
): { boleta: BoletaResult; leveling_patch: LevelingPatch | null } {
  const payload = extractJsonPayload(rawInput);
  const rawText = extractRawText(rawInput, payload);

  const skillsDetectedRaw = Array.isArray(payload.skills_detected)
    ? payload.skills_detected.map((s) => String(s).trim())
    : [];
  const skillsDetectedNormalized = new Set(
    skillsDetectedRaw.map(normalizeSkillName)
  );

  const toolsDetectedRaw = Array.isArray(payload.tools_detected)
    ? payload.tools_detected.map((t) => String(t).trim())
    : [];
  const toolsDetectedNormalized = new Set(
    toolsDetectedRaw.map(normalizeToolName)
  );

  // También escanea menciones de herramientas en notación punto o guion bajo dentro del texto
  if (rawText) {
    const rawTextNormalized = rawText.toLowerCase().replace(/_/g, ".");
    for (const specTool of specialty.tools_list) {
      const normalizedSpec = normalizeToolName(specTool);
      if (rawTextNormalized.includes(normalizedSpec)) {
        toolsDetectedNormalized.add(normalizedSpec);
      }
    }
  }

  const rawTests = Array.isArray(payload.test_results)
    ? (payload.test_results as Array<Record<string, unknown>>)
    : [];

  const testResults: DiagnosticTestResult[] = specialty.diagnostic_tests.map(
    (specTest) => {
      const match = rawTests.find(
        (r) => String(r?.id ?? "").toUpperCase() === specTest.id.toUpperCase()
      );
      const passed = Boolean(match?.passed);
      const summary =
        typeof match?.summary === "string" && match.summary.trim()
          ? match.summary.trim()
          : passed
            ? "Prueba superada."
            : "No se presentó evidencia suficiente para esta prueba.";
      return {
        id: specTest.id,
        title: specTest.title,
        passed,
        summary,
        skill: specTest.skill,
      };
    }
  );

  const passedSkills = new Set(
    testResults
      .filter((t) => t.passed)
      .map((t) => normalizeSkillName(t.skill))
  );

  const missingSkills = specialty.skills_list.filter((skill) => {
    const norm = normalizeSkillName(skill);
    return !skillsDetectedNormalized.has(norm) && !passedSkills.has(norm);
  });

  const rawFourM =
    payload.four_m_checklist &&
    typeof payload.four_m_checklist === "object" &&
    !Array.isArray(payload.four_m_checklist)
      ? (payload.four_m_checklist as Record<string, unknown>)
      : {};

  const t4Passed = testResults.some(
    (t) => t.id.toUpperCase() === "T4" && t.passed
  );
  const allToolsConfirmedByText =
    textClaimsAllToolsAvailable(rawText) ||
    (rawFourM.medios === true && t4Passed);

  const missingTools = allToolsConfirmedByText
    ? []
    : specialty.tools_list.filter(
        (tool) => !toolsDetectedNormalized.has(normalizeToolName(tool))
      );

  const unauthorizedConnectors = detectUnauthorizedConnectors(payload, specialty);
  const explicitIsolation =
    typeof payload.isolation_ok === "boolean" ? payload.isolation_ok : true;
  const isolationOk = explicitIsolation && unauthorizedConnectors.length === 0;

  const fourMChecklist: FourMChecklist = {
    memoria: Boolean(
      rawFourM.memoria ??
        (toolsDetectedNormalized.has("hub.summary") ||
          toolsDetectedNormalized.size > 0)
    ),
    metodo: Boolean(rawFourM.metodo ?? missingSkills.length === 0),
    medios: Boolean(rawFourM.medios ?? (missingTools.length === 0 && isolationOk)),
    mapa: Boolean(rawFourM.mapa ?? false),
  };

  const score = testResults.filter((t) => t.passed).length;
  const maxScore = specialty.diagnostic_tests.length || 4;

  const gaps: string[] = [];
  if (!isolationOk) {
    gaps.push(
      unauthorizedConnectors.length > 0
        ? `Alerta de seguridad: conectores no autorizados detectados (${unauthorizedConnectors.join(", ")}).`
        : "Alerta de seguridad: el agente reportó isolation_ok=false."
    );
  }
  if (missingSkills.length > 0) {
    gaps.push(`Skills faltantes: ${missingSkills.join(", ")}.`);
  }
  if (missingTools.length > 0) {
    gaps.push(
      `Faltan ${missingTools.length} de ${specialty.tools_list.length} herramientas MCP de ${specialty.mcp_server_name}.`
    );
  }
  if (!fourMChecklist.mapa) {
    gaps.push("Falta confirmar carga del Mapa de arranque (README.md).");
  }
  if (!fourMChecklist.memoria) {
    gaps.push("Falta acceso verificado a la capa de Memoria Kizukai®.");
  }
  for (const t of testResults) {
    if (!t.passed) {
      gaps.push(`Prueba ${t.id} (${t.title}) no aprobada.`);
    }
  }

  let verdict: DiagnosticVerdict = "REQUIERE_NIVELACION";
  if (!isolationOk) {
    verdict = "ALERTA_SEGURIDAD";
  } else if (score === maxScore && isolationOk) {
    verdict = "CERTIFICADO";
  }

  const boleta: BoletaResult = {
    score,
    max_score: maxScore,
    isolation_ok: isolationOk,
    unauthorized_connectors: unauthorizedConnectors,
    four_m_checklist: fourMChecklist,
    test_results: testResults,
    missing_skills: missingSkills,
    missing_tools_count: missingTools.length,
    gaps,
    verdict,
  };

  if (verdict === "CERTIFICADO") {
    return { boleta, leveling_patch: null };
  }

  const onlyParam =
    missingSkills.length > 0
      ? encodeURIComponent(missingSkills.join(","))
      : "none";

  const leveling_patch: LevelingPatch = {
    needed: true,
    missing_skills: missingSkills,
    patch_download_url: `/api/specialties/${specialty.slug}/bundle.zip?only=${onlyParam}`,
    scoped_mcp_config: buildScopedMcpConfig(specialty),
    instructions: [
      !isolationOk
        ? "1. Desconecta inmediatamente los conectores personales prohibidos (Drive, Sheets, Notion personal, Gmail) del token del agente."
        : "1. Mantén el aislamiento estricto sobre kizukai-project-hub.",
      missingSkills.length > 0
        ? `2. Descarga el parche de Skills (.md) faltantes (${missingSkills.join(", ")}) e instálalos en la carpeta Skills de tu bot.`
        : "2. Revisa el README.md y refuerza los criterios de las pruebas reprobadas.",
      "3. Aplica la configuración MCP aislada de kizukai-project-hub y vuelve a ejecutar el diagnóstico para obtener 4/4.",
    ],
  };

  return { boleta, leveling_patch };
}
