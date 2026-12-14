---
artifact_id: "ITERACION-005"
artifact_type: "iteration"
title: "Iteración 2 — Requisitos: brief de negocio, roadmap de specs, formato de requisitos y preinvestigación comparativa"
version: "0.9.0"
status: draft
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-11T00:00:00Z"
current_stage: "design"
origin_stage: "evaluation"
product_iteration: 2
product_iteration_name: "Requisitos"
product_iteration_scope_source: "FUENTE-001"
product_iteration_predecessor: "ITERACION-004"
product_iteration_next: 3
trigger: "La sesión formativa SESION-PRUEBA-001 dejó preguntas abiertas sobre contexto, affordances, aprobación y confirmación; el PO pidió una nueva entrevista y añadió una observación sobre el brief de negocio y el formato de requisitos para un citizen developer."
affected_artifacts: ["OBJETIVO-001", "PLAN-INVESTIGACION-002", "GUIA-ENTREVISTA-002", "FUENTE-003", "FUENTE-004", "FUENTE-005", "FUENTE-006", "INSIGHT-002", "INSIGHT-003", "INSIGHT-004", "NECESIDAD-003", "NECESIDAD-004", "OPORTUNIDAD-001", "OPORTUNIDAD-002", "PERSONA-001", "JOURNEY-001", "MVP", "STORY-MAP-001", "CAMBIO-DISENO-004", "CAMBIO-DISENO-005", "CAMBIO-DISENO-006", "INSTRUCCION-PROTO-003", "INSTRUCCION-PROTO-004", "PANTALLAS-001", "MAPA-NAVEGACION-001", "PROTOTIPO-001", "PROTOTIPO-002", "ANALISIS-PROTO-002", "PLAN-PRUEBA-002"]
decision: "return_to_analysis"
applied_changes: ["Se abre una ronda de investigación de seguimiento", "Se convierte la entrevista en una preinvestigación comparativa de 90 minutos", "Se preparan opciones A/B/C para el análisis del negocio y para el brief", "Se incorpora benchmarking y teoría aplicada en FUENTE-002", "Se registra la observación del PO en FUENTE-003", "Se documenta la investigación sobre brief, requisitos y SDD en FUENTE-004", "Se documenta la comparación de frameworks SDD en FUENTE-005", "Se registran las respuestas del PO sobre roadmap, módulos, EARS y vista previa en FUENTE-006", "Se prepara el plan PLAN-INVESTIGACION-002", "Se prepara la guía GUIA-ENTREVISTA-002", "Se sintetizan los hallazgos 006–009 en INSIGHT-002", "Se documenta la brecha de alcance MVP/despliegue en INSIGHT-003", "Se documenta la brecha de brief y requisitos en INSIGHT-004", "Se formula NECESIDAD-003", "Se formula NECESIDAD-004", "Se propone OPORTUNIDAD-001 con soluciones priorizadas", "Se propone OPORTUNIDAD-002 con brief y especificación por funcionalidad", "Se prepara el borrador CAMBIO-DISENO-004 sin enviarlo a Figma Make", "Se propone CAMBIO-DISENO-005 para roadmap, módulos y vista previa", "Se prepara INSTRUCCION-PROTO-003 como borrador", "Se completa el contexto de transformación del prototipo y la compuerta de preparación de la prueba en CAMBIO-DISENO-005 e INSTRUCCION-PROTO-003", "Se alinea el cronograma con cuatro bloques de dos semanas", "Se ajusta el contenido de P-02 con 9 bloques y compuerta 6/6, se redefine P-03 como roadmap y P-04 como detalle del módulo, y se propone el flujo P-03 ⇄ P-04 y P-03 → P-05", "Se registra CAMBIO-DISENO-006 como consolidación del 2026-11-11", "Se actualiza PANTALLAS-001 a v0.4.0 con P-00, brief WYSIWYG de 6 bloques, roadmap por capas, spec en acordeón, P-05 Implementación y P-06 Vista previa", "Se actualizan PERSONA-001, JOURNEY-001 y STORY-MAP-001 con el flujo consolidado y el dominio de ejemplo de barbería", "Se actualiza MVP a v0.2.0 con alcance de vista previa sin código ni despliegue", "Se actualiza MAPA-NAVEGACION-001 a v1.3.0 con P-00 y el acordeón", "Se crea INSTRUCCION-PROTO-004 y se marca INSTRUCCION-PROTO-003 como histórica", "Se alinean CAMBIO-DISENO-004 v0.6.0 y CAMBIO-DISENO-005 v0.4.0 con la consolidación"]
re_evaluate: ["OBJETIVO-001", "PERSONA-001", "JOURNEY-001", "STORY-MAP-001", "MVP", "PANTALLAS-001", "MAPA-NAVEGACION-001", "PROTOTIPO-001", "PROTOTIPO-002", "ANALISIS-PROTO-002", "PLAN-PRUEBA-002"]
iteration_status: "open"
sources: ["SESION-PRUEBA-001", "SESION-PRUEBA-001-analisis", "FUENTE-001", "FUENTE-002", "FUENTE-003", "FUENTE-004", "FUENTE-005", "FUENTE-006", "HALLAZGO-006", "HALLAZGO-007", "HALLAZGO-008", "HALLAZGO-009", "RECOMENDACION-001", "RECOMENDACION-002", "RECOMENDACION-003", "RECOMENDACION-004", "INSIGHT-003", "INSIGHT-004", "NECESIDAD-004", "OPORTUNIDAD-002"]
related_artifacts: ["ITERACION-004", "SESION-PRUEBA-001", "FUENTE-001", "FUENTE-002", "FUENTE-003", "FUENTE-004", "FUENTE-005", "FUENTE-006", "PLAN-INVESTIGACION-002", "GUIA-ENTREVISTA-002", "INSIGHT-002", "INSIGHT-003", "INSIGHT-004", "NECESIDAD-003", "NECESIDAD-004", "OPORTUNIDAD-001", "OPORTUNIDAD-002", "PERSONA-001", "JOURNEY-001", "MVP", "STORY-MAP-001", "CAMBIO-DISENO-004", "CAMBIO-DISENO-005", "CAMBIO-DISENO-006", "INSTRUCCION-PROTO-003", "INSTRUCCION-PROTO-004", "PANTALLAS-001", "MAPA-NAVEGACION-001", "PROTOTIPO-001"]
tags: ["iteracion", "iteracion-2", "requisitos", "brief", "funcionales", "no-funcionales", "spec-driven", "investigacion", "analisis", "aclaracion", "KOSMO"]

