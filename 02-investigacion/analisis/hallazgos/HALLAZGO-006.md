---
artifact_id: "HALLAZGO-006"
artifact_type: "finding"
title: "La captura de contexto no separa público, problema y reglas de negocio"
version: "1.0.0"
status: draft
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
evidence_origin: real
sources: ["EVIDENCIA-011", "EVIDENCIA-012"]
related_artifacts: ["EVIDENCIA-011", "EVIDENCIA-012", "SESION-PRUEBA-001", "RECOMENDACION-001"]
tags: ["usabilidad", "contexto", "problema", "reglas-de-negocio", "KOSMO"]

frequency: "1 participante, repetido en tarea 3 y post-test"
scope: "P-02 Comprender el negocio y pasos posteriores"
severity: "alta"
confidence: "media"
heuristic: "H2 — Correspondencia entre el sistema y el mundo real; H6 — Reconocimiento antes que recuerdo"
---

# HALLAZGO-006 — Contexto insuficiente y mezcla de público/problema

## Resumen

El documento generado en la Etapa 1 agrupa idea, público y problema, y no explicita reglas de negocio como cancelaciones o disponibilidad. El participante considera que esa información es insuficiente para sostener los pasos posteriores y que aumenta el riesgo de que la IA genere requisitos poco fiables.

## Evidencias

| ID | Tipo | Fuente |
|----|------|--------|
| EVIDENCIA-011 | Verbatim | SESION-PRUEBA-001 |
| EVIDENCIA-012 | Verbatim | SESION-PRUEBA-001 |

## Citas clave

> "Posiblemente lo que te falta es una visión de a dónde quieres llegar, separar el problema del público objetivo, posiblemente definir algunas reglas de negocio."

> "Y con el público es suficiente, la IA te va a alucinar mucho."

## Análisis

- **Hecho observable:** el documento no distingue con claridad público, problema y reglas operativas.
- **Inferencia:** si la entrada es ambigua, los requisitos y el alcance del MVP heredan esa ambigüedad.
- **Impacto:** calidad del resultado, confianza del usuario y necesidad de retrabajo.
- **No concluir:** que el sistema siempre genere alucinaciones; el participante lo plantea como riesgo condicionado a la falta de contexto.

## Implicaciones para KOSMO

- La captura inicial debe separar explícitamente público, problema y reglas de negocio.
- Conviene mostrar ejemplos o campos guiados para evitar descripciones vagas.
- La aprobación del documento debería advertir si faltan reglas operativas esenciales.

## Confianza

Media — evidencia directa de una sesión formativa con un participante PO; no generalizable.
