---
name: affinity-diagram
metadata:
  framework_stage: analysis
  human_centered_activity: elicitate_user_requirements
description: Crea diagramas de afinidad a partir de datos cualitativos de entrevistas y observaciones.
---

# Affinity Diagram

Agrupa hallazgos cualitativos en temas y patrones mediante diagramación de afinidad.

## Objetivo

Organizar hallazgos dispersos en estructuras temáticas coherentes que permitan identificar patrones, necesidades y oportunidades.

## Cuándo usar

- Cuando existan al menos 3 hallazgos documentados en `02-investigacion/analisis/`
- Después de procesar múltiples transcripciones
- Antes de crear personas y journey maps

## Entradas requeridas

- Hallazgos en `02-investigacion/analisis/hallazgos/`
- Evidencias asociadas en `02-investigacion/analisis/evidencias/`
- Insights preliminares en `03-analisis/{INSIGHT-NNN}.md` (si existen)

## Entradas opcionales

- Notas de campo
- Observaciones directas
- Datos de encuestas previas

## Fuentes permitidas

- Hallazgos documentados (real)
- Evidencias concretas (real, paraphrased)
- NO se permiten inferencias del modelo como fuente primaria

## Procedimiento paso a paso

1. **Preparación**
   - Cargar todos los hallazgos disponibles
   - Verificar que tienen evidencias de soporte
   - Clasificar por tipo de dato

2. **Agrupación inicial**
   - Buscar similitudes entre hallazgos
   - Crear grupos temáticos preliminares
   - Identificar hallazgos que no encajan (outliers)

3. **Refinamiento**
   - Nombrar cada grupo con una etiqueta descriptiva
   - Verificar que los grupos son mutuamente excluyentes
   - Fusionar grupos muy pequeños o dividir grupos muy grandes

4. **Patrones y temas**
   - Identificar patrones transversales
   - Documentar temas emergentes
   - Relacionar con el contexto del proyecto

5. **Post-procesamiento**
   - Guardar diagrama en `03-analisis/affinity-diagram.md`
   - Registrar temas en `03-analisis/{INSIGHT-NNN}.md`
   - Actualizar `_traceability/vinculos.json`

## Resultados esperados

| Artefacto | Ubicación |
|-----------|-----------|
| Diagrama de afinidad | `03-analisis/affinity-diagram.md` |
| Insights actualizados | `03-analisis/{INSIGHT-NNN}.md` |

## Criterios de calidad

- Cada grupo tiene una etiqueta clara y descriptiva
- Cada hallazgo está en exactamente un grupo
- Los grupos son consistentes entre sí
- Se documentan los patrones identificados
- Se relacionan los temas con el contexto del proyecto

## Reglas de trazabilidad

- Cada tema se vincula a los hallazgos que lo componen
- Los vínculos se registran en `_traceability/vinculos.json`

## Restricciones de aprobación

- Los hallazgos de entrada deben estar documentados
- El diagrama generado queda en `draft` hasta revisión
- Si algún hallazgo de origen tiene `status: approved`, las agrupaciones propuestas son una nueva interpretación
- NO se sobrescriben artefactos aprobados

## Errores comunes

- Crear grupos sin base en hallazgos concretos
- Meclar evidencias de distintas fuentes sin identificarlas
- No documentar la procedencia de los hallazgos
- No actualizar la trazabilidad
