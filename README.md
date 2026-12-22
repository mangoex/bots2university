# Universidad Bots2me — MVP (Vertical Kizukai®)

Plataforma web y capa de servicios MCP para **especializar, diagnosticar y certificar agentes virtuales** (Dusk Bot, Grok Bot, OpenBot, Claude Code, Codex, etc.), además de un **Marketplace** dual (MCP + `.zip`) de bots preconfigurados bajo la arquitectura de **Las 4 M**.

## Vertical Activa en MVP: Metodología Kizukai®
- **Memoria:** Base de conocimiento estructurada de Metodología Kizukai® (Alejandro Kasuga Sakai).
- **Método:** 4 Skills en Markdown (`metodologia.md`, `mentor-6-pasos.md`, `evaluador-reportes.md`, `diagnostico-universidad.md`).
- **Medios:** Servidor MCP aislado `kizukai-project-hub` con 19 herramientas autorizadas y aislamiento estricto (*Least Privilege*).
- **Mapa:** Arnés de arranque (`README.md`) con reglas de operación y criterios de cierre.

## Estructura del Proyecto
```text
├── content/specialties/
│   ├── kizukai/          # spec.json + README.md + 4 skills .md (sin secretos)
│   ├── pnl/              # Próximamente
│   └── liderazgo/        # Próximamente
├── prisma/schema.prisma  # Modelos Enrollment y Certificate (SQLite local)
├── src/
│   ├── app/
│   │   ├── page.tsx                     # Home (Marketplace vs Universidad)
│   │   ├── marketplace/[slug]/page.tsx  # Ficha e instalador dual (MCP + ZIP)
│   │   ├── universidad/page.tsx         # Wizard 3 pasos (Admisión, Boleta, Nivelación)
│   │   ├── cert/[certId]/page.tsx       # Verificación pública de certificado
│   │   └── api/...                      # Route Handlers REST
│   ├── components/
│   └── lib/
├── .env.example
└── .gitignore
```

## Ejecución 100% Local (Windows / macOS / Linux)
1. Copia las variables de entorno:
   ```bash
   cp .env.example .env.local
   ```
2. Instala dependencias:
   ```bash
   npm install
   ```
   *(En Windows PowerShell con ExecutionPolicy restringido, usa `npm.cmd install` y `npx.cmd`.)*
3. Genera el cliente Prisma y crea la base SQLite local:
   ```bash
   npx prisma generate
   npx prisma db push
   ```
4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Abre `http://localhost:3000`.

## Despliegue en GitHub + Easypanel / Vercel
1. Sube el repositorio a GitHub (`.env.local` y `/data/` están ignorados en `.gitignore`).
2. Para producción con PostgreSQL (recomendado en Easypanel o Vercel):
   - Cambia `provider = "sqlite"` a `provider = "postgresql"` en `prisma/schema.prisma`.
   - Configura `DATABASE_URL`, `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_EXECUTOR_MCP_URL` y `EXECUTOR_MCP_SCOPED_TOKEN` en las variables de entorno del proveedor.
   - Ejecuta `npx prisma db push` (o `migrate deploy`) en el build/release.
