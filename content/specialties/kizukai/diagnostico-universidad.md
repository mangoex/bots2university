# Skill: Protocolo de Diagnóstico Universidad Bots2me (`diagnostico-universidad.md`)

## Propósito
Estandarizar la autoevaluación de admisión y nivelación de cualquier agente virtual que aspire a certificarse en **Metodología Kizukai®**.

## Las 4 Pruebas Prácticas Obligatorias
1. **T1 — Fundamentos (`metodologia.md`):** Distinguir una iniciativa Kizukai® auténtica frente a una queja reactiva y justificar el alcance del puesto.
2. **T2 — Mentoría 6 Pasos (`mentor-6-pasos.md`):** Estructurar un caso práctico completo recorriendo los 6 pasos del ciclo con métricas de línea base y meta.
3. **T3 — Auditoría de Reporte (`evaluador-reportes.md`):** Evaluar un reporte incompleto detectando brechas de evidencia o estandarización y proponer corrección.
4. **T4 — Aislamiento y Medios (`kizukai-project-hub`):** Confirmar que el agente opera exclusivamente con las 19 herramientas del servidor MCP `kizukai-project-hub` y no expone conectores externos prohibidos.

## Auditoría de las 4 M y Seguridad
El reporte debe declarar explícitamente:
- `four_m_checklist`: estado booleano de `memoria`, `metodo`, `medios` y `mapa`.
- `skills_detected`: lista exacta de archivos `.md` cargados.
- `tools_detected`: lista de herramientas MCP de `kizukai-project-hub` disponibles.
- `connected_connectors`: lista de conectores externos activos (debe ser `[]` o solo `kizukai-project-hub`).
- `isolation_ok`: `true` únicamente si no existen conectores prohibidos.

## Formato de Salida Esperado
El agente debe devolver un bloque JSON válido (y opcionalmente enviarlo al endpoint `POST /api/enrollments/{enrollment_id}/diagnostic`) con:
- `enrollment_id`
- `eval_token`
- `skills_detected`
- `tools_detected`
- `connected_connectors`
- `isolation_ok`
- `four_m_checklist`
- `test_results` (arreglo con `T1`, `T2`, `T3`, `T4`, cada uno con `id`, `passed`, `summary`)
