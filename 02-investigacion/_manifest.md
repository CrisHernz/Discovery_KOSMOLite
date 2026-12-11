---
title: "02-investigacion"
framework_stage: research
human_centered_activity: understand_and_specify_context_of_use
required_when: "PLAN-INVESTIGACION selects interview as a research technique"
---

# Etapa 02 — Investigación

## Propósito

Diseñar y ejecutar la investigación de usuarios para obtener evidencias que sustenten hallazgos, insights y necesidades.

## Entradas

- Brief inicial aprobado
- Preguntas de investigación
- Plan de investigación aprobado

## Salidas

- Participantes registrados
- Fuentes documentadas
- Guías de entrevista generativa (`GUIA-ENTREVISTA-NNN`)
- Entrevistas realizadas (`ENTREVISTA-NNN`)
- Transcripciones procesadas
- Evidencias extraídas
- Hallazgos registrados

## Artefactos obligatorios

| Artefacto | ID | Estado esperado |
|-----------|-----|-----------------|
| Plan de investigación | `PLAN-INVESTIGACION-{NNN}` | approved |
| Participantes | `PARTICIPANTE-{NNN}` | draft |
| Fuentes | `FUENTE-{NNN}` | draft |
| Guía de entrevista | `GUIA-ENTREVISTA-{NNN}` | approved (cuando el plan incluya entrevista) |
| Entrevistas | `ENTREVISTA-{NNN}` | approved |
| Transcripciones | hereda de `ENTREVISTA` | approved |
| Evidencias | `EVIDENCIA-{NNN}` | draft |
| Hallazgos | `HALLAZGO-{NNN}` | draft |
| Plan de investigación de seguimiento | `PLAN-INVESTIGACION-002` | pending_approval |
| Guía de entrevista de seguimiento | `GUIA-ENTREVISTA-002` | pending_approval |
| Benchmarking y teoría aplicada | `FUENTE-002` | documented |
| Observación del PO sobre brief y requisitos | `FUENTE-003` | documented |
| Investigación documental sobre brief, requisitos y SDD | `FUENTE-004` | documented |
| Frameworks SDD y roadmap de specs | `FUENTE-005` | documented |
| Respuestas del PO sobre roadmap, módulos y vista previa | `FUENTE-006` | documented |
| Entrevista de validación de la iteración 2 | `ENTREVISTA-002` | draft |
| Transcripción de la entrevista de validación | `ENTREVISTA-002-transcripcion` | documented |
| Análisis de la entrevista de validación | `ENTREVISTA-002-analisis` | draft |
| Evidencias de la entrevista de validación | `EVIDENCIA-017`–`EVIDENCIA-029` | documented |
| Hallazgos de la entrevista de validación | `HALLAZGO-010`–`HALLAZGO-016` | draft |

> **Ronda 2 (2026-10-30):** `PLAN-INVESTIGACION-002` y `GUIA-ENTREVISTA-002` se ajustan a una preinvestigación comparativa de 90 minutos. Cubren el brief de negocio, el formato de requisitos funcionales/no funcionales, el cierre de la iteración 1 y la transición a generación/despliegue de la iteración 3. Están preparados para revisión. La preinvestigación no se ha ejecutado.
>
> **Sesión de contextualización (2026-11-01):** `ENTREVISTA-002` registra una sesión de validación con el PO, distinta de la preinvestigación planificada. No ejecutó `GUIA-ENTREVISTA-002` ni sus bloques A/B; aporta 13 evidencias y 7 hallazgos sobre brief, roadmap, niveles de abstracción, carga cognitiva y prototipo general. No es una prueba de usabilidad ni evidencia de citizen developers.
>
> **Benchmarking (2026-10-29):** `FUENTE-002` documenta patrones de formularios, wizards, divulgación progresiva, estados, guardado, revisión y accesibilidad. Fundamenta las opciones A/B/C y las soluciones S1–S5; no es evidencia de usuario y no sustituye la preinvestigación.
>
> **Brief y requisitos (2026-10-30):** `FUENTE-003` registra la observación del PO sobre el brief ampliado y el formato de requisitos. `FUENTE-004` documenta marcos de brief, formatos de requisitos y spec-driven development. Ninguna es evidencia de usuario; ambas fundamentan las preguntas y opciones de la ronda.
>
> **Frameworks SDD (2026-11-05):** `FUENTE-005` compara Spec Kit, Kiro, OpenSpec, BMAD, Tessl, EARS e ISO 29148 contra el flujo brief → roadmap → specs y produce la matriz de justificación. Confirma que el brief y el roadmap no son artefactos estándar y que ningún framework ofrece una interfaz para citizen developers. No es evidencia de usuario.
>
> **Respuestas del PO (2026-11-05):** `FUENTE-006` registra las respuestas directas a Q-SDD-01–08: roadmap como pantalla propia, módulos/specs con dependencias y overview, aprobación por funcionalidad, campos EARS visibles, vista previa con tareas internas y despliegue diferido. No es una prueba de usabilidad ni evidencia de citizen developers.

## Estructura de carpetas

```text
02-investigacion/
├── participantes/
│   └── {PARTICIPANTE-NNN}.md
├── fuentes/
│   └── {FUENTE-NNN}.md
├── entrevistas/
│   ├── {ENTREVISTA-NNN}.md
│   └── guia-entrevista.md  (plantilla para GUIA-ENTREVISTA-NNN)
├── transcripciones/
│   └── {ENTREVISTA-NNN}-transcripcion.md
└── analisis/
    └── {ENTREVISTA-NNN}-analisis.md
```

## Skills relacionadas

- `transcript-processor`
- `forms-exporter`
- `discovery-interview` (nueva)

## Condiciones para avanzar

1. Al menos una entrevista procesada con evidencias extraídas.
2. Hallazgos registrados con evidencias que los respalden.
3. Participantes anonimizados y consentimiento registrado.
4. Guía de entrevista aprobada **cuando y solo cuando** el plan de investigación seleccione entrevista como técnica (`PLAN-INVESTIGACION.interview_method includes interview`).
5. Si el plan no incluye entrevista, no se requiere `GUIA-ENTREVISTA-NNN` ni `interview_guide_id`.
6. `interview_type` registrado en artefactos de entrevista.

`required_when` se evalúa procedimentalmente: si `PLAN-INVESTIGACION` selecciona una técnica de entrevista,
se requiere `GUIA-ENTREVISTA-NNN`; si no la selecciona, la entrevista generativa no es requerida.

## Regla condicional de `GUIA-ENTREVISTA`

```text
PLAN-INVESTIGACION selecciona entrevista → requiere GUIA-ENTREVISTA aprobada
PLAN-INVESTIGACION no selecciona entrevista → no requiere GUIA-ENTREVISTA
```

La skill `discovery-interview` solo se activa cuando:
- El plan selecciona entrevista como técnica.
- Existen preguntas de investigación o vacíos que la entrevista puede cubrir.
- El profesional UX solicita preparar el instrumento.

## Actividad de ISO 9241-210:2019

**Comprender y especificar el contexto de uso** — obtener evidencias sobre usuarios, tareas y entorno.

## Elementos planificados (no implementados en este cambio)

- Encuestas cuantitativas
- Observaciones de campo
- Análisis competitivo

> El benchmarking documental se incorporó en `FUENTE-002` (2026-10-29); sigue siendo investigación secundaria, no evidencia de usuario.
