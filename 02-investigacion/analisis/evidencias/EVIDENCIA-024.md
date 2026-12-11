---
artifact_id: "EVIDENCIA-024"
artifact_type: "evidence"
title: "Los campos técnicos no deben mostrarse siempre al citizen developer"
version: "1.0.0"
status: documented
created_at: "2026-11-01T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-01T00:00:00Z"
evidence_origin: real
sources: ["ENTREVISTA-002-transcripcion"]
related_artifacts: ["ENTREVISTA-002", "HALLAZGO-013", "HALLAZGO-016"]
tags: ["carga-cognitiva", "campos", "citizen-developer", "requisitos", "iteracion-2", "KOSMO"]

evidence_type: "verbatim"
session: "ENTREVISTA-002"
timestamp: "17:52–18:37"
speaker: "PO-KOSMO"
screen: "No aplica"
task: "No aplica"
---

# EVIDENCIA-024 — Los campos técnicos no deben mostrarse siempre al citizen developer

## Citas textuales

> "No es necesario que tú en tu estudio comiences a decir que tiene un ID, que desapares claramente el actor, que veas el resultado, el comportamiento, no."

> "eso tienes que evaluarlo siempre y cuando valga la pena que el citizen developers lo modifique o lo tienda."

> "porque igualmente las prioridades y los estados, yo lo pensaría."

> "a partir de esta historia de usuario podemos generar varias tareas."

## Contexto

El PO revisa la ficha de requisito propuesta con ID, actor, resultado, comportamiento, prioridad y estado. Cuestiona que todos esos campos se muestren al citizen developer y sugiere evaluar caso por caso si aportan valor.

## Análisis

- **Hecho observado:** el PO pone en duda la exposición permanente de campos técnicos.
- **Inferencia:** la ficha puede conservar los campos para trazabilidad interna sin mostrarlos todos en la interfaz.
- **Cautela:** el PO no elimina los campos; pide evaluar cuándo vale la pena mostrarlos o permitir su edición.

## Relación con hallazgos

- Hallazgos: `HALLAZGO-013`, `HALLAZGO-016`
- Entrevista: `ENTREVISTA-002`
