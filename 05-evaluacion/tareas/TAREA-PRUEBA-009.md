---
artifact_id: "TAREA-PRUEBA-009"
artifact_type: "usability_task"
title: "Tarea 3 — Revisar, corregir y aprobar el documento"
version: "1.0.0"
status: completed
created_at: "2026-10-25T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
related_plan: "PLAN-PRUEBA-001"
related_session: "SESION-PRUEBA-001"
source_stories: ["HISTORIA-002", "HISTORIA-006", "HISTORIA-009"]
source_screens: ["PANTALLAS-001"]
related_journey_phases: []
sources: ["PANTALLAS-001", "MAPA-NAVEGACION-001"]
related_artifacts: ["PLAN-PRUEBA-001", "SESION-PRUEBA-001", "PANTALLAS-001", "MAPA-NAVEGACION-001"]
tags: ["evaluacion", "tarea", "usabilidad", "KOSMO", "documento", "aprobacion"]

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
    change_description: "Registro de la tarea 3 realmente ejecutada en SESION-PRUEBA-001."
    previous_status: "draft"
---

# Tarea 3 — Revisar, corregir y aprobar el documento

## 1. Identificación

- **ID:** `TAREA-PRUEBA-009`
- **Plan:** `PLAN-PRUEBA-001`
- **Sesión:** `SESION-PRUEBA-001`
- **Orden:** 3 de 6 tareas ejecutadas
- **Pantalla:** P-02 Workspace — Comprender el negocio (`PANTALLAS-001`)

## 2. Objetivo

Observar si el participante revisa el documento generado, identifica información faltante o mal agrupada, edita, guarda y aprueba el documento para continuar.

## 3. Instrucción

> "Revisa el documento generado, explora sus apartados, modifica la información que consideres necesaria, guarda los cambios y aprueba el documento cuando represente adecuadamente tu negocio."

## 4. Criterio de éxito

El participante:
1. Revisa los apartados del documento.
2. Identifica al menos una corrección.
3. Edita y guarda.
4. Encuentra y usa la acción de aprobación.
5. Comprende que el estado cambia de revisión a aprobado.

## 5. Verificación estructural

- **Contexto estructural:** `ANALISIS-PROTO-001` (completado, pendiente de aprobación).
- **Mapa navegacional:** `MAPA-NAVEGACION-001` (propuesto).
- **Ruta cubierta:** P-02 / `SCR-002`; no verificada.
- **Limitación:** la sesión se ejecutó antes de la aprobación de `ANALISIS-PROTO-001`; no se afirma cobertura de rutas.

## 6. Resultado observado

- **Resultado:** `success`
- **Tiempo:** 00:08:44–00:11:08 (00:02:24)
- **Errores:** 1 — el participante guardó cambios y necesitó una aclaración para aprobar.
- **Asistencia:** `clarification`
- **Evidencias:** `EVIDENCIA-011`, `EVIDENCIA-014`
