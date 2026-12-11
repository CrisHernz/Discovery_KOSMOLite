---
artifact_id: "EVIDENCIA-011"
artifact_type: "evidence"
title: "El documento mezcla público y problema y no explicita reglas de negocio"
version: "1.0.0"
status: documented
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
evidence_origin: real
sources: ["SESION-PRUEBA-001-transcripcion"]
related_artifacts: ["SESION-PRUEBA-001", "HALLAZGO-006", "RECOMENDACION-001"]
tags: ["usabilidad", "contexto", "reglas-de-negocio", "documento", "KOSMO"]

evidence_type: "verbatim"
session: "SESION-PRUEBA-001"
timestamp: "00:09:54–00:21:55"
task: "TAREA-PRUEBA-009"
screen: "P-02"
---

# EVIDENCIA-011 — Mezcla de público/problema y reglas de negocio ausentes

## Cita textual

> "Posiblemente lo que te falta es una visión de a dónde quieres llegar, separar el problema del público objetivo, posiblemente definir algunas reglas de negocio."
>
> "Pero si aquí tú le pones poca información cuando quieras generar información y en las subsecuentes pasos, ahí vas a tener un problema."

Contexto adicional durante la tarea 3:

> "Bueno, aquí lo pondría así yo, pero sí sería bueno separar entre el público y el problema."
>
> "Falta confirmar cómo se gestionan las cancelaciones en la meta del proyecto."

## Contexto

El participante revisa el documento de comprensión del negocio y detecta que la información inicial es insuficiente para sostener los pasos posteriores. La observación aparece primero durante la edición del documento y se amplía en la entrevista post-test.

## Análisis

- **Hecho observado:** el documento generado agrupa idea, público y problema sin una separación explícita; no incluye reglas de negocio como cancelaciones.
- **Inferencia:** la captura de contexto no obliga a distinguir público, problema y reglas operativas, lo que puede degradar la calidad de los pasos posteriores.
- **No afirmar:** que el sistema “alucina” siempre; el participante lo plantea como riesgo si la información de entrada es escasa.

## Relación con hallazgos y recomendaciones

- Hallazgo: `HALLAZGO-006`
- Recomendación: `RECOMENDACION-001`
- Pantalla: P-02 Comprender el negocio
- Tarea: `TAREA-PRUEBA-009`
