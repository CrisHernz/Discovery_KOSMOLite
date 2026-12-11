---
artifact_id: ""
artifact_type: ""
title: ""
version: "0.1.0"
status: draft
created_at: ""
created_by: ""
updated_at: ""
evidence_origin: real
sources: []
related_artifacts: []
tags: []

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history: []
---

# Metadatos comunes de artefactos

Todos los artefactos del framework Empatiaq utilizan Markdown con YAML frontmatter. Este archivo define los campos comunes y sus reglas.

## Campos obligatorios

| Campo | Tipo | Descripción | Valores permitidos |
|-------|------|-------------|-------------------|
| `artifact_id` | string | Identificador único del artefacto | `{PREFIJO}-{NNN}` (ej: `EVIDENCIA-001`) |
| `artifact_type` | string | Tipo de artefacto | `brief`, `research_plan`, `participant`, `source`, `interview`, `interview_guide`, `transcript`, `evidence`, `finding`, `insight`, `need`, `persona`, `journey_map`, `journey_phase`, `opportunity`, `story_map`, `activity`, `step`, `story_card`, `release`, `iteration`, `visual_direction`, `moodboard`, `visual_foundations`, `screen_description`, `color_palette` (heredado), `typography_system` (heredado), `accessibility_rules` (heredado), `design_tokens` (heredado), `design_decision`, `figma_make_instruction`, `design_change`, `prototype_source_snapshot`, `prototype_record`, `prototype_context`, `usability_test_plan`, `usability_task`, `moderation_protocol`, `usability_session`, `heuristic_evaluation`, `ux_recommendation`, `navigation_map` |
| `title` | string | Nombre descriptivo del artefacto | Texto libre |
| `version` | string | Versión semántica | `MAJOR.MINOR.PATCH` (inicia en `0.1.0`) |
| `status` | string | Estado del ciclo de vida | Ver catálogo de estados |
| `created_at` | string | Fecha y hora de creación | ISO 8601 |
| `created_by` | string | Agente o persona que creó el artefacto | Nombre del agente o `human` |
| `updated_at` | string | Fecha y hora de última modificación | ISO 8601 |
| `evidence_origin` | string | Procedencia de la evidencia | Ver catálogo de procedencias |
| `sources` | array | IDs de fuentes de evidencia | Lista de IDs (ej: `["FUENTE-001"]`) |
| `related_artifacts` | array | IDs de artefactos relacionados | Lista de IDs |
| `tags` | array | Etiquetas de clasificación | Lista de strings |

## Campos de aprobación

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `approval.required` | boolean | Si el artefacto requiere aprobación humana |
| `approval.status` | string | Estado de la aprobación |
| `approval.reviewed_by` | string | Nombre del revisor |
| `approval.reviewed_at` | string | Fecha de revisión (ISO 8601) |
| `approval.comments` | string | Comentarios del revisor |
| `approval.requested_changes` | array | Cambios solicitados |

## Campos de historial

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `change_history` | array | Lista de versiones anteriores |

Cada entrada de `change_history` contiene:
```yaml
- version: "0.1.0"
  changed_at: ""
  changed_by: ""
  change_description: ""
  previous_status: ""
```

## Catálogo de estados de artefacto

| Estado | Descripción | Transiciones permitidas |
|--------|-------------|------------------------|
| `draft` | Borrador, en edición | → `pending_approval`, `superseded` |
| `pending_approval` | Esperando revisión humana | → `approved`, `rejected`, `review_required` |
| `approved` | Aprobado por revisor humano | → `superseded`, `review_required` |
| `rejected` | Rechazado por revisor | → `draft`, `superseded` |
| `review_required` | Requiere revisión por cambio en fuente | → `pending_approval`, `draft` |
| `superseded` | Reemplazado por nueva versión | Terminal |

## Catálogo de procedencias de evidencia

| Procedencia | Descripción | Regla |
|-------------|-------------|-------|
| `real` | Observado directamente en investigación | Puede presentarse como evidencia |
| `synthetic` | Generado por IA o simulado | Nunca puede presentarse como evidencia real |
| `inferred` | Inferido a partir de evidencias | Debe indicar qué evidencias respaldan la inferencia |
| `mixed` | Combinación de procedencias | Debe identificar la procedencia de cada elemento interno |

## Catálogo de tipos de relación

