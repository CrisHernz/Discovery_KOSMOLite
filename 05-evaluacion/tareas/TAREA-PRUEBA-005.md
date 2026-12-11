---
artifact_id: "TAREA-PRUEBA-005"
artifact_type: "usability_task"
title: "Tarea candidata B — edición mediante chat"
version: "1.0.0"
status: draft
related_plan: "PLAN-PRUEBA-001"
source_stories: ["HISTORIA-017", "HISTORIA-018"]
source_screens: ["P-02", "P-02"]
related_journey_phases: ["Camino asistido"]
sources: ["MAPA-NAVEGACION-001"]
related_artifacts: ["PLAN-PRUEBA-001", "MAPA-NAVEGACION-001"]
tags: ["evaluacion", "tarea", "candidata", "chat"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Candidata — no habilita SESION-PRUEBA hasta aprobar plan, tareas y protocolo."
  requested_changes: []

change_history: []
---

# TAREA-PRUEBA-005 (candidata) — Edición mediante chat

## Verificación estructural

- **Contexto estructural:** `ANALISIS-PROTO-001` (pending)
- **Mapa navegacional:** `MAPA-NAVEGACION-001` (proposed)
- **Ruta cubierta:** edición asistida por chat, pendiente de reconciliación
- **Limitación:** no afirmar que la ruta existe en el prototipo hasta completar `ANALISIS-PROTO-001`.

## Escenario

"Pídele a KOSMO que cambie una regla del negocio."

## Observar

Encuentra el chat · expresa el cambio · comprende la propuesta (actual vs propuesto) · aprueba, edita o cancela · comprende el impacto.

## Criterio de éxito

Completa el ciclo sin que el chat aplique nada sin su aprobación; distingue propuesta de regla confirmada.
