import fs from "node:fs";
import path from "node:path";
import { z } from "zod";

export const DiagnosticTestSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  skill: z.string(),
});

export const SpecialtySpecSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  tagline: z.string(),
  description: z.string(),
  status: z.enum(["active", "coming_soon"]),
  author: z.string(),
  version: z.string(),
  mcp_server_name: z.string(),
  skills_list: z.array(z.string()),
  tools_list: z.array(z.string()),
  forbidden_connectors: z.array(z.string()),
  four_m: z.object({
    memoria: z.string(),
    metodo: z.string(),
    medios: z.string(),
    mapa: z.string(),
  }),
  diagnostic_tests: z.array(DiagnosticTestSchema),
});

export type SpecialtySpec = z.infer<typeof SpecialtySpecSchema>;

const SPECIALTIES_ROOT = path.join(process.cwd(), "content", "specialties");

export function getAllSpecialties(): SpecialtySpec[] {
  if (!fs.existsSync(SPECIALTIES_ROOT)) {
    return [];
  }

  const entries = fs.readdirSync(SPECIALTIES_ROOT, { withFileTypes: true });
  const specs: SpecialtySpec[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const specPath = path.join(SPECIALTIES_ROOT, entry.name, "spec.json");
    if (!fs.existsSync(specPath)) continue;

    const raw = fs.readFileSync(specPath, "utf-8");
    const parsed = SpecialtySpecSchema.parse(JSON.parse(raw));
    specs.push(parsed);
  }

  return specs.sort((a, b) => {
    if (a.status === b.status) return a.name.localeCompare(b.name);
    return a.status === "active" ? -1 : 1;
  });
}

export function getSpecialtyBySlug(slug: string): SpecialtySpec | null {
  const safeSlug = path.basename(slug);
  const specPath = path.join(SPECIALTIES_ROOT, safeSlug, "spec.json");
  if (!fs.existsSync(specPath)) {
    return null;
  }
  const raw = fs.readFileSync(specPath, "utf-8");
  return SpecialtySpecSchema.parse(JSON.parse(raw));
}

export function getSpecialtyMarkdownFile(
  slug: string,
  filename: string
): string | null {
  const safeSlug = path.basename(slug);
  const safeFile = path.basename(filename);
  if (!safeFile.endsWith(".md")) return null;

  const filePath = path.join(SPECIALTIES_ROOT, safeSlug, safeFile);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  return fs.readFileSync(filePath, "utf-8");
}

export function getExecutorMcpUrl(specialty: SpecialtySpec): string {
  const configured =
    process.env.EXECUTOR_MCP_URL?.trim() ||
    process.env.NEXT_PUBLIC_EXECUTOR_MCP_URL?.trim();

  if (configured) {
    return configured;
  }

  return `https://executor.example.com/mcp/${specialty.mcp_server_name}`;
}

export function buildScopedMcpConfig(specialty: SpecialtySpec) {
  const endpointUrl = getExecutorMcpUrl(specialty);

  return {
    mcpServers: {
      [specialty.mcp_server_name]: {
        transport: "streamable-http",
        url: endpointUrl,
        headers: {
          Authorization: "Bearer YOUR_SCOPED_EXECUTOR_TOKEN",
        },
        scope: {
          specialty: specialty.slug,
          allowedTools: specialty.tools_list,
          leastPrivilege: true,
          forbiddenConnectors: specialty.forbidden_connectors,
        },
      },
    },
  };
}