| Tipo | Significado | Origen permitido | Destino permitido |
|------|-------------|------------------|-------------------|
| `defines` | Establece objetivo o alcance | Brief, Plan | Plan, Objetivo |
| `investigates` | Investiga o explora | Plan, Pregunta | Fuentes, Participantes |
| `collected_from` | Recopilado desde: el destino fue obtenido del origen | Evidencia, Hallazgo | Transcripción, Entrevista |
| `supports` | Respaldan con evidencia | Evidencia | Hallazgo, Insight |
| `interprets` | Interpreta o explica | Insight | Hallazgo |
| `derives` | Deriva o formula | Insight | Necesidad, Persona |
| `derived_from` | Deriva o proviene de | Insight, Necesidad | Hallazgo, Insight |
| `requires` | Necesita para avanzar | Plan de investigación | Guía de entrevista |
| `enables` | Habilita la ejecución | Guía de entrevista aprobada | Entrevista |
| `references` | Hace referencia a | Entrevista, Transcripción | Guía de entrevista, Plan de investigación |
| `represents` | Representa patrón | Participante, Segmento | Persona |
| `contains` | Contiene jerárquicamente | Story Map, Actividad | Actividad, Paso, Card |
| `identifies` | Identifica oportunidad | Fase Journey | Oportunidad |
| `originates` | Tiene origen en | Necesidad, Oportunidad | Card |
| `prioritizes` | Prioriza o define corte | Story Map | Release, MVP |
| `affects` | Afecta o impacta | Cualquier aprobado | Dependientes |
| `supersedes` | Reemplaza versión anterior | Versión nueva | Versión anterior |
| `influences` | Influye en dirección visual | Personas, Journey Maps | Dirección visual |
| `justifies` | Justifica dirección o moodboard | Dirección visual | Moodboard |
| `materializes` | Materializa una dirección visual en un moodboard | Dirección visual | Moodboard |
| `implements` | Implementa una decisión en tokens o pantalla | Paleta, Tipografía, Accesibilidad, Fundamentos | Design tokens, Pantallas |
| `describes` | Describe la implementación de una historia | Historia/Card | Pantalla (`PANTALLAS-NNN`) |
| `proposes` | Propone una solución de pantalla o layout | Pantalla (`PANTALLAS-NNN`) | Instrucción (`INSTRUCCION-PROTO-NNN`) |
| `evaluates` | Evalúa un prototipo o una descripción de pantallas | Plan de evaluación, Evaluación heurística | Prototipo, Pantalla |
| `reports` | Reporta hallazgos o recomendaciones | Sesión, Evaluación heurística | Recomendación UX (`RECOMENDACION-NNN`) |
| `reopens` | Reabre una etapa o artefacto | Iteración (`ITERACION-NNN`) | Etapa, Artefacto afectado |
| `generates` | Genera instrucción para Figma Make/Magic Patterns | Fundamentos, Pantallas | Instrucción (`INSTRUCCION-PROTO-NNN`) |
| `analyzes` | Analiza la estructura existente | Contexto de prototipo (`ANALISIS-PROTO-NNN`) | Snapshot de fuente (`SNAPSHOT-PROTO-NNN`) o prototipo (`PROTOTIPO-NNN`) |
| `reconciles` | Reconcilia diseño con implementación | Contexto de prototipo (`ANALISIS-PROTO-NNN`) | Mapa navegacional (`MAPA-NAVEGACION-NNN`), Pantallas (`PANTALLAS-NNN`) |

Uso en vínculos:
```json
{
  "relation_type": "supports"
}
```

Uso en matrices:
```text
EVIDENCIA supports HALLAZGO
INSIGHT derived_from HALLAZGO
NECESIDAD derived_from INSIGHT
```

## Reglas de evidencia

1. Un artefacto generado por IA no queda aprobado automáticamente.
2. Un artefacto `approved` debe tener revisor y fecha.
3. Un artefacto aprobado no puede sobrescribirse silenciosamente.
4. Todo cambio sobre un aprobado debe producir una nueva versión o propuesta de cambio.
5. Los dependientes afectados deben marcarse `review_required`.
6. `synthetic` nunca puede presentarse como evidencia real.
7. `inferred` debe indicar qué evidencias respaldan la inferencia.
8. `mixed` debe identificar la procedencia de cada elemento interno.

## Protección de artefactos aprobados

Antes de escribir sobre un artefacto existente, comprobar su estado:

```text
Si status = approved:
1. No sobrescribir.
2. Proponer una nueva versión.
3. Registrar el motivo del cambio.
4. Marcar dependencias afectadas como review_required.
5. Solicitar aprobación humana.
6. Aplicar solamente la versión aprobada.
```

Esta es una restricción procedimental aplicada por los agentes. No constituye un bloqueo técnico determinista.

## Campos obligatorios por tipo de artefacto

