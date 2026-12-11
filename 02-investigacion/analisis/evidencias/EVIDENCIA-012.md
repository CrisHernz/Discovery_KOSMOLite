---
artifact_id: "EVIDENCIA-012"
artifact_type: "evidence"
title: "La información inicial es insuficiente para generar requisitos sin alucinación"
version: "1.0.0"
status: documented
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
evidence_origin: real
sources: ["SESION-PRUEBA-001-transcripcion"]
related_artifacts: ["SESION-PRUEBA-001", "HALLAZGO-006", "RECOMENDACION-001"]
tags: ["usabilidad", "contexto", "requisitos", "alucinacion", "KOSMO"]

evidence_type: "verbatim"
session: "SESION-PRUEBA-001"
timestamp: "00:21:31–00:21:55"
task: "Post-test"
screen: "P-03"
---

# EVIDENCIA-012 — Riesgo de generar requisitos con contexto insuficiente

## Cita textual

> "Y con el público es suficiente, la IA te va a alucinar mucho."
>
> "Tienes que analizar qué es lo que tú necesitas para poder crear, y ese es el benchmarking que te faltaría un poco."

## Contexto

El participante responde a la pregunta sobre el potencial de KOSMO para transformar una idea de negocio en una aplicación funcional. Reconoce el potencial, pero advierte que la idea y el público por sí solos no bastan.

## Análisis

- **Hecho observado:** el participante considera que la entrada actual (idea + público) es insuficiente para una generación confiable.
- **Inferencia:** se necesita capturar más contexto (problema, reglas, alcance, restricciones) antes de generar requisitos.
- **Cautela:** “alucinar” es una expresión del participante, no un resultado medido del sistema.

## Relación con hallazgos y recomendaciones

- Hallazgo: `HALLAZGO-006`
- Recomendación: `RECOMENDACION-001`
- Pantalla: P-03 Definir alcance
- Tarea: Post-test
