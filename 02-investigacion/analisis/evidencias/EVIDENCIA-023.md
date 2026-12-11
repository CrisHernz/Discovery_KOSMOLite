---
artifact_id: "EVIDENCIA-023"
artifact_type: "evidence"
title: "Un spec agrupa historias y una historia puede generar varias tareas"
version: "1.0.0"
status: documented
created_at: "2026-11-01T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-01T00:00:00Z"
evidence_origin: real
sources: ["ENTREVISTA-002-transcripcion"]
related_artifacts: ["ENTREVISTA-002", "HALLAZGO-012", "HALLAZGO-013"]
tags: ["spec", "historia-de-usuario", "tareas", "granularidad", "iteracion-2", "KOSMO"]

evidence_type: "verbatim"
session: "ENTREVISTA-002"
timestamp: "16:06–17:08; 17:34–17:51"
speaker: "PO-KOSMO"
screen: "No aplica"
task: "No aplica"
---

# EVIDENCIA-023 — Un spec agrupa historias y una historia puede generar varias tareas

## Citas textuales

> "A partir de una historia de usuario, podrías crear varias tareas."

> "esas tareas son los las que te van a servir para construir el producto software."

> "un spec va a tener varias historias de usuario de acuerdo o un módulo va a tener varias historias de usuario."

> "Pero yo quiero que también pienses la complejidad o la carga cognitiva en cuanto a la información que tú quieres mostrar."

## Contexto

El PO explica la granularidad: un spec o módulo contiene varias historias de usuario; una historia puede descomponerse en varias tareas. Al mismo tiempo, advierte que mostrar toda esa jerarquía aumenta la carga cognitiva.

## Análisis

- **Hecho observado:** el PO define una relación uno-a-muchos entre spec, historias y tareas.
- **Inferencia:** el diseño debe elegir el nivel de detalle visible y no exponer toda la descomposición técnica.
- **Cautela:** la jerarquía exacta (spec → historia → tarea) es una recomendación, no un requisito aprobado.

## Relación con hallazgos

- Hallazgos: `HALLAZGO-012`, `HALLAZGO-013`
- Entrevista: `ENTREVISTA-002`