approval:
  required: false
  status: not_required
  reviewed_by: null
  reviewed_at: null
  comments: "Iteración abierta para investigar y analizar; no implica aprobación de la preinvestigación ni del cambio de diseño."
  requested_changes: []

change_history:
  - version: "0.9.0"
    changed_at: "2026-11-11T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se registra la consolidación de diseño del 2026-11-11 y se actualizan PANTALLAS-001, MAPA-NAVEGACION-001, PERSONA-001, JOURNEY-001, STORY-MAP-001, MVP, CAMBIO-DISENO-004, CAMBIO-DISENO-005, CAMBIO-DISENO-006 e INSTRUCCION-PROTO-004 como borradores."
    previous_status: "draft"
  - version: "0.8.1"
    changed_at: "2026-11-07T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se ajusta el contenido de las pantallas: brief de P-02 en 9 bloques con compuerta 6/6, roadmap P-03 con origen en el brief y razón MVP, detalle P-04 por funcionalidad/spec y flujo P-03 ⇄ P-04. Se actualizan CAMBIO-DISENO-004, CAMBIO-DISENO-005, INSTRUCCION-PROTO-003, PANTALLAS-001 y MAPA-NAVEGACION-001 como borradores."
    previous_status: "draft"
  - version: "0.7.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorporan las respuestas del PO de FUENTE-006: roadmap como pantalla propia, módulos con overview y dependencias, aprobación por funcionalidad, EARS con todos los campos, vista previa con tareas internas y despliegue diferido. Se preparan CAMBIO-DISENO-005 e INSTRUCCION-PROTO-003 como borradores."
    previous_status: "draft"
  - version: "0.6.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorpora FUENTE-005: comparación de frameworks de spec-driven development y matriz de justificación del flujo brief → roadmap → specs. Se añade la pregunta sobre el roadmap como paso propio y las hipótesis H13–H16."
    previous_status: "draft"
  - version: "0.5.0"
    changed_at: "2026-10-30T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorpora la observación FUENTE-003 y la investigación FUENTE-004. La iteración amplía su alcance al brief de negocio y al formato de requisitos funcionales/no funcionales, con trazabilidad hacia el MVP y la generación. La sesión pasa a 90 minutos."
    previous_status: "draft"
  - version: "0.4.0"
    changed_at: "2026-10-29T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorpora FUENTE-002 para fundamentar las opciones de solución con benchmarking y teoría aplicada."
    previous_status: "draft"
  - version: "0.3.0"
    changed_at: "2026-10-28T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se adopta una preinvestigación comparativa de 60 minutos y un cronograma de cuatro bloques de dos semanas."
    previous_status: "draft"
  - version: "0.2.0"
    changed_at: "2026-10-28T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se formaliza como iteración 2 (Requisitos) de KOSMO Lite y se amplía la investigación a las iteraciones 1 y 3."
    previous_status: "draft"
