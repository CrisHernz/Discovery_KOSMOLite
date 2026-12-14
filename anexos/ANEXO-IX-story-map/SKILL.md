---
name: story-map
metadata:
  framework_stage: analysis
  human_centered_activity: elicitate_user_requirements
description: Crea story maps que descomponen funcionalidades en historias de usuario. ISO Fase 2. Úsalo para planificar releases o cuando se agreguen nuevas features.
---

# Story Map

Crea story maps estructurados y evolutivos que vinculan actividades de usuario, pasos e historias de usuario con línea de corte de MVP.

## Cuándo utilizar

- Cuando se tenga al menos un Journey Map aprobado
- Para descomponer el recorrido en actividades, pasos e historias
- Cuando se necesite definir la línea de corte del MVP
- Para planificar releases y priorizar funcionalidades

## Actividad de DCU relacionada

**Elicitar requisitos de usuario** — descomponer la experiencia en unidades de trabajo priorizadas.

## Entradas obligatorias

- Journey Map aprobado (`JOURNEY-NNN`)
- Persona asociada al Journey Map
- Oportunidades de diseño identificadas
- Necesidades formuladas

## Entradas opcionales

- Hallazgos que respalden priorización
- Restricciones del proyecto
- Dependencias técnicas conocidas

## Precondiciones

1. Al menos un Journey Map aprobado
2. Oportunidades identificadas en las fases del Journey
3. Necesidades formuladas y vinculadas a insights

## Fuentes permitidas

- Journey Map como fuente primaria
- Oportunidades del journey
- Necesidades de usuarios
- NO se permiten inventar pasos sin evidencia del journey

## Procedimiento paso a paso

### 1. Definir la estructura del Story Map

- Asociar con una Persona (`PERSONA-NNN`)
- Asociar con un Journey Map (`JOURNEY-NNN`)
- Definir el escenario que representa
- Asignar ID (`STORY-MAP-NNN`)

### 2. Nivel 1 — Actividades/Backbone

- Identificar las grandes actividades del usuario
- Extraerlas de las fases del Journey Map
- Ordenarlas cronológicamente
- Asignar ID a cada actividad (`ACTIVIDAD-NNN`)
- Vincular con fase del Journey (`FASE-JOURNEY-NNN`)

### 3. Nivel 2 — Pasos del usuario

- Para cada actividad, identificar pasos más específicos
- Extraer de las acciones del Journey Map
- Ordenar dentro de cada actividad
- Asignar ID a cada paso (`PASO-NNN`)
- Vincular con actividad padre (`ACTIVIDAD-NNN`)

### 4. Nivel 3 — Historias/Cards

- Para cada paso, crear cards granulares
- Cada card representa una unidad de trabajo
- Completar los campos obligatorios:
  - `story_id`: ID único (`HISTORIA-{NNN}`)
  - `statement`: descripción de la historia
  - `activity_id`: actividad padre
  - `step_id`: paso padre
  - `release_id`: release al que pertenece
  - `sequence_order`: orden secuencial dentro del paso (entero positivo, creciente)
  - `priority_rank`: prioridad relativa (1 = mayor)
  - `vertical_order`: posición vertical en el mapa (entero positivo, creciente)
  - `discipline`: disciplina responsable
  - `lifecycle_status`: estado del ciclo de vida
  - `validation_status`: estado de validación
  - `related_personas`: personas relacionadas
  - `related_needs`: necesidades de origen
  - `related_opportunities`: oportunidades de origen
  - `supporting_evidence`: evidencias de soporte

### 5. Definir releases

**MVP (MVP):**
- Identificar el recorrido mínimo coherente de inicio a fin
- Verificar que permite cumplir el objetivo del escenario
- Incluir al menos una card en cada paso indispensable
- Excluir mejoras que puedan posponerse
- Validar trazabilidad completa
- Solicitar aprobación de investigador y PO

**Fuera del MVP:**
- Listar cards que no pertenecen al MVP
- Justificar la exclusión
- Sugerir release futuro

**Releases posteriores (opcionales):**
- Definir releases futuros sin planificación extensa
- Solo indicar nombre y descripción general

