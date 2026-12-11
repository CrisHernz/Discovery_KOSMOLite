---
artifact_id: "TAREA-PRUEBA-006"
artifact_type: "usability_task"
title: "Tarea candidata C — corrección desde requisitos"
version: "1.0.0"
status: draft
related_plan: "PLAN-PRUEBA-001"
source_stories: ["HISTORIA-019", "HISTORIA-022"]
source_screens: ["P-03"]
related_journey_phases: ["Corrección desde derivado"]
sources: ["MAPA-NAVEGACION-001"]
related_artifacts: ["PLAN-PRUEBA-001", "MAPA-NAVEGACION-001"]
tags: ["evaluacion", "tarea", "candidata", "origen"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Candidata — no habilita SESION-PRUEBA hasta aprobar plan, tareas y protocolo."
  requested_changes: []

change_history: []
---

# TAREA-PRUEBA-006 (candidata) — Corrección desde requisitos

## Verificación estructural

- **Contexto estructural:** `ANALISIS-PROTO-001` (pending)
- **Mapa navegacional:** `MAPA-NAVEGACION-001` (proposed)
- **Ruta cubierta:** corrección desde requisitos, pendiente de reconciliación
- **Limitación:** no afirmar que la ruta existe en el prototipo hasta completar `ANALISIS-PROTO-001`.

## Escenario

"Detectaste que un requisito parte de información incorrecta. Corrige la información original y vuelve al requisito."

## Observar

Encuentra el origen · navega al campo correcto · corrige · regresa · revisa los elementos afectados.

## Criterio de éxito

Corrige en origen, vuelve al requisito y revisa derivados sin perder el contexto.
