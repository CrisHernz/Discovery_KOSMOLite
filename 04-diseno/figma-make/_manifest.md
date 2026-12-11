---
title: "04-diseno/figma-make"
version: "0.1.0"
framework_stage: design
human_centered_activity: design_solution
---

# Instrucciones de prototipado

## Propósito

Generar instrucciones autocontenidas, aprobadas y trazables para la previsualización inicial del producto en Figma Make/Magic Patterns. Cada instrucción está lista para copiar y pegar sin depender del repositorio.

## Flujo create

```text
Fundamentos visuales (FUNDAMENTOS), pantallas (PANTALLAS) y MAPA-NAVEGACION propuesto aprobados
→ instrucción create (INSTRUCCION-PROTO)
→ aprobación
→ copia manual en Figma Make/Magic Patterns
→ descarga del prototipo
→ /descargar-prototipo (SNAPSHOT-PROTO)
→ análisis estructural (ANALISIS-PROTO)
→ reconciliación o creación de MAPA-NAVEGACION
```

## Flujo update

```text
Evidencia o solicitud
→ cambio individual (CAMBIO-DISENO)
→ aprobación
→ fundamentos o pantallas afectadas actualizadas (si corresponde)
→ instrucción update (INSTRUCCION-PROTO)
→ aprobación
→ copia manual en Figma Make/Magic Patterns
→ descarga del nuevo snapshot
→ /descargar-prototipo (SNAPSHOT-PROTO nuevo)
→ análisis estructural (ANALISIS-PROTO nuevo)
→ reconciliación o creación de MAPA-NAVEGACION
```

## Artefactos

| Artefacto | ID | Template | Propósito |
|-----------|-----|----------|-----------|
| Instrucción | `INSTRUCCION-PROTO-{NNN}` | `instrucciones/instruccion-figma-make.md` | Orden autocontenida para copiar y pegar |
| Refinamiento | `INSTRUCCION-PROTO-{NNN}` | `refinamientos/refinamiento-prototipo.md` | Prompt incremental para continuar el prototipo |
| Cambio de diseño | `CAMBIO-DISENO-{NNN}` | `cambios/cambio-diseno.md` | Solicitud o decisión de cambio individual |

`FCTX` y `FHIST` ya no se utilizan. La instrucción consume `FUNDAMENTOS` y `PANTALLAS` aprobados.

## Instancias actuales

| Artefacto | ID | Estado | Archivo |
|-----------|-----|--------|---------|
| Instrucción de prototipado | `INSTRUCCION-PROTO-002` | draft (v1.0.0, legado Magic Patterns) | `refinamientos/INSTRUCCION-PROTO-002-migracion-magic-patterns.md` |
| Instrucción de actualización histórica | `INSTRUCCION-PROTO-003` | draft (v0.4.0, Figma Make) | `refinamientos/INSTRUCCION-PROTO-003-roadmap-modulos-vista-previa.md` |
| Instrucción de actualización vigente | `INSTRUCCION-PROTO-004` | draft (v0.1.0, Figma Make) | `refinamientos/INSTRUCCION-PROTO-004-flujo-consolidado.md` |
| Cambio de diseño | `CAMBIO-DISENO-003` | propuesto | `cambios/CAMBIO-DISENO-003-migracion-magic-patterns.md` |
| Cambio de diseño | `CAMBIO-DISENO-004` | propuesto (v0.6.0) | `cambios/CAMBIO-DISENO-004-claridad-contexto-acciones-estados.md` |
| Cambio de diseño | `CAMBIO-DISENO-005` | propuesto (v0.4.0) | `cambios/CAMBIO-DISENO-005-roadmap-modulos-vista-previa.md` |
| Cambio de diseño | `CAMBIO-DISENO-006` | propuesto (v0.1.0) | `cambios/CAMBIO-DISENO-006-consolidacion-flujo-2026-11-11.md` |

## Precondiciones

Para crear una instrucción `INSTRUCCION-PROTO` se requieren aprobados:

- Brief (OBJETIVO-NNN)
- Persona (PERSONA-NNN)
- Journey Map (JOURNEY-NNN)
- Story Map y MVP (STORY-MAP-NNN, MVP)
- Fundamentos visuales (FUNDAMENTOS-NNN)
- Descripción y propuesta de pantallas (PANTALLAS-NNN)
- Dirección visual y moodboard (si aplican)

## Protección de aprobados

- Cada instrucción es inmutable una vez aprobada.
- `update` requiere un `CAMBIO-DISENO` aprobado.
- Cada cambio conserva su historial individual en la bitácora y en `ITER`.

## Integración con la herramienta de prototipado

- La integración es **manual**: una persona copia la instrucción y la pega en Figma Make o Magic Patterns.
- El framework **no puede** enviar instrucciones automáticamente.
- El framework **no puede** confirmar que la herramienta aplicó los cambios.
- La confirmación de aplicación requiere evidencia humana.
- El bloque copiable va antes de la marca “NO COPIAR” y no incluye IDs internos.

## Skills relacionadas

- `figma-context` — Crear instrucciones autocontenidas y gestionar cambios
- `prototype-refinement` — Convertir texto libre en un prompt de refinamiento para Figma Make/Magic Patterns
- `prototype-analysis` — Analizar el prototipo descargado y producir `ANALISIS-PROTO`

## Actividad de ISO 9241-210:2019

**Proponer soluciones de diseño** — generar instrucciones para prototipado con Figma Make/Magic Patterns.
