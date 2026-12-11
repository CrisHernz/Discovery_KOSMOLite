---
title: "04-diseno"
framework_stage: design
human_centered_activity: design_solution
---

# Etapa 04 — Diseño

## Propósito

Generar soluciones de diseño basadas en los requisitos de usuario definidos en la etapa anterior, producir una previsualización inicial en Figma Make o Magic Patterns y analizar estructuralmente el prototipo descargado para reconciliar la navegación real con el diseño documentado.

## Entradas

- Personas aprobadas
- Journey Maps aprobados
- Story Map con MVP definido
- Oportunidades de diseño
- Brief del proyecto
- Prototipo descargado o exportado (para el análisis estructural)

## Salidas

- Fundamentos visuales consolidados (`FUNDAMENTOS-NNN`)
- Descripción y propuesta de pantallas (`PANTALLAS-NNN`)
- Mapa navegacional propuesto y verificado (`MAPA-NAVEGACION-NNN`)
- Instrucciones de prototipado (`INSTRUCCION-PROTO-NNN`)
- Snapshot de fuente (`SNAPSHOT-PROTO-NNN`) con inventario de candidatos
- Contexto estructural del prototipo descargado (`ANALISIS-PROTO-NNN`)
- Refinamientos incrementales (`INSTRUCCION-PROTO-NNN` en `refinamientos/`)
- Cambios de diseño (`CAMBIO-DISENO-NNN`)

## Artefactos

### Implementados

| Artefacto | ID | Estado |
|-----------|-----|--------|
| Fundamentos visuales consolidados | `FUNDAMENTOS-001` | draft |
| Descripción y propuesta de pantallas | `PANTALLAS-001` | draft (v0.4.0) |
| Mapa navegacional | `MAPA-NAVEGACION-001` | draft (propuesto, v1.3.0) |
| Instrucción de prototipado | `INSTRUCCION-PROTO-002` | draft (v1.0.0, legado Magic Patterns) |
| Instrucción de actualización histórica | `INSTRUCCION-PROTO-003` | draft (v0.4.0, Figma Make) |
| Instrucción de actualización vigente | `INSTRUCCION-PROTO-004` | draft (v0.1.0, Figma Make) |
| Migración de herramienta | `CAMBIO-DISENO-003` | propuesto |
| Claridad y profundidad de contexto, acciones, estados y requisitos | `CAMBIO-DISENO-004` | proposed (v0.6.0, no enviado) |
| Roadmap, módulos y vista previa | `CAMBIO-DISENO-005` | proposed (v0.4.0, no enviado) |
| Consolidación del flujo | `CAMBIO-DISENO-006` | proposed (v0.1.0, no enviado) |
| Snapshot de fuente | `SNAPSHOT-PROTO-20261026-024855` | completado |
| Contexto estructural del prototipo | `ANALISIS-PROTO-001` | completed, pendiente de aprobación |

### Eliminados

- PAL/TYP/A11Y/DT: consolidados en `FUNDAMENTOS-001`.
- FCTX/FHIST, CINV, catálogos Atomic, SCM y PAGE: retirados.
- Cambios, instrucciones, sesiones e iteraciones históricas: retirados en la limpieza del 2026-10-20.
- DIRECCION-VISUAL-001 y MOODBOARD-001: retirados de la etapa activa y archivados en `08-bitacora/archivo-diseno-2026-10-25/`.

### Pendientes (no implementados)

| Artefacto | Estado |
|-----------|--------|
| Wireframes | pendiente |
| Prototipo descargado y análisis estructural | `ANALISIS-PROTO-001` completed, pendiente de aprobación |
| Design system completo | pendiente |

## Skills relacionadas

- `visual-direction` — Crear direcciones visuales
- `moodboard-designer` — Crear moodboards justificados
- `design-foundations` — Crear fundamentos visuales consolidados
- `screen-design` — Investigar, proponer y describir pantallas y layout
- `navigation-map` — Crear y verificar el mapa navegacional
- `figma-context` — Crear instrucciones autocontenidas para Figma Make/Magic Patterns y gestionar cambios
- `prototype-refinement` — Convertir texto libre en un prompt de refinamiento
- `prototype-intake` — Descargar/importar el prototipo y producir el snapshot y el inventario de candidatos (`SNAPSHOT-PROTO`)
- `prototype-analysis` — Analizar estructuralmente el prototipo descargado y producir `ANALISIS-PROTO`

## Flujo de trabajo

