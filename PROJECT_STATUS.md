---
title: "Estado del proyecto"
version: "0.13.0"
---

# Estado del proyecto

> **Nota de nomenclatura:** la migración a los IDs canónicos de `_contracts/identifiers.md` ya se ejecutó. Los artefactos vivos usan `ANALISIS-PROTO-001`, `MAPA-NAVEGACION-001`, `PLAN-PRUEBA-001`, `SESION-PRUEBA-001`, `TAREA-PRUEBA-*`, etc.
>
> **Nota de estado:** este archivo se actualizó manualmente el 2026-11-11. La fuente de verdad siguen siendo los artefactos individuales y su frontmatter. Ejecuta `/dcu-status` o `node .opencode/scripts/dcu-validate.mjs .` antes de usarlo como fuente operativa.

> **Advertencia:** este estado es documental. `SESION-PRUEBA-001` se ejecutó antes de la aprobación de `ANALISIS-PROTO-001` y de la reconciliación de `MAPA-NAVEGACION-001`; se documenta la brecha y no se afirma cobertura de rutas. `ITERACION-005` está abierta como **iteración 2 (Requisitos)**: la preinvestigación comparativa de 90 minutos sigue **planificada, no ejecutada**. `ENTREVISTA-002` registra una sesión de contextualización y validación con el PO, distinta de la preinvestigación; no es prueba de usabilidad ni evidencia de citizen developers. La iteración 1 se cierra como base de evidencia, no como aprobación. `FUENTE-002` añade benchmarking y teoría aplicada; `FUENTE-003` registra una observación del PO; `FUENTE-004` añade investigación sobre brief, requisitos y SDD; `FUENTE-005` compara frameworks SDD y justifica el flujo brief → roadmap → specs; `FUENTE-006` registra las respuestas del PO sobre roadmap, módulos y vista previa. Ninguna de las cinco es evidencia de usabilidad ni de citizen developers. La consolidación del 2026-11-11 fija P-00, brief WYSIWYG de 6 bloques, roadmap por capas, spec en acordeón, EARS plegado, P-05 Implementación y P-06 Vista previa. `CAMBIO-DISENO-006` v0.1.0 es el registro rector; `CAMBIO-DISENO-004` v0.6.0, `CAMBIO-DISENO-005` v0.4.0 e `INSTRUCCION-PROTO-004` v0.1.0 lo aplican. Siguen en borrador, no se aprobaron y no se enviaron a Figma Make. Q-SDD-04 y Q-SDD-08 quedan resueltas por decisión de diseño, no por validación del PO.

## Identificación

| Campo | Valor |
|-------|-------|
| **project_id** | `PROYECTO-001` |
| **project_name** | KOSMO |
| **objective_active** | `OBJETIVO-001` |
| **iteration_active** | `ITERACION-005` |
| **current_stage** | `design` |
| **last_updated** | 2026-11-30T00:00:00Z |
| **next_action** | Aprobar el flujo vigente Figma Design + `DICTADO-DISENO` y los contratos actualizados; revisar la sección 2.2 de la tesis al nuevo flujo; reejecutar el validador; registrar el diseño real en Figma Design como `PROTOTIPO-002` y producir `DICTADO-DISENO-001`; reconciliar `MAPA-NAVEGACION-001` v1.3.0; conservar `PROTOTIPO-001` e `INSTRUCCION-PROTO-004` como legado Figma Make; preparar `PLAN-PRUEBA-002` solo después |

## Estado de etapas