### Brief inicial
- `artifact_id`: `OBJETIVO-{NNN}`
- `artifact_type`: `brief`
- `sources`: requerido si hay documentación existente
- `approval.required`: `true`

### Plan de investigación
- `artifact_id`: `PLAN-INVESTIGACION-{NNN}`
- `artifact_type`: `research_plan`
- `sources`: requerido
- `approval.required`: `true`

### Participante
- `artifact_id`: `PARTICIPANTE-{NNN}`
- `artifact_type`: `participant`
- `approval.required`: `false` (datos anonimizados)

### Fuente
- `artifact_id`: `FUENTE-{NNN}`
- `artifact_type`: `source`
- `approval.required`: `false`

### Entrevista
- `artifact_id`: `ENTREVISTA-{NNN}`
- `artifact_type`: `interview`
- `sources`: requerido
- `approval.required`: `true`
- Campo adicional: `interview_type` (valores permitidos: `discovery`, `validation`, `post_test`, `unspecified`, `legacy`)
  - `discovery` = implementado procedimentalmente
  - `validation` = reservado/documentado para uso futuro
  - `post_test` = reservado/documentado para uso futuro como ENTREVISTA independiente (Modelo B). Actualmente solo Modelo A está implementado (preguntas post-test embebidas en SESION-PRUEBA)
  - `unspecified` = entrevista existente todavía sin clasificar
  - `legacy` = artefacto histórico que no puede migrarse de forma segura
- Campo adicional: `interview_guide_id` (referencia a `GUIA-ENTREVISTA-NNN` cuando exista una guía aprobada)
- Para artefactos antiguos sin `interview_type`, se marca como `unspecified` o `legacy` según corresponda
- Los proyectos existentes pueden migrar incorporando `interview_type: discovery` cuando sea verificable
- La guía `GUIA-ENTREVISTA-NNN` solo se requiere cuando el plan selecciona entrevista como técnica; si el plan no incluye entrevista, no se requiere guía

### Guía de entrevista
- `artifact_id`: `GUIA-ENTREVISTA-{NNN}`
- `artifact_type`: `interview_guide`
- `sources`: requerido
- `research_plan_id`: requerido
- `derived_from`: requerido (referencia a `OBJETIVO-NNN` o `PREGUNTA-NNN`)
- `research_questions`: requerido
- `knowledge_gaps`: requerido
- `approval.required`: `true`
- Condición de requerimiento: solo se requiere cuando el plan de investigación selecciona entrevista como técnica (`research_plan.interview_method includes interview`)
- Campo adicional: `target_profile`
- Campo adicional: `objectives`
- Campo adicional: `estimated_duration`
- Campo adicional: `questions` (lista de preguntas estructuradas)
- Campo adicional: `introduction` (guion de presentación)
- Campo adicional: `consent_script` (script de consentimiento)
- Campo adicional: `closing_questions`
- Campo adicional: `moderator_notes`

### Transcripción
- `artifact_id`: inherido de la entrevista
- `artifact_type`: `transcript`
- `sources`: requerido
- `approval.required`: `true`
- `source_interview_id`: requerido — referencia explícita a `ENTREVISTA-NNN` de origen
- `interview_type`: requerido — heredado de la entrevista asociada (`discovery`, `validation`, `post_test`, `unspecified`, `legacy`)
- La transcripción vincula a su ENTREVISTA de origen mediante `source_interview_id` y `related_artifacts`
- El procesador `transcript-processor` acepta transcripciones vinculadas a cualquier tipo de entrevista (`interview_type`) sin discriminación; preserva el identificador de la fuente y el tipo de entrevista

### Evidencia
- `artifact_id`: `EVIDENCIA-{NNN}`
- `artifact_type`: `evidence`
- `sources`: requerido
- `evidence_origin`: `real` (obligatorio para evidencia)

### Hallazgo
- `artifact_id`: `HALLAZGO-{NNN}`
- `artifact_type`: `finding`
- `sources`: requerido
- `related_artifacts`: debe incluir evidencias relacionadas

### Insight
- `artifact_id`: `INSIGHT-{NNN}`
- `artifact_type`: `insight`
- `sources`: requerido
- `related_artifacts`: debe incluir hallazgos de origen
- `approval.required`: `true`

### Necesidad
- `artifact_id`: `NECESIDAD-{NNN}`
- `artifact_type`: `need`
- `sources`: requerido
- `related_artifacts`: debe incluir insights de origen

### Perfil Persona
- `artifact_id`: `PERSONA-{NNN}`
- `artifact_type`: `persona`
- `sources`: requerido
- `related_artifacts`: debe incluir participantes representados
- `approval.required`: `true`

