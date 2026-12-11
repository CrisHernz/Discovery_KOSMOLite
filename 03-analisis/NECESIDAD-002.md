---
artifact_id: "NECESIDAD-002"
artifact_type: "need"
title: "Necesidades del modelo de edición híbrida (manual + chat contextual)"
version: "1.0.0"
status: draft
created_at: "2026-09-14T00:00:00Z"
created_by: "opencode"
updated_at: "2026-09-14T00:00:00Z"
evidence_origin: mixed
sources: ["NECESIDAD-001", "EVIDENCIA-005", "EVIDENCIA-006", "EVIDENCIA-009"]
related_artifacts: ["NECESIDAD-001", "INSIGHT-001", "JOURNEY-001", "STORY-MAP-001", "MAPA-NAVEGACION-001"]
tags: ["need", "edicion-hibrida"]

approval:
  required: false
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history: []
---

# NECESIDAD-002 — Necesidades del modelo de edición híbrida

> NECESIDAD-001 se conserva intacta. Esta necesidad la complementa, no la sustituye.

## Clasificación (exigida por el encargo)

| # | Necesidad candidata | Clasificación | Respaldo |
|---|---------------------|---------------|----------|
| 1 | Corregir directamente lo que KOSMO entendió | Respaldada por evidencia | EVIDENCIA-009 (HISTORIA-009); caja editable y ahorro de un clic |
| 2 | Pedir cambios en lenguaje natural | Hipótesis que requiere validación | Sin evidencia de usuarios; decisión de producto del equipo |
| 3 | Saber de dónde proviene una información | Implicación de diseño | Deriva de NECESIDAD-001-3 (no inventar; guardrails, EVIDENCIA-006) |
| 4 | Mantener el control antes de aplicar un cambio | Respaldada por evidencia | NECESIDAD-001-2 (validar antes de avanzar); continuar con confirmación |
| 5 | Comprender qué elementos resultan afectados | Decisión de producto | Sin evidencia directa; propone análisis de impacto |
| 6 | Regresar al punto anterior sin perder trabajo | Implicación de diseño | Deriva de NECESIDAD-001-2 (retroceder para corregir) + "no perder foco" (N2) |
| 7 | Consultar el historial sin verlo permanentemente | Decisión de producto | Sin evidencia directa |
| 8 | Interfaz con pocos estados visibles | Decisión de producto | Sin evidencia directa; propone 3 estados |

## Formulación consolidada

El ciudadano desarrollador necesita corregir lo entendido por KOSMO sin perder el control: editar directamente o pedir el cambio en lenguaje natural, ver el origen y el impacto, aprobar antes de aplicar y volver al punto de partida. Las capacidades 2, 5, 7 y 8 son hipótesis/decisiones a validar, no hechos.

## Trazabilidad

- NECESIDAD-001 (núcleo) → NECESIDAD-002 (extensión de corrección) → HISTORIA-016–HISTORIA-024 → MAPA-NAVEGACION-001