---

# Iteración 2 — Requisitos: preinvestigación comparativa, roadmap de specs y cierre del negocio

## 1. Identificación

- **ID:** `ITERACION-005`
- **Etapa actual:** research
- **Etapa de origen:** evaluation
- **Fecha de apertura:** 2026-10-28
- **Última actualización:** 2026-11-05
- **Responsable:** opencode
- **Iteración previa:** `ITERACION-004` (pasa a `adjusting`)
- **Iteración de producto:** 2 de 3 — Requisitos
- **Fuente del alcance:** `FUENTE-001`

### Ubicación en las tres iteraciones de KOSMO Lite

| Iteración | Foco | Artefactos de referencia | Estado en esta ronda |
|-----------|------|--------------------------|----------------------|
| 1 | Refinamiento inicial: comprender la necesidad | `SESION-PRUEBA-001`, `HALLAZGO-006`–`009`, `PERSONA-001`, `JOURNEY-001` | Base de evidencia disponible; cierre sujeto a aprobación humana |
| 2 | Brief de negocio y requisitos, sin diagramas | `ITERACION-005`, `PLAN-INVESTIGACION-002`, `GUIA-ENTREVISTA-002`, `FUENTE-003`, `FUENTE-004`, `FUENTE-005` | En preparación; preinvestigación de 90 minutos pendiente |
| 3 | Generación de código y despliegue | `MVP`, `STORY-MAP-001`, `PANTALLAS-001` | Investigación documental y preguntas preparadas; no diseñada |

> La iteración 1 no se declara aprobada. Se considera una base suficiente para iniciar requisitos, con las limitaciones de `SESION-PRUEBA-001` y las aprobaciones pendientes.

## 2. Disparador

- **Tipo:** evaluación + solicitud del PO
- **Evidencia:** `SESION-PRUEBA-001`, `HALLAZGO-006`–`HALLAZGO-009`, `RECOMENDACION-001`–`RECOMENDACION-004`, `FUENTE-001`
- **Descripción:** la sesión formativa permitió completar el flujo, pero dejó preguntas abiertas sobre cuatro frentes: qué contexto es suficiente, qué hacen los controles, cómo se distingue guardar de aprobar y cuándo se habilita la confirmación de funcionalidades. El PO pidió una nueva conversación para aclarar estos puntos y, después, solicitar cambios al prototipo. En la ronda actual añadió una observación: la Etapa 1 necesita un brief más amplio y la Etapa 2 necesita un formato de requisitos funcionales/no funcionales comprensible para un citizen developer, conectado con el MVP y la generación basada en specs. La ronda se concreta como preinvestigación comparativa de 90 minutos.

## 3. Alcance

### Incluido

- Sintetizar la evidencia existente de `SESION-PRUEBA-001` y el feedback de alcance `FUENTE-001`.
- Registrar la observación del PO sobre el brief y el formato de requisitos (`FUENTE-003`).
- Investigar documentalmente qué información aporta valor a un brief de negocio y qué formatos de requisitos existen para citizen developers (`FUENTE-004`).
- Comparar frameworks de spec-driven development y justificar el flujo brief → roadmap → specs con criterios y fuentes (`FUENTE-005`).
- Registrar las respuestas del PO sobre roadmap, módulos, overview, EARS, aprobación, despliegue y evidencia documental (`FUENTE-006`).
- Formular hipótesis de solución a partir de `HALLAZGO-006`–`009` y de `FUENTE-003`/`FUENTE-004`.
- Fundamentar las opciones con benchmarking y teoría aplicada (`FUENTE-002`, `FUENTE-004`), sin tratarlas como evidencia de usuario.
- Preparar una preinvestigación comparativa con `PARTICIPANTE-001` para elegir opciones, aclarar información y validar las soluciones propuestas.
- Dejar preparado un borrador de `CAMBIO-DISENO-004` para brief y requisitos, y un borrador de `CAMBIO-DISENO-005` para roadmap, módulos y vista previa.
- Preparar `INSTRUCCION-PROTO-003` como borrador, sin enviarla a Figma Make.
- Actualizar la trazabilidad y los artefactos de análisis afectados.

