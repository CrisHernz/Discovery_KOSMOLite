---
artifact_id: "HALLAZGO-001"
artifact_type: "finding"
title: "La dificultad principal no es programar sino entender las necesidades del cliente"
version: "0.1.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-09-08T00:00:00Z"
evidence_origin: real
sources: ["EVIDENCIA-004"]
related_artifacts: ["EVIDENCIA-004", "ENTREVISTA-001", "PARTICIPANTE-001"]
tags: ["difficulty", "client-needs", "core-problem"]

frequency: "1 participante, declaración enfática"
scope: "Proceso de desarrollo de software"
---

# HALLAZGO-001 — Entender las necesidades del cliente es más complejo que el desarrollo técnico

## Resumen

El PO identifica que la dificultad principal en el desarrollo de software NO es la parte técnica (programar), sino entender las necesidades reales del cliente. El cliente solo comprende lo que necesita cuando ve el producto funcionando, e incluso así puede no quedar satisfecho.

## Evidencias

| ID | Tipo | Fuente |
|----|------|--------|
| EVIDENCIA-004 | Verbatim | ENTREVISTA-001 |

## Citas clave

> "Lo más difícil es poder entender las necesidades del cliente. ¿Por qué? Porque el cliente únicamente va a comprender su necesidad cuando vea el producto funcionando."

> "Más complejo es entender las necesidades reales que proponer una interpretación."

## Análisis

Este hallazgo es central para KOSMO porque:
1. El problema que KOSMO quiere resolver es real y validado por experiencia propia
2. La dificultad no es técnica sino comunicativa y de comprensión
3. KOSMO debería enfocarse en ayudar a formalizar necesidades, no solo en generar código
4. El cliente necesita ver algo concreto para entender lo que quiere

## Implicaciones para KOSMO

- La herramienta debe facilitar la traducción de ideas vagas a requisitos concretos
- Debe haber un mecanismo de validación visual o funcional temprano
- La generación de prototipos o productos parciales puede ayudar al cliente a entender sus propias necesidades

## Confianza

Alta — declarado directamente por el PO como la dificultad principal en su experiencia.