| Etapa | framework_stage | Estado | Artefacto principal |
|-------|-----------------|--------|---------------------|
| 01-planificacion | planning | completado | OBJETIVO-001, FUENTE-001 |
| 02-investigacion | research | en_progreso | PLAN-INVESTIGACION-001, ENTREVISTA-001 (placeholder), HALLAZGO-006–009; ronda 2: PLAN-INVESTIGACION-002, GUIA-ENTREVISTA-002 (pendientes de aprobación), FUENTE-002 (benchmarking), FUENTE-003 (observación del PO), FUENTE-004 (brief, requisitos y SDD), FUENTE-005 (frameworks SDD y roadmap), FUENTE-006 (respuestas del PO sobre roadmap y vista previa); validación: ENTREVISTA-002, EVIDENCIA-017–029, HALLAZGO-010–016 |
| 03-analisis | analysis | en_progreso | INSIGHT-001, PERSONA-001 (v0.2.0, flujo consolidado + barbería como hipótesis), JOURNEY-001 (v0.3.0), STORY-MAP-001 (v0.3.0, HISTORIA-025–040 + ejemplo), MVP (v0.2.0, preview sin código/despliegue); ronda 2: INSIGHT-002, INSIGHT-003, INSIGHT-004, NECESIDAD-003, NECESIDAD-004, OPORTUNIDAD-001, OPORTUNIDAD-002 |
| 04-diseno | design | en_progreso | FUNDAMENTOS-001, PANTALLAS-001 (v0.4.0, §10 con P-00, brief WYSIWYG, capas, acordeón, implementación y preview), MAPA-NAVEGACION-001 (propuesto, v1.3.0), INSTRUCCION-PROTO-002 (legado Magic Patterns), INSTRUCCION-PROTO-003 (v0.4.0, histórica), INSTRUCCION-PROTO-004 (v0.1.0, Figma Make, legado), ANALISIS-PROTO-001 (completed, pendiente de aprobación, legado), CAMBIO-DISENO-004 (v0.6.0), CAMBIO-DISENO-005 (v0.4.0) y CAMBIO-DISENO-006 (v0.1.0), propuestos; flujo vigente Figma Design + DICTADO-DISENO pendiente de diseño real y aprobación |
| 05-evaluacion | evaluation | en_progreso | PROTOTIPO-001, PLAN-PRUEBA-001, TAREA-PRUEBA-007–012, SESION-PRUEBA-001, EVIDENCIA-011–016, RECOMENDACION-001–004 |
| 06-iteracion | iteration | en_progreso | ITERACION-005 (activa, iteración 2 — Requisitos); ITERACION-004 (adjusting); ITERACION-001 (closed administrativo) |
| 08-bitacora | documentation | completado | 2026-10-28 (correcciones, iteración 2, validación); 2026-10-29 (benchmarking, integración); 2026-10-30 (brief, requisitos y SDD); 2026-11-01 (ENTREVISTA-002 y procesamiento); 2026-11-05 (frameworks SDD, respuestas del PO, cambio 005 e instrucción 003); 2026-11-07 (contexto de transformación, compuerta de prueba y ajuste de contenido/flujo); 2026-11-11 (consolidación P-00–P-06, brief WYSIWYG, capas, acordeón, implementación, preview, instrucción 004 y trazabilidad) |

### Iteraciones de producto — KOSMO Lite

| Iteración | Foco | Estado | Artefactos de referencia |
|-----------|------|--------|--------------------------|
| 1 | Refinamiento inicial: comprender la necesidad | Cerrada como base de evidencia; sin aprobación formal | `ITERACION-001`, `ITERACION-004`, `SESION-PRUEBA-001` |
| 2 | Brief de negocio y requisitos, sin diagramas | En curso; consolidación de diseño del 2026-11-11 registrada; preinvestigación de 90 min pendiente | `ITERACION-005`, `PLAN-INVESTIGACION-002`, `GUIA-ENTREVISTA-002`, `FUENTE-002`, `FUENTE-003`, `FUENTE-004`, `FUENTE-005`, `FUENTE-006`, `ENTREVISTA-002`, `EVIDENCIA-017`–`029`, `HALLAZGO-010`–`016`, `CAMBIO-DISENO-004`, `CAMBIO-DISENO-005`, `CAMBIO-DISENO-006`, `INSTRUCCION-PROTO-004` |
| 3 | Generación y despliegue | No iniciada; investigación documental preparatoria | `INSIGHT-003`, `MVP`, `STORY-MAP-001` |

