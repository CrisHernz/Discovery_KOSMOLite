---
name: usability-testing
metadata:
  framework_stage: evaluation
  human_centered_activity: evaluate_against_requirements
description: "Guía para registrar diseños y prototipos, diseñar pruebas de usabilidad, preparar sesiones de evaluación y producir evaluaciones heurísticas y recomendaciones. ISO Fase 4. Úsalo cuando existan un diseño en Figma Design o un prototipo registrado y pantallas aprobadas que necesiten ser evaluados."
---

# Usability Testing

## Propósito

Registrar diseños en Figma Design y prototipos legados de Figma Make/Magic Patterns, diseñar planes de prueba de usabilidad, definir tareas, protocolos de moderación y sesiones de evaluación.

## Cuándo usar

- Hay un diseño registrado en `05-evaluacion/prototipos/` con `external_tool: figma_design`
- Hay un prototipo legado registrado en `05-evaluacion/prototipos/`
- Hay pantallas aprobadas (`PANTALLAS-NNN`)
- Se necesita diseñar una prueba de usabilidad sobre el diseño o prototipo
- Se necesita definir tareas de evaluación
- Se necesita preparar un protocolo de moderación
- Se necesita registrar una sesión de prueba
- Se necesita realizar una evaluación heurística o emitir recomendaciones

## Precondiciones clave

- En el flujo vigente, las pruebas se ejecutan sobre el diseño registrado (`PROTOTIPO-NNN`) con `external_tool: figma_design` y el `DICTADO-DISENO` aprobado.
- En el flujo legado, las pruebas se ejecutan sobre el prototipo registrado (`PROTOTIPO-NNN`) y el `ANALISIS-PROTO` aprobado.
- `PLAN-PRUEBA`, `TAREA-PRUEBA` y `PROTOCOLO` deben estar en estado `approved` antes de ejecutar cualquier sesión.
- `PANTALLAS-NNN` alimenta las tareas y la evaluación heurística.
- En el flujo vigente, `MAPA-NAVEGACION-NNN` debe estar reconciliado con `DICTADO-DISENO` y aprobado antes de usarlo para tareas.
- En el flujo legado, `MAPA-NAVEGACION-NNN` debe estar reconciliado con `ANALISIS-PROTO` y aprobado antes de usarlo para tareas.
- Si `DICTADO-DISENO` o `MAPA-NAVEGACION` no están aprobados en el flujo vigente, no se habilita `SESION-PRUEBA`; se registra el bloqueo y se detiene el flujo.
- Si `ANALISIS-PROTO` o `MAPA-NAVEGACION` no están aprobados en el flujo legado, no se habilita `SESION-PRUEBA`; se registra el bloqueo y se detiene el flujo.
- La transcripción se adjunta a la sesión y se procesa con `test-transcript-analyzer`; sin ese análisis la evaluación no se considera cerrada.

## Flujo de trabajo

### 1. Registro de diseño o prototipo (`PROTOTIPO-NNN`)

#### Flujo vigente: diseño en Figma Design

1. Copiar la plantilla `templates/project/05-evaluacion/prototipos/prototipo.md`
2. Guardar en `05-evaluacion/prototipos/`
3. Completar campos de identificación y origen
4. Registrar `external_tool: figma_design` y la referencia externa (URL o ID de Figma Design)
5. Vincular el `DICTADO-DISENO-NNN` cuando exista (`source_walkthrough_id`)
6. Documentar pantallas esperadas vs. observadas (`PANTALLAS-NNN` y `DICTADO-DISENO-NNN`)
7. Documentar stories cubiertas y ausentes
8. Registrar limitaciones conocidas y el alcance del recorrido
9. **No afirmar cobertura validada** — usar `declared`, `observed` o `pending_verification`
10. **No confundir referencia externa con archivo disponible**
11. **No almacenar credenciales**
12. Aprobar antes de usar en evaluación

#### Flujo legado: Figma Make/Magic Patterns

