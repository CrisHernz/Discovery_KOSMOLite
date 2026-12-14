---
artifact_id: "HALLAZGO-010"
artifact_type: "finding"
title: "El brief mínimo requiere justificación explícita de criterios y fuentes"
version: "1.0.0"
status: draft
created_at: "2026-11-01T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-01T00:00:00Z"
evidence_origin: real
sources: ["EVIDENCIA-017", "EVIDENCIA-018", "EVIDENCIA-019"]
related_artifacts: ["ENTREVISTA-002", "EVIDENCIA-017", "EVIDENCIA-018", "EVIDENCIA-019"]
tags: ["brief", "justificacion", "fuentes", "criterios", "iteracion-2", "KOSMO"]

frequency: "1 participante (PO), sesión de validación"
scope: "Etapa 1 — Comprensión del negocio / brief"
severity: "alta"
confidence: "media"
heuristic: "No aplica (validación de propuesta)"
---

# HALLAZGO-010 — El brief mínimo debe justificarse, no solo proponerse

## Resumen

El PO acepta el conjunto mínimo de bloques del brief —visión, problema, público objetivo, propuesta de valor, reglas de negocio y alcance—, pero exige demostrar con criterios y fuentes por qué esos bloques están y por qué restricciones, glosario y brief ampliado quedan fuera por ahora. La propuesta se percibe como intuición si no se presenta una tabla de comparación metodológica.

## Evidencias

| ID | Tipo | Fuente |
|----|------|--------|
| EVIDENCIA-017 | Verbatim | ENTREVISTA-002 |
| EVIDENCIA-018 | Verbatim | ENTREVISTA-002 |
| EVIDENCIA-019 | Verbatim | ENTREVISTA-002 |

## Citas clave

> "¿Hay algún sustento técnico o lo hiciste basado en una intuición?"

> "le hagas un cuadrito nada más donde están los criterios que tomaste y las fuentes de donde tú evaluaste cada una de las partes."

> "nosotros nos decidimos por esta parte de acá, por el mínimo y está bien; solamente hay que explicar el porqué."

## Análisis

- **Hecho observable:** el PO valida el brief mínimo y pide justificar la selección y la exclusión de bloques.
- **Inferencia:** la justificación metodológica es parte del artefacto, no un anexo opcional; sin ella, la propuesta pierde credibilidad ante el PO y ante la defensa del proyecto.
- **Impacto:** el brief mínimo puede mantenerse, pero debe acompañarse de una tabla criterios × fuentes y de una nota de alcance sobre lo diferido.

## Implicaciones para KOSMO

- Añadir al brief una sección o anexo de justificación con criterios y fuentes.
- Explicar por qué restricciones, glosario y brief ampliado no se incluyen en la primera versión.
- Mantener el orden visión → problema → público → alcance → propuesta de valor → reglas, sin tratarlo como regla rígida.

## Confianza

Media — evidencia directa de una sesión de validación con el PO; no hay validación con citizen developers ni aprobación formal.