### Journey Map
- `artifact_id`: `JOURNEY-{NNN}`
- `artifact_type`: `journey_map`
- `sources`: requerido
- `related_artifacts`: debe incluir persona y escenario
- `approval.required`: `true`

### Fase del Journey
- `artifact_id`: `FASE-JOURNEY-{NNN}`
- `artifact_type`: `journey_phase`
- `related_artifacts`: debe incluir journey map padre

### Oportunidad
- `artifact_id`: `OPORTUNIDAD-{NNN}`
- `artifact_type`: `opportunity`
- `related_artifacts`: debe incluir fase del journey o necesidad de origen

### Story Map
- `artifact_id`: `STORY-MAP-{NNN}`
- `artifact_type`: `story_map`
- `related_artifacts`: debe incluir journey map y persona
- `approval.required`: `true`

### Actividad/Backbone
- `artifact_id`: `ACTIVIDAD-{NNN}`
- `artifact_type`: `activity`
- `related_artifacts`: debe incluir story map padre

### Paso del usuario
- `artifact_id`: `PASO-{NNN}`
- `artifact_type`: `step`
- `related_artifacts`: debe incluir actividad padre

### Historia/Card
- `artifact_id`: `HISTORIA-{NNN}`
- `artifact_type`: `story_card`
- `related_artifacts`: debe incluir paso, necesidad u oportunidad de origen

### Release
- `artifact_id`: `RELEASE-{NNN}`
- `artifact_type`: `release`
- `related_artifacts`: debe incluir story map

### Iteración
- `artifact_id`: `ITERACION-{NNN}`
- `artifact_type`: `iteration`
- `related_artifacts`: debe incluir etapa de origen, artefactos afectados y artefactos a reevaluar
- `approval.required`: `false`
- Campos adicionales: `current_stage`, `origin_stage`, `trigger`, `affected_artifacts`, `decision` (`adjust_current_stage` | `return_to_analysis` | `return_to_design` | `close`), `applied_changes`, `re_evaluate`, `iteration_status` (`open` | `adjusting` | `closed`)
- Ningún cambio posterior a evaluación se aplica sin registrar `ITERACION` y, si afecta diseño, `CAMBIO-DISENO`

### Dirección visual
- `artifact_id`: `DIRECCION-VISUAL-{NNN}`
- `artifact_type`: `visual_direction`
- `sources`: requerido
- `related_artifacts`: debe incluir personas y journey maps
- `approval.required`: `true`

### Moodboard
- `artifact_id`: `MOODBOARD-{NNN}`
- `artifact_type`: `moodboard`
- `sources`: requerido
- `related_artifacts`: debe incluir dirección visual y personas
- `approval.required`: `true`

### Fundamentos visuales consolidados
- `artifact_id`: `FUNDAMENTOS-{NNN}`
- `artifact_type`: `visual_foundations`
- `sources`: requerido (moodboard, personas, restricciones)
- `related_artifacts`: debe incluir moodboard, dirección visual y personas
- `approval.required`: `true`
- Contenido mínimo: paleta aproximada, tipografía, escala, accesibilidad, spacing, radios, sombras, foco y tokens.
- Cada valor debe indicar su origen y justificación.
- `PAL`, `TYP`, `A11Y` y `DT` quedan como prefijos heredados para proyectos existentes; los proyectos nuevos usan `FUNDAMENTOS`.

### Descripción y propuesta de pantallas
- `artifact_id`: `PANTALLAS-{NNN}`
- `artifact_type`: `screen_description`
- `sources`: requerido (Story Map, MVP, Personas, Journey, Fundamentos)
- `related_artifacts`: debe incluir Story Map, MVP, personas, journey y fundamentos
- `approval.required`: `true`
- Contenido mínimo: inventario de pantallas, objetivo, historia de origen, layout propuesto, jerarquía, regiones, contenido, componentes en lenguaje natural, estados, interacciones, accesibilidad y criterios de aceptación.
- Puede contener varias pantallas internas; cada pantalla debe tener un nombre estable y una historia vinculada.
- No define componentes atómicos ni tokens nuevos; consume `FUNDAMENTOS`.

### Decisión de diseño
- `artifact_id`: `DECISION-DISENO-{NNN}`
- `artifact_type`: `design_decision`
- `sources`: requerido
- `related_artifacts`: debe incluir fuente de la que se deriva
- `approval.required`: `false`
### Contexto de prototipo y contexto estructural