### Excluido

- Ejecutar la preinvestigación sin un moderador humano.
- Inventar respuestas, evidencias o decisiones del PO.
- Modificar el prototipo o enviar cambios a Figma Make.
- Rediseñar P-01 o P-05; P-03 y P-04 se reorganizan solo como propuesta en `CAMBIO-DISENO-005`.
- Incluir coordinación de horarios o reuniones (`FUENTE-001`).
- Incluir diagramas en la fase de requisitos (`FUENTE-001`).
- Incluir despliegue o edición de tareas por el citizen developer en esta ronda.

### 3.1 Cobertura de las tres iteraciones

| Iteración | Qué se necesita aclarar | Dónde se investiga |
|-----------|-------------------------|--------------------|
| 1 — Refinamiento | Qué evidencia indica que la necesidad está suficientemente comprendida y qué información debe conservarse | `PREGUNTA-017`, `PREGUNTA-018`; bloque D de la guía |
| 2 — Brief | Qué información aporta valor, cuál es el mínimo suficiente, cómo capturarla y qué actores pertenecen a cada etapa | `PREGUNTA-023`–`026`; bloque A de la guía |
| 2 — Requisitos | Contexto suficiente, formato de requisito, funcionales/no funcionales, campos de “listo para construir”, unidad de spec, semántica de acciones, guardar/aprobar, compuerta y prioridades | `PREGUNTA-009`–`016`, `PREGUNTA-027`–`030`; bloques B y C de la guía |
| 3 — Generación y despliegue | Cómo se marca el MVP, qué se genera, qué evidencia da confianza, qué espera ver el usuario, cómo se previsualiza y qué señales de éxito o error necesita | `PREGUNTA-031`, `PREGUNTA-019`–`022`; bloques E y cierre de la guía |

### 3.2 Investigación documental de las otras iteraciones

Se revisaron `FUENTE-001`, `SESION-PRUEBA-001`, `MVP`, `STORY-MAP-001`, `PANTALLAS-001` y `ANALISIS-PROTO-001` para derivar preguntas, no para afirmar hallazgos.

| Iteración | Observación documental | Implicación para la preinvestigación |
|-----------|------------------------|--------------------------------|
| 1 | El refinamiento ya produjo problema, persona, journey y señales de uso; no hay aprobación formal | Preguntar qué evidencia considera suficiente el PO para cerrar la iteración y qué debe conservarse |
| 2 — Brief | `PANTALLAS-001` ya tiene 13 secciones, pero no está claro el mínimo suficiente ni la relación con los tres bloques visibles; `FUENTE-004` identifica bloques de valor | Preguntar qué información es imprescindible, recomendada u opcional, y cómo capturarla |
| 2 — Requisitos | La fase debe evitar diagramas y terminar en requisitos verificables; `FUENTE-004` compara ficha, historia y lenguaje natural guiado | Preguntar por formato, campos, funcionales/no funcionales y criterio de “listo para construir” |
| 2 — SDD | Kiro y Spec Kit muestran el patrón spec → requisitos → tareas → implementación; Böckeler advierte sobre sobrecarga y falsa sensación de control | Preguntar si la spec por funcionalidad es la unidad adecuada y cómo se conecta con el MVP |
| 2 — Roadmap y SDD | `FUENTE-005` confirma que el patrón común empieza en la spec y que el brief y el roadmap de specs no son estándar; OpenSpec aporta el cambio por capacidad | Validar el roadmap como paso propio, sus dependencias y el detalle visible para el citizen developer |
| 3 | La generación y el despliegue aún no tienen flujo, estados ni criterios de éxito documentados | Preguntar qué espera ver, qué significa “funcional”, qué evidencia da confianza y qué errores deben ser visibles |

> Esta revisión es **investigación documental**, no evidencia de usuario. Sus inferencias deben validarse en la preinvestigación.

### 3.3 Benchmarking y teoría aplicada

`FUENTE-002` revisa patrones de formularios, wizards, divulgación progresiva, estados, guardado, revisión y accesibilidad. `FUENTE-004` revisa marcos de brief, formatos de requisitos, calidad de software y spec-driven development. `FUENTE-005` compara en profundidad Spec Kit, Kiro, OpenSpec, BMAD, Tessl, EARS e ISO 29148 contra el flujo del PO. Su función es fundamentar las opciones A/B/C y las soluciones S1–S10, no elegir por el PO.

