---
artifact_id: "HALLAZGO-004"
artifact_type: "finding"
title: "Existe preocupación por alucinaciones de IA y necesidad de guardrails"
version: "0.1.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-09-08T00:00:00Z"
evidence_origin: real
sources: ["EVIDENCIA-006"]
related_artifacts: ["EVIDENCIA-006", "ENTREVISTA-001", "PARTICIPANTE-001"]
tags: ["trust", "hallucination", "guardrails", "risk"]

frequency: "1 participante, mencionado espontáneamente"
scope: "Confianza en la herramienta"
---

# HALLAZGO-004 — La confianza en KOSMO requiere controlar alucinaciones y definir alcance

## Resumen

El PO menciona espontáneamente la necesidad de tener "cuidado en el alcance y en las alucinaciones" y propone el uso de "guardrails" para limitar a los agentes de IA. Esto indica que la confianza en la herramienta depende de su capacidad de mantenerse dentro de límites definidos.

## Evidencias

| ID | Tipo | Fuente |
|----|------|--------|
| EVIDENCIA-006 | Verbatim | ENTREVISTA-001 |

## Citas clave

> "Aquí nosotros tenemos que tener cuidado en el alcance y en las alucinaciones."

> "Ahí ya no hablaríamos tanto de ideación de productos, sino hablaríamos de cosas como guardrails para los agentes de inteligencia artificial, para darles un límite."

## Análisis

El PO no tiene un miedo general a la IA, sino un riesgo específico:
- Las alucinaciones pueden generar información incorrecta
- El alcance debe estar controlado para no desbordarse
- Los guardrails son mecanismos de protección, no restricciones
- La confianza se construye con transparencia y control

## Implicaciones para KOSMO

- La herramienta debe indicar claramente qué puede y qué no puede hacer
- Debe haber mecanismos de validación de la información generada
- El usuario debe poder corregir y guiar a la herramienta
- La herramienta no debe inventar información que no fue proporcionada

## Confianza

Alta — mencionado espontáneamente, no como respuesta a una pregunta directa.
