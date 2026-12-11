---
title: Convenciones de identificadores
version: "0.2.0"
created_at: ""
created_by: ""
---

# Convenciones de identificadores

## Principio

Los identificadores deben leerse sin consultar una tabla. Cada prefijo nombra el artefacto en español y el sufijo numérico conserva el orden de creación. Los identificadores legados siguen siendo válidos hasta que se ejecute la migración.

## Prefijos canónicos

### Etapa 01 — Planificación

| Prefijo | Elemento | Ejemplo |
|---------|----------|---------|
| `PROYECTO` | Proyecto | `PROYECTO-001` |
| `OBJETIVO` | Objetivo / Brief inicial | `OBJETIVO-001` |
| `PLAN-INVESTIGACION` | Plan de investigación | `PLAN-INVESTIGACION-001` |
| `PREGUNTA` | Pregunta de investigación | `PREGUNTA-001` |

### Etapa 02 — Investigación

| Prefijo | Elemento | Ejemplo |
|---------|----------|---------|
| `PARTICIPANTE` | Participante | `PARTICIPANTE-001` |
| `FUENTE` | Fuente de investigación | `FUENTE-001` |
| `GUIA-ENTREVISTA` | Guía de entrevista | `GUIA-ENTREVISTA-001` |
| `ENTREVISTA` | Entrevista ejecutada | `ENTREVISTA-001` |
| `EVIDENCIA` | Evidencia | `EVIDENCIA-001` |
| `HALLAZGO` | Hallazgo | `HALLAZGO-001` |

### Etapa 03 — Análisis

| Prefijo | Elemento | Ejemplo |
|---------|----------|---------|
| `INSIGHT` | Insight | `INSIGHT-001` |
| `NECESIDAD` | Necesidad | `NECESIDAD-001` |
| `PERSONA` | Perfil Persona | `PERSONA-001` |
| `JOURNEY` | Journey Map | `JOURNEY-001` |
| `FASE-JOURNEY` | Fase del Journey | `FASE-JOURNEY-001` |
| `OPORTUNIDAD` | Oportunidad | `OPORTUNIDAD-001` |
| `STORY-MAP` | Story Map | `STORY-MAP-001` |
| `ACTIVIDAD` | Actividad / Backbone | `ACTIVIDAD-001` |
| `PASO` | Paso del usuario | `PASO-001` |
| `HISTORIA` | Historia o card | `HISTORIA-001` |
| `MVP` | Corte MVP | `MVP` |
| `RELEASE` | Release posterior | `RELEASE-001` |

### Etapa 04 — Diseño

| Prefijo | Elemento | Ejemplo |
|---------|----------|---------|
| `DIRECCION-VISUAL` | Dirección visual | `DIRECCION-VISUAL-001` |
| `MOODBOARD` | Moodboard | `MOODBOARD-001` |
| `FUNDAMENTOS` | Fundamentos visuales consolidados | `FUNDAMENTOS-001` |
| `PANTALLAS` | Descripción y propuesta de pantallas | `PANTALLAS-001` |
| `MAPA-NAVEGACION` | Mapa navegacional | `MAPA-NAVEGACION-001` |
| `DECISION-DISENO` | Decisión de diseño | `DECISION-DISENO-001` |
| `INSTRUCCION-PROTO` | Prompt maestro / instrucción de diseño | `INSTRUCCION-PROTO-001` |
| `DICTADO-DISENO` | Recorrido y dictado del diseño en Figma Design | `DICTADO-DISENO-001` |
| `CAMBIO-DISENO` | Cambio de diseño | `CAMBIO-DISENO-001` |
| `SNAPSHOT-PROTO` | Snapshot de fuente del prototipo (legado Figma Make) | `SNAPSHOT-PROTO-20261030-120000` |
| `PROTOTIPO` | Prototipo de diseño registrado | `PROTOTIPO-001` |
| `ANALISIS-PROTO` | Análisis estructural del prototipo (legado Figma Make) | `ANALISIS-PROTO-001` |
| `PANTALLA-PROTO` | Pantalla local detectada en el análisis (legado Figma Make) | `PANTALLA-PROTO-001` |

### Etapa 05 — Evaluación

| Prefijo | Elemento | Ejemplo |
|---------|----------|---------|
| `PLAN-PRUEBA` | Plan de prueba de usabilidad | `PLAN-PRUEBA-001` |
| `TAREA-PRUEBA` | Tarea de usabilidad | `TAREA-PRUEBA-001` |
| `PROTOCOLO` | Protocolo de moderación | `PROTOCOLO-001` |
| `SESION-PRUEBA` | Sesión de prueba de usabilidad | `SESION-PRUEBA-001` |
| `EVAL-HEURISTICA` | Evaluación heurística | `EVAL-HEURISTICA-001` |
| `RECOMENDACION` | Recomendación UX | `RECOMENDACION-001` |

### Etapa 06 — Iteración

| Prefijo | Elemento | Ejemplo |
|---------|----------|---------|
| `ITERACION` | Iteración | `ITERACION-001` |

## Equivalencias con identificadores legados

Los artefactos creados antes de esta convención conservan su ID legado hasta que se ejecute la migración. Para artefactos nuevos se usa el prefijo canónico.