| Tema | Aporte documental | Límite |
|------|-------------------|--------|
| Brief de negocio | Product Vision Board, Lean Canvas, Project Charter/BABOK e ISO 29148 aportan visión, problema, actores, valor, metas, reglas, alcance y restricciones | No hay un mínimo universal; la preferencia del PO se valida en Q19–Q22 |
| Análisis del negocio | Estructura, progreso y divulgación progresiva reducen carga, pero pueden aumentar pasos | La preferencia del PO se valida en Q01–Q04 |
| Formato de requisito | Ficha, historia + criterios y lenguaje natural guiado tienen trade-offs de esfuerzo, claridad y verificabilidad | La preferencia del PO se valida en Q23–Q25 |
| Funcionales/no funcionales | ISO 25010 ofrece un vocabulario de calidad que debe traducirse a lenguaje simple | No se adopta hasta Q24 |
| Spec-driven development | Kiro y Spec Kit muestran el patrón spec → requisitos → tareas → implementación; Böckeler advierte sobre sobrecarga y falsa sensación de control | Se valida en Q26–Q28 |
| Roadmap de specs | `FUENTE-005` muestra que ningún framework convierte el roadmap en artefacto estándar; las dependencias suelen vivir en tareas o historias | Se valida como paso propio de KOSMO; no se presenta como práctica estándar |
| Acciones | Etiquetas textuales y patrones consistentes reducen ambigüedad | No se puede afirmar que una etiqueta funcione sin la sesión |
| Guardar vs aprobar | Guardar protege el borrador; aprobar es un compromiso distinto | Requiere estado visible y acciones separadas |
| Compuerta | Mostrar pendientes y permitir revisión es más explicable que solo deshabilitar | No se adopta hasta Q09 |
| Retorno | Preservar el trabajo reduce el riesgo percibido | Se valida con Q13 |

> El benchmarking es **investigación secundaria**, no evidencia de usuario. No cierra la iteración 1 ni sustituye la preinvestigación.

### 3.4 Brecha de alcance detectada

`FUENTE-001` incluye el despliegue en la iteración 3, pero `MVP` y `STORY-MAP-001` excluyen `HISTORIA-014` (descarga/despliegue). La discrepancia se registra en `INSIGHT-003` y se lleva a la preinvestigación como decisión de alcance. No se modifica el MVP por inferencia.

### 3.5 Cronograma de cuatro bloques de dos semanas

> Supuesto de planificación relativo; las fechas absolutas quedan pendientes de confirmación.

| Bloque | Semanas | Foco | Estado |
|--------|---------|------|--------|
| 1 | 1–2 | Refinamiento inicial | Completado como base de evidencia |
| 2 | 3–4 | Requisitos y comprensión del negocio | En curso; semana 1 de 2 |
| 3 | 5–6 | Generación | No iniciado |
| 4 | 7–8 | Despliegue y cierre | No iniciado |

La preinvestigación se ejecuta en la semana 1 del bloque 2. La semana 2 se reserva para procesar decisiones, actualizar requisitos y ajustar `CAMBIO-DISENO-004`.

## 4. Artefactos afectados

| Artefacto | ID | Impacto | Acción |
|-----------|-----|---------|--------|
| Plan de investigación | `PLAN-INVESTIGACION-002` | affected | Actualizado a 90 minutos y ampliado a brief/requisitos |
| Guía de preinvestigación | `GUIA-ENTREVISTA-002` | affected | Actualizada con bloques A/B y Q19–Q29; pendiente de aprobación |
| Observación del PO | `FUENTE-003` | affected | Registrada; no es evidencia de usabilidad |
| Benchmarking | `FUENTE-002` | affected | Documentado; informa opciones y guía |
| Brief, requisitos y SDD | `FUENTE-004` | affected | Documentado; informa opciones y guía |
| Frameworks SDD y roadmap | `FUENTE-005` | affected | Documentado; informa la justificación del flujo y el prototipo low-fi |
| Insight | `INSIGHT-002` | affected | Creado desde los hallazgos 006–009 |
| Insight de alcance | `INSIGHT-003` | affected | Brecha MVP/iteración 3 documentada; decisión pendiente |
| Insight de brief, roadmap y requisitos | `INSIGHT-004` | affected | Ampliado desde `FUENTE-003`, `FUENTE-004` y `FUENTE-005` |
| Necesidad | `NECESIDAD-003` | affected | Creada desde `INSIGHT-002` |
| Necesidad de brief y requisitos | `NECESIDAD-004` | affected | Creada desde `INSIGHT-004` |
| MVP | `MVP` | affected | Revisar si el despliegue entra en la iteración 3 y cómo se marca el MVP |
| Story Map | `STORY-MAP-001` | affected | Revisar `HISTORIA-014`/`015` si cambia el alcance |
| Oportunidad | `OPORTUNIDAD-001` | affected | Creada con soluciones priorizadas |
| Oportunidad de brief, roadmap y requisitos | `OPORTUNIDAD-002` | affected | Creada con S6–S11 |
| Cambio de diseño | `CAMBIO-DISENO-004` | affected | Borrador ampliado; no enviado |
| Pantallas | `PANTALLAS-001` | affected | Revisar si el PO aprueba los cambios |
| Mapa navegacional | `MAPA-NAVEGACION-001` | preserved | Sin cambios de navegación propuestos |
| Prototipo | `PROTOTIPO-001` | preserved | No se modifica en esta iteración |

