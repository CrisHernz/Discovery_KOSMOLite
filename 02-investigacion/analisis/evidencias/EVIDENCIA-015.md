---
artifact_id: "EVIDENCIA-015"
artifact_type: "evidence"
title: "El flujo permite adelantar la confirmación de funcionalidades"
version: "1.0.0"
status: documented
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
evidence_origin: real
sources: ["SESION-PRUEBA-001-transcripcion"]
related_artifacts: ["SESION-PRUEBA-001", "HALLAZGO-009", "RECOMENDACION-004"]
tags: ["usabilidad", "flujo", "confirmacion", "actores", "KOSMO"]

evidence_type: "verbatim"
session: "SESION-PRUEBA-001"
timestamp: "00:12:45–00:13:20; 00:15:16–00:15:40"
task: "TAREA-PRUEBA-010"
screen: "P-03"
---

# EVIDENCIA-015 — Confirmación adelantada y pasos que se solapan

## Cita textual

> "Bueno, ahí creo que ya me adelanté Cris."
>
> "Sí, justamente era hasta la parte de... ajustar, realizar ajustes en cuanto a lo que considere necesario, pero en las descripciones de cada actor."

Contexto posterior:

> "Entonces lo pondría confirmar."

## Contexto

Durante la revisión de actores, el participante pulsa “Confirmar funcionalidades” antes de terminar los ajustes de actores. El moderador le indica que aún faltaba ajustar las descripciones.

## Análisis

- **Hecho observado:** el participante confundió el límite entre la revisión de actores y la confirmación de funcionalidades.
- **Inferencia:** el flujo no separa con suficiente claridad los pasos o permite confirmar antes de completar el paso actual.
- **Cautela:** el participante se corrigió; no se observó pérdida de datos.

## Relación con hallazgos y recomendaciones

- Hallazgo: `HALLAZGO-009`
- Recomendación: `RECOMENDACION-004`
- Pantalla: P-03 Definir alcance
- Tareas: `TAREA-PRUEBA-010`, `TAREA-PRUEBA-011`