| Legado | Canónico | Artefacto |
|--------|----------|-----------|
| `PRJ` | `PROYECTO` | Proyecto |
| `OBJ` | `OBJETIVO` | Brief / objetivo |
| `RPL` | `PLAN-INVESTIGACION` | Plan de investigación |
| `RQ` | `PREGUNTA` | Pregunta de investigación |
| `PAR` | `PARTICIPANTE` | Participante |
| `SRC` | `FUENTE` | Fuente de investigación |
| `IG` | `GUIA-ENTREVISTA` | Guía de entrevista |
| `ENT` | `ENTREVISTA` | Entrevista |
| `EVD` | `EVIDENCIA` | Evidencia |
| `H` | `HALLAZGO` | Hallazgo |
| `INS` | `INSIGHT` | Insight |
| `N` | `NECESIDAD` | Necesidad |
| `PER` | `PERSONA` | Persona |
| `JNY` | `JOURNEY` | Journey Map |
| `JPH` | `FASE-JOURNEY` | Fase del Journey |
| `OPP` | `OPORTUNIDAD` | Oportunidad |
| `SM` | `STORY-MAP` | Story Map |
| `ACTV` | `ACTIVIDAD` | Actividad |
| `STEP` | `PASO` | Paso |
| `US` | `HISTORIA` | Historia |
| `REL-MVP` | `MVP` | Corte MVP |
| `REL-N` | `RELEASE-N` | Release posterior |
| `ITER` | `ITERACION` | Iteración |
| `VDIR` | `DIRECCION-VISUAL` | Dirección visual |
| `MOOD` | `MOODBOARD` | Moodboard |
| `FUND` | `FUNDAMENTOS` | Fundamentos visuales |
| `PANT` | `PANTALLAS` | Pantallas |
| `NAV` | `MAPA-NAVEGACION` | Mapa navegacional |
| `DDEC` | `DECISION-DISENO` | Decisión de diseño |
| `FINS` | `INSTRUCCION-PROTO` | Instrucción de prototipado |
| `DCHG` | `CAMBIO-DISENO` | Cambio de diseño |
| `PSRC` | `SNAPSHOT-PROTO` | Snapshot de fuente |
| `PROT` | `PROTOTIPO` | Prototipo registrado |
| `PCTX` | `ANALISIS-PROTO` | Análisis estructural |
| `SCR` | `PANTALLA-PROTO` | Pantalla local del análisis |
| `UPLAN` | `PLAN-PRUEBA` | Plan de prueba |
| `UTASK` | `TAREA-PRUEBA` | Tarea de prueba |
| `MOD` | `PROTOCOLO` | Protocolo de moderación |
| `USES` | `SESION-PRUEBA` | Sesión de prueba |
| `HEUR` | `EVAL-HEURISTICA` | Evaluación heurística |
| `RUX` | `RECOMENDACION` | Recomendación UX |

## Formato

```text
{PREFIJO}-{NNN}
```

- `PREFIJO`: mayúsculas, sin espacios, con guiones cuando el nombre es compuesto.
- `NNN`: tres dígitos, ceros a la izquierda (`001`, `002`, ..., `999`).
- `MVP` es un identificador semántico sin número.
- `SNAPSHOT-PROTO` admite marca temporal: `SNAPSHOT-PROTO-20261030-120000`.

## Reglas de unicidad

1. Cada ID es único dentro del proyecto.
2. No pueden existir dos artefactos activos con el mismo ID.
3. Un ID eliminado no puede reutilizarse.
4. Si un artefacto se `supersede`, el nuevo recibe un nuevo ID.
5. La versión de un artefacto no se codifica en el ID; se almacena en el campo `version`.

## Compatibilidad y migración

1. Un artefacto existente con ID legado sigue siendo válido y no se renombra automáticamente.
2. Los agentes deben usar el ID que exista en disco y registrar la equivalencia con el ID canónico.
3. Los artefactos nuevos usan siempre el prefijo canónico.
4. La migración de IDs se ejecuta con `.opencode/scripts/migrate-identifiers.mjs` en modo simulación y requiere autorización humana para escribir.
5. Durante la migración se actualizan frontmatter, nombres de archivo, referencias, `vinculos.json`, `checkpoint.json` y matrices de trazabilidad.

## Notas por tipo

- `ANALISIS-PROTO` describe la estructura; no es una evaluación de usabilidad. Un nuevo snapshot genera un nuevo `ANALISIS-PROTO`; no se reutiliza el ID.
- `PANTALLA-PROTO-NNN` es un identificador local del análisis `ANALISIS-PROTO-NNN`. No sustituye `PANTALLAS-NNN` ni el nodo de `MAPA-NAVEGACION-NNN`. Toda `PANTALLA-PROTO` debe mapearse explícitamente.
- `SNAPSHOT-PROTO-NNN` identifica el snapshot de una fuente de prototipo exportada. No es una fuente de investigación (`FUENTE-NNN`) y no sustituye `PROTOTIPO`, `ANALISIS-PROTO`, `PANTALLAS` ni `MAPA-NAVEGACION`.
- `MVP` define el corte; `RELEASE-NNN` define releases posteriores.
- Los prefijos `PAL`, `TYP`, `A11Y` y `DT` se retiraron y se consolidaron en `FUNDAMENTOS`. `FCTX`, `FHIST`, `CINV`, `ACAT`, `ATOM`, `MOL`, `ORG`, `TMPL`, `PAGE` y `SCM` no se utilizan.
- `PANTALLA-PROTO` es local al análisis; no es un artefacto global ni sustituye a `PANTALLAS`.