## 5. Decisión

- **Decisión:** `return_to_analysis`
- **Justificación:** antes de modificar el prototipo se necesita aclarar y validar la información con el usuario. La iteración vuelve a investigación y análisis para no convertir recomendaciones no validadas en cambios de diseño.
- **Etapa a la que se vuelve:** research → analysis

## 6. Plan de trabajo

| # | Actividad | Salida | Estado |
|---|-----------|--------|--------|
| 1 | Sintetizar evidencia de la sesión y del feedback de alcance | `INSIGHT-002` | completado |
| 2 | Formular la necesidad de claridad del flujo | `NECESIDAD-003` | completado |
| 3 | Proponer soluciones priorizadas | `OPORTUNIDAD-001` | completado |
| 4 | Preparar el plan de preinvestigación comparativa | `PLAN-INVESTIGACION-002` | completado |
| 5 | Preparar la guía de preinvestigación | `GUIA-ENTREVISTA-002` | completado |
| 6 | Investigar documentalmente las iteraciones 1 y 3 | Cobertura en el plan y la guía | completado |
| 7 | Diseñar el kit de opciones A/B/C y preguntas focalizadas | Opciones, matriz y banco de preguntas | completado |
| 8 | Alinear el cronograma de cuatro bloques de dos semanas | Cronograma en iteración y plan | completado |
| 9 | Registrar la observación del PO sobre brief y requisitos | `FUENTE-003` | completado |
| 10 | Investigar brief, formatos de requisitos y SDD | `FUENTE-004` | completado |
| 11 | Sintetizar la brecha de brief y requisitos | `INSIGHT-004` | completado |
| 12 | Formular la necesidad de brief y requisitos | `NECESIDAD-004` | completado |
| 13 | Proponer soluciones S6–S10 | `OPORTUNIDAD-002` | completado |
| 14 | Ampliar el plan a 90 minutos y las preguntas 023–033 | `PLAN-INVESTIGACION-002` v0.6.0 | completado |
| 15 | Ampliar la guía con bloques A/B y Q19–Q29 | `GUIA-ENTREVISTA-002` v0.6.0 | completado |
| 16 | Revisar y aprobar plan y guía | Aprobación humana | pendiente |
| 17 | Ejecutar la preinvestigación con `PARTICIPANTE-001` | `ENTREVISTA-002` + transcripción | pendiente |
| 18 | Procesar decisiones y actualizar hallazgos | `EVIDENCIA-017`+ / hallazgos | pendiente |
| 19 | Decidir la brecha de despliegue de `INSIGHT-003` | `MVP` v0.2.0 y `STORY-MAP-001` v0.3.0 formalizan el aplazamiento | completado (borrador) |
| 20 | Aprobar o ajustar los cambios de diseño | `CAMBIO-DISENO-004`, `CAMBIO-DISENO-005` y `CAMBIO-DISENO-006` | pendiente |
| 21 | Generar la instrucción y actualizar el prototipo | `INSTRUCCION-PROTO-004` + `PROTOTIPO-002` | parcial: instrucción en borrador; prototipo sin actualizar |
| 22 | Documentar la comparación de frameworks SDD y la matriz de justificación (en paralelo a la validación) | `FUENTE-005` + `docs/matriz-justificacion-flujo-sdd.md` | completado |
| 23 | Registrar las respuestas del PO sobre roadmap, módulos, EARS y vista previa | `FUENTE-006` | completado |
| 24 | Actualizar análisis con las decisiones del PO | `INSIGHT-003`, `INSIGHT-004`, `NECESIDAD-004`, `OPORTUNIDAD-002` | completado |
| 25 | Proponer el cambio de diseño de roadmap, módulos y vista previa | `CAMBIO-DISENO-005` | completado (borrador) |
| 26 | Preparar la instrucción de actualización | `INSTRUCCION-PROTO-003` | completado (borrador) |
| 27 | Completar el contexto de transformación y la compuerta de prueba | `CAMBIO-DISENO-005` v0.3.0 + `INSTRUCCION-PROTO-003` v0.3.0 | completado (borrador) |
| 28 | Ajustar el brief, el roadmap y el flujo a la investigación y a las necesidades | `PANTALLAS-001` v0.3.0 + `CAMBIO-DISENO-004` v0.5.0 + `MAPA-NAVEGACION-001` v1.2.0 | completado (borrador) |
| 29 | Consolidar P-00, brief WYSIWYG, capas, acordeón y preview | `CAMBIO-DISENO-006` v0.1.0 | completado (borrador) |
| 30 | Actualizar pantallas, navegación, persona, journey, story map y MVP | `PANTALLAS-001` v0.4.0, `MAPA-NAVEGACION-001` v1.3.0, `PERSONA-001` v0.2.0, `JOURNEY-001` v0.3.0, `STORY-MAP-001` v0.3.0, `MVP` v0.2.0 | completado (borrador) |
| 31 | Preparar la instrucción vigente y retirar la anterior | `INSTRUCCION-PROTO-004` v0.1.0; `INSTRUCCION-PROTO-003` v0.4.0 histórica | completado (borrador) |
| 32 | Confirmar el alcance de la barbería y aprobar la consolidación | Decisión del usuario/PO | pendiente |

