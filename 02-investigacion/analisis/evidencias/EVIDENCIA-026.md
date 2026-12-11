---
artifact_id: "EVIDENCIA-026"
artifact_type: "evidence"
title: "El Discovery debe aislar la información mínima; el detalle SDD puede ser para developers o tesis"
version: "1.0.0"
status: documented
created_at: "2026-11-01T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-01T00:00:00Z"
evidence_origin: real
sources: ["ENTREVISTA-002-transcripcion"]
related_artifacts: ["ENTREVISTA-002", "HALLAZGO-016"]
tags: ["discovery", "informacion-minima", "sdd", "developers", "tesis", "iteracion-2", "KOSMO"]

evidence_type: "verbatim"
session: "ENTREVISTA-002"
timestamp: "19:24–19:53"
speaker: "PO-KOSMO"
screen: "No aplica"
task: "No aplica"
---

# EVIDENCIA-026 — El Discovery debe aislar la información mínima

## Citas textuales

> "Ahí es cuando tu trabajo como Discovery es descubrir qué información es la mínima necesaria, justificada, obviamente, para yo poder ir refinando mi idea y para poder entregar el producto software."

> "Todo esto que tú estás viendo o que estamos viendo en el SDD, no digo que esté mal, eso podría ser información más para los developers o para que escribas tu tesis."

> "Yo me estoy refiriendo más al producto final."

## Contexto

El PO cierra la discusión sobre carga cognitiva: el trabajo de Discovery consiste en identificar la información mínima necesaria y justificarla. El detalle del SDD puede conservarse para developers o para la tesis, pero el producto final debe priorizar al citizen developer.

## Análisis

- **Hecho observado:** el PO separa el valor documental/técnico del SDD de lo que debe ver el usuario final.
- **Inferencia:** KOSMO Lite necesita una capa de selección y simplificación, no solo una representación fiel de los artefactos.
- **Cautela:** “mínima necesaria” aún no está definida; requiere investigación con citizen developers reales.

## Relación con hallazgos

- Hallazgo: `HALLAZGO-016`
- Entrevista: `ENTREVISTA-002`