> La iteración 1 no está aprobada: se cierra como base de evidencia para iniciar requisitos. La brecha entre el MVP y el despliegue de la iteración 3 está registrada en `INSIGHT-003`; `MVP` v0.2.0 y `STORY-MAP-001` v0.3.0 formalizan el alcance hasta la vista previa, sin código ni despliegue, pero no están aprobados.
>
> **Cronograma:** cuatro bloques de dos semanas. El bloque 2 (requisitos) está en su semana 1; la preinvestigación de 90 minutos sigue pendiente y la semana 2 se reserva para procesar decisiones y ajustar el cambio. `ENTREVISTA-002` ya aporta una validación del PO, pero no sustituye la preinvestigación ni la evidencia de citizen developers.

## Artefactos obligatorios

| Artefacto | ID | Estado | Aprobado por |
|-----------|-----|--------|--------------|
| Brief inicial | OBJETIVO-001 | draft | — |
| Feedback de alcance del profesor | FUENTE-001 | documented | — |
| Plan investigación | PLAN-INVESTIGACION-001 | draft | — |
| Guía de entrevista | GUIA-ENTREVISTA-001 | draft | — |
| Entrevista | ENTREVISTA-001 | draft (placeholder) | — |
| Plan de preinvestigación comparativa | PLAN-INVESTIGACION-002 | pending_approval | — |
| Guía de preinvestigación comparativa | GUIA-ENTREVISTA-002 | pending_approval | — |
| Benchmarking y teoría aplicada | FUENTE-002 | documented | — |
| Observación del PO sobre brief y requisitos | FUENTE-003 | documented | — |
| Investigación documental sobre brief, requisitos y SDD | FUENTE-004 | documented | — |
| Frameworks SDD y roadmap de specs | FUENTE-005 | documented | — |
| Respuestas del PO sobre roadmap, módulos y vista previa | FUENTE-006 | documented | — |
| Entrevista de validación de la iteración 2 | ENTREVISTA-002 | draft | — |
| Transcripción de la entrevista de validación | ENTREVISTA-002-transcripcion | documented | — |
| Análisis de la entrevista de validación | ENTREVISTA-002-analisis | draft | — |
| Evidencias de la entrevista de validación | EVIDENCIA-017–029 | documented | — |
| Hallazgos de la entrevista de validación | HALLAZGO-010–016 | draft | — |
| Persona | PERSONA-001 | draft (v0.2.0, flujo consolidado + barbería hipotética) | — |
| Journey Map | JOURNEY-001 | draft (v0.3.0) | — |
| Story Map | STORY-MAP-001 | draft (v0.3.0, HISTORIA-025–040 + ejemplo) | — |
| MVP | MVP | draft (v0.2.0, preview sin código/despliegue) | — |
| Fundamentos visuales | FUNDAMENTOS-001 | draft | — |
| Pantallas | PANTALLAS-001 | draft (v0.4.0, propuesta) | — |
| Mapa navegacional | MAPA-NAVEGACION-001 | draft (propuesto, v1.3.0) | — |
| Instrucción de prototipado | INSTRUCCION-PROTO-002 | draft (legado Magic Patterns) | — |
| Instrucción de actualización histórica | INSTRUCCION-PROTO-003 | draft (v0.4.0, histórica) | — |
| Instrucción de actualización vigente | INSTRUCCION-PROTO-004 | draft (v0.1.0, Figma Make) | — |
| Prototipo | PROTOTIPO-001 | draft (v1.1.1) | — |
| Snapshot de fuente | SNAPSHOT-PROTO-20261026-024855 | ready_for_analysis | — |
| Análisis estructural del prototipo | ANALISIS-PROTO-001 | completed, pendiente de aprobación | — |
| Plan de evaluación | PLAN-PRUEBA-001 | draft (v1.1.1, ejecutado) | — |
| Tareas de evaluación históricas | TAREA-PRUEBA-001–006 | draft | — |
| Tareas de evaluación ejecutadas | TAREA-PRUEBA-007–012 | completed | — |
| Sesión de prueba | SESION-PRUEBA-001 | documented | — |
| Transcripción de sesión | SESION-PRUEBA-001-transcripcion | documented | — |
| Análisis de sesión | SESION-PRUEBA-001-analisis | draft | — |
| Evidencias de usabilidad | EVIDENCIA-011–016 | documented | — |
| Hallazgos de usabilidad | HALLAZGO-006–009 | draft | — |
| Recomendaciones UX | RECOMENDACION-001–004 | draft | — |
| Insight de seguimiento | INSIGHT-002 | draft | — |
| Insight de alcance de despliegue | INSIGHT-003 | draft | — |
| Insight de brief, roadmap y requisitos | INSIGHT-004 | draft | — |
| Necesidad de claridad del flujo | NECESIDAD-003 | draft | — |
| Necesidad de brief, roadmap y requisitos | NECESIDAD-004 | draft | — |
| Oportunidad de claridad del flujo | OPORTUNIDAD-001 | draft | — |
| Oportunidad de brief, roadmap y especificación | OPORTUNIDAD-002 | draft | — |
| Cambio de diseño | CAMBIO-DISENO-004 | proposed (v0.6.0, brief, no enviado) | — |
| Cambio de diseño | CAMBIO-DISENO-005 | proposed (v0.4.0, roadmap/módulos/preview, no enviado) | — |
| Cambio de diseño | CAMBIO-DISENO-006 | proposed (v0.1.0, consolidación, no enviado) | — |
| Evaluación heurística | EVAL-HEURISTICA-NNN | pendiente | — |