## 7. Base de evidencia

- `SESION-PRUEBA-001` — sesión formativa con `PARTICIPANTE-001`; 6/6 tareas completadas, 3 con aclaración.
- `HALLAZGO-006` — contexto insuficiente y mezcla público/problema.
- `HALLAZGO-007` — acciones poco explícitas.
- `HALLAZGO-008` — aprobación y guardado poco visibles.
- `HALLAZGO-009` — confirmación adelantada.
- `FUENTE-001` — feedback de alcance del profesor; no es evidencia de usabilidad.
- `FUENTE-003` — observación del PO sobre el brief y el formato de requisitos; no es evidencia de usabilidad.
- `FUENTE-004` — investigación documental sobre brief, requisitos y SDD; no es evidencia de usuario.
- `FUENTE-005` — comparación de frameworks SDD y matriz de justificación del flujo; no es evidencia de usuario.
- `FUENTE-006` — respuestas directas del PO sobre roadmap, módulos, EARS, aprobación, despliegue y evidencia documental; no es evidencia de citizen developers.
- `INSIGHT-003` — brecha documental entre el MVP y el despliegue de la iteración 3; el PO decidió diferir el despliegue, pendiente de formalizar.
- `INSIGHT-004` — brecha entre el brief actual y el contexto necesario; síntesis a validar.
- `NECESIDAD-004` — necesidad de brief ampliado, roadmap de specs y requisitos verificables.
- `OPORTUNIDAD-002` — propuesta de brief, roadmap de specs y especificación por funcionalidad.

## 8. Hipótesis a validar

| ID | Hipótesis | Estado |
|----|-----------|--------|
| H4 | Separar público, problema y reglas en la captura reduce la ambigüedad de los requisitos. | No validada |
| H5 | Usar verbos de acción explícitos y iconos con texto mejora el reconocimiento de los controles. | No validada |
| H6 | Un estado de aprobación persistente y una separación clara entre guardar y aprobar reducen el cierre prematuro. | No validada |
| H7 | Una compuerta de avance con resumen y pendientes reduce la confirmación adelantada. | No validada |
| H8 | Un brief con mínimo suficiente y señal de completitud reduce la sensación de información faltante en la Etapa 1. | No validada |
| H9 | Un brief organizado por bloques (visión, problema, actores, propuesta, metas, reglas y alcance) es más comprensible que una lista de 13 secciones sin jerarquía. | No validada |
| H10 | Un requisito con condición, comportamiento, resultado y criterio de aceptación es más verificable que una historia genérica, sin dejar de ser comprensible. | No validada |
| H11 | Distinguir requisitos funcionales y no funcionales en lenguaje simple mejora la calidad de la spec sin exigir terminología técnica. | No validada |
| H12 | Una spec por funcionalidad, con trazabilidad al MVP y a la vista previa, reduce el riesgo de construir algo que no corresponde a lo aprobado. | No validada |
| H13 | Un roadmap de specs con dependencias explícitas reduce la ambigüedad entre brief y requisitos. | Alineada con el PO en `FUENTE-006`; pendiente de validación con citizen developers |
| H14 | Un overview por spec, separado de la historia y del EARS, reduce la carga cognitiva. | Alineada con el PO en `FUENTE-006`; pendiente de validación con citizen developers |
| H15 | Mostrar Job Stories y criterios, y plegar EARS en “Ver sintaxis técnica”, mejora la comprensión sin perder trazabilidad. | Resuelta por decisión de diseño; pendiente de validación con el PO |
| H16 | Un prototipo low-fi del flujo completo permite validar la secuencia antes de detallar pantallas. | No validada |
| H17 | Un roadmap en pantalla propia, con módulos y dependencias, mejora la trazabilidad del brief a las specs. | Alineada con el PO en `FUENTE-006`; pendiente de validación con citizen developers |
| H18 | Una vista previa de tareas de solo lectura evita que el citizen developer tenga que definir tareas técnicas. | Alineada con el PO en `FUENTE-006`; pendiente de validación con citizen developers |