1. Exportar el prototipo y ejecutar `/descargar-prototipo` para crear el snapshot `SNAPSHOT-PROTO-NNN`.
2. Copiar la plantilla `templates/project/05-evaluacion/prototipos/prototipo.md`
3. Guardar en `05-evaluacion/prototipos/`
4. Completar campos de identificación y origen
5. Registrar la referencia externa (URL o ID de Figma Make/Magic Patterns) y el snapshot (`source_snapshot_id`, `source_snapshot_hash`)
6. Vincular el análisis estructural (`ANALISIS-PROTO-NNN`) cuando exista
7. Documentar pantallas esperadas vs. observadas (`PANTALLAS-NNN` y `ANALISIS-PROTO-NNN`)
8. Documentar stories cubiertas y ausentes
9. Registrar limitaciones conocidas
10. **No afirmar cobertura validada** — usar `declared`, `observed` o `pending_verification`
11. **No confundir referencia externa con archivo disponible**
12. **No almacenar credenciales**
13. Aprobar antes de usar en evaluación

> `declared` = lo que pedía el prompt maestro o la instrucción; `observed` = lo confirmado estructuralmente por `DICTADO-DISENO` o `ANALISIS-PROTO`; `verified` = lo confirmado visualmente por una persona. Ni el dictado ni el análisis validan usabilidad.

### 2. Diseño del plan de prueba (`PLAN-PRUEBA-NNN`)

1. Copiar la plantilla `templates/project/05-evaluacion/planes/plan-evaluacion.md`
2. Guardar en `05-evaluacion/planes/`
3. Definir objetivo de evaluación
4. Vincular diseño o prototipo (`PROTOTIPO-NNN`), pantallas (`PANTALLAS-NNN`), persona (`PERSONA-NNN`), `DICTADO-DISENO-NNN` (flujo vigente) o `ANALISIS-PROTO-NNN` (legado) y mapa navegacional (`MAPA-NAVEGACION-NNN`)
5. Declarar `evaluation_target` (`figma_design_prototype`, `prototype`, `screen_description` o `mixed`)
6. Definir preguntas de evaluación
7. Seleccionar método y perfil de participantes
8. Definir métricas observables
9. No afirmar representatividad estadística sin diseño adecuado
10. Diferenciar evaluación formativa y sumativa
11. En el flujo vigente, si `DICTADO-DISENO`/`MAPA-NAVEGACION` no están en estado `approved`, no se crea el plan; se registra el bloqueo.
12. En el flujo legado, si `ANALISIS-PROTO`/`MAPA-NAVEGACION` no están en estado `approved`, no se crea el plan; se registra el bloqueo.
13. Aprobar antes de ejecutar

### 3. Definición de tareas (`TAREA-PRUEBA-NNN`)

1. Copiar la plantilla `templates/project/05-evaluacion/tareas/tarea-usabilidad.md`
2. Guardar en `05-evaluacion/tareas/`
3. Redactar en lenguaje natural
4. **No indicar los pasos exactos**
5. **No mencionar etiquetas de interfaz** si eso revela la solución
6. **No convertir la tarea en una pregunta de opinión**
7. Definir criterios de éxito, éxito parcial, fallo y abandono
8. Relacionar con stories, pantallas (`PANTALLAS-NNN`), rutas (`MAPA-NAVEGACION-NNN`) y pantallas verificadas (`DICTADO-DISENO-NNN` en el flujo vigente; `ANALISIS-PROTO-NNN` en el legado)
9. No declarar éxito basándose únicamente en satisfacción
10. No afirmar que una ruta existe si `DICTADO-DISENO`, `ANALISIS-PROTO` o `MAPA-NAVEGACION` no la verificaron

### 4. Protocolo de moderación (`PROTOCOLO-NNN`)

1. Copiar la plantilla `templates/project/05-evaluacion/protocolos/protocolo-moderacion.md`
2. Guardar en `05-evaluacion/protocolos/`
3. Redactar presentación y cierre
4. Definir reglas de intervención
5. Definir niveles de asistencia
6. Incluir preguntas neutrales y prohibir inductivas
7. **No es obligatorio el pensamiento en voz alta** — registrar la decisión
8. Aprobar antes de usar

### 5. Registro de sesión (`SESION-PRUEBA-NNN`)

**Precondiciones antes de habilitar SESION-PRUEBA:**

Antes de crear o registrar una sesión `SESION-PRUEBA`, verificar todas las compuertas:

