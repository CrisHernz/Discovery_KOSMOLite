---
title: "Matriz de trazabilidad"
version: "0.5.3"
---

# Matriz de trazabilidad

## Propósito

Vista legible de las relaciones entre artefactos del proyecto.

## Cadena mínima de trazabilidad

```text
OBJETIVO/PLAN-INVESTIGACION → PREGUNTA → FUENTE/ENTREVISTA → EVIDENCIA → H → INSIGHT → N
→ PERSONA → JOURNEY/FASE-JOURNEY → OPORTUNIDAD → ACTIVIDAD/PASO/US → MVP
→ FUNDAMENTOS → PANTALLAS → MAPA-NAVEGACION → INSTRUCCION-PROTO → PROTOTIPO → ANALISIS-PROTO
→ MAPA-NAVEGACION verificado → PLAN-PRUEBA/TAREA-PRUEBA/PROTOCOLO → SESION-PRUEBA → EVAL-HEURISTICA → RECOMENDACION → INSIGHT-002 → NECESIDAD-003 → OPORTUNIDAD-001 → CAMBIO-DISENO-004 → CAMBIO-DISENO-005 → CAMBIO-DISENO-006 → INSTRUCCION-PROTO-004 → ITER
```

Línea de alcance de las tres iteraciones:

```text
FUENTE-001 + MVP + STORY-MAP-001 → INSIGHT-003 → PLAN-INVESTIGACION-002/GUIA-ENTREVISTA-002 → ITERACION-005
```

Línea de fundamento documental:

```text
FUENTE-002 (benchmarking/teoría) → PLAN-INVESTIGACION-002 / GUIA-ENTREVISTA-002 / OPORTUNIDAD-001 → CAMBIO-DISENO-004
```

Línea de brief y requisitos:

```text
FUENTE-003 (observación del PO) + FUENTE-004 (brief/requisitos/SDD) + FUENTE-005 (frameworks SDD/roadmap) → INSIGHT-004 → NECESIDAD-004 → OPORTUNIDAD-002 → CAMBIO-DISENO-004 → ITERACION-005
```

Línea de decisiones del PO sobre roadmap y vista previa:

```text
FUENTE-006 → INSIGHT-003 / INSIGHT-004 / NECESIDAD-004 / OPORTUNIDAD-002
→ CAMBIO-DISENO-005 → CAMBIO-DISENO-006 → PANTALLAS-001 / MAPA-NAVEGACION-001 / INSTRUCCION-PROTO-004
→ ITERACION-005
```

`DIRECCION-VISUAL` y `MOODBOARD` se conservan archivados en `08-bitacora/archivo-diseno-2026-10-25/` y no forman parte de la cadena activa.

## Reglas

1. Actualizar cuando se creen nuevos vínculos.
2. Mantener consistencia con `vinculos.json`.
3. No incluir artefactos `superseded`.
4. `ANALISIS-PROTO` es evidencia estructural; no sustituye evidencia de usabilidad.
5. No afirmar cobertura de rutas sin `ANALISIS-PROTO`/`MAPA-NAVEGACION` verificados.

## Registro

276 vínculos activos. Fuente canónica: `_traceability/vinculos.json`.

