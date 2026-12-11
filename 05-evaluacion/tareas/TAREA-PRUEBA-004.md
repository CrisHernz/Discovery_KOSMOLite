---
artifact_id: "TAREA-PRUEBA-004"
artifact_type: "usability_task"
title: "Tarea candidata A — edición manual"
version: "1.0.0"
status: draft
related_plan: "PLAN-PRUEBA-001"
source_stories: ["HISTORIA-016"]
source_screens: ["P-02"]
related_journey_phases: ["Camino manual"]
sources: ["MAPA-NAVEGACION-001"]
related_artifacts: ["PLAN-PRUEBA-001", "MAPA-NAVEGACION-001"]
tags: ["evaluacion", "tarea", "candidata", "edicion-manual"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Candidata — no habilita SESION-PRUEBA hasta aprobar plan, tareas y protocolo."
  requested_changes: []

change_history: []
---

# TAREA-PRUEBA-004 (candidata) — Edición manual

## Verificación estructural

- **Contexto estructural:** `ANALISIS-PROTO-001` (pending)
- **Mapa navegacional:** `MAPA-NAVEGACION-001` (proposed)
- **Ruta cubierta:** edición manual, pendiente de reconciliación
- **Limitación:** no afirmar que la ruta existe en el prototipo hasta completar `ANALISIS-PROTO-001`.

## Escenario

"Cambia el problema principal directamente desde el resumen del negocio."

## Observar

Encuentra la acción Editar · comprende el modo de edición · guarda o cancela · comprende la confirmación · mantiene el contexto.

## Criterio de éxito

Edita, guarda y regresa al punto de partida sin perder información; identifica el registro del cambio.
