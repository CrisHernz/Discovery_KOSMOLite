---
artifact_id: "RECOMENDACION-004"
artifact_type: "recommendation"
title: "Separar el cierre de actores de la confirmación de funcionalidades"
version: "1.0.0"
status: draft
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
related_findings: ["HALLAZGO-009"]
related_evidence: ["EVIDENCIA-015"]
affected_screens: ["P-03"]
related_iteration: "ITERACION-004"
priority: "media"
effort: "medio"
approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Pendiente de decisión del PO antes de modificar el prototipo."
  requested_changes: []
tags: ["usabilidad", "flujo", "confirmacion", "actores", "KOSMO"]
---

# RECOMENDACION-004 — Separar actores y funcionalidades

## Hallazgo

`HALLAZGO-009`: el participante confirmó funcionalidades antes de terminar los ajustes de actores; el flujo no marca con claridad el límite entre ambos pasos.

## Recomendación

1. Tratar **Actores** y **Funcionalidades** como subpasos con estado propio.
2. Deshabilitar o advertir la confirmación si quedan ajustes pendientes en el paso actual.
3. Mostrar un resumen de lo revisado antes de confirmar.
4. Permitir volver al paso anterior sin perder cambios.

## Criterio de éxito

- El participante completa los ajustes de actores antes de confirmar funcionalidades.
- El sistema indica qué falta antes de avanzar.
- El participante comprende en qué paso está.

## Impacto esperado

Prevenir confirmaciones incompletas y pérdida de contexto en la definición del alcance.

## Relaciones

- Hallazgo: `HALLAZGO-009`
- Evidencia: `EVIDENCIA-015`
- Sesión: `SESION-PRUEBA-001`
- Iteración: `ITERACION-004`
- Pantalla: P-03