| Origen | Relación | Destino | Estado |
|--------|----------|---------|--------|
| OBJETIVO-001 | defines | PLAN-INVESTIGACION-001 | active |
| PLAN-INVESTIGACION-001 | requires | GUIA-ENTREVISTA-001 | active |
| GUIA-ENTREVISTA-001 | enables | ENTREVISTA-001 | active |
| ENTREVISTA-001 | references | PARTICIPANTE-001 | active |
| ENTREVISTA-001-transcripcion | references | ENTREVISTA-001 | active |
| EVIDENCIA-001 | collected_from | ENTREVISTA-001-transcripcion | active |
| EVIDENCIA-002 | collected_from | ENTREVISTA-001-transcripcion | active |
| EVIDENCIA-003 | collected_from | ENTREVISTA-001-transcripcion | active |
| EVIDENCIA-004 | collected_from | ENTREVISTA-001-transcripcion | active |
| EVIDENCIA-005 | collected_from | ENTREVISTA-001-transcripcion | active |
| EVIDENCIA-006 | collected_from | ENTREVISTA-001-transcripcion | active |
| EVIDENCIA-007 | collected_from | ENTREVISTA-001-transcripcion | active |
| EVIDENCIA-008 | collected_from | ENTREVISTA-001-transcripcion | active |
| EVIDENCIA-009 | collected_from | ENTREVISTA-001-transcripcion | active |
| EVIDENCIA-010 | collected_from | ENTREVISTA-001-transcripcion | active |
| HALLAZGO-001 | supports | EVIDENCIA-004 | active |
| HALLAZGO-002 | supports | EVIDENCIA-005 | active |
| HALLAZGO-002 | supports | EVIDENCIA-007 | active |
| HALLAZGO-003 | supports | EVIDENCIA-005 | active |
| HALLAZGO-004 | supports | EVIDENCIA-006 | active |
| HALLAZGO-005 | supports | EVIDENCIA-008 | active |
| INSIGHT-001 | interprets | HALLAZGO-001 | active |
| INSIGHT-001 | interprets | HALLAZGO-002 | active |
| INSIGHT-001 | interprets | HALLAZGO-003 | active |
| INSIGHT-001 | interprets | HALLAZGO-004 | active |
| INSIGHT-001 | interprets | HALLAZGO-005 | active |
| NECESIDAD-001 | derived_from | INSIGHT-001 | active |
| PERSONA-001 | derives | NECESIDAD-001 | active |
| PERSONA-001 | represents | PARTICIPANTE-001 | active |
| JOURNEY-001 | contains | PERSONA-001 | active |
| STORY-MAP-001 | defines | JOURNEY-001 | active |
| STORY-MAP-001 | contains | PERSONA-001 | active |
| MVP | prioritizes | STORY-MAP-001 | active |
| PLAN-PRUEBA-001 | references | PROTOTIPO-001 | active |
| PLAN-PRUEBA-001 | references | PERSONA-001 | active |
| PLAN-PRUEBA-001 | contains | PROTOCOLO-001 | active |
| PLAN-PRUEBA-001 | contains | TAREA-PRUEBA-001 | active |
| PLAN-PRUEBA-001 | contains | TAREA-PRUEBA-002 | active |
| PLAN-PRUEBA-001 | contains | TAREA-PRUEBA-003 | active |
| PLAN-PRUEBA-001 | contains | SESION-PRUEBA-001 | active |
| TAREA-PRUEBA-001 | references | HISTORIA-001 | active |
| TAREA-PRUEBA-002 | references | HISTORIA-002 | active |
| TAREA-PRUEBA-002 | references | HISTORIA-003 | active |
| TAREA-PRUEBA-002 | references | HISTORIA-004 | active |
| TAREA-PRUEBA-002 | references | HISTORIA-005 | active |
| TAREA-PRUEBA-002 | references | HISTORIA-006 | active |
| TAREA-PRUEBA-003 | references | HISTORIA-006 | active |
| TAREA-PRUEBA-003 | references | HISTORIA-009 | active |
| PROTOCOLO-001 | references | PLAN-PRUEBA-001 | active |
| SESION-PRUEBA-001 | references | PLAN-PRUEBA-001 | active |
| SESION-PRUEBA-001 | references | PROTOCOLO-001 | active |
| SESION-PRUEBA-001 | references | PROTOTIPO-001 | active |
| SESION-PRUEBA-001 | references | PARTICIPANTE-001 | active |
| NECESIDAD-002 | derived_from | NECESIDAD-001 | active |
| MAPA-NAVEGACION-001 | derived_from | JOURNEY-001 | active |
| MAPA-NAVEGACION-001 | derived_from | STORY-MAP-001 | active |
| TAREA-PRUEBA-004 | references | MAPA-NAVEGACION-001 | active |
| TAREA-PRUEBA-005 | references | MAPA-NAVEGACION-001 | active |
| TAREA-PRUEBA-006 | references | MAPA-NAVEGACION-001 | active |
| MAPA-NAVEGACION-001 | derived_from | NECESIDAD-002 | active |
| PANTALLAS-001 | derived_from | STORY-MAP-001 | active |
| PANTALLAS-001 | derived_from | MVP | active |
| PANTALLAS-001 | derived_from | PERSONA-001 | active |
| PANTALLAS-001 | derived_from | JOURNEY-001 | active |
| PANTALLAS-001 | derived_from | FUNDAMENTOS-001 | active |
| PANTALLAS-001 | references | MAPA-NAVEGACION-001 | active |
| PANTALLAS-001 | describes | PROTOTIPO-001 | active |
| PLAN-PRUEBA-001 | references | PANTALLAS-001 | active |
| PLAN-PRUEBA-001 | references | ANALISIS-PROTO-001 | active |
| PLAN-PRUEBA-001 | references | MAPA-NAVEGACION-001 | active |
| CAMBIO-DISENO-003 | references | PANTALLAS-001 | active |
| CAMBIO-DISENO-003 | references | FUNDAMENTOS-001 | active |
| INSTRUCCION-PROTO-002 | derived_from | CAMBIO-DISENO-003 | active |
| INSTRUCCION-PROTO-002 | derived_from | FUNDAMENTOS-001 | active |
| INSTRUCCION-PROTO-002 | derived_from | PANTALLAS-001 | active |
| PROTOTIPO-001 | references | INSTRUCCION-PROTO-002 | active |
| MAPA-NAVEGACION-001 | derived_from | PANTALLAS-001 | active |
| INSTRUCCION-PROTO-002 | references | MAPA-NAVEGACION-001 | active |
| PROTOTIPO-001 | references | MAPA-NAVEGACION-001 | active |
| ANALISIS-PROTO-001 | analyzes | PROTOTIPO-001 | active |
| ANALISIS-PROTO-001 | reconciles | MAPA-NAVEGACION-001 | active |
| ANALISIS-PROTO-001 | reconciles | PANTALLAS-001 | active |
| SESION-PRUEBA-001 | references | SESION-PRUEBA-001-transcripcion | active |
| SESION-PRUEBA-001 | contains | TAREA-PRUEBA-007 | active |
| SESION-PRUEBA-001 | contains | TAREA-PRUEBA-008 | active |
| SESION-PRUEBA-001 | contains | TAREA-PRUEBA-009 | active |
| SESION-PRUEBA-001 | contains | TAREA-PRUEBA-010 | active |
| SESION-PRUEBA-001 | contains | TAREA-PRUEBA-011 | active |
| SESION-PRUEBA-001 | contains | TAREA-PRUEBA-012 | active |
| EVIDENCIA-011 | collected_from | SESION-PRUEBA-001-transcripcion | active |
| EVIDENCIA-012 | collected_from | SESION-PRUEBA-001-transcripcion | active |
| EVIDENCIA-013 | collected_from | SESION-PRUEBA-001-transcripcion | active |
| EVIDENCIA-014 | collected_from | SESION-PRUEBA-001-transcripcion | active |
| EVIDENCIA-015 | collected_from | SESION-PRUEBA-001-transcripcion | active |
| EVIDENCIA-016 | collected_from | SESION-PRUEBA-001-transcripcion | active |
| HALLAZGO-006 | supports | EVIDENCIA-011 | active |
| HALLAZGO-006 | supports | EVIDENCIA-012 | active |
| HALLAZGO-007 | supports | EVIDENCIA-013 | active |
| HALLAZGO-007 | supports | EVIDENCIA-016 | active |
| HALLAZGO-008 | supports | EVIDENCIA-014 | active |
| HALLAZGO-009 | supports | EVIDENCIA-015 | active |
| RECOMENDACION-001 | derived_from | HALLAZGO-006 | active |
| RECOMENDACION-002 | derived_from | HALLAZGO-007 | active |
| RECOMENDACION-003 | derived_from | HALLAZGO-008 | active |
| RECOMENDACION-004 | derived_from | HALLAZGO-009 | active |
| RECOMENDACION-001 | affects | PANTALLAS-001 | active |
| RECOMENDACION-002 | affects | PANTALLAS-001 | active |
| RECOMENDACION-003 | affects | PANTALLAS-001 | active |
| RECOMENDACION-004 | affects | PANTALLAS-001 | active |
| FUENTE-001 | references | ITERACION-004 | active |
| OBJETIVO-001 | references | FUENTE-001 | active |
| SESION-PRUEBA-001 | reports | SESION-PRUEBA-001-analisis | active |
| ITERACION-005 | references | SESION-PRUEBA-001 | active |
| ITERACION-005 | references | FUENTE-001 | active |
| ITERACION-005 | references | PLAN-INVESTIGACION-002 | active |
| PLAN-INVESTIGACION-002 | requires | GUIA-ENTREVISTA-002 | active |
| GUIA-ENTREVISTA-002 | references | SESION-PRUEBA-001 | active |
| GUIA-ENTREVISTA-002 | references | HALLAZGO-006 | active |
| GUIA-ENTREVISTA-002 | references | HALLAZGO-007 | active |
| GUIA-ENTREVISTA-002 | references | HALLAZGO-008 | active |
| GUIA-ENTREVISTA-002 | references | HALLAZGO-009 | active |
| INSIGHT-002 | interprets | HALLAZGO-006 | active |
| INSIGHT-002 | interprets | HALLAZGO-007 | active |
| INSIGHT-002 | interprets | HALLAZGO-008 | active |
| INSIGHT-002 | interprets | HALLAZGO-009 | active |
| NECESIDAD-003 | derived_from | INSIGHT-002 | active |
| OPORTUNIDAD-001 | derived_from | NECESIDAD-003 | active |
| OPORTUNIDAD-001 | references | JOURNEY-001 | active |
| CAMBIO-DISENO-004 | derived_from | OPORTUNIDAD-001 | active |
| CAMBIO-DISENO-004 | derived_from | RECOMENDACION-001 | active |
| CAMBIO-DISENO-004 | derived_from | RECOMENDACION-002 | active |
| CAMBIO-DISENO-004 | derived_from | RECOMENDACION-003 | active |
| CAMBIO-DISENO-004 | derived_from | RECOMENDACION-004 | active |
| ITERACION-005 | references | CAMBIO-DISENO-004 | active |
| ITERACION-005 | references | INSIGHT-002 | active |
| ITERACION-005 | references | NECESIDAD-003 | active |
| ITERACION-005 | references | OPORTUNIDAD-001 | active |
| INSIGHT-003 | references | FUENTE-001 | active |
| INSIGHT-003 | references | MVP | active |
| INSIGHT-003 | references | STORY-MAP-001 | active |
| ITERACION-005 | references | INSIGHT-003 | active |
| PLAN-INVESTIGACION-002 | references | INSIGHT-003 | active |
| GUIA-ENTREVISTA-002 | references | INSIGHT-003 | active |
| PLAN-INVESTIGACION-002 | references | MVP | active |
| PLAN-INVESTIGACION-002 | references | STORY-MAP-001 | active |
| GUIA-ENTREVISTA-002 | references | MVP | active |
| GUIA-ENTREVISTA-002 | references | STORY-MAP-001 | active |
| CAMBIO-DISENO-004 | references | INSIGHT-003 | active |
| PLAN-INVESTIGACION-002 | references | FUENTE-002 | active |
| GUIA-ENTREVISTA-002 | references | FUENTE-002 | active |
| OPORTUNIDAD-001 | references | FUENTE-002 | active |
| CAMBIO-DISENO-004 | references | FUENTE-002 | active |
| ITERACION-005 | references | FUENTE-002 | active |
| FUENTE-003 | influences | PLAN-INVESTIGACION-002 | active |
| FUENTE-003 | influences | GUIA-ENTREVISTA-002 | active |
| FUENTE-003 | supports | INSIGHT-004 | active |
| FUENTE-003 | supports | NECESIDAD-004 | active |
| FUENTE-003 | supports | OPORTUNIDAD-002 | active |
| FUENTE-003 | influences | CAMBIO-DISENO-004 | active |
| FUENTE-004 | influences | PLAN-INVESTIGACION-002 | active |
| FUENTE-004 | influences | GUIA-ENTREVISTA-002 | active |
| FUENTE-004 | supports | INSIGHT-004 | active |
| FUENTE-004 | supports | NECESIDAD-004 | active |
| FUENTE-004 | supports | OPORTUNIDAD-002 | active |
| FUENTE-004 | influences | CAMBIO-DISENO-004 | active |
| FUENTE-004 | references | FUENTE-003 | active |
| FUENTE-005 | influences | PLAN-INVESTIGACION-002 | active |
| FUENTE-005 | supports | INSIGHT-004 | active |
| FUENTE-005 | supports | NECESIDAD-004 | active |
| FUENTE-005 | supports | OPORTUNIDAD-002 | active |
| FUENTE-005 | influences | ITERACION-005 | active |
| FUENTE-005 | references | FUENTE-004 | active |
| PLAN-INVESTIGACION-002 | references | FUENTE-005 | active |
| INSIGHT-004 | interprets | FUENTE-005 | active |
| NECESIDAD-004 | references | FUENTE-005 | active |
| OPORTUNIDAD-002 | references | FUENTE-005 | active |
| ITERACION-005 | references | FUENTE-005 | active |
| INSIGHT-004 | interprets | FUENTE-003 | active |
| INSIGHT-004 | interprets | FUENTE-004 | active |
| NECESIDAD-004 | derived_from | INSIGHT-004 | active |
| OPORTUNIDAD-002 | derived_from | NECESIDAD-004 | active |
| OPORTUNIDAD-002 | influences | CAMBIO-DISENO-004 | active |
| CAMBIO-DISENO-004 | references | FUENTE-003 | active |
| CAMBIO-DISENO-004 | references | FUENTE-004 | active |
| CAMBIO-DISENO-004 | references | INSIGHT-004 | active |
| CAMBIO-DISENO-004 | references | NECESIDAD-004 | active |
| CAMBIO-DISENO-004 | references | OPORTUNIDAD-002 | active |
| PLAN-INVESTIGACION-002 | references | FUENTE-003 | active |
| PLAN-INVESTIGACION-002 | references | FUENTE-004 | active |
| GUIA-ENTREVISTA-002 | references | FUENTE-003 | active |
| GUIA-ENTREVISTA-002 | references | FUENTE-004 | active |
| ITERACION-005 | references | FUENTE-003 | active |
| ITERACION-005 | references | FUENTE-004 | active |
| ITERACION-005 | references | INSIGHT-004 | active |
| ITERACION-005 | references | NECESIDAD-004 | active |
| ITERACION-005 | references | OPORTUNIDAD-002 | active |
| ENTREVISTA-002 | references | PARTICIPANTE-001 | active |
| ENTREVISTA-002-transcripcion | references | ENTREVISTA-002 | active |
| ENTREVISTA-002-analisis | analyzes | ENTREVISTA-002 | active |
| ENTREVISTA-002 | references | PLAN-INVESTIGACION-002 | active |
| ENTREVISTA-002 | references | ITERACION-005 | active |
| EVIDENCIA-017 | collected_from | ENTREVISTA-002-transcripcion | active |
| EVIDENCIA-018 | collected_from | ENTREVISTA-002-transcripcion | active |
| EVIDENCIA-019 | collected_from | ENTREVISTA-002-transcripcion | active |
| EVIDENCIA-020 | collected_from | ENTREVISTA-002-transcripcion | active |
| EVIDENCIA-021 | collected_from | ENTREVISTA-002-transcripcion | active |
| EVIDENCIA-022 | collected_from | ENTREVISTA-002-transcripcion | active |
| EVIDENCIA-023 | collected_from | ENTREVISTA-002-transcripcion | active |
| EVIDENCIA-024 | collected_from | ENTREVISTA-002-transcripcion | active |
| EVIDENCIA-025 | collected_from | ENTREVISTA-002-transcripcion | active |
| EVIDENCIA-026 | collected_from | ENTREVISTA-002-transcripcion | active |
| EVIDENCIA-027 | collected_from | ENTREVISTA-002-transcripcion | active |
| EVIDENCIA-028 | collected_from | ENTREVISTA-002-transcripcion | active |
| EVIDENCIA-029 | collected_from | ENTREVISTA-002-transcripcion | active |
| HALLAZGO-010 | supports | EVIDENCIA-017 | active |
| HALLAZGO-010 | supports | EVIDENCIA-018 | active |
| HALLAZGO-010 | supports | EVIDENCIA-019 | active |
| HALLAZGO-011 | supports | EVIDENCIA-020 | active |
| HALLAZGO-011 | supports | EVIDENCIA-021 | active |
| HALLAZGO-012 | supports | EVIDENCIA-021 | active |
| HALLAZGO-012 | supports | EVIDENCIA-022 | active |
| HALLAZGO-012 | supports | EVIDENCIA-023 | active |
| HALLAZGO-013 | supports | EVIDENCIA-023 | active |
| HALLAZGO-013 | supports | EVIDENCIA-024 | active |
| HALLAZGO-013 | supports | EVIDENCIA-025 | active |
| HALLAZGO-014 | supports | EVIDENCIA-027 | active |
| HALLAZGO-014 | supports | EVIDENCIA-028 | active |
| HALLAZGO-015 | supports | EVIDENCIA-025 | active |
| HALLAZGO-015 | supports | EVIDENCIA-028 | active |
| HALLAZGO-015 | supports | EVIDENCIA-029 | active |
| HALLAZGO-016 | supports | EVIDENCIA-024 | active |
| HALLAZGO-016 | supports | EVIDENCIA-025 | active |
| HALLAZGO-016 | supports | EVIDENCIA-026 | active |
| FUENTE-006 | references | FUENTE-005 | active |
| FUENTE-006 | supports | ITERACION-005 | active |
| FUENTE-006 | supports | INSIGHT-003 | active |
| FUENTE-006 | supports | INSIGHT-004 | active |
| FUENTE-006 | supports | NECESIDAD-004 | active |
| FUENTE-006 | supports | OPORTUNIDAD-002 | active |
| FUENTE-006 | justifies | CAMBIO-DISENO-005 | active |
| FUENTE-006 | influences | PANTALLAS-001 | active |
| FUENTE-006 | influences | MAPA-NAVEGACION-001 | active |
| FUENTE-006 | references | MVP | active |
| FUENTE-006 | references | STORY-MAP-001 | active |
| CAMBIO-DISENO-005 | derived_from | FUENTE-006 | active |
| CAMBIO-DISENO-005 | derives | INSIGHT-004 | active |
| CAMBIO-DISENO-005 | derives | NECESIDAD-004 | active |
| CAMBIO-DISENO-005 | derives | OPORTUNIDAD-002 | active |
| CAMBIO-DISENO-005 | affects | PANTALLAS-001 | active |
| CAMBIO-DISENO-005 | affects | MAPA-NAVEGACION-001 | active |
| CAMBIO-DISENO-005 | requires | INSTRUCCION-PROTO-003 | active |
| CAMBIO-DISENO-005 | references | PROTOTIPO-001 | active |
| CAMBIO-DISENO-005 | affects | ITERACION-005 | active |
| CAMBIO-DISENO-005 | references | CAMBIO-DISENO-004 | active |
| CAMBIO-DISENO-005 | references | ANALISIS-PROTO-001 | active |
| INSTRUCCION-PROTO-003 | implements | CAMBIO-DISENO-005 | active |
| INSTRUCCION-PROTO-003 | describes | PANTALLAS-001 | active |
| INSTRUCCION-PROTO-003 | references | MAPA-NAVEGACION-001 | active |
| INSTRUCCION-PROTO-003 | references | PROTOTIPO-001 | active |
| INSTRUCCION-PROTO-003 | references | FUNDAMENTOS-001 | active |
| INSTRUCCION-PROTO-003 | references | ANALISIS-PROTO-001 | active |
| INSTRUCCION-PROTO-003 | references | CAMBIO-DISENO-004 | active |
| PANTALLAS-001 | references | CAMBIO-DISENO-005 | active |
| PANTALLAS-001 | references | CAMBIO-DISENO-004 | active |
| MAPA-NAVEGACION-001 | references | CAMBIO-DISENO-005 | active |
| MAPA-NAVEGACION-001 | references | CAMBIO-DISENO-004 | active |
| ITERACION-005 | references | FUENTE-006 | active |
| ITERACION-005 | references | CAMBIO-DISENO-005 | active |
| ITERACION-005 | references | INSTRUCCION-PROTO-003 | active |
| INSIGHT-004 | supports | FUENTE-006 | active |
| NECESIDAD-004 | supports | FUENTE-006 | active |
| OPORTUNIDAD-002 | supports | FUENTE-006 | active |
| INSIGHT-003 | supports | FUENTE-006 | active |
| PLAN-INVESTIGACION-002 | references | FUENTE-006 | active |
| GUIA-ENTREVISTA-002 | references | FUENTE-006 | active |
| GUIA-ENTREVISTA-002 | references | CAMBIO-DISENO-005 | active |
| CAMBIO-DISENO-006 | affects | PANTALLAS-001 | active |
| CAMBIO-DISENO-006 | affects | MAPA-NAVEGACION-001 | active |
| CAMBIO-DISENO-006 | affects | PERSONA-001 | active |
| CAMBIO-DISENO-006 | affects | JOURNEY-001 | active |
| CAMBIO-DISENO-006 | affects | STORY-MAP-001 | active |
| CAMBIO-DISENO-006 | affects | MVP | active |
| CAMBIO-DISENO-006 | supersedes | CAMBIO-DISENO-004 | active |
| CAMBIO-DISENO-006 | supersedes | CAMBIO-DISENO-005 | active |
| INSTRUCCION-PROTO-004 | implements | CAMBIO-DISENO-006 | active |
| INSTRUCCION-PROTO-004 | supersedes | INSTRUCCION-PROTO-003 | active |
| PANTALLAS-001 | references | CAMBIO-DISENO-006 | active |
| MAPA-NAVEGACION-001 | references | CAMBIO-DISENO-006 | active |
| PERSONA-001 | references | CAMBIO-DISENO-006 | active |
| JOURNEY-001 | references | CAMBIO-DISENO-006 | active |
| STORY-MAP-001 | references | CAMBIO-DISENO-006 | active |
| MVP | references | CAMBIO-DISENO-006 | active |
| CAMBIO-DISENO-004 | references | CAMBIO-DISENO-006 | active |
| CAMBIO-DISENO-005 | references | CAMBIO-DISENO-006 | active |
