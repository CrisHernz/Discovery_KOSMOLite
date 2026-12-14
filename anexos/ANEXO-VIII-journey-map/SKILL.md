---
name: journey-map
metadata:
  framework_stage: analysis
  human_centered_activity: elicitate_user_requirements
description: Crea y actualiza journey maps de usuario vinculados a personas, insights y oportunidades.
---

# Journey Map

Crea y mantiene journey maps de usuario vinculados a personas, insights y features.

## Objetivo

Visualizar la experiencia completa del usuario a lo largo de un escenario específico, identificando fases, acciones, pensamientos, emociones y oportunidades de mejora.

## Cuándo usar

- Cuando exista al menos una Persona aprobada
- Cuando se tengan insights y necesidades suficientes
- Para mapear la experiencia del usuario o cuando una nueva feature afecte el flujo

## Entradas requeridas

- Persona aprobada en `03-analisis/personas/{PERSONA-NNN}.md`
- Insights aprobados en `03-analisis/{INSIGHT-NNN}.md`
- Necesidades identificadas en `03-analisis/{NECESIDAD-NNN}.md`

## Entradas opcionales

- Oportunidades previas identificadas
- Hallazgos de investigación específicos
- Datos de comportamiento existentes

## Fuentes permitidas

- Hallazgos documentados (real)
- Insights aprobados (inferred)
- Observaciones directas (observed)
- NO se permiten inferencias del modelo como fuente primaria

## Procedimiento paso a paso

1. **Preparación**
   - Verificar que la Persona está aprobada
   - Cargar insights y necesidades relacionados
   - Definir el escenario a mapear

2. **Definición de fases**
   - Identificar las fases principales del journey
   - Establecer el orden cronológico
   - Asignar identificadores `FASE-JOURNEY-{NNN}`

3. **Documentación por fase**
   - Acciones del usuario
   - Touchpoints
   - Pensamientos y emociones
   - Puntos de dolor
   - Momentos de verdad

4. **Oportunidades**
   - Identificar oportunidades de mejora por fase
   - Registrar como `OPORTUNIDAD-{NNN}`
   - Vincular con necesidades de origen

5. **Post-procesamiento**
   - Guardar en `03-analisis/journeys/{JOURNEY-NNN}.md`
   - Registrar oportunidades en `03-analisis/{OPORTUNIDAD-NNN}.md`
   - Actualizar `_traceability/vinculos.json`

## Resultados esperados

| Artefacto | Ubicación | ID |
|-----------|-----------|-----|
| Journey Map | `03-analisis/journeys/{JOURNEY-NNN}.md` | `JOURNEY-{NNN}` |
| Oportunidades | `03-analisis/{OPORTUNIDAD-NNN}.md` | `OPORTUNIDAD-{NNN}` |

## Criterios de calidad

- Cada fase tiene acciones, pensamientos y emociones documentados
- Los puntos de dolor están vinculados con evidencias
- Las oportunidades se derivan de los hallazgos
- La secuencia es cronológicamente correcta
- Cada fase tiene un identificador único `FASE-JOURNEY-{NNN}`

## Reglas de trazabilidad

- El journey map se vincula a su persona
- Cada fase se vincula al journey map padre
- Cada oportunidad se vincula a su fase de origen
- Los vínculos se registran en `_traceability/vinculos.json`

## Reglas de propagación

- Feature nueva → actualizar journey map
- Nuevo punto de dolor → verificar backlog
- Persona cambiada → revisar journey map asociado

## Restricciones de aprobación

- La Persona de origen debe estar aprobada
- El Journey Map generado queda en `draft` hasta revisión
- Si la Persona de origen tiene `status: approved`, el Journey Map es una nueva interpretación
- NO se sobrescriben artefactos aprobados
- Cuando cambia un Journey Map aprobado, los Story Maps dependientes se marcan `review_required`

## Errores comunes

- Crear un journey map sin persona aprobada
- No documentar puntos de dolor con evidencias
- Meclar experiencias de distintas personas
- No registrar oportunidades de mejora
- No actualizar la trazabilidad