### 6. Validar coherencia

Verificar que:
- Cada card tiene origen trazable (necesidad, oportunidad, restricción)
- El MVP cubre el recorrido mínimo
- No hay cards huérfanas sin paso padre
- Las dependencias están contempladas
- Los estados son consistentes

### 7. Detectar impacto de cambios

Cuando cambia un artefacto aprobado:
1. Identificar cards afectadas
2. Marcar como `review_required`
3. Registrar en trazabilidad
4. Notificar para revisión

## Artefactos de salida

- **Story Map** en `03-analisis/story-maps/{STORY-MAP-NNN}.md`
- Actualizar `_traceability/vinculos.json`

## Plantilla utilizada

`templates/project/03-analisis/story-maps/story-map.md`

## Relaciones de trazabilidad

- **Origen:** Journey Map (`JOURNEY-NNN`), Persona (`PERSONA-NNN`), Oportunidades (`OPORTUNIDAD-NNN`), Necesidades (`NECESIDAD-NNN`)
- **Destino:** Cards (`HISTORIA-NNN`), Releases (`RELEASE-NNN`)

## Criterios de aceptación

1. El Story Map está vinculado a un Journey Map aprobado
2. Las actividades corresponden a fases del Journey
3. Los pasos corresponden a acciones del Journey
4. Cada card tiene origen trazable
5. El MVP constituye un recorrido mínimo coherente
6. El MVP tiene aprobación de investigador y PO
7. No hay cards sin paso o actividad padre
8. Los estados y disciplinas están correctamente asignados
9. El artefacto tiene frontmatter completo
10. La aprobación humana está pendiente o registrada

## Errores posibles

| Error | Causa | Solución |
|-------|-------|----------|
| Story Map sin Journey Map | Se creó sin Journey aprobado | Crear primero el Journey Map |
| Cards sin origen | No se vinculan a necesidades/opportunidades | Identificar y vincular origen |
| MVP sin aprobación | No se validó con investigador/PO | Solicitar aprobación conjunta |
| Actividades sin relación con Journey | Se inventaron sin fuente | Vincular con fases del Journey |
| Cards huérfanas | No tienen paso padre | Vincular con paso correspondiente |

## Restricciones

1. NO crear Story Map sin Journey Map aprobado
2. NO inventar cards sin origen trazable
3. NO presentar MVP sin aprobación de investigador y PO
4. NO usar color como único dato para release, disciplina y estado
5. Requiere aprobación humana
6. Si el Journey Map o Persona de origen tiene `status: approved`, el Story Map es una nueva interpretación
7. NO se sobrescriben artefactos aprobados

## Aprobación humana

El artefacto debe ser revisado por:
1. **Investigador:** valida trazabilidad completa (evidencia → hallazgo → insight → necesidad → oportunidad → card)
2. **PO:** valida alcance, priorización y línea de corte del MVP

## Comportamiento cuando falta evidencia

Si no hay suficiente evidencia para cards:
1. Documentar la insuficiencia
2. Marcar cards como `discovered` sin evidencia
3. Recomendar acciones para obtener más evidencia
4. No incluir en MVP hasta que estén respaldadas

## Comportamiento cuando cambia un artefacto aprobado

Si cambia un Journey Map o Persona que sustenta un Story Map:
1. Detectar cards afectadas
2. Marcarlas como `review_required`
3. Registrar en trazabilidad
4. Notificar para revisión
5. Revalidar línea de corte del MVP si es necesario

## Ejemplo ficticio de estructura

```yaml
artifact_id: "STORY-MAP-001"
artifact_type: "story_map"
title: "Story Map — Gestión de proyecto"
version: "0.1.0"
status: "draft"
created_at: "2026-08-26T10:00:00Z"
created_by: "analista"
evidence_origin: "inferred"
sources: ["JOURNEY-001"]
related_artifacts: ["PERSONA-001", "JOURNEY-001"]
tags: ["gestion", "mvp"]

approval:
  required: true
  status: "pending"
```

Este ejemplo es ficticio y no constituye evidencia real.