## Artefactos aprobados

Ninguno.

## Artefactos pendientes de aprobación o revisión

- `FUNDAMENTOS-001` — Fundamentos visuales
- `PERSONA-001` — Persona (v0.2.0)
- `JOURNEY-001` — Journey Map (v0.3.0)
- `STORY-MAP-001` — Story Map (v0.3.0)
- `MVP` — MVP (v0.2.0)
- `PANTALLAS-001` — Pantallas (v0.4.0)
- `MAPA-NAVEGACION-001` — Mapa navegacional (propuesto, v1.3.0)
- `INSTRUCCION-PROTO-002` — Instrucción de prototipado (legado)
- `INSTRUCCION-PROTO-003` — Instrucción de actualización histórica (Figma Make)
- `INSTRUCCION-PROTO-004` — Instrucción de actualización vigente (Figma Make)
- `PROTOTIPO-001` — Prototipo registrado
- `ANALISIS-PROTO-001` — Análisis estructural (completed)
- `PLAN-PRUEBA-001` — Plan de evaluación actualizado
- `SESION-PRUEBA-001` — Registro de sesión (pendiente de revisión humana)
- `RECOMENDACION-001`–`004` — Recomendaciones UX
- `PLAN-INVESTIGACION-002` — Plan de preinvestigación comparativa
- `GUIA-ENTREVISTA-002` — Guía de preinvestigación comparativa
- `ENTREVISTA-002` — Entrevista de validación de la iteración 2
- `ENTREVISTA-002-transcripcion` — Transcripción de la entrevista de validación
- `ENTREVISTA-002-analisis` — Análisis de la entrevista de validación
- `EVIDENCIA-017`–`029` — Evidencias de la entrevista de validación
- `HALLAZGO-010`–`016` — Hallazgos de la entrevista de validación
- `INSIGHT-002` — Insight de seguimiento
- `INSIGHT-003` — Brecha de alcance MVP/despliegue
- `INSIGHT-004` — Insight de brief, roadmap y requisitos
- `NECESIDAD-003` — Necesidad de claridad del flujo
- `NECESIDAD-004` — Necesidad de brief, roadmap y requisitos
- `OPORTUNIDAD-001` — Oportunidad de claridad del flujo
- `OPORTUNIDAD-002` — Oportunidad de brief, roadmap y especificación
- `CAMBIO-DISENO-004` — Cambio de diseño propuesto (v0.6.0, brief)
- `CAMBIO-DISENO-005` — Cambio de diseño propuesto (v0.4.0, roadmap/módulos/preview)
- `CAMBIO-DISENO-006` — Cambio de diseño propuesto (v0.1.0, consolidación)

## Artefactos con review_required

Ninguno declarado con el campo `review_required`. Las recomendaciones tienen `approval.status: pending`.

