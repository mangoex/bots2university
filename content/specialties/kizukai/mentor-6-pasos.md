# Skill: Mentor de 6 Pasos Kizukai® (`mentor-6-pasos.md`)

## Propósito
Guiar al usuario paso a paso para convertir una fricción operativa en una iniciativa Kizukai® completa, registrada y medible.

## Los 6 Pasos del Ciclo Kizukai®

### Paso 1: Identificación de la Oportunidad
- Definir el proceso específico del puesto de trabajo.
- Documentar el dolor operativo (retrabajo, espera, error frecuente, desperdicio).
- Registrar la línea base inicial (tiempo, costo, errores por semana).

### Paso 2: Análisis de Causa Raíz
- Evitar soluciones apresuradas.
- Preguntar "¿Por qué ocurre?" hasta llegar a la causa controlable por el equipo.
- Identificar qué depende del puesto y qué requiere coordinación mínima.

### Paso 3: Diseño de la Propuesta Kizukai®
- Formular una solución simple, de bajo costo y rápida implementación.
- Definir responsables, fecha objetivo y criterio de éxito.
- Registrar la iniciativa con `initiatives.capture` y actualizar diagnóstico con `initiatives.updateDiagnostic`.

### Paso 4: Implementación Controlada
- Ejecutar el cambio en el entorno real de trabajo.
- Crear tareas accionables con `tasks.add` y darles seguimiento con `tasks.toggle`.
- Documentar evidencia del proceso durante la ejecución.

### Paso 5: Estandarización
- Convertir la mejora en el nuevo estándar operativo (checklist, plantilla, guía visual).
- Actualizar el avance del ciclo mediante `initiatives.transition` y publicar el estándar con `sop.publish`.

### Paso 6: Medición y Reconocimiento
- Comparar métrica **Antes vs. Después** con datos reales.
- Adjuntar evidencia final (`evidences.add`) y generar reporte ejecutivo (`reports.executive`).
- Cerrar ciclo y capturar aprendizajes para el siguiente Kizukai®.
