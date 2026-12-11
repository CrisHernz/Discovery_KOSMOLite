---
title: "03-analisis"
framework_stage: analysis
human_centered_activity: elicitate_user_requirements
---

# Etapa 03 — Análisis

## Propósito

Transformar evidencias en insights, necesidades, personas, journey maps, oportunidades y story maps que definan los requisitos de usuario.

## Entradas

- Evidencias y hallazgos de `02-investigacion/`
- Brief inicial aprobado

## Salidas

- Insights registrados
- Necesidades formuladas
- Perfiles de Persona creados
- Journey Maps creados
- Oportunidades de diseño identificadas
- Story Map construido
- Línea de corte del MVP definida

## Artefactos obligatorios

| Artefacto | ID | Estado esperado |
|-----------|-----|-----------------|
| Insights | `INSIGHT-{NNN}` | approved |
| Necesidades | `NECESIDAD-{NNN}` | draft |
| Perfil Persona | `PERSONA-{NNN}` | approved |
| Journey Map | `JOURNEY-{NNN}` | approved |
| Fases del Journey | `FASE-JOURNEY-{NNN}` | draft |
| Oportunidades | `OPORTUNIDAD-{NNN}` | draft |
| Story Map | `STORY-MAP-{NNN}` | approved |
| Actividades | `ACTIVIDAD-{NNN}` | draft |
| Pasos | `PASO-{NNN}` | draft |
| Historias/Cards | `HISTORIA-{NNN}` | draft |
| Release MVP | `MVP` | approved |
| Insight de seguimiento | `INSIGHT-002` | draft |
| Insight de alcance | `INSIGHT-003` | draft |
| Insight de brief, roadmap y requisitos | `INSIGHT-004` | draft |
| Necesidad de claridad del flujo | `NECESIDAD-003` | draft |
| Necesidad de brief, roadmap y requisitos | `NECESIDAD-004` | draft |
| Oportunidad de claridad del flujo | `OPORTUNIDAD-001` | draft |
| Oportunidad de brief, roadmap y especificación | `OPORTUNIDAD-002` | draft |

> **Ronda 2:** `INSIGHT-002`, `NECESIDAD-003` y `OPORTUNIDAD-001` sintetizan evidencia existente y proponen soluciones. `INSIGHT-003` documenta una brecha de alcance entre el MVP y el despliegue de la iteración 3. `INSIGHT-004`, `NECESIDAD-004` y `OPORTUNIDAD-002` sintetizan la observación del PO (`FUENTE-003`), la investigación documental (`FUENTE-004`, `FUENTE-005`) y las respuestas del PO (`FUENTE-006`) sobre brief, roadmap y requisitos. Deben validarse con `GUIA-ENTREVISTA-002` y con citizen developers antes de tratarse como hallazgos confirmados.
>
> **Consolidación 2026-11-11:** `PERSONA-001` v0.2.0, `JOURNEY-001` v0.3.0 y `STORY-MAP-001` v0.3.0 incorporan el flujo consolidado y un dominio de ejemplo de barbería. Los perfiles Administrador/Barbero/Cliente son hipótesis de dominio, no evidencia. `MVP` v0.2.0 limita el alcance a la vista previa, sin código ni despliegue.
>
> **Actualización 2026-11-05:** `FUENTE-006` confirma el roadmap como pantalla propia, los módulos con overview, la aprobación por funcionalidad y la vista previa con tareas de solo lectura. `INSIGHT-003` registra que el despliegue puede diferirse; `INSIGHT-004`, `NECESIDAD-004` y `OPORTUNIDAD-002` se actualizan a v0.3.0. La validación con citizen developers sigue pendiente.

## Estructura de carpetas

```text
03-analisis/
├── personas/
│   └── {PERSONA-NNN}.md
├── journeys/
│   └── {JOURNEY-NNN}.md
├── story-maps/
│   └── {STORY-MAP-NNN}.md
├── insight-registry.md
└── opportunity-registry.md
```

## Skills relacionadas

- `affinity-diagram`
- `persona-profile` (nueva)
- `journey-map`
- `story-map`

## Condiciones para avanzar

1. Al menos un Insight aprobado con evidencias que lo respaldan.
2. Al menos una Necesidad formulada desde insights.
3. Al menos un Perfil Persona aprobado con patrones de datos reales.
4. Al menos un Journey Map aprobado vinculado a una Persona.
5. Story Map construido con línea de corte MVP aprobada.

## Actividad de ISO 9241-210:2019

**Elicitar requisitos de usuario** — traducir necesidades en requisitos de diseño.

## Elementos planificados (no implementados en este cambio)

- Diagramas de afinidad completos
- Priorización de necesidades
- Validación de personas con usuarios reales