## Limitaciones

- El flujo vigente cambió a Figma Design + `DICTADO-DISENO`; `PROTOTIPO-001`, `INSTRUCCION-PROTO-004`, `MAPA-NAVEGACION-001` y `ANALISIS-PROTO-001` corresponden al flujo anterior de Figma Make y no validan el flujo nuevo.
- `ANALISIS-PROTO-001` está completo pero no aprobado; `MAPA-NAVEGACION-001` sigue propuesto.
- `SESION-PRUEBA-001` se ejecutó antes de la aprobación estructural; se documenta la brecha de compuerta.
- No se afirma cobertura de rutas: las rutas son candidatas, no verificadas.
- La evaluación es formativa, con 1 participante PO/docente, no representativo del citizen developer.
- Solo se probaron P-01, P-02 y la versión antigua de P-03; P-04, P-05 y el flujo de roadmap/módulos/vista previa no se probaron.
- El moderador anunció 8 tareas; se ejecutaron 6 y no se documentaron las tareas 7–8.
- La fecha de sesión (2026-10-25) se infiere del VTT; no está confirmada.
- La transcripción es automática y contiene errores; las citas se conservan literales.
- `FUENTE-001` es feedback de alcance, no evidencia de usabilidad.
- `FUENTE-002` es investigación secundaria (benchmarking y teoría); no es evidencia de usuario y no cierra la iteración 1.
- `FUENTE-003` es una observación del PO; no es evidencia de usabilidad ni un requisito aprobado.
- `FUENTE-004` es investigación secundaria sobre brief, requisitos y SDD; no es evidencia de usuario.
- `FUENTE-005` es investigación secundaria comparativa sobre frameworks SDD; no es evidencia de usuario ni valida el roadmap con el PO.
- `FUENTE-006` registra respuestas del PO; no es evidencia de usabilidad ni de citizen developers, y no cierra Q-SDD-04 ni Q-SDD-08.
- La herramienta vigente es Figma Make; Magic Patterns queda como alternativa/legado.
- `ITERACION-005` está abierta: la preinvestigación comparativa de 90 minutos está planificada, no ejecutada; no hay evidencia nueva de citizen developers.
- `ENTREVISTA-002` es una sesión de validación con el PO, no una entrevista de descubrimiento ni una prueba de usabilidad; no ejecutó `GUIA-ENTREVISTA-002`.
- La fecha de `ENTREVISTA-002` (2026-11-01) se infiere del archivo y no está confirmada.
- La transcripción de `ENTREVISTA-002` es automática y contiene errores; las citas se conservan literales.
- Los hallazgos `HALLAZGO-010`–`016` son síntesis de una sola sesión con el PO; no son requisitos aprobados ni están validados con citizen developers.
- `ENTREVISTA-002` no aplicó cambios al prototipo ni aprobó `CAMBIO-DISENO-004`.
- `INSIGHT-002`, `NECESIDAD-003` y `OPORTUNIDAD-001` son síntesis y propuestas, no hallazgos validados.
- `INSIGHT-004`, `NECESIDAD-004` y `OPORTUNIDAD-002` son síntesis de una observación del PO y de investigación documental (incluidas `FUENTE-005` y `FUENTE-006`); no son hallazgos validados.
- `INSIGHT-003` detecta una brecha documental: el MVP excluye el despliegue que `FUENTE-001` atribuye a la iteración 3; el PO indicó que puede diferirse, pero `MVP` y `STORY-MAP-001` no se han formalizado.
- `CAMBIO-DISENO-004` v0.6.0 concreta el brief de 6 bloques WYSIWYG; sigue siendo un borrador y no se envió a Figma Make ni se aplicó al prototipo.
- `CAMBIO-DISENO-005` v0.4.0 e `INSTRUCCION-PROTO-004` v0.1.0 son borradores; explicitan el roadmap por capas, la spec en acordeón, P-05 Implementación y P-06 Vista previa; no se aprobaron, no se enviaron a Figma Make y no se aplicaron al prototipo.
- `CAMBIO-DISENO-006` v0.1.0 es el registro rector de la consolidación; no está aprobado y su D-15 (barbería como ejemplo) requiere confirmación.
- Q-SDD-04 queda resuelta por decisión de diseño: EARS plegado y Job Stories/criterios como capa visible. No está validada con el PO.
- Q-SDD-08 queda resuelta por decisión de diseño: trazabilidad contextual por etapa, sin matriz global. No está validada con el PO.
- `PANTALLAS-001` v0.4.0 añade la sección 10 con P-00, brief WYSIWYG, capas, acordeón, implementación y preview; prevalece sobre la sección 9 para P-00/P-02–P-06.
- El brief de 6 bloques, la compuerta 2+1 y el flujo P-00 → P-02 → P-03 ⇄ P-04 → P-05 → P-06 son propuestas; no se validaron con el PO ni con citizen developers.
- El story map v0.3.0 añade HISTORIA-025–HISTORIA-040 para el flujo consolidado y HISTORIA-041–HISTORIA-047 para el ejemplo de barbería; estas últimas no son historias del MVP de KOSMO.
- El mapa navegacional v1.3.0 añade P-00 y el acordeón, pero no está verificado contra el prototipo; P-05 ya no es overlay y P-06 es una pantalla posterior.
- El contenido actual de P-04 (“Validar el comportamiento”) se transforma en criterios y validaciones de la spec; requiere confirmación del PO.
- El formato REQ-KOSMO, el brief WYSIWYG y el acordeón son propuestas; no se probaron con un citizen developer real.
- `PERSONA-001` v0.2.0, `JOURNEY-001` v0.3.0 y `STORY-MAP-001` v0.3.0 distinguen al ciudadano desarrollador del dominio de ejemplo; los perfiles Administrador/Barbero/Cliente son hipótesis no validadas.
- `MVP` v0.2.0 formaliza el alcance hasta la vista previa, sin código real ni despliegue; no está aprobado.
- La investigación de las iteraciones 1 y 3 es documental; no sustituye evidencia de usuario.
- La preinvestigación comparativa no es una prueba de usabilidad y no valida el desempeño en tareas.
- `ENTREVISTA-001` sigue siendo un placeholder y no se usa como evidencia.
- `PLAN-PRUEBA-001` no cubre el flujo P-00–P-06; `PLAN-PRUEBA-002` se prepara después de la aprobación y del prototipo actualizado.

