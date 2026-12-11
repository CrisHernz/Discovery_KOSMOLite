---
artifact_id: "HALLAZGO-011"
artifact_type: "finding"
title: "El flujo necesita un roadmap con dependencias entre brief y specs"
version: "1.0.0"
status: draft
created_at: "2026-11-01T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-01T00:00:00Z"
evidence_origin: real
sources: ["EVIDENCIA-020", "EVIDENCIA-021"]
related_artifacts: ["ENTREVISTA-002", "EVIDENCIA-020", "EVIDENCIA-021"]
tags: ["roadmap", "dependencias", "specs", "flujo", "iteracion-2", "KOSMO"]

frequency: "1 participante (PO), sesión de validación"
scope: "Transición brief → requisitos/specs"
severity: "alta"
confidence: "media"
heuristic: "No aplica (validación de propuesta)"
---

# HALLAZGO-011 — Falta un roadmap entre el brief y los specs

## Resumen

El PO identifica un paso faltante en el flujo: entre el brief y los requisitos/specs debería existir un product roadmap u hoja de ruta que reutilice el alcance y muestre dependencias entre módulos. Sin ese paso, se pasa de la comprensión del negocio a los requisitos sin una dirección de construcción.

## Evidencias

| ID | Tipo | Fuente |
|----|------|--------|
| EVIDENCIA-020 | Verbatim | ENTREVISTA-002 |
| EVIDENCIA-021 | Verbatim | ENTREVISTA-002 |

## Citas clave

> "posiblemente te falte un paso."

> "para armar los requisitos o los specs, posiblemente te haga falta un product roadmap o una hoja de ruta."

> "Ese alcance, por ejemplo, que tú le pusiste ahí lo generes en esa ruta y ahí generes una tablita de dependencias."

> "Luego con el brief, con la parte del roadmap, ahora sí genera specs."

## Análisis

- **Hecho observable:** el PO propone un artefacto intermedio con dependencias antes de los specs.
- **Inferencia:** el flujo actual brief → requisitos es demasiado abrupto; el roadmap aporta secuencia y alcance verificable.
- **Impacto:** sin roadmap, los specs pueden generarse sin orden ni dependencias, y el usuario pierde visibilidad de qué construir primero.

## Implicaciones para KOSMO

- Evaluar un paso de roadmap entre la comprensión del negocio y los requisitos.
- Reutilizar el alcance del brief para alimentar el roadmap.
- Mostrar dependencias entre módulos o specs antes de generar requisitos detallados.

## Confianza

Media — recomendación explícita del PO en una sesión de validación; no implementada ni probada con usuarios.