- `FCTX` y `FHIST` ya no se utilizan.
- El contexto para la herramienta de prototipado se compone desde `FUNDAMENTOS`, `PANTALLAS`, `MAPA-NAVEGACION`, `STORY-MAP` y `MVP`.
- La instrucción `INSTRUCCION-PROTO` debe ser autocontenida: no depende de un contexto maestro separado.
- Si se necesita conservar contexto histórico, se registra en la bitácora y en `CAMBIO-DISENO`/`ITERACION`.
- `ANALISIS-PROTO-NNN` no es un contexto maestro: es el análisis estructural de un snapshot del prototipo descargado.

### Mapa navegacional
- `artifact_id`: `MAPA-NAVEGACION-{NNN}`
- `artifact_type`: `navigation_map`
- `sources`: requerido (Story Map, MVP, Pantallas; `DICTADO-DISENO` en el flujo vigente; `SNAPSHOT-PROTO` y `ANALISIS-PROTO` solo en el flujo legado de Figma Make)
- `related_artifacts`: debe incluir Pantallas, `INSTRUCCION-PROTO`, `PROTOTIPO` y, según el flujo, `DICTADO-DISENO` o `ANALISIS-PROTO`
- `approval.required`: `true`
- Campos adicionales: `map_status` (`proposed` | `verified` | `outdated`), `source_context` (`design` | `design_walkthrough` | `prototype` | `mixed`), `verified_against_prototype`, `source_snapshot`, `related_walkthrough`, `design_mapping` (`pending` | `mapped` | `partial`), `design_coverage` (`not_assessed` | `partial` | `assessed`), `related_prototype`, `related_context`, `verified_routes`, `inferred_transitions`, `pending_transitions`
- El mapa se crea antes de `INSTRUCCION-PROTO` como propuesta y se verifica después de `DICTADO-DISENO` (flujo vigente) o de `ANALISIS-PROTO` (legado).
- Cada nodo debe trazar a al menos una historia y una pantalla.
- Cada transición debe indicar origen, disparador, tipo, destino, condición, evidencia y estado.
- Una ruta declarada no equivale a una pantalla verificada.
- Un componente no equivale a una pantalla.
- Las transiciones confirmadas, inferidas y pendientes deben diferenciarse.
- Un `MAPA-NAVEGACION` aprobado no se sobrescribe; se crea una nueva versión con `supersedes`.
- `MAPA-NAVEGACION` alimenta `PANTALLAS`, `INSTRUCCION-PROTO`, `PLAN-PRUEBA`, `TAREA-PRUEBA` y `EVAL-HEURISTICA`.

### Snapshot de fuente del prototipo (legado Figma Make)
- Flujo legado/opcional: se usa con exports de Figma Make/Magic Patterns. En el flujo vigente con Figma Design, el `DICTADO-DISENO` sustituye este snapshot como evidencia estructural.
- `snapshot_id`: `SNAPSHOT-PROTO-{NNN}` o `SNAPSHOT-PROTO-{AAAAMMDD}-{HHMMSS}`
- `artifact_type`: `prototype_source_snapshot`
- `sources`: no aplica; es una fuente, no un artefacto derivado
- `related_artifacts`: `PROTOTIPO-NNN` cuando exista
- Campos adicionales: `source_type` (`export` | `repository` | `url` | `mixed`), `source_mode` (`zip` | `folder` | `html`), `source_reference`, `source_hash`, `content_hash`, `captured_at`, `files_count`, `size_bytes`, `content_root`, `inventory`, `related_prototype`, `related_context`, `limitations`
- `source_hash` identifica el artefacto de origen; `content_hash` identifica el contenido incluido en el snapshot
- No se sobrescribe: cada export genera un nuevo `SNAPSHOT-PROTO`