1. `PLAN-PRUEBA` relacionado en `05-evaluacion/planes/`, en estado `approved`.
2. `TAREA-PRUEBA` aplicable en `05-evaluacion/tareas/`, en estado `approved`.
3. `PROTOCOLO` relacionado en `05-evaluacion/protocolos/`, en estado `approved`.
4. En el flujo vigente, `DICTADO-DISENO` del diseño, en estado `approved`.
5. En el flujo vigente, `MAPA-NAVEGACION` reconciliado con `DICTADO-DISENO` y con las rutas usadas por las tareas.
6. En el flujo legado, `ANALISIS-PROTO` del prototipo, en estado `approved`.
7. En el flujo legado, `MAPA-NAVEGACION` reconciliado con `ANALISIS-PROTO` y con las rutas usadas por las tareas.
8. Si falta una condición, informar cuál falta y no proceder.
9. No crear ni registrar `SESION-PRUEBA` hasta que se cumplan todas las compuertas.
10. No modificar automáticamente los artefactos involucrados.
11. No inferir aprobación por la existencia de un archivo; debe verificarse su estado.

**Procedimiento de registro:**

1. Copiar la plantilla `templates/project/05-evaluacion/sesiones/sesion-prueba.md`
2. Guardar en `05-evaluacion/sesiones/`
3. Registrar consentimiento y grabación
4. Documentar resultados por tarea
5. Registrar incidentes técnicos separadamente de fallos de usabilidad
6. Separar cita, observación e inferencia
7. No calcular resultados globales dentro de una sesión
8. **No inventar valores faltantes**
9. Adjuntar la transcripción en `05-evaluacion/sesiones/` o `05-evaluacion/transcripciones/` y registrar la ruta en `SESION-PRUEBA`.
10. Entregar la transcripción a la skill `test-transcript-analyzer` para producir hallazgos y `RECOMENDACION`.
11. No marcar la sesión como analizada hasta que exista el análisis de la transcripción.

### 6. Evaluación heurística (`EVAL-HEURISTICA-NNN`)

1. Copiar la plantilla `templates/project/05-evaluacion/heuristicas/evaluacion-heuristica.md`
2. Guardar en `05-evaluacion/heuristicas/`
3. Declarar `evaluation_target` (`figma_design_prototype`, `screen_description`, `prototype` o `mixed`)
4. Revisar `PANTALLAS-NNN`, `MAPA-NAVEGACION-NNN` y, si existe, `DICTADO-DISENO-NNN` (flujo vigente), `ANALISIS-PROTO-NNN` y `PROTOTIPO-NNN` (legado)
5. Usar `DICTADO-DISENO` para la jerarquía, los estados y las rutas realmente diseñadas; en el flujo legado, usar `ANALISIS-PROTO` para la estructura implementada. No confundir estructura con usabilidad
6. Evaluar contra las 10 heurísticas de Nielsen y WCAG 2.2 AA
7. Cada hallazgo debe incluir pantalla, heurística, evidencia, severidad y recomendación
8. No declarar cumplimiento sin evidencia
9. No confundir evaluación experta con prueba con usuarios
10. Aprobar antes de usar los resultados

### 7. Recomendaciones UX (`RECOMENDACION-NNN`)

1. Copiar la plantilla `templates/project/05-evaluacion/recomendaciones/recomendacion-ux.md`
2. Guardar en `05-evaluacion/recomendaciones/`
3. Vincular cada recomendación con evidencia (`SESION-PRUEBA-NNN` o `EVAL-HEURISTICA-NNN`)
4. Registrar prioridad justificada (`critical`, `high`, `medium`, `low`)
5. Identificar pantallas afectadas (`PANTALLAS-NNN`) y cambio propuesto
6. No proponer componentes atómicos ni implementación
7. Si se acepta, generar `CAMBIO-DISENO` o registrar en `ITERACION`
8. No declarar verificación sin evidencia posterior

## Resultados permitidos

| Resultado | Descripción |
|-----------|-------------|
| `success` | Sin asistencia |
| `partial_success` | Con asistencia menor |
| `failure` | No completada |
| `not_attempted` | No intentada |
| `abandoned` | Participante abandonó |
| `invalidated` | Incidente técnico |

## Niveles de asistencia

| Nivel | Descripción |
|-------|-------------|
| `none` | Sin asistencia |
| `clarification` | Aclaración de instrucción |
| `general_hint` | Pista general |
| `specific_hint` | Pista específica |
| `direct_instruction` | Instrucción directa |
| `moderator_completion` | Finalización por moderador |

## Protección de aprobados

Antes de modificar un artefacto aprobado:
1. No sobrescribir
2. Proponer nueva versión
3. Registrar motivo del cambio
4. Marcar dependencias afectadas como `review_required`
5. Solicitar aprobación humana
6. Aplicar solamente la versión aprobada

## Reglas

