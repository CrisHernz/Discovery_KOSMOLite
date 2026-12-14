---
name: discovery-interview
metadata:
  framework_stage: research
  human_centered_activity: understand_and_specify_context_of_use
description: Genera una guía de entrevista generativa de descubrimiento a partir de vacíos del brief y del plan de investigación. ISO Fase 2. Úsala cuando se necesite preparar una entrevista con usuarios para el espacio del problema.
---

# Discovery Interview

Genera una guía de entrevista generativa de descubrimiento a partir del brief inicial y el plan de investigación. La guía es un instrumento propuesto por Empatiaq que requiere revisión y aprobación humana antes de su uso.

## Objetivo

Convertir los vacíos de conocimiento del brief y las preguntas de investigación en una guía semiestructurada que permita al profesional UX realizar una entrevista exploratoria con participantes reales.

## Cuándo usar

- Cuando el plan de investigación (`PLAN-INVESTIGACION-NNN`) incluya entrevista semiestructurada como técnica
- Cuando el brief inicial (`OBJETIVO-NNN`) tenga supuestos no validados o preguntas abiertas sin respuesta
- Antes de que un profesional UX realice una entrevista con un participante
- Después de que el plan de investigación esté aprobado o en revisión

`required_when`: el plan selecciona una técnica de entrevista. Si el plan no selecciona
entrevista, esta skill no es requerida y no se genera `GUIA-ENTREVISTA-NNN`.

## Entradas requeridas

- Brief inicial aprobado o disponible (`OBJETIVO-NNN`)
- Plan de investigación (`PLAN-INVESTIGACION-NNN`)
- Preguntas de investigación documentadas
- Supuestos identificados en el brief
- Perfil de participante definido en el plan

## Entradas opcionales

- Fuentes existentes (`FUENTE-NNN`)
- Participantes ya registrados (`PARTICIPANTE-NNN`)
- Contexto organizacional del `context-elicitation`

## Fuentes permitidas

- Brief inicial (`OBJETIVO-NNN`)
- Plan de investigación (`PLAN-INVESTIGACION-NNN`)
- Preguntas de investigación (`PREGUNTA-NNN`)
- Supuestos etiquetados del brief
- NO se permiten suposiciones del modelo como fuente primaria

## Procedimiento paso a paso

### 1. Leer el brief y el plan

1. Cargar `01-planificacion/brief-inicial.md`
2. Cargar `02-investigacion/plan-investigacion.md`
3. Identificar el objetivo de descubrimiento

### 2. Identificar vacíos de conocimiento

Revisar el brief y el plan para identificar:

- Supuestos no validados
- Preguntas abiertas sin respuesta
- Información faltante sobre usuarios, comportamientos, necesidades, motivaciones
- Contexto del usuario desconocido
- Herramientas y procesos actuales no documentados
- Lenguaje del dominio no explorado

### 3. Identificar preguntas de investigación

Extraer del plan de investigación:

- Preguntas de investigación (`PREGUNTA-NNN`) relevantes para la entrevista
- Preguntas que requieren exploración cualitativa
- Preguntas que no pueden responderse con datos existentes

### 4. Definir el perfil de participante

Del plan de investigación:

- Perfil requerido
- Criterios de selección
- Número de participantes esperados
- Contexto de uso relevante

### 5. Proponer objetivos de entrevista

Formular objetivos claros que respondan a:

- ¿Qué se busca descubrir?
- ¿Qué vacíos se pretenden cubrir?
- ¿Qué decisiones se verán afectadas por los resultados?

### 6. Generar la guía semiestructurada

Crear una guía con las secciones descritas en `templates/project/02-investigacion/entrevistas/guia-entrevista.md`.

Cada pregunta debe:

- Tener un `question_id` único
- Estar vinculada a un objetivo o vacío de conocimiento
- Ser abierta, neutral, comprensible
- No ser técnica, no inductiva, no ambigua
- Incluir `possible_probes` para profundización
- Especificar si es `required` u `optional`
- Tener un `question_type` dentro de: `opening`, `context`, `behavior`, `problem`, `need`, `motivation`, `expectation`, `closing`

### 7. Detectar problemas en las preguntas

Revisar la guía generada y marcar:

- Preguntas inductivas (sugieren respuesta)
- Preguntas dobles (dos preguntas en una)
- Preguntas técnicas (jargon del producto)
- Preguntas ambiguas (interpretación múltiple)
- Preguntas que confunden al PO con el usuario participante

### 8. Presentar la guía como borrador

La guía generada debe:

- Tener `status: draft`
- Incluir `research_plan_id` que la vincula al `PLAN-INVESTIGACION-NNN`
- Incluir `derived_from` que referencia el `OBJETIVO-NNN`
- Registrar `knowledge_gaps` identificados
- Justificar la relación entre cada pregunta y un objetivo o vacío
- Incluir `moderator_notes` para el profesional UX