### Contexto estructural del prototipo descargado (legado Figma Make)
- Flujo legado/opcional: se usa con exports de Figma Make/Magic Patterns. En el flujo vigente con Figma Design, el `DICTADO-DISENO` es la fuente de estructura y el `ANALISIS-PROTO` no es obligatorio.
- `artifact_id`: `ANALISIS-PROTO-{NNN}`
- `artifact_type`: `prototype_context`
- `sources`: requerido (`PROTOTIPO-NNN`, `INSTRUCCION-PROTO-NNN`, `PANTALLAS-NNN`, `MAPA-NAVEGACION-NNN`, `SNAPSHOT-PROTO-NNN`)
- `related_artifacts`: debe incluir Prototipo, Instrucción, Pantallas, Mapa navegacional y Snapshot
- `approval.required`: `true`
- `evidence_origin`: `mixed`
- Campos adicionales: `source_prototype_id`, `source_prototype_reference`, `source_snapshot_id`, `source_snapshot_hash`, `source_snapshot_origin_hash`, `source_snapshot`, `source_type` (`export` | `repository` | `url` | `mixed`), `analysis_scope` (`full` | `partial`), `analysis_status` (`pending` | `in_progress` | `completed` | `failed`), `output_location`, `route_screens_verified`, `uncertainties_count`, `reconciliation_status` (`pending` | `in_progress` | `completed`), `reconciled_artifacts`, `related_navigation_map`, `related_change`
- Describe únicamente la estructura existente: tecnologías, rutas, pantallas, componentes, transiciones, estados y limitaciones.
- No incluye casos de uso, historias de usuario, tareas, escenarios de prueba, métricas de usabilidad, recomendaciones de rediseño ni funcionalidades propuestas.
- Distingue `confirmed_by_code`, `confirmed_by_design`, `inferred` y `unverifiable`.
- No modifica el código fuente ni instala dependencias.
- Un nuevo snapshot del prototipo genera un nuevo `ANALISIS-PROTO`; no se sobrescribe el anterior.
- Los identificadores `PANTALLA-PROTO-NNN` son locales al análisis y deben mapearse a `PANTALLAS`/`MAPA-NAVEGACION`.
- `ANALISIS-PROTO` no es evidencia de usabilidad ni sustituye `PROTOTIPO`, `PANTALLAS` o una prueba con usuarios.
- La reconciliación con `MAPA-NAVEGACION` y `PANTALLAS` debe registrarse antes de la evaluación.

### Prompt maestro / instrucción de diseño
- `artifact_id`: `INSTRUCCION-PROTO-{NNN}`
- `artifact_type`: `design_prompt` (se conserva el tipo legado `figma_make_instruction` para artefactos existentes)
- `sources`: requerido (FUNDAMENTOS, PANTALLAS, MAPA-NAVEGACION, Story Map, MVP)
- `related_artifacts`: debe incluir fundamentos, pantallas, mapa navegacional, Story Map, MVP, prototipo y `DICTADO-DISENO` cuando exista
- `approval.required`: `true`
- `evidence_origin`: `mixed` (aprobados inferidos + decisión documentada)
- Campos adicionales: `operation_mode` (`create` | `update`), `target_tool` (`figma_design` | `figma_make` | `magic_patterns`), `design_source`, `source_foundations`, `source_screens`, `source_navigation_map`, `related_change`, `supersedes`, `source_prototype_id`, `source_prototype_version`, `copied_at`, `copied_by`, `external_result_reference`
- `target_tool` por defecto es `figma_design`: el prompt maestro es una **idea o brief de diseño**, no el diseño final. El diseño se realiza en Figma Design.
- `figma_make` y `magic_patterns` se conservan como flujo legado/opcional para generar una previsualización desde el prompt.
- Una instrucción aprobada no se sobrescribe; todo cambio genera una nueva versión
- Una iteración genera un nuevo `INSTRUCCION-PROTO-NNN` con `supersedes` a la versión anterior
- `create` se usa únicamente para la creación inicial del prompt maestro
- `update` se usa únicamente para modificaciones selectivas sobre un diseño existente
- `update` requiere un `CAMBIO-DISENO` aprobado
- `update` no repite el contexto completo ni solicita la reconstrucción del diseño
- La primera parte del artefacto es un bloque copiable autocontenido; los metadatos van después de la marca “NO COPIAR”
- El bloque copiable no incluye IDs internos ni instrucciones de trazabilidad
- El prompt maestro no sustituye el diseño, no genera pantallas por sí mismo y no se presenta como evidencia de usabilidad
- La estructura real del diseño se obtiene del `DICTADO-DISENO`, no del prompt maestro

