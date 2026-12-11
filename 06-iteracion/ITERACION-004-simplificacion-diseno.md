---
artifact_id: "ITERACION-004"
artifact_type: "iteration"
title: "Simplificación del diseño y migración a Magic Patterns"
version: "0.4.0"
status: draft
created_at: "2026-10-20T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
current_stage: "design"
origin_stage: "evaluation"
trigger: "Decisión del PO de simplificar el flujo de diseño, eliminar Atomic Design y FCTX, continuar el prototipo en Figma Make (Magic Patterns como alternativa) y usar la sesión formativa para orientar la siguiente iteración."
affected_artifacts: ["FUNDAMENTOS-001", "PANTALLAS-001", "INSTRUCCION-PROTO-002", "PROTOTIPO-001", "PLAN-PRUEBA-001", "TAREA-PRUEBA-001", "TAREA-PRUEBA-002", "TAREA-PRUEBA-003", "TAREA-PRUEBA-004", "TAREA-PRUEBA-005", "TAREA-PRUEBA-006", "TAREA-PRUEBA-007", "TAREA-PRUEBA-008", "TAREA-PRUEBA-009", "TAREA-PRUEBA-010", "TAREA-PRUEBA-011", "TAREA-PRUEBA-012", "MAPA-NAVEGACION-001", "SESION-PRUEBA-001"]
decision: adjust_current_stage
applied_changes: ["Consolidación de los fundamentos visuales en FUNDAMENTOS-001", "Creación de PANTALLAS-001 con las pantallas del workspace", "Migración de la instrucción de prototipado a Magic Patterns (INSTRUCCION-PROTO-002)", "Retiro de FCTX, FHIST, CINV, SCM, Atomic Design y artefactos heredados", "Migración de referencias de evaluación de PAGE a PANTALLAS", "Archivo de fuentes crudas en 02-investigacion/fuentes"]
re_evaluate: ["PROTOTIPO-001", "PLAN-PRUEBA-001", "TAREA-PRUEBA-007", "TAREA-PRUEBA-008", "TAREA-PRUEBA-009", "TAREA-PRUEBA-010", "TAREA-PRUEBA-011", "TAREA-PRUEBA-012", "PANTALLAS-001"]
iteration_status: adjusting
sources: ["PANTALLAS-001", "FUNDAMENTOS-001", "INSTRUCCION-PROTO-002", "SESION-PRUEBA-001-transcripcion", "FUENTE-001"]
related_artifacts: ["PANTALLAS-001", "FUNDAMENTOS-001", "INSTRUCCION-PROTO-002", "PROTOTIPO-001", "PLAN-PRUEBA-001", "MAPA-NAVEGACION-001", "SESION-PRUEBA-001", "EVIDENCIA-011", "EVIDENCIA-012", "EVIDENCIA-013", "EVIDENCIA-014", "EVIDENCIA-015", "EVIDENCIA-016", "HALLAZGO-006", "HALLAZGO-007", "HALLAZGO-008", "HALLAZGO-009", "RECOMENDACION-001", "RECOMENDACION-002", "RECOMENDACION-003", "RECOMENDACION-004", "FUENTE-001"]
tags: ["iteracion", "simplificacion", "KOSMO", "magic-patterns"]

approval:
  required: false
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history:
  - version: "0.4.0"
    changed_at: "2026-10-28T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se pasa a adjusting para abrir ITERACION-005, centrada en investigación de aclaración y análisis antes de solicitar cambios al prototipo."
    previous_status: "draft"
  - version: "0.3.0"
    changed_at: "2026-10-28T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorporan la evidencia de SESION-PRUEBA-001, los hallazgos 006–009, las recomendaciones 001–004 y el feedback de alcance FUENTE-001."
    previous_status: "draft"
  - version: "0.2.0"
    changed_at: "2026-10-20T00:00:00Z"
    changed_by: "opencode"
    change_description: "Actualización tras la migración a Magic Patterns y la limpieza de artefactos históricos."
    previous_status: "draft"
---

# Iteración — Simplificación del diseño y migración a Magic Patterns

## 1. Identificación

- **ID:** `ITERACION-004`
- **Etapa actual:** design
- **Etapa de origen:** evaluation
- **Fecha:** 2026-10-20
- **Responsable:** opencode

## 2. Disparador

- **Tipo:** Decisión del PO
- **Evidencia:** revisión del flujo de diseño y solicitud de migración a Magic Patterns
- **Descripción:** el flujo anterior separaba paleta, tipografía, accesibilidad, tokens, contexto maestro, inventario de componentes y catálogos Atomic. El PO pidió consolidar fundamentos, describir pantallas y continuar el prototipo en Magic Patterns con una instrucción autocontenida.

## 3. Artefactos afectados