1. No afirmar cobertura validada mediante inspección superficial
2. Usar `declared`, `observed` o `pending_verification`
3. No convertir asistencia en normalización
4. No inventar valores faltantes
5. Registrar incidentes técnicos separadamente
6. Separar cita, observación e inferencia
7. No calcular métricas de una sola sesión
8. No confundir referencia externa con archivo disponible
9. No almacenar credenciales
10. Actualizar trazabilidad con cada cambio
11. El framework prepara el plan, las tareas y el protocolo
12. El investigador o moderador humano realiza la sesión con el participante
13. El framework ayuda a estructurar el registro
14. Registrar una sesión no equivale a analizarla
15. La IA no simula al participante
16. La IA no afirma haber realizado la sesión
17. La evaluación heurística no sustituye la prueba con usuarios
18. Las recomendaciones requieren evidencia trazable
19. Las pruebas se ejecutan sobre `PROTOTIPO-NNN`; en el flujo vigente es un diseño de Figma Design y en el legado un prototipo de Figma Make
20. `PANTALLAS-NNN` alimenta tareas y evaluación
21. `PLAN-PRUEBA`, `TAREA-PRUEBA` y `PROTOCOLO` deben estar aprobados antes de ejecutar sesiones
22. `DICTADO-DISENO-NNN` describe la estructura del diseño real; no es evidencia de usabilidad
23. `ANALISIS-PROTO-NNN` describe la estructura del prototipo legado; no es evidencia de usabilidad
24. En el flujo vigente, `MAPA-NAVEGACION-NNN` debe estar reconciliado con `DICTADO-DISENO` antes de usarse para tareas
25. En el flujo legado, `MAPA-NAVEGACION-NNN` debe estar reconciliado con `ANALISIS-PROTO` antes de usarse para tareas
26. Una ruta confirmada en el diseño o por código no equivale a un flujo validado con usuarios
27. En el flujo vigente, si `DICTADO-DISENO`/`MAPA-NAVEGACION` no están en estado `approved`, no se habilitan `PLAN-PRUEBA`, `TAREA-PRUEBA` ni `SESION-PRUEBA`.
28. En el flujo legado, si `ANALISIS-PROTO`/`MAPA-NAVEGACION` no están en estado `approved`, no se habilitan `PLAN-PRUEBA`, `TAREA-PRUEBA` ni `SESION-PRUEBA`.

## Artefactos que crea/modifica

- `05-evaluacion/prototipos/PROTOTIPO-NNN.md`
- `05-evaluacion/planes/PLAN-PRUEBA-NNN.md`
- `05-evaluacion/tareas/TAREA-PRUEBA-NNN.md`
- `05-evaluacion/protocolos/PROTOCOLO-NNN.md`
- `05-evaluacion/sesiones/SESION-PRUEBA-NNN.md`
- `05-evaluacion/heuristicas/EVAL-HEURISTICA-NNN.md`
- `05-evaluacion/recomendaciones/RECOMENDACION-NNN.md`
- `_traceability/vinculos.json`

## Artefactos que consume

- `04-diseno/dictado-diseno/DICTADO-DISENO-NNN.md`
- `04-diseno/mapa-navegacional/MAPA-NAVEGACION-NNN.md`
- `04-diseno/pantallas/PANTALLAS-NNN.md`
- `05-evaluacion/prototipos/PROTOTIPO-NNN.md`
- `04-diseno/prototipo-descargado/analisis/ANALISIS-PROTO-NNN.md` (legado)

## Trazabilidad

- Vincula diseños y prototipos con instrucciones, fundamentos y pantallas
- Vincula diseños y planes con `DICTADO-DISENO` y `MAPA-NAVEGACION`
- Vincula prototipos y planes con `ANALISIS-PROTO` y `MAPA-NAVEGACION` en el flujo legado
- Vincula planes con diseños o prototipos, pantallas y personas
- Vincula tareas con stories, pantallas y rutas de `MAPA-NAVEGACION`
- Vincula sesiones con planes y protocolos
- Vincula evaluaciones heurísticas con pantallas y diseño o prototipo
- Vincula recomendaciones con sesiones, evaluaciones y pantallas
- Actualiza `_traceability/vinculos.json` y `_traceability/matriz-trazabilidad.md`

## Auto-bitácora

Si creaste o modificaste 3+ archivos o artefactos nuevos, registra en `08-bitacora/{fecha}/`:
- `prompts.md`: prompt del usuario
- `resultados.md`: archivos afectados, enfoque, justificación
- `sesion.md`: resumen de la sesión