### Recorrido y dictado del diseño (`DICTADO-DISENO`)
- `artifact_id`: `DICTADO-DISENO-{NNN}`
- `artifact_type`: `design_walkthrough`
- `sources`: requerido (`PROTOTIPO`, `INSTRUCCION-PROTO`, `PANTALLAS`, `MAPA-NAVEGACION`; `FUNDAMENTOS` cuando aplique)
- `related_artifacts`: debe incluir Prototipo, Prompt maestro, Pantallas, Mapa navegacional, Plan de prueba y Tareas de prueba
- `approval.required`: `true`
- `evidence_origin`: `mixed` (diseño humano + narración/registro del recorrido)
- Campos adicionales: `design_source`, `design_tool` (`figma_design`), `walkthrough_type` (`narrated` | `written` | `mixed`), `walkthrough_date`, `walkthrough_by`, `reconciliation_status` (`pending` | `in_progress` | `completed`), `related_navigation_map`, `related_prototype`, `related_plan`, `screens`, `transitions`, `components`, `design_decisions`, `deviations`, `test_scenarios`, `open_questions`, `unverifiable`
- Contenido mínimo: identificación y fuente, guion del recorrido, inventario de pantallas y estados, navegación y transiciones, componentes y patrones, decisiones de diseño, diferencias con `PANTALLAS`/`MAPA-NAVEGACION`, escenarios de prueba habilitados, preguntas abiertas y handoff.
- El `DICTADO-DISENO` describe el diseño **realizado** en Figma Design, no el diseño propuesto en `PANTALLAS` ni el prompt maestro.
- No es una evaluación de usabilidad ni una prueba con usuarios; es la lectura estructurada del diseño.
- No se inventan pantallas, rutas, estados ni decisiones que no aparezcan en el recorrido o en la fuente de Figma Design.
- Cada pantalla y transición debe declarar su evidencia: `observed_in_figma`, `narrated`, `inferred` o `unverifiable`.
- El `DICTADO-DISENO` alimenta `MAPA-NAVEGACION`, `PLAN-PRUEBA` y `TAREA-PRUEBA`.
- Un `DICTADO-DISENO` aprobado no se sobrescribe; se crea una nueva versión con `supersedes`.
- Un nuevo recorrido del diseño genera un nuevo `DICTADO-DISENO`; no se reutiliza el anterior.

### Cambio de diseño
- `artifact_id`: `CAMBIO-DISENO-{NNN}`
- `artifact_type`: `design_change`
- `sources`: requerido
- `related_artifacts`: debe incluir fundamentos, pantallas y artefactos afectados
- `approval.required`: `true`
- `evidence_origin`: `mixed` (fundamentos inferidos + solicitud/decisión documentada)
- Campos adicionales: `change_status`, `source_request`, `source_artifacts`, `source_evidence`, `source_screens`, `target_tool` (`figma_design` | `figma_make` | `magic_patterns`), `target_prototype`, `change_scope`, `preserve`, `requested_changes`, `prohibited_changes`, `verification_criteria`
- `affected_artifacts` representa elementos que podrían requerir nueva versión
- `preserve` representa elementos que no deben modificarse
- La existencia de una relación no significa que todos los artefactos relacionados deban modificarse
- El análisis de impacto debe distinguir entre `affected`, `preserved` y `not_applicable`
- Solo los artefactos realmente afectados se versionan
- En el flujo vigente, el cambio se aplica en Figma Design; el nuevo `DICTADO-DISENO` verifica el resultado. Figma Make/Magic Patterns quedan como legado.
- Ningún cambio se envía a Figma Design, Figma Make o Magic Patterns sin aprobación

### Prototipo de diseño registrado
- `artifact_id`: `PROTOTIPO-{NNN}`
- `artifact_type`: `prototype_record`
- `sources`: requerido (`INSTRUCCION-PROTO-NNN`, `PANTALLAS-NNN`; `DICTADO-DISENO-NNN` en el flujo vigente; `SNAPSHOT-PROTO-NNN` solo en el flujo legado)
- `related_artifacts`: debe incluir prompt maestro, pantallas, `DICTADO-DISENO` y plan de evaluación
- `approval.required`: `true`
- Campos adicionales: `supersedes`, `source_instruction_id`, `source_instruction_version`, `source_screens`, `source_change_id`, `source_snapshot_id`, `source_snapshot_hash`, `source_walkthrough_id`, `external_reference`, `external_tool` (`figma_design` | `figma_make` | `magic_patterns`), `external_created_at`, `confirmed_by`, `confirmed_at`, `modified_elements`, `preserved_elements`, `prototype_context_id`, `prototype_context_status`, `route_verification_status`, `design_status` (`draft` | `designed` | `walkthrough_pending` | `walkthrough_completed`)
- `PROTOTIPO-001` no se sobrescribe; una actualización genera una nueva versión o registro `PROTOTIPO-002`
- La nueva versión referencia el prototipo base, el `CAMBIO-DISENO` y el nuevo prompt maestro o `DICTADO-DISENO`
- Registra qué elementos fueron modificados y cuáles preservados
- Mantiene el estado `pending_verification` hasta que una persona revise el resultado
- `applied` no equivale a `verified`
- `declared` corresponde a lo esperado por el prompt maestro/`PANTALLAS`; `observed` a lo confirmado en el `DICTADO-DISENO`; `verified` a lo confirmado visualmente por una persona.
- En el flujo vigente, el prototipo es el diseño de Figma Design; `SNAPSHOT-PROTO` y `ANALISIS-PROTO` son legado/opcionales.
- `DICTADO-DISENO` no valida usabilidad; describe la estructura y las decisiones del diseño.

