---
name: transcript-processor
metadata:
  framework_stage: research
  human_centered_activity: understand_and_specify_context_of_use
description: Procesa transcripciones de entrevistas de usuarios y extrae hallazgos estructurados.
---

# Transcript Processor

Procesa transcripciones de entrevistas de usuarios y extrae hallazgos estructurados.

## Objetivo

Transformar transcripciones crudas en hallazgos documentados, evidencias y análisis listos para afectación.

## Cuándo usar

- Cuando exista una transcripción en `02-investigacion/transcripciones/`
- Después de cada entrevista procesada
- Compatible con cualquier `interview_type`: `discovery`, `validation`, `post_test`, `unspecified`, `legacy`

## Compatibilidad con `interview_type: discovery`

`transcript-processor` es compatible con entrevistas de descubrimiento (`interview_type: discovery`) sin modificaciones:
- Recibe transcripciones asociadas a una entrevista (`{ENTREVISTA-ID}-transcripcion.md`)
- Conserva el identificador de la fuente (`ENTREVISTA-ID`)
- Preserva `interview_type` en el metadata de la transcripción
- Separa citas, evidencia, hallazgos e inferencias
- No depende de una lista cerrada que excluya ningún tipo de entrevista
- El procesamiento metodológico es el mismo independientemente de `interview_type`

## Entradas requeridas

- Transcripción en `02-investigacion/transcripciones/{ENTREVISTA-ID}-transcripcion.md`
- Consentimiento registrado en `02-investigacion/participantes/`
- Consentimiento con `consent_status: consent_granted`

## Entradas opcionales

- Notas de campo previas
- Guion de entrevista used

## Fuentes permitidas

- Transcripción (verbatim, paraphrased)
- Notas de campo (observed)
- NO se permiten inferencias del modelo como fuente primaria

## Procedimiento paso a paso

1. **Pre-procesamiento**
   - Verificar consentimiento del participante
   - Cargar transcripción y metadata
   - Identificar participante

2. **Extracción de evidencias**
   - Buscar citas textuales relevantes
   - Clasificar por tipo (verbatim, paraphrased, observed, documented)
   - Registrar con `evidence_origin: real`

3. **Identificación de hallazgos**
   - Extraer temas recurrentes
   - Documentar puntos de dolor
   - Identificar necesidades manifiestas
   - Registrar frecuencia y alcance

4. **Generación de insights**
   - Interpretar hallazgos
   - Conectar con contexto del proyecto
   - Asignar nivel de confianza

5. **Post-procesamiento**
   - Guardar análisis en `02-investigacion/analisis/{ENTREVISTA-ID}-analisis.md`
   - Registrar hallazgos en `02-investigacion/analisis/hallazgos/`
   - Registrar evidencias en `02-investigacion/analisis/evidencias/`
   - Actualizar `_traceability/vinculos.json`

## Resultados esperados

| Artefacto | Ubicación | ID |
|-----------|-----------|-----|
| Análisis | `02-investigacion/analisis/{ENTREVISTA-ID}-analisis.md` | — |
| Evidencias | `02-investigacion/analisis/evidencias/{EVIDENCIA-NNN}.md` | `EVIDENCIA-{NNN}` |
| Hallazgos | `02-investigacion/analisis/hallazgos/{HALLAZGO-NNN}.md` | `HALLAZGO-{NNN}` |

## Criterios de calidad

- Toda evidencia tiene `evidence_origin: real` y `sources` con referencia concreta
- Los hallazgos se basan exclusivamente en evidencias documentadas
- Los insights se basan en hallazgos aprobados
- Cada hallazgo tiene frecuencia y alcance documentados
- El análisis incluye citas textuales relevantes
- Se preserva el lenguaje del participante

## Reglas de trazabilidad

- Cada evidencia se vincula a su transcripción de origen
- Cada hallazgo se vincula a sus evidencias de soporte
- Cada insight se vincula a sus hallazgos de origen
- Los vínculos se registran en `_traceability/vinculos.json`

## Restricciones de aprobación

- La transcripción debe estar aprobada antes de procesar
- Los hallazgos generados quedan en `draft` hasta revisión
- Si el archivo de origen tiene `status: approved`, el análisis propuesto es una nueva versión
- NO se sobrescriben artefactos aprobados

## Errores comunes

- Agregar hallazgos sin evidencias concretas
- No documentar frecuencia y alcance de los hallazgos
- Meclar evidencias de distintas fuentes sin identificarlas
- No registrar la procedencia de las evidencias
- No actualizar la trazabilidad