> Las hipótesis no son hallazgos. Solo se validan con la preinvestigación y la evidencia resultante.

## 9. Criterios de cierre

- [ ] `PLAN-INVESTIGACION-002` y `GUIA-ENTREVISTA-002` aprobados por revisión humana.
- [ ] Preinvestigación ejecutada y transcrita; `ENTREVISTA-002` registrada.
- [ ] Evidencias y hallazgos actualizados con citas verificables.
- [ ] `INSIGHT-002` y `NECESIDAD-003` revisados con la nueva evidencia.
- [ ] `INSIGHT-004` y `NECESIDAD-004` validados o ajustados con la entrevista.
- [ ] Contenido y mínimo suficiente del brief decididos.
- [ ] Formato de requisito y requisitos funcionales/no funcionales decididos.
- [ ] Unidad de spec y regla de MVP/vista previa decididas.
- [ ] Roadmap validado como pantalla propia, con módulos, overview, dependencias y nivel de detalle visibles.
- [x] `INSIGHT-003` revisado y decisión de alcance sobre despliegue registrada: el PO indicó que puede quedar para después; `MVP` v0.2.0 y `STORY-MAP-001` v0.3.0 lo formalizan en borrador, pendientes de aprobación.
- [ ] `CAMBIO-DISENO-004`, `CAMBIO-DISENO-005` y `CAMBIO-DISENO-006` aprobados, rechazados o ajustados.
- [ ] Si se aprueban, `INSTRUCCION-PROTO-004` y `PROTOTIPO-002` registrados.
- [x] Decisiones del PO documentadas en `FUENTE-006`; no inferidas.
- [x] Q-SDD-04 y Q-SDD-08 resueltas por decisión de diseño; la validación con el PO sigue pendiente.
- [ ] Aprobación por funcionalidad/spec y vista previa de tareas validadas con citizen developers.

## 10. Relaciones

- Iteración previa: `ITERACION-004`
- Evidencia: `SESION-PRUEBA-001`
- Análisis de sesión: `05-evaluacion/analisis/SESION-PRUEBA-001-analisis.md`
- Hallazgos: `HALLAZGO-006`–`HALLAZGO-009`
- Recomendaciones: `RECOMENDACION-001`–`RECOMENDACION-004`
- Feedback de alcance: `FUENTE-001`
- Observación del PO: `FUENTE-003`
- Investigación documental: `FUENTE-004`
- Comparación de frameworks SDD: `FUENTE-005`
- Respuestas del PO: `FUENTE-006`
- Matriz de justificación: `docs/matriz-justificacion-flujo-sdd.md`
- Plan: `PLAN-INVESTIGACION-002`
- Guía: `GUIA-ENTREVISTA-002`
- Insight: `INSIGHT-002`
- Insight de alcance: `INSIGHT-003`
- Insight de brief, roadmap y requisitos: `INSIGHT-004`
- Necesidad: `NECESIDAD-003`
- Necesidad de brief, roadmap y requisitos: `NECESIDAD-004`
- Oportunidad: `OPORTUNIDAD-001`
- Oportunidad de brief, roadmap y requisitos: `OPORTUNIDAD-002`
- Cambio de diseño: `CAMBIO-DISENO-004`
- Cambio de diseño de roadmap y vista previa: `CAMBIO-DISENO-005`
- Instrucción de actualización: `INSTRUCCION-PROTO-003`
- Pantallas: `PANTALLAS-001`
- Mapa navegacional: `MAPA-NAVEGACION-001`
- Prototipo: `PROTOTIPO-001`