```text
Entradas aprobadas
→ Fundamentos visuales (FUNDAMENTOS)
→ Aprobación
→ Descripción y propuesta de pantallas (PANTALLAS)
→ Aprobación
→ Mapa navegacional propuesto (MAPA-NAVEGACION)
→ Aprobación
→ Instrucción de prototipado create (INSTRUCCION-PROTO)
→ Aprobación
→ Copia manual y generación en Figma Make/Magic Patterns
→ Descarga o exportación del prototipo
→ Recepción y snapshot (SNAPSHOT-PROTO) + inventario de candidatos
→ Registro del prototipo (PROTOTIPO)
→ Análisis estructural (ANALISIS-PROTO)
→ Aprobación
→ Reconciliación con MAPA-NAVEGACION y PANTALLAS o creación de MAPA-NAVEGACION desde ANALISIS-PROTO
→ [si hay diferencias] CAMBIO-DISENO + INSTRUCCION-PROTO update
→ Evaluación
```

Flujo prototipo-primero:

```text
Prototipo exportado
→ Recepción y snapshot (SNAPSHOT-PROTO)
→ Inventario de candidatos
→ Análisis estructural (ANALISIS-PROTO)
→ Aprobación
→ Creación de MAPA-NAVEGACION desde ANALISIS-PROTO
→ PANTALLAS y cobertura de diseño quedan pending / not_assessed
→ Evaluación
```

Flujo de actualización:

```text
Solicitud libre o evidencia
→ Refinamiento de prototipo (prototype-refinement)
→ Cambio de diseño (CAMBIO-DISENO)
→ Aprobación
→ Ajuste de FUNDAMENTOS/PANTALLAS si corresponde
→ Instrucción de prototipado update (INSTRUCCION-PROTO)
→ Aprobación
→ Copia manual y generación en Figma Make/Magic Patterns
→ Recepción del nuevo snapshot (SNAPSHOT-PROTO nuevo)
→ Análisis estructural (ANALISIS-PROTO nuevo)
→ Reconciliación con MAPA-NAVEGACION y PANTALLAS o actualización de MAPA-NAVEGACION desde ANALISIS-PROTO
```

## Condiciones para avanzar

1. Dirección visual aprobada antes de moodboard (si se usa).
2. Moodboard aprobado antes de fundamentos visuales.
3. Fundamentos visuales aprobados antes de pantallas.
4. Pantallas aprobadas antes de mapa navegacional propuesto.
5. Mapa navegacional propuesto antes de instrucciones de prototipado.
6. Instrucción aprobada antes de copiar y pegar.
7. El prototipo descargado se recibe, se registra en un snapshot `SNAPSHOT-PROTO` y se analiza antes de planificar la evaluación.
8. `ANALISIS-PROTO` aprobado antes de reconciliar `MAPA-NAVEGACION` y `PANTALLAS` o de crear `MAPA-NAVEGACION` en modo prototipo-primero.
9. Si `ANALISIS-PROTO` revela diferencias, la decisión se registra antes de actualizar artefactos.
10. `update` requiere un CAMBIO-DISENO aprobado.
11. Ningún cambio posterior a evaluación se aplica sin registrar `ITER`.

## Actividad de ISO 9241-210:2019

**Proponer soluciones de diseño** — idear, prototipar y evaluar soluciones.

## Trazabilidad

La etapa de diseño se vincula con análisis mediante:
- Personas → Dirección visual
- Journey Maps → Dirección visual
- Story Map / MVP / Stories → Pantallas
- Moodboard → Fundamentos visuales

La etapa de diseño se vincula con navegación y prototipo mediante:
- Pantallas → Mapa navegacional propuesto (`MAPA-NAVEGACION`)
- Fundamentos + Pantallas + MAPA-NAVEGACION → Instrucción (`INSTRUCCION-PROTO`)
- Instrucción → Prototipo registrado (`PROTOTIPO`)
- Prototipo descargado → Snapshot de fuente (`SNAPSHOT-PROTO`)
- `SNAPSHOT-PROTO` → Análisis estructural (`ANALISIS-PROTO`)
- `ANALISIS-PROTO` → Mapa navegacional verificado o creado (`MAPA-NAVEGACION`) y reconciliación con `PANTALLAS`

La etapa de diseño se vincula con Figma Make/Magic Patterns mediante:
- Fundamentos visuales → Instrucción
- Pantallas → Instrucción
- Mapa navegacional → Instrucción
- Cambios de diseño → Instrucción

## Protección de aprobados

Todos los artefactos de diseño requieren aprobación humana. Los artefactos aprobados no se sobrescriben; se crean nuevas versiones.