## Estado de trazabilidad

| Métrica | Valor |
|---------|-------|
| Artefactos registrados | 115 |
| Vínculos registrados | 294 |
| Entrevistas registradas | 2 (`ENTREVISTA-001` placeholder de discovery; `ENTREVISTA-002` de validación) |
| Evidencias registradas | 29 |
| Fuentes de investigación | 6 (`FUENTE-001`, `FUENTE-002`, `FUENTE-003`, `FUENTE-004`, `FUENTE-005`, `FUENTE-006`) |
| Insights aprobados | 0 |
| Insights registrados | 4 |
| Necesidades registradas | 4 |
| Oportunidades registradas | 2 |
| Personas definidas | 1 |
| Journey Maps creados | 1 |
| Story Maps creados | 1 |
| MVP definido | Sí (draft) |
| Fundamentos definidos | Sí (draft) |
| Pantallas descritas | 7 (P-00–P-06) |
| Mapas navegacionales | 1 (propuesto, v1.3.0) |
| Contextos estructurales | 1 (completed, pendiente de aprobación) |
| Snapshots de fuente | 1 (`SNAPSHOT-PROTO-20261026-024855`) |
| Tareas de evaluación | 12 (6 históricas + 6 ejecutadas) |
| Hallazgos registrados | 16 (9 de usabilidad + 7 de validación) |
| Recomendaciones UX | 4 |
| Cambios de diseño | 6 (3 propuestos; consolidación v0.1.0) |
| Iteraciones abiertas | 1 activa (`ITERACION-005`) + 1 en ajuste (`ITERACION-004`) |
| Iteraciones cerradas | 1 (`ITERACION-001`, cierre administrativo) |
