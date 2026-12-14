---
description: Crea insights y necesidades desde hallazgos revisados
agent: analista
---

Crea insights y necesidades a partir de hallazgos y evidencias ya revisadas. No procesa transcripciones: eso corresponde a `/procesar-transcripcion`.

## Entrada

`$ARGUMENTS` debe indicar uno o varios `HALLAZGO-NNN` o `EVIDENCIA-NNN` revisados.

## Procedimiento

1. **Validar entrada**
   - Verificar que los hallazgos o evidencias existen en `02-investigacion/analisis/`.
   - Verificar que están revisados por el investigador y no son candidatos sin evidencia.
   - Si la entrada es una transcripción, detenerse e indicar `/procesar-transcripcion`.

2. **Interpretar**
   - Formular `INSIGHT-NNN` explicando el significado de los hallazgos.
   - Formular `NECESIDAD-NNN` como condición que el usuario necesita satisfacer.
   - Mantener la evidencia de origen explícita en cada artefacto.

3. **Guardar resultados**
   - `03-analisis/{INSIGHT-NNN}.md`
   - `03-analisis/{NECESIDAD-NNN}.md`
   - Actualizar `03-analisis/indice.md` si existe.

4. **Actualizar trazabilidad**
   - Vincular `INSIGHT` con `HALLAZGO`/`EVIDENCIA`.
   - Vincular `NECESIDAD` con `INSIGHT`.
   - Actualizar `_traceability/vinculos.json`.

## Reglas

1. **Exigir evidencia de origen**: no crear insights sin hallazgos o evidencias.
2. **Distinguir evidencia de interpretación**: el insight es interpretación; no se registra como evidencia.
3. **No inventar hallazgos ni evidencias**.
4. **Formular necesidades como condiciones, no funcionalidades**.
5. **Marcar insights y necesidades como `pending_approval`**.
6. **No crear registros centrales**: la fuente de verdad son los archivos individuales.
7. **No procesar transcripciones ni crear evidencias**.

## Errores comunes

| Error | Causa | Solución |
|-------|-------|----------|
| Insight sin evidencia | Se interpretó sin fuente | Vincular `HALLAZGO`/`EVIDENCIA` |
| Insight como cita textual | No se diferenció interpretación | Reformular como interpretación |
| Necesidad como funcionalidad | Se confundió solución con condición | Reformular como condición |
| Transcripción procesada por el analista | Se invadió la frontera del investigador | Usar `/procesar-transcripcion` |

## Archivos modificados

- `03-analisis/{INSIGHT-NNN}.md`
- `03-analisis/{NECESIDAD-NNN}.md`
- `_traceability/vinculos.json`
