---
artifact_id: "TAREA-PRUEBA-010"
artifact_type: "usability_task"
title: "Tarea 4 — Revisar y ajustar actores"
version: "1.0.0"
status: completed
created_at: "2026-10-25T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
related_plan: "PLAN-PRUEBA-001"
related_session: "SESION-PRUEBA-001"
source_stories: ["HISTORIA-007"]
source_screens: ["PANTALLAS-001"]
related_journey_phases: []
sources: ["PANTALLAS-001", "MAPA-NAVEGACION-001"]
related_artifacts: ["PLAN-PRUEBA-001", "SESION-PRUEBA-001", "PANTALLAS-001", "MAPA-NAVEGACION-001"]
tags: ["evaluacion", "tarea", "usabilidad", "KOSMO", "actores"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Tarea definida a partir de la sesión; no estaba en la versión original del plan."
  requested_changes: []

change_history:
  - version: "1.0.0"
    changed_at: "2026-10-28T00:00:00Z"
    changed_by: "opencode"
    change_description: "Registro de la tarea 4 realmente ejecutada en SESION-PRUEBA-001."
    previous_status: "draft"
---

# Tarea 4 — Revisar y ajustar actores

## 1. Identificación

- **ID:** `TAREA-PRUEBA-010`
- **Plan:** `PLAN-PRUEBA-001`
- **Sesión:** `SESION-PRUEBA-001`
- **Orden:** 4 de 6 tareas ejecutadas
- **Pantalla:** P-03 Definir alcance — Actores (`PANTALLAS-001`)

## 2. Objetivo

Observar si el participante comprende la lista de actores propuestos, identifica actores faltantes o mal descritos y realiza ajustes antes de continuar.

## 3. Instrucción

> "Revisa los actores propuestos y sus descripciones. Decide si representan adecuadamente las personas involucradas y realiza los ajustes que consideres necesarios."

## 4. Criterio de éxito

El participante:
1. Revisa la lista de actores.
2. Comprende la descripción de cada actor.
3. Identifica al menos un ajuste necesario.
4. Edita o añade un actor.
5. Guarda o confirma el cambio.

## 5. Verificación estructural

- **Contexto estructural:** `ANALISIS-PROTO-001` (completado, pendiente de aprobación).
- **Mapa navegacional:** `MAPA-NAVEGACION-001` (propuesto).
- **Ruta cubierta:** P-03 / `SCR-003`; no verificada.
- **Limitación:** la sesión se ejecutó antes de la aprobación de `ANALISIS-PROTO-001`; no se afirma cobertura de rutas.

## 6. Resultado observado

- **Resultado:** `success`
- **Tiempo:** 00:11:10–00:13:20 (00:02:10)
- **Errores:** 1 — el participante se adelantó a confirmar funcionalidades sin terminar la revisión de actores.
- **Asistencia:** `clarification`
- **Evidencias:** `EVIDENCIA-013`, `EVIDENCIA-015`