| Artefacto | ID | Impacto | Acción |
|-----------|-----|---------|--------|
| Fundamentos visuales | `FUNDAMENTOS-001` | affected | Consolidado desde la dirección visual y el moodboard |
| Pantallas | `PANTALLAS-001` | affected | Creado desde MAPA-NAVEGACION-001 y FUNDAMENTOS-001 |
| Instrucción Magic Patterns | `INSTRUCCION-PROTO-002` | affected | Creada para la migración a Magic Patterns |
| Prototipo | `PROTOTIPO-001` | affected | Referencias migradas a FUNDAMENTOS/PANTALLAS/INSTRUCCION-PROTO-002 |
| Plan de evaluación | `PLAN-PRUEBA-001` | affected | Referencias migradas a PANTALLAS |
| Tareas | `TAREA-PRUEBA-001`–`TAREA-PRUEBA-006` | affected | Referencias migradas a PANTALLAS |
| Mapa navegacional | `MAPA-NAVEGACION-001` | affected | Referencias migradas a PANTALLAS |
| FCTX/FHIST/CINV/SCM/PAGE | — | not_applicable | Retirados |
| PAL/TYP/A11Y/DT | — | not_applicable | Retirados y consolidados en FUNDAMENTOS-001 |

## 4. Decisión

- **Decisión:** `adjust_current_stage`
- **Justificación:** la simplificación mantiene la etapa de diseño y elimina artefactos intermedios que no aportaban al prototipo inicial.
- **Etapa a la que se vuelve:** design

## 5. Cambios aplicados

| # | Cambio | Artefacto | Versión nueva |
|---|--------|-----------|---------------|
| 1 | Consolidación de fundamentos | `FUNDAMENTOS-001` | 0.1.0 |
| 2 | Descripción de pantallas | `PANTALLAS-001` | 0.1.0 |
| 3 | Migración de la instrucción a Magic Patterns | `INSTRUCCION-PROTO-002` | 1.0.0 |
| 4 | Migración de referencias de evaluación | `PROTOTIPO-001`, `PLAN-PRUEBA-001`, `TAREA-PRUEBA-001`–`006` | 1.0.0 |
| 5 | Migración del mapa navegacional | `MAPA-NAVEGACION-001` | 1.0.0 |
| 6 | Limpieza de históricos y heredados | — | — |

## 6. Artefactos a reevaluar

| Artefacto | Motivo | Evaluación requerida |
|-----------|--------|----------------------|
| `PROTOTIPO-001` | Debe generarse desde INSTRUCCION-PROTO-002 v1.0.0 | `PLAN-PRUEBA` + `EVAL-HEURISTICA` |
| `PLAN-PRUEBA-001` | Debe validar las pantallas y el prototipo actualizados | revisión humana |
| `TAREA-PRUEBA-007`–`TAREA-PRUEBA-012` | Deben reflejar el flujo real probado y las pantallas P-01–P-03 | revisión humana |
| `PANTALLAS-001` | Debe incorporar las recomendaciones 001–004 si el PO las aprueba | revisión humana |

## 7. Estado

- **Estado actual:** adjusting
- **Fecha de cierre:** null
- **Iteración sucesora:** `ITERACION-005` — investigación de aclaración y propuestas de solución

## 8. Evidencia de usabilidad (2026-10-25)

La sesión formativa `SESION-PRUEBA-001` se ejecutó con `PARTICIPANTE-001` sobre KOSMO Lite en Figma Make. Se completaron 6 tareas y una entrevista post-test; no se probaron P-04 ni P-05.

| Hallazgo | Recomendación | Prioridad | Pantalla |
|----------|---------------|-----------|----------|
| `HALLAZGO-006` — contexto insuficiente | `RECOMENDACION-001` | Alta | P-02, P-03 |
| `HALLAZGO-007` — acciones poco explícitas | `RECOMENDACION-002` | Media | P-03 |
| `HALLAZGO-008` — aprobación poco visible | `RECOMENDACION-003` | Media | P-02 |
| `HALLAZGO-009` — confirmación adelantada | `RECOMENDACION-004` | Media | P-03 |

- Análisis: `05-evaluacion/analisis/SESION-PRUEBA-001-analisis.md`
- Evidencias: `EVIDENCIA-011`–`EVIDENCIA-016`
- Transcripción: `05-evaluacion/transcripciones/SESION-PRUEBA-001-transcripcion.vtt`

**Decisión pendiente:** el PO debe priorizar qué recomendaciones entran en esta iteración. No se asume aprobación.

## 9. Feedback de alcance (2026-10-28)

`FUENTE-001` recoge la retroalimentación del profesor sobre KOSMO Lite:

- El flujo parte de una idea en lenguaje natural y llega a un producto funcional.
- Tres iteraciones: comprensión de la necesidad, requisitos (sin diagramas) y generación/despliegue.
- Queda fuera del alcance la coordinación de horarios y reuniones.

**Uso:** insumo de alcance para esta iteración. **No es evidencia de usabilidad** y no se usa para afirmar resultados de `SESION-PRUEBA-001`.

## 10. Relaciones

- Evidencia de usabilidad: `SESION-PRUEBA-001`
- Análisis: `05-evaluacion/analisis/SESION-PRUEBA-001-analisis.md`
- Hallazgos: `HALLAZGO-006`–`HALLAZGO-009`
- Recomendaciones: `RECOMENDACION-001`–`RECOMENDACION-004`
- Feedback de alcance: `FUENTE-001`
- Cambio de diseño: `CAMBIO-DISENO-003`
- Pantallas: `PANTALLAS-001`
- Fundamentos: `FUNDAMENTOS-001`
- Prototipo: `PROTOTIPO-001`
- Plan de evaluación: `PLAN-PRUEBA-001`
