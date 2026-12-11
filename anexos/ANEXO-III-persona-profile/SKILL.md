---
name: persona-profile
metadata:
  framework_stage: analysis
  human_centered_activity: elicitate_user_requirements
description: Crea perfiles de Persona como arquetipos basados en patrones de datos reales. ISO Fase 2. Úsalo cuando tengas hallazgos y necesidades suficientes para definir arquetipos de usuario.
---

# Persona Profile

Crea y mantiene perfiles de Persona como arquetipos basados en patrones de datos reales de investigación.

## Cuándo utilizar

- Después de procesar al menos 3 entrevistas con hallazgos consistentes
- Cuando existan insights y necesidades suficientes para agrupar patrones
- Cuando se necesite definir arquetipos para journey maps y story maps

## Actividad de DCU relacionada

**Elicitar requisitos de usuario** — sintetizar patrones de investigación en arquetipos representativos.

## Entradas obligatorias

- Hallazgos de `02-investigacion/analisis/` con evidencias que los respalden
- Insights registrados en `03-analisis/{INSIGHT-NNN}.md`
- Necesidades identificadas
- Participantes con segmentación relevante

## Entradas opcionales

- Diagrama de afinidad previo
- Datos demográficos agregados
- Observaciones de campo

## Precondiciones

1. Al menos 3 entrevistas procesadas con evidencias
2. Hallazgos con frecuencia y alcance documentados
3. Insights aprobados que expliquen los hallazgos
4. Consentimientos de participantes registrados

## Fuentes permitidas

- Transcripciones de entrevistas (verbatim, paraphrased)
- Observaciones directas (observed)
- Documentos existentes (documented)
- NO se permiten inferencias del modelo como fuente primaria

## Procedimiento paso a paso

### 1. Identificar variables de comportamiento

Revisar hallazgos e identificar variables relevantes:
- Objetivos del usuario
- Frustraciones y pain points
- Comportamiento digital
- Contexto de uso
- Restricciones

### 2. Mapear participantes a las variables

Crear una tabla matrix:

| Participante | Variable 1 | Variable 2 | Variable 3 |
|--------------|------------|------------|------------|
| PARTICIPANTE-001 | Valor | Valor | Valor |
| PARTICIPANTE-002 | Valor | Valor | Valor |

### 3. Identificar patrones significativos

Buscar agrupaciones de participantes que compartan:
- Mismas metas
- Mismas frustraciones
- Mismo comportamiento digital
- Mismo contexto de uso

### 4. Sintetizar características y objetivos

Para cada patrón identificado:
- Definir nombre representativo del arquetipo
- Sintetizar metas comunes
- Sintetizar frustraciones comunes
- Definir comportamiento digital representativo

### 5. Validar redundancia y completitud

Verificar que:
- No haya solapamiento excesivo entre arquetipos
- Cada arquetipo represente un patrón distinto
- Los arquetipos cubran los patrones principales observados

### 6. Expandir atributos y comportamientos relevantes

Para cada arquetipo:
- Agregar contexto de uso
- Agregar restricciones relevantes
- Agregar implicaciones de diseño derivadas de necesidades

### 7. Definir el tipo de Persona

Asignar tipo según contribución al diseño:
- `primary`: arquetipo esencial para el diseño
- `secondary`: arquetipo relevante pero no esencial
- `supplemental`: arquetipo marginal
- `negative`: arquetipo que no es usuario objetivo

## Artefactos de salida

- **Perfil Persona** en `03-analisis/personas/{PERSONA-NNN}.md`
- Actualizar `_traceability/vinculos.json` con nuevas relaciones

## Plantilla utilizada

`templates/project/03-analisis/personas/perfil-persona.md`

## Relaciones de trazabilidad

- **Origen:** Hallazgos (`HALLAZGO-NNN`), Insights (`INSIGHT-NNN`), Necesidades (`NECESIDAD-NNN`)
- **Destino:** Journey Maps (`JOURNEY-NNN`), Story Maps (`STORY-MAP-NNN`)

## Criterios de aceptación

1. Cada arquetipo tiene evidencia que lo respalda (hallazgos con participantes)
2. Las metas y frustraciones son trazables a hallazgos específicos
3. Las implicaciones de diseño se derivan de necesidades, no de suposiciones
4. No hay datos decorativos no relevantes
5. El tipo de Persona está justificado
6. El artefacto tiene frontmatter completo con metadatos
7. La aprobación humana está pendiente o registrada

## Errores posibles

| Error | Causa | Solución |
|-------|-------|----------|
| Arquetipos sin evidencia | Se crearon antes de tener suficientes hallazgos | Esperar a tener al menos 3 entrevistas procesadas |
| Solapamiento excesivo | Patrones no bien diferenciados | Revisar variables y reagrupar |
| Datos decorativos | Información no relevante para diseño | Eliminar atributos no trazables a hallazgos |
| Tipo incorrecto | Justificación del tipo no clara | Revisar criterios de clasificación |

## Restricciones

1. NO crear Personas antes de tener hallazgos con evidencia
2. NO copiar participantes individuales (son arquetipos)
3. NO inventar datos no respaldados por evidencia
4. NO presentar como Personas validadas a usuarios supuestos
5. Requiere aprobación humana antes de habilitar journey maps
6. Si el archivo de origen tiene `status: approved`, la Persona propuesta es una nueva versión
7. NO se sobrescriben artefactos aprobados

## Aprobación humana

El artefacto debe ser revisado por:
1. **Investigador:** valida que los arquetipos representen patrones reales
2. **PO:** valida que los arquetipos sean relevantes para el proyecto

## Comportamiento cuando falta evidencia

Si no hay suficientes hallazgos para crear Personas:
1. Documentar la insuficiencia
2. Marcar como "Requiere más investigación"
3. No generar arquetipos especulativos
4. Recomendar acciones para obtener más evidencia

## Comportamiento cuando cambia un artefacto aprobado

Si cambian hallazgos o insights que sustentan una Persona:
1. Detectar impacto en la Persona
2. Marcar la Persona como `review_required`
3. Registrar el impacto en trazabilidad
4. Notificar al investigador para revisión

## Ejemplo ficticio de estructura

```yaml
artifact_id: "PERSONA-001"
artifact_type: "persona"
title: "María — Gerente de projetos"
version: "0.1.0"
status: "draft"
created_at: "2026-08-26T10:00:00Z"
created_by: "analista"
evidence_origin: "inferred"
sources: ["HALLAZGO-001", "HALLAZGO-003", "HALLAZGO-005"]
related_artifacts: ["PARTICIPANTE-001", "PARTICIPANTE-003", "PARTICIPANTE-005"]
tags: ["gerente", "gestion", "web"]

approval:
  required: true
  status: "pending"
```

Este ejemplo es ficticio y no constituye evidencia real.