### Plan de prueba de usabilidad
- `artifact_id`: `PLAN-PRUEBA-{NNN}`
- `artifact_type`: `usability_test_plan`
- `sources`: requerido (prototipo, pantallas, persona, `DICTADO-DISENO` y `MAPA-NAVEGACION`; `ANALISIS-PROTO` solo en el flujo legado)
- `related_artifacts`: debe incluir prototipo, pantallas, persona, `DICTADO-DISENO`, `MAPA-NAVEGACION` y, si aplica, `ANALISIS-PROTO`
- `approval.required`: `true`
- Campos adicionales: `evaluation_target` (`figma_design_prototype` | `prototype` | `screen_description` | `mixed`), `design_source`, `related_prototype`, `related_screens`, `related_persona`, `related_walkthrough`, `related_prototype_context`, `related_navigation_map`
- Si `DICTADO-DISENO` o `MAPA-NAVEGACION` no están en estado `approved`, no se crea el plan de prueba en el flujo vigente.
- En el flujo legado, la compuerta equivalente exige `ANALISIS-PROTO` y `MAPA-NAVEGACION` aprobados.

### Tarea de usabilidad
- `artifact_id`: `TAREA-PRUEBA-{NNN}`
- `artifact_type`: `usability_task`
- `sources`: requerido (plan, stories, pantallas, `MAPA-NAVEGACION`; `DICTADO-DISENO` en el flujo vigente; `ANALISIS-PROTO` solo en el flujo legado)
- `related_artifacts`: debe incluir plan, stories, pantallas, rutas de `MAPA-NAVEGACION` y, según el flujo, `DICTADO-DISENO` o `ANALISIS-PROTO`
- `approval.required`: `true`
- Campos adicionales: `related_plan`, `source_stories`, `source_screens`, `source_routes`, `related_walkthrough`, `related_journey_phases`, `route_verification_status`
- Las tareas no deben afirmar que una ruta existe si `DICTADO-DISENO`/`MAPA-NAVEGACION` (o `ANALISIS-PROTO` en el flujo legado) no la verificaron.

### Protocolo de moderación
- `artifact_id`: `PROTOCOLO-{NNN}`
- `artifact_type`: `moderation_protocol`
- `sources`: requerido (plan)
- `related_artifacts`: debe incluir plan
- `approval.required`: `true`
- Campos adicionales: `related_plan`

### Sesión de prueba de usabilidad
- `artifact_id`: `SESION-PRUEBA-{NNN}`
- `artifact_type`: `usability_session`
- `sources`: requerido (plan, protocolo, prototipo, participante)
- `related_artifacts`: debe incluir plan, protocolo, prototipo, pantallas y participante
- `approval.required`: `false`
- Campos adicionales: `related_plan`, `related_protocol`, `related_prototype`, `related_screens`, `related_participant`

### Evaluación heurística
- `artifact_id`: `EVAL-HEURISTICA-{NNN}`
- `artifact_type`: `heuristic_evaluation`
- `sources`: requerido (pantallas, prototipo, fundamentos, `ANALISIS-PROTO` y `MAPA-NAVEGACION` cuando existan)
- `related_artifacts`: debe incluir pantallas, prototipo, plan de evaluación, `ANALISIS-PROTO` y `MAPA-NAVEGACION`
- `approval.required`: `true`
- Campos adicionales: `evaluation_target` (`screen_description` | `prototype` | `mixed`), `related_screens`, `related_prototype`, `related_prototype_context`, `related_navigation_map`, `heuristics_used`, `findings`, `severity_scale`
- Cada hallazgo debe incluir heurística, evidencia, pantalla, severidad y recomendación
- No se considera prueba con usuarios; complementa la evaluación

### Recomendación UX
- `artifact_id`: `RECOMENDACION-{NNN}`
- `artifact_type`: `ux_recommendation`
- `sources`: requerido (sesiones, evaluación heurística, pantallas)
- `related_artifacts`: debe incluir hallazgos, pantallas, prototipo e iteración
- `approval.required`: `true`
- Campos adicionales: `priority` (`critical` | `high` | `medium` | `low`), `evidence`, `affected_screens`, `proposed_change`, `status` (`open` | `accepted` | `rejected` | `implemented` | `verified`), `related_iteration`
- Debe poder convertirse en `CAMBIO-DISENO` o `ITERACION` sin perder evidencia
