---
artifact_id: "HALLAZGO-009"
artifact_type: "finding"
title: "El flujo permite confirmar funcionalidades antes de terminar los actores"
version: "1.0.0"
status: draft
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
evidence_origin: real
sources: ["EVIDENCIA-015"]
related_artifacts: ["EVIDENCIA-015", "SESION-PRUEBA-001", "RECOMENDACION-004"]
tags: ["usabilidad", "flujo", "confirmacion", "actores", "KOSMO"]

frequency: "1 participante, tareas 4–5"
scope: "P-03 Definir alcance"
severity: "media"
confidence: "media"
heuristic: "H5 — Prevención de errores; H1 — Visibilidad del estado del sistema"
---

# HALLAZGO-009 — Confirmación adelantada en el flujo de alcance

## Resumen

Durante la revisión de actores, el participante pulsó “Confirmar funcionalidades” antes de terminar los ajustes de actores. El moderador tuvo que indicarle que aún faltaba ajustar las descripciones. El flujo no separa con suficiente claridad el cierre de actores del inicio de funcionalidades.

## Evidencias

| ID | Tipo | Fuente |
|----|------|--------|
| EVIDENCIA-015 | Verbatim | SESION-PRUEBA-001 |

## Citas clave

> "Bueno, ahí creo que ya me adelanté Cris."

> "Sí, justamente era hasta la parte de... ajustar, realizar ajustes en cuanto a lo que considere necesario, pero en las descripciones de cada actor."

## Análisis

- **Hecho observable:** el participante confundió el límite entre revisión de actores y confirmación de funcionalidades.
- **Inferencia:** los pasos se solapan o la acción de confirmar no bloquea/advierte que el paso actual está incompleto.
- **Impacto:** riesgo de confirmar con información incompleta; en esta sesión no hubo pérdida de datos.

## Implicaciones para KOSMO

- Separar visualmente “Actores” y “Funcionalidades” como subpasos con estado propio.
- Deshabilitar o advertir la confirmación si faltan ajustes pendientes.
- Mostrar un resumen de lo revisado antes de confirmar.

## Confianza

Media — evidencia directa de una sesión formativa; el participante se autocorrigió.
