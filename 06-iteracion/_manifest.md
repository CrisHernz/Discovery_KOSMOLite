---
title: "06-iteracion"
framework_stage: iteration
human_centered_activity: iterate_design
---

# Etapa 06 — Iteración

## Propósito

Controlar las iteraciones del ciclo DCU: saber en qué etapa se está, por qué se itera, qué artefactos se afectan y cómo se vuelve a una etapa anterior o se ajusta la información.

## Entradas

- Resultados de evaluación (`SESION-PRUEBA-NNN`, `EVAL-HEURISTICA-NNN`, `RECOMENDACION-NNN`)
- Cambios de diseño aprobados (`CAMBIO-DISENO-NNN`)
- Feedback de stakeholders
- Evidencia nueva o corregida

## Salidas

- Iteraciones registradas (`ITERACION-NNN`)
- Cambios priorizados
- Artefactos actualizados o marcados para reevaluación

## Artefactos

| Artefacto | Prefijo | Estado |
|-----------|---------|--------|
| Iteración | `ITER` | implementado |
| Cambio de diseño | `CAMBIO-DISENO` | implementado |

| Iteración | Título | Estado |
|-----------|--------|--------|
| `ITERACION-004` | Simplificación del diseño y migración del prototipo | adjusting |
| `ITERACION-005` | Iteración 2 — Requisitos: brief de negocio, roadmap de specs, formato de requisitos y preinvestigación comparativa | open |

## Estructura de una iteración

Cada `ITERACION-NNN` registra:

- Etapa actual y etapa de origen
- Disparador (evaluación, cambio de requisito, error, feedback)
- Artefactos afectados
- Decisión: `adjust_current_stage`, `return_to_analysis`, `return_to_design` o `close`
- Cambios aplicados
- Artefactos a reevaluar
- Estado: `open`, `adjusting` o `closed`

## Skills relacionadas

- `usability-testing` — Produce evidencia de evaluación
- `heuristic-evaluation` — Produce hallazgos y recomendaciones
- `test-transcript-analyzer` — Estructura evidencia de sesiones

## Condiciones para avanzar

- La iteración debe estar registrada con evidencia y decisión.
- Si se vuelve a diseño, debe existir `CAMBIO-DISENO` o actualización de `FUNDAMENTOS`/`PANTALLAS`.
- Si se vuelve a análisis, deben revisarse los artefactos de origen.
- No se aplican cambios silenciosos después de una evaluación.

## Actividad de ISO 9241-210:2019

**Iterar el diseño** — incorporar retroalimentación y mejorar.
