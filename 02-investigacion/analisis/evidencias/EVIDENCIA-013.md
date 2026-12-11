---
artifact_id: "EVIDENCIA-013"
artifact_type: "evidence"
title: "Etiquetas e iconos de acción no comunican la acción esperada"
version: "1.0.0"
status: documented
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
evidence_origin: real
sources: ["SESION-PRUEBA-001-transcripcion"]
related_artifacts: ["SESION-PRUEBA-001", "HALLAZGO-007", "RECOMENDACION-002"]
tags: ["usabilidad", "affordance", "iconos", "etiquetas", "KOSMO"]

evidence_type: "verbatim"
session: "SESION-PRUEBA-001"
timestamp: "00:17:56–00:18:23"
task: "TAREA-PRUEBA-010"
screen: "P-03"
---

# EVIDENCIA-013 — Acciones poco explícitas en actores y funcionalidades

## Cita textual

> "Ahora, cuando yo digo continuar en el siguiente paso, no es muy intuitivo hacer esto."
>
> "De acuerdo porque no me dice la acción que quiero hacer, pero podría poner editar actor y eso ya me da una idea."
>
> "Pero en cambio esta flecha o este icono para abrir este como acordeón no me da, no me dice qué es lo que tengo que hacer."

## Contexto

El participante revisa actores y funcionalidades. Identifica que los controles de edición y expansión no tienen una etiqueta o icono que anticipe la acción.

## Análisis

- **Hecho observado:** el participante necesitó explorar los controles para descubrir su función.
- **Inferencia:** hay un problema de *affordance* y de etiquetado; la acción no es evidente antes de interactuar.
- **Alcance:** se refiere a P-03 (actores/funcionalidades), no a toda la aplicación.

## Relación con hallazgos y recomendaciones

- Hallazgo: `HALLAZGO-007`
- Recomendación: `RECOMENDACION-002`
- Pantalla: P-03 Definir alcance
- Tareas: `TAREA-PRUEBA-010`, `TAREA-PRUEBA-011`
