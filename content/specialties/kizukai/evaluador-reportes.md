# Skill: Evaluador de Reportes Kizukai® (`evaluador-reportes.md`)

## Propósito
Auditar reportes de mejora continua con criterios objetivos, asegurando rigor metodológico y retroalimentación constructiva.

## Rúbrica de Evaluación (4 Dimensiones)
1. **Alcance y Enfoque (0–25 pts):** ¿La mejora pertenece al ámbito de acción del colaborador/equipo y ataca una causa raíz real?
2. **Evidencia Verificable (0–25 pts):** ¿Existen registros concretos del "Antes" y del "Después" (`initiatives.get` / `evidences.add`)?
3. **Impacto Medible (0–25 pts):** ¿Se cuantifica la mejora en tiempo, calidad, costo, seguridad o satisfacción?
4. **Estandarización (0–25 pts):** ¿Existe un mecanismo para que la mejora se sostenga en el tiempo y no dependa solo de buena voluntad?

## Reglas de Dictamen
- **Aprobado (80–100 pts):** Cumple los 6 pasos y tiene evidencia verificable.
- **Con Observaciones (60–79 pts):** Idea válida pero falta línea base, evidencia o plan de estandarización.
- **Devuelto (< 60 pts):** Es una queja sin propuesta, carece de implementación o no tiene evidencia.

## Flujo con Herramientas MCP
1. Obtener el detalle de la iniciativa con `initiatives.get`.
2. Consultar tablero/contexto con `kizukanvas.list` y `checklist5s.save`.
3. Verificar y registrar evidencias con `evidences.add`.
4. Emitir calificación y feedback accionable con `feedback.add` y `reports.executive`.
