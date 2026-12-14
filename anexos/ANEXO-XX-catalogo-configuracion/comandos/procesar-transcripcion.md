---
description: Procesa una transcripción de entrevista y produce evidencias y hallazgos
agent: investigador
---

Procesa una transcripción de entrevista y produce evidencias y hallazgos revisables. No crea insights ni necesidades: esos artefactos pertenecen al `@analista`.

## Entrada

`$ARGUMENTS` debe indicar la ruta de una transcripción en `02-investigacion/transcripciones/`.

## Procedimiento

1. **Validar entrada**
   - Verificar que el archivo existe y es una transcripción.
   - Verificar consentimiento y anonimización del participante.
   - Verificar que la entrevista (`ENTREVISTA-NNN`) está registrada.

2. **Procesar con skill `transcript-processor`**
   - Extraer evidencias (`EVIDENCIA-NNN`) con cita y contexto.
   - Identificar hallazgos (`HALLAZGO-NNN`) respaldados por evidencias.
   - Separar cita, observación e inferencia.

3. **Guardar resultados**
   - `02-investigacion/analisis/evidencias/{EVIDENCIA-NNN}.md`
   - `02-investigacion/analisis/hallazgos/{HALLAZGO-NNN}.md`
   - `02-investigacion/analisis/{ENTREVISTA-NNN}-analisis.md`

4. **Actualizar trazabilidad**
   - Vincular evidencias con fuentes y participantes.
   - Vincular hallazgos con evidencias.
   - Vincular entrevista con guía y transcripción.

5. **Handoff**
   - Indicar al `@analista` que use `/agregar-insight` con los `HALLAZGO`/`EVIDENCIA` revisados.

## Reglas

- No crear `INSIGHT` ni `NECESIDAD`.
- No inventar respuestas ni evidencias.
- No procesar sin consentimiento.
- No presentar inferencias como evidencia.
- No aprobar hallazgos automáticamente.

## Archivos modificados

- `02-investigacion/analisis/evidencias/{EVIDENCIA-NNN}.md`
- `02-investigacion/analisis/hallazgos/{HALLAZGO-NNN}.md`
- `02-investigacion/analisis/{ENTREVISTA-NNN}-analisis.md`
- `_traceability/vinculos.json`
