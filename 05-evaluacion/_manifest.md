---
title: "05-evaluacion"
framework_stage: evaluation
human_centered_activity: evaluate_against_requirements
---

# Etapa 05 — Evaluación

## Propósito

Verificar que las soluciones de diseño cumplen con los requisitos de usuario mediante pruebas y evaluación.

## Entradas

- Prototipos de diseño registrados y analizados (`PROTOTIPO`)
- Pantallas aprobadas (`PANTALLAS`)
- Contexto estructural del prototipo (`ANALISIS-PROTO`)
- Mapa navegacional verificado (`MAPA-NAVEGACION`)
- Personas y Journey Maps como referencia

## Salidas

- Prototipos registrados
- Planes de prueba de usabilidad
- Tareas de usabilidad
- Protocolos de moderación
- Sesiones de prueba
- Evaluaciones heurísticas
- Recomendaciones UX

## Artefactos

| Artefacto | Prefijo | Estado |
|-----------|---------|--------|
| Prototipo registrado | `PROTOTIPO` | implementado |
| Plan de prueba de usabilidad | `PLAN-PRUEBA` | implementado |
| Tarea de usabilidad | `TAREA-PRUEBA` | implementado |
| Protocolo de moderación | `PROTOCOLO` | implementado |
| Sesión de prueba de usabilidad | `SESION-PRUEBA` | implementado |
| Transcripción de sesión | — | documentado |
| Análisis de sesión | — | documentado |
| Evidencia de usabilidad | `EVIDENCIA` | documentado |
| Hallazgo de usabilidad | `HALLAZGO` | documentado |
| Evaluación heurística | `EVAL-HEURISTICA` | por crear |
| Recomendación UX | `RECOMENDACION` | documentado (4) |

## Artefactos de entrada

| Artefacto | Prefijo | Estado |
|-----------|---------|--------|
| Contexto estructural del prototipo | `ANALISIS-PROTO` | `ANALISIS-PROTO-001` completed, pendiente de aprobación |
| Mapa navegacional | `MAPA-NAVEGACION` | `MAPA-NAVEGACION-001` draft (v1.3.0, propuesto) |

## Skills relacionadas

- `usability-testing` — Guía para registrar prototipos, diseñar pruebas y preparar sesiones
- `heuristic-evaluation` — Evalúa prototipos contra principios de usabilidad
- `test-transcript-analyzer` — Procesa transcripciones de pruebas de usabilidad

## Condiciones para avanzar

- Pantallas (`PANTALLAS`) aprobadas y prototipo registrado
- `ANALISIS-PROTO` aprobado y `MAPA-NAVEGACION` reconciliado con la estructura real
- `PLAN-PRUEBA`, `TAREA-PRUEBA` y `PROTOCOLO` aprobados antes de ejecutar `SESION-PRUEBA`
- Sesiones ejecutadas con datos registrados
- Evaluación heurística (`EVAL-HEURISTICA`) y recomendaciones (`RECOMENDACION`) cuando corresponda

**Limitación actual:** `ANALISIS-PROTO-001` está completo pero pendiente de aprobación y `MAPA-NAVEGACION-001` sigue propuesto. `SESION-PRUEBA-001` se ejecutó antes de la aprobación; se documenta la brecha y no se afirma cobertura de rutas. `PLAN-PRUEBA-001` v1.1.1 no cubre roadmap, módulos, EARS ni vista previa; `PLAN-PRUEBA-002` se prepara después de `PROTOTIPO-002` y `ANALISIS-PROTO-002`.

**Nota de ubicación:** el archivo `Observaciones del Usuario.txt` no contenía observaciones de la sesión; era retroalimentación del profesor sobre alcance e iteraciones. Se reubicó como `FUENTE-001` en `01-planificacion/fuentes/` y no se usa como evidencia de usabilidad.

## Trazabilidad

- `ANALISIS-PROTO-001` → `PROTOTIPO-001`, `MAPA-NAVEGACION-001`, `PANTALLAS-001`
- `MAPA-NAVEGACION-001` verificado → `TAREA-PRUEBA-NNN` y `PLAN-PRUEBA-001`
- `SESION-PRUEBA-001` → `EVIDENCIA-011`–`016` → `HALLAZGO-006`–`009` → `RECOMENDACION-001`–`004`
- `ANALISIS-PROTO` es evidencia estructural, no evidencia de usabilidad
- `FUENTE-001` es feedback de alcance, no evidencia de usabilidad

## Actividad de ISO 9241-210:2019

**Evaluar contra requisitos** — comparar soluciones con necesidades de usuario.
