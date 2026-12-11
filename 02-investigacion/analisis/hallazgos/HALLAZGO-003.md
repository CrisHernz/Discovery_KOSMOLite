---
artifact_id: "HALLAZGO-003"
artifact_type: "finding"
title: "La herramienta debe hacer preguntas solo cuando la información es ambigua"
version: "0.1.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-09-08T00:00:00Z"
evidence_origin: real
sources: ["EVIDENCIA-005"]
related_artifacts: ["EVIDENCIA-005", "ENTREVISTA-001", "PARTICIPANTE-001"]
tags: ["interaction", "questions", "ambiguity", "flow"]

frequency: "1 participante, declaración explícita"
scope: "Interacción con KOSMO"
---

# HALLAZGO-003 — Las preguntas de la herramienta son condicionales a la ambigüedad

## Resumen

El PO define que KOSMO debe hacer preguntas al usuario solo cuando la información proporcionada es ambigua. Si la información es suficiente, la herramienta debe avanzar al siguiente paso sin interrumpir.

## Evidencias

| ID | Tipo | Fuente |
|----|------|--------|
| EVIDENCIA-005 | Verbatim | ENTREVISTA-001 |

## Citas clave

> "La interacción es que yo le proponga una idea y él comience a llenarme de información. Pero si es que la información que yo le doy es ambigua, me haga preguntas."

> "Las preguntas son declaratorias cuando el agente de inteligencia artificial no entiende el contexto. O cuando el contexto es muy ambiguo. Si es que hay suficiente información el agente ya puede generar el siguiente paso de información."

## Análisis

El modelo de interacción propuesto es:
- **Flujo por defecto:** Usuario propone → herramienta genera
- **Flujo alternativo:** Usuario propone → herramienta detecta ambigüedad → pregunta → usuario responde → herramienta genera
- Las preguntas no son el flujo principal sino una excepción
- El usuario no quiere ser interrumpido constantemente

## Implicaciones para KOSMO

- La herramienta debe tener capacidad de detectar ambigüedad
- Las preguntas deben ser específicas y relevantes
- No debe haber un cuestionario largo como flujo principal
- El usuario debe sentir que avanza, no que responde un formulario

## Confianza

Alta — declarado explícitamente por el PO.
