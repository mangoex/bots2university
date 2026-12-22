import { NextRequest, NextResponse } from "next/server";
import JSZip from "jszip";
import {
  buildScopedMcpConfig,
  getSpecialtyBySlug,
  getSpecialtyMarkdownFile,
} from "@/lib/specialties";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const specialty = getSpecialtyBySlug(slug);

  if (!specialty || specialty.status !== "active") {
    return NextResponse.json(
      { error: "Especialidad no encontrada o aún no disponible." },
      { status: 404 }
    );
  }

  const onlyQuery = request.nextUrl.searchParams.get("only");
  const isNoneOnly = onlyQuery === "none";
  const requestedSkills =
    onlyQuery && !isNoneOnly
      ? onlyQuery
          .split(",")
          .map((s) => s.trim())
          .filter((s) => specialty.skills_list.includes(s))
      : specialty.skills_list;

  const skillsToInclude = isNoneOnly
    ? []
    : requestedSkills.length > 0
      ? requestedSkills
      : specialty.skills_list;
  const isPatch = Boolean(isNoneOnly || (onlyQuery && requestedSkills.length > 0));

  const zip = new JSZip();

  const readmeContent = getSpecialtyMarkdownFile(specialty.slug, "README.md");
  if (readmeContent) {
    zip.file("README.md", readmeContent);
  }

  for (const skillFile of skillsToInclude) {
    const content = getSpecialtyMarkdownFile(specialty.slug, skillFile);
    if (content) {
      zip.file(`skills/${skillFile}`, content);
    }
  }

  const mcpConfig = buildScopedMcpConfig(specialty);
  zip.file("mcp.config.example.json", JSON.stringify(mcpConfig, null, 2));

  const quickGuide = [
    `# Guía Rápida de Instalación — ${specialty.name}`,
    ``,
    `Este paquete sigue la arquitectura de **Las 4 M** de Universidad Bots2me.`,
    ``,
    `## Contenido incluido`,
    `- \`README.md\` (Mapa / System Prompt de arranque)`,
    ...skillsToInclude.map((s) => `- \`skills/${s}\``),
    `- \`mcp.config.example.json\` (Configuración MCP aislada para \`${specialty.mcp_server_name}\`)`,
    ``,
    `## Instalación por plataforma`,
    `### 1. Claude Code / Codex`,
    `1. Copia \`README.md\` y la carpeta \`skills/\` al directorio de instrucciones de tu agente.`,
    `2. Agrega la entrada de \`mcp.config.example.json\` en tu archivo \`mcp.json\` o \`.mcp.json\`.`,
    `3. Reemplaza \`YOUR_SCOPED_EXECUTOR_TOKEN\` con tu token scoped emitido por Executor (nunca uses tokens con acceso a Drive/Sheets/Notion personal).`,
    ``,
    `### 2. OpenBot / Dusk Bot / Grok Bot`,
    `1. Carga \`README.md\` como System Prompt inicial.`,
    `2. Sube los archivos de \`skills/\` en la pestaña **Skills** de tu app en Executor.`,
    `3. Conecta únicamente el servidor MCP \`${specialty.mcp_server_name}\` (19 herramientas).`,
    ``,
    `## Seguridad (Least Privilege)`,
    `Prohibido exponer conectores personales (${specialty.forbidden_connectors.join(", ")}) en tokens de alumnos.`,
  ].join("\n");

  zip.file("GUIA_RAPIDA.md", quickGuide);

  const buffer = await zip.generateAsync({ type: "nodebuffer" });
  const filename = isPatch
    ? `bots2me-${specialty.slug}-parche.zip`
    : `bots2me-${specialty.slug}-bundle.zip`;

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