### 9. Solicitar revisión del profesional UX

Cambiar estado a `pending_approval`:

- El profesional UX revisa la guía
- Puede aprobar, rechazar o solicitar cambios
- Si rechaza, incluir `comments` con observaciones
- Si solicita cambios, marcar como `review_required`

### 10. Impedir uso sin aprobación

Regla obligatoria:

- Una guía con `status: draft` o `review_required` NO está lista para ejecución
- Solo una guía con `status: approved` puede considerarse lista para uso
- La aprobación de la guía no significa que la entrevista ya fue realizada
- La aprobación de una entrevista no significa que sus hallazgos sean automáticamente válidos

### 11. Registrar la entrevista tras ejecución humana

Solo después de que un profesional UX haya realizado la entrevista con un participante real:

- Registrar `ENTREVISTA-NNN` con `interview_type: discovery`
- Vincular `interview_guide_id: GUIA-ENTREVISTA-NNN`
- Registrar participación y consentimiento
- Vincular transcripción cuando exista, asegurando que la transcripción contenga `source_interview_id: ENTREVISTA-NNN` y `interview_type: discovery`

### 12. Enviar transcripción al procesamiento existente

La transcripción generada debe procesarse con la skill `transcript-processor` existente, que:

- Extrae evidencias (`EVIDENCIA-NNN`)
- Identifica hallazgos (`HALLAZGO-NNN`)
- Formula insights (`INSIGHT-NNN`)
- Mantiene separada evidencia, interpretación e inferencia

## Resultados esperados

| Artefacto | Ubicación | ID |
|-----------|-----------|-----|
| Guía de entrevista | `02-investigacion/entrevistas/` | `GUIA-ENTREVISTA-NNN` |
| Entrevista (post-ejecución) | `02-investigacion/entrevistas/` | `ENTREVISTA-NNN` |
| Transcripción | `02-investigacion/transcripciones/` | hereda de `ENTREVISTA` |
| Evidencias | `02-investigacion/analisis/evidencias/` | `EVIDENCIA-NNN` |
| Hallazgos | `02-investigacion/analisis/hallazgos/` | `HALLAZGO-NNN` |

## Reglas

1. La IA genera un borrador de guía
2. Un profesional humano revisa el instrumento
3. Solo una guía aprobada puede considerarse lista para ejecución
4. Un rechazo debe incluir observaciones
5. La corrección genera una versión nueva o actualiza el borrador según la política vigente
6. Un cambio a una guía aprobada debe aplicar la protección de aprobados
7. Una guía aprobada no puede modificarse silenciosamente
8. No se registra entrevista sin ejecución humana real
9. No se inventan respuestas
10. No se simulan participantes como evidencia real
11. No se afirma que Empatiaq ejecutó una entrevista
12. El PO no se confunde con el usuario participante
13. No se crea una Persona definitiva sin evidencia suficiente
14. No se convierte una respuesta aislada en necesidad general
15. No se modifican automáticamente artefactos aprobados

## Diferenciación con `context-elicitation`

```text
Context elicitation con PO
≠
Entrevista generativa con usuarios
```

`context-elicitation` se encarga de obtener:
- Objetivo del producto
- Alcance inicial
- Restricciones
- Contexto organizacional
- Información del PO

`discovery-interview` se encarga de investigar:
- Contexto del usuario
- Comportamientos actuales
- Problemas y dolores
- Necesidades
- Motivaciones
- Expectativas
- Herramientas actuales
- Experiencias previas
- Lenguaje del dominio

## Criterios de calidad

- Cada pregunta se relaciona con un objetivo o vacío identificado
- Las preguntas son abiertas, neutrales y comprensibles
- No hay preguntas inductivas, dobles, técnicas o ambiguas
- La guía tiene `status: pending_approval` antes de su uso
- La entrevista registra `interview_type: discovery`
- La transcripción se procesa con `transcript-processor`
- Evidencia e inferencia permanecen separadas

## Restricciones

1. NO inventar respuestas
2. NO simular participantes como evidencia real
3. NO afirmar que ejecutó una entrevista
4. NO aprobar automáticamente la guía
5. NO aprobar automáticamente la entrevista
6. NO crear una Persona definitiva sin evidencia
7. NO convertir una respuesta aislada en necesidad general
8. NO confundir al PO con el usuario participante
9. NO sustituir al moderador humano
10. NO modificar automáticamente artefactos aprobados
11. NO reutilizar lógica de `transcript-processor` ni duplicarla

## Auto-bitácora

Si creaste o modificaste 3+ archivos o artefactos nuevos, registra en `08-bitacora/{fecha}/`:
- `prompts.md`: prompt del usuario
- `resultados.md`: archivos afectados, enfoque, justificación
- `sesion.md`: resumen de la sesión
