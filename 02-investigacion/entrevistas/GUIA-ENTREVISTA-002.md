---
artifact_id: "GUIA-ENTREVISTA-002"
artifact_type: "interview_guide"
title: "Guía de preinvestigación comparativa — brief de negocio, requisitos y transición a generación"
version: "0.7.0"
status: pending_approval
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-05T00:00:00Z"
evidence_origin: mixed
sources: ["PLAN-INVESTIGACION-002", "SESION-PRUEBA-001", "HALLAZGO-006", "HALLAZGO-007", "HALLAZGO-008", "HALLAZGO-009", "FUENTE-001", "FUENTE-002", "FUENTE-003", "FUENTE-004", "FUENTE-005", "FUENTE-006", "INSIGHT-003", "INSIGHT-004", "NECESIDAD-004", "OPORTUNIDAD-002"]
related_artifacts: ["PLAN-INVESTIGACION-002", "OBJETIVO-001", "PARTICIPANTE-001", "SESION-PRUEBA-001", "FUENTE-002", "FUENTE-003", "FUENTE-004", "FUENTE-005", "FUENTE-006", "INSIGHT-002", "INSIGHT-003", "INSIGHT-004", "NECESIDAD-003", "NECESIDAD-004", "OPORTUNIDAD-001", "OPORTUNIDAD-002", "PANTALLAS-001", "CAMBIO-DISENO-004", "CAMBIO-DISENO-005", "INSTRUCCION-PROTO-003", "MVP", "STORY-MAP-001"]
tags: ["preinvestigacion", "comparacion", "brief", "requisitos", "funcionales", "no-funcionales", "spec-driven", "negocio", "KOSMO", "PO"]

research_plan_id: "PLAN-INVESTIGACION-002"
derived_from: "OBJETIVO-001"
research_mode: "pre_investigation"
interview_type: "comparative_validation"
product_iterations_covered: [1, 2, 3]
research_questions:
  - "PREGUNTA-009: ¿Cuál modelo de análisis del negocio representa mejor cómo quieres explicar tu negocio?"
  - "PREGUNTA-010: ¿Qué datos son imprescindibles y qué ejemplo ayuda a completarlos?"
  - "PREGUNTA-011: ¿Qué etiqueta y presentación debe tener cada acción?"
  - "PREGUNTA-012: ¿Qué diferencia debe existir entre guardar y aprobar?"
  - "PREGUNTA-013: ¿Dónde debe verse el estado del documento?"
  - "PREGUNTA-014: ¿Qué regla debe aplicar la compuerta de confirmación?"
  - "PREGUNTA-015: ¿Qué prioridad tiene cada cambio S1–S10?"
  - "PREGUNTA-016: ¿Qué queda fuera del alcance?"
  - "PREGUNTA-017: ¿Qué evidencia cierra la iteración 1?"
  - "PREGUNTA-018: ¿Qué información del refinamiento debe conservarse?"
  - "PREGUNTA-019: ¿Qué esperas ver al confirmar los requisitos?"
  - "PREGUNTA-020: ¿Qué significa que el producto sea funcional?"
  - "PREGUNTA-021: ¿Qué señales de éxito y error debe mostrar la generación/despliegue?"
  - "PREGUNTA-022: ¿El despliegue entra en la iteración 3/MVP o queda para después?"
  - "PREGUNTA-023: ¿Qué información del negocio debe contener el brief inicial para que te sientas comprendido y puedas avanzar?"
  - "PREGUNTA-024: ¿Cuál es el conjunto mínimo de información que hace suficiente el brief para aprobar la Etapa 1?"
  - "PREGUNTA-025: ¿Cómo prefieres que KOSMO te pida la información del brief?"
  - "PREGUNTA-026: ¿Qué actores deben definirse en la Etapa 1 y cuáles deben aparecer en la Etapa 2?"
  - "PREGUNTA-027: ¿Qué formato de requisito te resulta más fácil de escribir y revisar?"
  - "PREGUNTA-028: ¿Qué requisitos no funcionales importan y cómo los explicarías en lenguaje simple?"
  - "PREGUNTA-029: ¿Qué campos debe tener un requisito para considerarse listo para construir?"
  - "PREGUNTA-030: ¿Cómo quieres que se relacionen funcionalidad, requisitos y generación de software?"
  - "PREGUNTA-031: ¿Cómo se decide qué funcionalidades entran en el MVP y qué se genera en la iteración 3?"
  - "PREGUNTA-032: ¿Qué evidencia te daría confianza de que el software generado cumple los requisitos?"
  - "PREGUNTA-033: ¿Qué información del negocio o del requisito nunca puede faltar y qué te haría abandonar el formato?"
knowledge_gaps:
  - "V11: Criterio de suficiencia del contexto inicial"
  - "V12: Contenido y ejemplos de los bloques público, problema y reglas"
  - "V13: Semántica esperada de las acciones de la interfaz"
  - "V14: Diferencia mental entre guardar y aprobar"
  - "V15: Feedback visual y estado esperado después de aprobar"
  - "V16: Condiciones para habilitar la confirmación de funcionalidades"
  - "V17: Prioridad de los cambios para la siguiente versión"
  - "V18: Límites de alcance de KOSMO Lite y de las tres iteraciones"
  - "V19: Criterio de cierre de la iteración 1"
  - "V20: Información de refinamiento que debe preservarse"
  - "V21: Expectativa de la salida de requisitos y de la pantalla resultante"
  - "V22: Criterios de despliegue exitoso y señales de error"
  - "V23: Ubicación del despliegue en el MVP y en la iteración 3"
  - "V24: Contenido del brief que aporta valor y contenido que sobra"
  - "V25: Mínimo suficiente para aprobar la Etapa 1"
  - "V26: Forma de captura del brief: bloques, narrativa o híbrido"
  - "V27: Separación de actores entre Etapa 1 y Etapa 2"
  - "V28: Formato de requisito preferido por el citizen developer"
  - "V29: Requisitos no funcionales relevantes y su traducción a lenguaje simple"
  - "V30: Campos indispensables para que un requisito esté “listo para construir”"
  - "V31: Unidad de spec y relación con funcionalidad, MVP y generación"
  - "V32: Regla para incluir funcionalidades en el MVP y decidir qué se genera"
  - "V33: Evidencia que da confianza en el software generado"
  - "V34: Límites del formato: qué información nunca puede faltar y qué haría abandonarlo"
target_profile: "PO / usuario proxy — PARTICIPANTE-001, creador de KOSMO, con alto conocimiento técnico y experiencia en la sesión formativa previa."
objectives:
  - "O11: Obtener el criterio de suficiencia del contexto"
  - "O12: Definir el contenido y los ejemplos de cada bloque de contexto"
  - "O13: Validar el lenguaje de las acciones de la interfaz"
  - "O14: Aclarar la diferencia entre guardar y aprobar"
  - "O15: Identificar el feedback y estado esperados después de aprobar"
  - "O16: Definir cuándo se habilita la confirmación de funcionalidades"
  - "O17: Priorizar los cambios para la siguiente versión"
  - "O18: Confirmar límites de alcance de KOSMO Lite"
  - "O19: Confirmar el criterio de cierre de la iteración 1"
  - "O20: Definir qué información del refinamiento se conserva en requisitos"
  - "O21: Validar la expectativa de pantalla resultante y despliegue"
  - "O22: Identificar señales de éxito y error de la iteración 3"
  - "O23: Decidir si el despliegue entra en el MVP o queda fuera"
  - "O24: Definir el contenido del brief y su mínimo suficiente"
  - "O25: Elegir la forma de captura del brief y la separación de actores"
  - "O26: Elegir el formato de requisito y los campos de “listo para construir”"
  - "O27: Aclarar los requisitos no funcionales relevantes"
  - "O28: Definir la unidad de spec y su relación con el MVP y la generación"
  - "O29: Identificar la evidencia que da confianza en el software generado"
estimated_duration: "90 minutos"
required_when: "PLAN-INVESTIGACION-002 selecciona una sesión comparativa como técnica"

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Pendiente de revisión humana. No usar hasta que el estado sea approved; la sesión está diseñada para 90 minutos e incluye una pausa."
  requested_changes: []

change_history:
  - version: "0.7.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se enlazan las respuestas del PO de FUENTE-006. La guia no debe repetir Q-SDD-01/02/03/05/06/07; debe profundizar en Q-SDD-04 (campos EARS), Q-SDD-08 (formato de matriz) y validar el roadmap, los modulos y la vista previa. Sigue pendiente de aprobacion y no se ha ejecutado."
    previous_status: "pending_approval"
  - version: "0.6.0"
    changed_at: "2026-10-30T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se añaden los bloques A (brief de negocio) y B (formato de requisitos) con Q19–Q28, a partir de FUENTE-003 y FUENTE-004. La sesión pasa a 90 minutos y se reordena para priorizar brief y requisitos."
    previous_status: "pending_approval"
  - version: "0.5.0"
    changed_at: "2026-10-29T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se rebalancea la agenda: 40 minutos para iteraciones 1–2 y solo 5 minutos para el alcance de la iteración 3. Se marcan Q14–Q16 como opcionales y se explicita la secuencia decisiones → diseño → prueba de usabilidad."
    previous_status: "pending_approval"
  - version: "0.4.0"
    changed_at: "2026-10-29T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se añade la base documental de FUENTE-002 y se explicita que las opciones se comparan sin inducir una recomendación."
    previous_status: "pending_approval"
  - version: "0.3.0"
    changed_at: "2026-10-28T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se convierte en una preinvestigación comparativa de 60 minutos con opciones A/B/C y preguntas de decisión."
    previous_status: "pending_approval"
  - version: "0.2.0"
    changed_at: "2026-10-28T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se añaden bloques para cerrar la iteración 1 y para explorar la generación y el despliegue de la iteración 3."
    previous_status: "pending_approval"
---

# Guía de preinvestigación comparativa — GUIA-ENTREVISTA-002

## 1. Uso previsto

- **Tipo:** preinvestigación comparativa con el PO.
- **Participante:** `PARTICIPANTE-001` (PO / usuario proxy).
- **Duración:** 90 minutos, con agenda estricta y una pausa breve.
- **Modalidad:** remota, con pantalla compartida.
- **Moderador:** persona humana; la IA no ejecuta la sesión.
- **Propósito:** comparar opciones, definir el brief de negocio, elegir un formato de requisitos, cerrar las correcciones de la iteración 1 y preparar la transición a la generación de la iteración 3.
- **Prioridad:** primero brief y requisitos; después cierre de iteración 1; al final, solo el alcance de la iteración 3.

Las opciones se fundamentan en `FUENTE-002` y `FUENTE-004`, pero se presentan como alternativas, no como recomendaciones. El moderador no debe inducir la elección ni afirmar que una opción es “la mejor” antes de que el participante decida.

> Esta guía no es una prueba de usabilidad. No se evalúa desempeño en tareas ni se simulan respuestas. Las decisiones deben registrarse y citarse de forma verificable.
>
> **Actualización 2026-11-05:** el PO ya respondió Q-SDD-01, Q-SDD-02, Q-SDD-03, Q-SDD-05, Q-SDD-06 y Q-SDD-07 en `FUENTE-006`. No repetir esas preguntas como si estuvieran abiertas. La sesión debe profundizar en Q-SDD-04 (qué significa “todos los campos EARS”), Q-SDD-08 (matriz única o por etapa) y validar el roadmap, los módulos y la vista previa propuestos en `CAMBIO-DISENO-005`. La guía sigue pendiente de aprobación y no se ha ejecutado.

## 2. Regla de tiempo

| Tramo | Minutos | Contenido |
|-------|---------|-----------|
| Apertura y consentimiento | 5 | Objetivo, reglas, grabación |
| Evidencia y encuadre | 5 | Resumen de lo ya investigado |
| Bloque A — Brief de negocio | 18 | Contenido, mínimo suficiente, captura y actores |
| Bloque B — Formato de requisitos | 20 | Ficha, funcionales/no funcionales, listo para construir, spec |
| Bloque C — Análisis del negocio, acciones, estado y compuerta | 15 | Opciones A/B/C y decisiones de interacción |
| Pausa | 5 | Descanso breve |
| Bloque D — Cierre de iteración 1 y prioridades | 10 | Evidencia, checklist y P0/P1/P2 |
| Bloque E — Alcance de la iteración 3 | 5 | Solo decidir si el despliegue entra |
| Cierre | 7 | Dudas finales, Q29 y próximos pasos |

**Regla:** la sesión prioriza los bloques A, B y C. Si el tiempo se agota, se cierran A y B; D se completa con las tarjetas y E se reduce a Q17 o se confirma por escrito después.

## 3. Materiales y preparación previa

### Materiales de la sesión

- Resumen de evidencia de una página: problema, persona, journey, hallazgos y límites.
- Tarjetas de bloques del brief: visión, problema, actores, propuesta de valor, metas, reglas, alcance, restricciones, supuestos, glosario.
- Tres tarjetas de opción para la captura del brief: **A**, **B** y **C**.
- Tres tarjetas de opción para el formato de requisito: **ficha estructurada**, **historia + criterios**, **lenguaje natural guiado + extracción**.
- Ejemplos breves de requisito funcional y no funcional.
- Tarjetas de calidad: usabilidad, accesibilidad, rendimiento, seguridad, privacidad, fiabilidad, compatibilidad, mantenibilidad.
- Tarjetas de “listo para construir”: ID, tipo, actor, funcionalidad, necesidad, condición, comportamiento, resultado, criterio, prioridad, estado.
- Tarjetas de acciones: “Editar actor”, “Editar”, “Modificar actor”, icono + tooltip.
- Tarjetas de estado: borrador, guardado, aprobado.
- Tarjetas de compuerta: bloquear, advertir, permitir con registro, híbrido.
- Tarjetas de prioridad: P0, P1, P2.
- Checklist de alcance y de evidencia de cierre.
- `PANTALLAS-001` (P-02 y P-03), `MVP`, `STORY-MAP-001` e `INSIGHT-003`.
- Consentimiento y grabadora.

### Preparación del moderador

1. Enviar el resumen de evidencia y las opciones al participante al menos 24 horas antes, si es posible.
2. Preparar una tarjeta por opción; no mostrar todas a la vez si el participante se abruma.
3. Tener las matrices de comparación listas para llenar durante la sesión.
4. Confirmar que el participante entiende que la sesión es de decisión, no de prueba de usabilidad.
5. Preparar un ejemplo de brief y dos ejemplos de requisito (uno funcional y uno no funcional) para mostrar, no para inducir.
6. Reservar la pausa de 5 minutos; no usarla para avanzar contenido.

## 4. Apertura y consentimiento (5 min)

```text
Gracias por participar. En la sesión anterior identificamos que el flujo se
completa, pero quedaron ambigüedades sobre cómo se entiende el negocio, qué
información es suficiente, qué hacen las acciones y cómo se definen los
requisitos.

Hoy no vamos a probar tareas. Vamos a comparar opciones concretas y tomar
decisiones sobre el brief de negocio y el formato de requisitos. La sesión
dura 90 minutos e incluye una pausa breve.

No hay respuestas correctas o incorrectas. Si una opción no te sirve, decirlo
es parte del valor de la sesión.
```

Consentimiento:

1. La sesión tiene fines de investigación para KOSMO.
2. Se usará para cerrar decisiones de requisitos y alcance.
3. Se autoriza grabación de audio y transcripción.
4. El participante puede omitir preguntas o detenerse.
5. Los datos se anonimizarán en los artefactos del proyecto.

Registrar: consentimiento verbal sí/no, grabación audio sí/no, video sí/no, fecha y duración.

## 5. Evidencia y encuadre (5 min)

Mostrar el resumen de una página y pedir solo confirmación o corrección:

- “Estos son los hallazgos que ya tenemos. ¿Hay algo incorrecto o faltante?”
- “Estos son los límites: tres iteraciones, sin agendas/reuniones y sin diagramas en requisitos. ¿Los confirmas?”
- “En esta ronda añadimos dos focos: qué información debe tener el brief de negocio y cómo quieres definir los requisitos.”

No convertir este tramo en una entrevista abierta. Registrar solo correcciones.

## 6. Bloque A — Brief de negocio (18 min)

**Objetivo:** definir qué información del negocio aporta valor, cuál es el mínimo suficiente y cómo se captura.

### Opciones de captura

| Opción | Cómo funciona | Ventaja | Riesgo |
|--------|---------------|---------|--------|
| **A. Bloques guiados** | Bloques separados con pregunta guía, ejemplo y señal de completitud | Estructura explícita y fácil de revisar | Puede sentirse como un formulario largo |
| **B. Narrativa + resumen** | El PO escribe o dicta; KOSMO extrae y muestra un resumen estructurado | Bajo esfuerzo inicial y lenguaje natural | El PO debe confiar en la extracción y corregirla |
| **C. Híbrido progresivo** | Una pregunta a la vez; después de cada respuesta se muestra un resumen editable | Equilibra esfuerzo y control | Más pasos y más cambios de contexto |

**Base documental (para el moderador, no leer en voz alta):** A se apoya en Product Vision Board, Lean Canvas y wizards; B en el patrón conversacional de una pregunta por pantalla; C en divulgación progresiva + resumen de revisión. La fuente completa está en `FUENTE-002` y `FUENTE-004`.

### Preguntas

- **Q19 (P023):** Marca lo que debe contener el brief: **visión / contexto / actores / propuesta de valor / metas / reglas de negocio / alcance / restricciones / supuestos / glosario / otro**.
- **Q20 (P024):** Clasifica cada bloque como **imprescindible / recomendado / opcional**. ¿Cuál es el mínimo para aprobar la Etapa 1?
- **Q21 (P025):** ¿Cómo prefieres capturar el brief? **A / B / C**. ¿Cuál descartas y por qué?
- **Q22 (P026):** ¿Qué actores deben definirse en la Etapa 1 y cuáles en la Etapa 2? **actores del negocio / actores de la aplicación / ambos / depende**.

**Probe único:** ¿Qué bloque te haría sentir que la Etapa 1 está incompleta aunque los demás estén?

## 7. Bloque B — Formato de requisitos (20 min)

**Objetivo:** elegir un formato de requisito comprensible y verificable, y aclarar los requisitos funcionales y no funcionales.

### Opciones de formato

| Opción | Cómo funciona | Ventaja | Riesgo |
|--------|---------------|---------|--------|
| **A. Ficha estructurada** | Campos: ID, tipo, actor, funcionalidad, necesidad, condición, comportamiento, resultado, criterio | Claridad y trazabilidad | Puede sentirse como formulario técnico |
| **B. Historia + criterios** | “Como… quiero… para…” + Dado/Cuando/Entonces | Lenguaje natural y foco en valor | Puede omitir reglas y calidad |
| **C. Lenguaje natural guiado + extracción** | El usuario describe; KOSMO propone la ficha y el usuario corrige | Bajo esfuerzo inicial | Depende de la confianza en la extracción |

**Base documental (para el moderador, no leer en voz alta):** A se apoya en ISO/IEC/IEEE 29148 y EARS; B en user stories y Given-When-Then; C en SDD y extracción asistida. La fuente completa está en `FUENTE-004`.

### Preguntas

- **Q23 (P027):** ¿Qué formato te resulta más fácil de escribir y revisar? **A / B / C**. ¿Cuál descartas y por qué?
- **Q24 (P028):** Marca los requisitos no funcionales que importan: **usabilidad / accesibilidad / rendimiento / seguridad / privacidad / fiabilidad / compatibilidad / mantenibilidad / otro**. Da un ejemplo en lenguaje simple.
- **Q25 (P029):** Marca los campos que debe tener un requisito “listo para construir”: **ID / tipo / actor / funcionalidad / necesidad / condición / comportamiento / resultado / criterio de aceptación / prioridad / estado / supuestos**.
- **Q26 (P030):** ¿Cómo se relacionan funcionalidad, requisitos y generación? **spec por funcionalidad / spec global / híbrido**.
- **Q27 (P031):** ¿Cómo se decide qué entra en el MVP y qué se genera? **toggle por funcionalidad / aprobación de spec / prioridad / dependencias / combinación**.
- **Q28 (P032):** ¿Qué evidencia te daría confianza en el software generado? **trazabilidad / pruebas / demo o vista previa / revisión de criterios / comparación spec-producto / otro**.

**Probe único:** ¿Qué campo te haría abandonar el formato por sentirlo demasiado técnico?

## 8. Bloque C — Análisis del negocio, acciones, estado y compuerta (15 min)

**Objetivo:** elegir el modelo de los tres bloques, las etiquetas, el modelo de estados y la regla de avance sin abrir preguntas genéricas.

### Análisis del negocio

- **Q01 (P009):** De estas tres opciones, ¿cuál elegirías para el análisis del negocio? **A / B / C**.
- **Q02 (P009):** ¿Cuál descartas y por qué? **A / B / C** + motivo breve.
- **Q03 (P010):** Marca los datos imprescindibles de los tres bloques: **público / problema / reglas / ejemplos / criterio de suficiencia / otro**.
- **Q04 (P010):** ¿Qué ejemplo o señal te diría que el contexto ya está completo? **resumen confirmado / todos los bloques completos / el PO aprueba / combinación**.

### Acciones

- **Q05 (P011):** Elige la etiqueta para editar un actor: **“Editar actor” / “Editar” / “Modificar actor” / icono + tooltip**.
- **Q06 (P011):** ¿Qué acciones deben llevar texto obligatorio? **editar / añadir / expandir / guardar / aprobar / todas**.

### Estado

- **Q07 (P012):** Elige el modelo: **borrador + guardado + aprobado / solo guardado + aprobado / otro**.
- **Q08 (P013):** ¿Dónde debe verse el estado? **cabecera / banner / chip persistente / combinación**.

### Compuerta

- **Q09 (P014):** Elige la regla: **bloquear / advertir con pendientes / permitir con registro / híbrido (advertir + confirmar)**.

**Probe único:** ¿Qué debería pasar si el PO intenta confirmar con pendientes?

## 9. Bloque D — Cierre de iteración 1 y prioridades (10 min)

**Objetivo:** cerrar la comprensión del negocio y priorizar los cambios.

- **Q10 (P015):** Ordena S1–S10 como **P0 / P1 / P2** usando las tarjetas.
- **Q11 (P016):** Marca lo que queda fuera: **agendas / reuniones / diagramas / rediseño P-01, P-04, P-05 / nuevas funcionalidades / otro**.
- **Q12 (P017):** Marca la evidencia que cierra la iteración 1: **persona / journey / hallazgos / sesión / validación del PO / resumen del negocio**.
- **Q13 (P018):** Marca la información que debe conservarse: **problema / público / reglas / restricciones / decisiones / ejemplos**.

**Probe único:** ¿Qué evidencia falta para decir que la iteración 1 está cerrada?

## 10. Bloque E — Alcance de la iteración 3 (5 min)

**Objetivo:** decidir únicamente si el despliegue entra en el alcance. Los detalles de salida y señales se confirman después, no en esta sesión.

- **Q17 (P022) — pregunta central:** ¿El despliegue entra en la iteración 3/MVP? **sí, iteración 3 / no, después / solo vista previa / iteración 4**.

**Probe único:** ¿Qué sería un fracaso aceptable en la iteración 3?

**Opcionales (solo si quedan 3–5 minutos y no se sacrifica A, B ni C):**
- **Q14 (P019):** Al confirmar requisitos, ¿qué esperas ver primero? **resumen / especificación / código / vista previa / despliegue**.
- **Q15 (P020):** ¿Qué significa “producto funcional”? **vista previa usable / código generado / URL desplegada / el usuario final puede usarlo**.
- **Q16 (P021):** Marca las señales necesarias: **estado / progreso / error / URL de vista previa / URL de despliegue / logs / reintento**.

> No convertir el bloque E en una sesión de diseño de la iteración 3. Si no se alcanza, se envía como formulario breve después de la sesión.

## 11. Cierre (7 min)

- **Q18:** ¿Hay algo que no te pregunté y que cambiaría alguna de las decisiones?
- **Q29 (P033):** ¿Qué información del negocio o del requisito nunca puede faltar y qué te haría abandonar el formato?
- Confirmar las decisiones principales y quién las valida.
- Explicar próximos pasos: procesar la sesión, actualizar el brief y el formato de requisitos, ajustar `CAMBIO-DISENO-004` y planificar la semana 2.
- Agradecer.

## 12. Mapa de preguntas

| ID | Pregunta | PREGUNTA | Tipo | Objetivo | Vacío | Formato |
|----|----------|----------|------|----------|-------|---------|
| Q01 | ¿Qué opción de análisis del negocio eliges? | P009 | expectation | O11 | V11 | Elección A/B/C |
| Q02 | ¿Cuál descartas y por qué? | P009 | expectation | O11 | V11 | Elección + motivo |
| Q03 | ¿Qué datos son imprescindibles? | P010 | need | O12 | V12 | Checklist |
| Q04 | ¿Qué señal indica contexto completo? | P010 | expectation | O12 | V12 | Elección |
| Q05 | ¿Qué etiqueta usas para editar actor? | P011 | behavior | O13 | V13 | Elección |
| Q06 | ¿Qué acciones llevan texto? | P011 | need | O13 | V13 | Checklist |
| Q07 | ¿Qué modelo de estados eliges? | P012 | expectation | O14 | V14 | Elección |
| Q08 | ¿Dónde se ve el estado? | P013 | expectation | O15 | V15 | Elección |
| Q09 | ¿Qué regla aplica la compuerta? | P014 | behavior | O16 | V16 | Elección |
| Q10 | ¿Qué prioridad tiene S1–S10? | P015 | expectation | O17 | V17 | Priorización |
| Q11 | ¿Qué queda fuera? | P016 | closing | O18 | V18 | Checklist |
| Q12 | ¿Qué evidencia cierra la iteración 1? | P017 | expectation | O19 | V19 | Checklist |
| Q13 | ¿Qué información se conserva? | P018 | need | O20 | V20 | Checklist |
| Q14 | ¿Qué esperas al confirmar requisitos? | P019 | expectation | O20 | V21 | Elección múltiple |
| Q15 | ¿Qué significa funcional? | P020 | context | O21 | V21 | Elección |
| Q16 | ¿Qué señales de éxito/error necesitas? | P021 | need | O22 | V22 | Checklist |
| Q17 | ¿El despliegue entra en el alcance? | P022 | expectation | O23 | V23 | Elección |
| Q18 | ¿Qué cambiaría alguna decisión? | — | closing | — | — | Abierta breve |
| Q19 | ¿Qué debe contener el brief? | P023 | need | O24 | V24 | Checklist |
| Q20 | ¿Cuál es el mínimo suficiente? | P024 | need | O24 | V25 | Priorización |
| Q21 | ¿Cómo capturar el brief? | P025 | expectation | O25 | V26 | Elección A/B/C |
| Q22 | ¿Qué actores van en cada etapa? | P026 | expectation | O25 | V27 | Elección |
| Q23 | ¿Qué formato de requisito prefieres? | P027 | expectation | O26 | V28 | Elección A/B/C |
| Q24 | ¿Qué no funcionales importan? | P028 | need | O27 | V29 | Checklist + ejemplo |
| Q25 | ¿Qué campos hacen “listo para construir”? | P029 | need | O26 | V30 | Checklist |
| Q26 | ¿Cuál es la unidad de spec? | P030 | expectation | O28 | V31 | Elección |
| Q27 | ¿Cómo se decide el MVP y qué se genera? | P031 | expectation | O28 | V32 | Elección / checklist |
| Q28 | ¿Qué evidencia da confianza? | P032 | need | O29 | V33 | Checklist |
| Q29 | ¿Qué nunca puede faltar y qué te haría abandonar el formato? | P033 | closing | — | V34 | Abierta breve |

## 13. Matrices de comparación

### 13.1 Brief de negocio

| Criterio | A. Bloques guiados | B. Narrativa + resumen | C. Híbrido progresivo |
|----------|--------------------|------------------------|-----------------------|
| Claridad para el PO | | | |
| Esfuerzo para completar | | | |
| Confianza en la información | | | |
| Control y corrección | | | |
| Riesgo de ambigüedad | | | |
| Elección final | | | |

### 13.2 Formato de requisito

| Criterio | A. Ficha estructurada | B. Historia + criterios | C. Lenguaje natural guiado |
|----------|-----------------------|-------------------------|----------------------------|
| Facilidad de escritura | | | |
| Claridad del resultado | | | |
| Verificabilidad | | | |
| Esfuerzo de revisión | | | |
| Riesgo de omisión | | | |
| Elección final | | | |

Escala sugerida: 1 = malo, 2 = aceptable, 3 = bueno. El moderador registra la elección y el motivo.

## 14. Registro de decisiones

| Decisión | Opción elegida | Motivo | Impacto | Validación |
|----------|----------------|--------|---------|------------|
| Contenido del brief | | | | |
| Mínimo suficiente del brief | | | | |
| Forma de captura del brief | | | | |
| Actores en Etapa 1 / Etapa 2 | | | | |
| Formato de requisito | | | | |
| Requisitos no funcionales | | | | |
| Campos de “listo para construir” | | | | |
| Unidad de spec | | | | |
| Regla de MVP y generación | | | | |
| Evidencia de confianza | | | | |
| Modelo de análisis del negocio | | | | |
| Etiquetas de acciones | | | | |
| Modelo de estados | | | | |
| Regla de compuerta | | | | |
| Prioridad S1–S10 | | | | |
| Cierre de iteración 1 | | | | |
| Salida de requisitos | | | | |
| Alcance del despliegue | | | | |

### 14.1 De la decisión al diseño y a la prueba

| Decisión | Artefacto que actualiza | Efecto en el diseño | Qué se probará después |
|----------|--------------------------|---------------------|------------------------|
| Contenido del brief | `INSIGHT-004`, `NECESIDAD-004`, `OPORTUNIDAD-002`, `PANTALLAS-001`, `CAMBIO-DISENO-004` | Estructura de P-02 y mínimo suficiente | Si el PO completa el brief sin sentir que falta información |
| Forma de captura del brief | `OPORTUNIDAD-002`, `PANTALLAS-001`, `CAMBIO-DISENO-004` | Bloques, narrativa o híbrido en P-02 | Si el esfuerzo y el control son aceptables |
| Actores Etapa 1 / Etapa 2 | `PANTALLAS-001`, `CAMBIO-DISENO-004` | Separación de secciones y relaciones | Si el usuario entiende dónde define cada actor |
| Formato de requisito | `OPORTUNIDAD-002`, `PANTALLAS-001`, `CAMBIO-DISENO-004` | Ficha o historia en P-03 | Si el usuario escribe y revisa un requisito sin ayuda |
| Requisitos no funcionales | `NECESIDAD-004`, `PANTALLAS-001`, `CAMBIO-DISENO-004` | Campos de calidad en P-03 | Si el usuario identifica y expresa un no funcional |
| Campos de “listo para construir” | `OPORTUNIDAD-002`, `PANTALLAS-001` | Validación de requisitos | Si el requisito resultante es verificable |
| Unidad de spec | `OPORTUNIDAD-002`, `MVP`, `STORY-MAP-001` | Spec por funcionalidad y trazabilidad | Si la spec se entiende y se puede generar |
| Regla de MVP y generación | `MVP`, `STORY-MAP-001`, `INSIGHT-003` | Compuerta de generación | Si el usuario entiende qué se genera y qué no |
| Evidencia de confianza | `OPORTUNIDAD-002`, `CAMBIO-DISENO-004` | Revisión y verificación | Si la evidencia le permite confiar en el resultado |
| Modelo de análisis del negocio | `OPORTUNIDAD-001`, `PANTALLAS-001`, `CAMBIO-DISENO-004` | Estructura de P-02 y carga inicial | Si el PO puede completar el contexto sin explicación |
| Datos y señal de suficiencia | `CAMBIO-DISENO-004` | Campos, ejemplos y estado de completitud | Si el contexto se percibe suficiente antes de avanzar |
| Etiquetas y acciones | `PANTALLAS-001`, `CAMBIO-DISENO-004` | Controles de P-02/P-03 | Si el usuario anticipa qué hace cada control |
| Modelo de estados | `CAMBIO-DISENO-004` | Indicador persistente y transiciones | Si distingue guardar de aprobar |
| Regla de compuerta | `CAMBIO-DISENO-004` | Confirmación y lista de pendientes | Si entiende por qué no puede avanzar |
| Prioridad S1–S10 | `OPORTUNIDAD-001`, `OPORTUNIDAD-002`, alcance de la semana 2 | Qué se implementa primero | Qué cambio se incluye en la próxima prueba |
| Cierre de iteración 1 | `ITERACION-005`, evidencia | Qué queda aprobado como base | No se prueba usabilidad; se confirma evidencia |
| Alcance del despliegue | `MVP`, `STORY-MAP-001`, `INSIGHT-003` | Qué se diseña en la iteración 3 | Se prueba en una sesión posterior |

> La prueba de usabilidad no se ejecuta en esta sesión. Se planifica después de aprobar `CAMBIO-DISENO-004` y de ajustar el prototipo.

## 15. Criterios para considerar la sesión completa

- [ ] Se cubrieron los bloques A–E.
- [ ] Se definió el contenido del brief y su mínimo suficiente.
- [ ] Se eligió la forma de captura del brief.
- [ ] Se aclaró la separación de actores entre Etapa 1 y Etapa 2.
- [ ] Se eligió el formato de requisito.
- [ ] Se identificaron los requisitos no funcionales relevantes.
- [ ] Se definieron los campos de “listo para construir”.
- [ ] Se aclaró la unidad de spec y su relación con el MVP y la generación.
- [ ] Se identificó la evidencia que da confianza en el software generado.
- [ ] Se eligió el modelo de análisis del negocio.
- [ ] Se marcaron los datos imprescindibles y la señal de suficiencia.
- [ ] Se eligieron etiquetas, estados y regla de compuerta.
- [ ] Se priorizaron S1–S10.
- [ ] Se confirmó el cierre de la iteración 1.
- [ ] Se decidió el alcance de la iteración 3; los detalles de salida son opcionales.
- [ ] Se registraron citas y consentimiento.

## 16. Notas para el moderador

- No explicar la solución antes de que el participante lea la opción.
- No inducir la respuesta con “¿no crees que…?”.
- Mostrar una opción por vez si hay sobrecarga; usar la matriz solo para comparar.
- Pedir un motivo breve por elección y un contraejemplo por descarte.
- Separar **observación** de **opinión** y **decisión**.
- Si el participante propone una opción no prevista, registrarla como propuesta, no como requisito aprobado.
- Si pregunta por qué se ofrecen estas opciones, explicar que provienen de benchmarking y teoría (`FUENTE-002`, `FUENTE-004`); no argumentar a favor de una.
- No afirmar que la sesión se ejecutó hasta que exista registro y transcripción.
- No convertir la sesión en una clase de ingeniería de requisitos; usar ejemplos y lenguaje del negocio.
- No inventar métricas, precios, plazos o políticas; si el PO no los da, marcarlos como supuesto.
- Respetar la pausa de 5 minutos.

## 17. Después de la sesión

1. Registrar `ENTREVISTA-002` con `interview_type: comparative_validation`, fecha, duración y consentimiento.
2. Guardar la transcripción en `02-investigacion/transcripciones/` y vincularla a `ENTREVISTA-002`.
3. Extraer decisiones verificables y actualizar hallazgos.
4. Revisar `INSIGHT-002`, `INSIGHT-003`, `INSIGHT-004`, `NECESIDAD-003`, `NECESIDAD-004`, `OPORTUNIDAD-001` y `OPORTUNIDAD-002`.
5. Contrastar las decisiones con `FUENTE-002` y `FUENTE-004`: registrar qué principio se confirmó, cuál se ajustó y cuál se descartó.
6. Actualizar el brief, el formato de requisitos y `CAMBIO-DISENO-004` con las decisiones del PO.
7. Decidir si el despliegue entra en el MVP y ajustar `MVP`/`STORY-MAP-001` si corresponde.
8. Aprobar el cambio y ajustar el diseño/prototipo antes de planificar la prueba de usabilidad.
9. Preparar la semana 2 del bloque de requisitos y la transición a la iteración 3.

> **Secuencia:** decisiones → brief/requisitos → `CAMBIO-DISENO-004` → diseño/prototipo → prueba de usabilidad. La prueba no se adelanta a la aprobación del cambio.

## 18. Relaciones

- Plan: `PLAN-INVESTIGACION-002`
- Brief: `OBJETIVO-001`
- Participante: `PARTICIPANTE-001`
- Sesión previa: `SESION-PRUEBA-001`
- Hallazgos: `HALLAZGO-006`–`HALLAZGO-009`
- Recomendaciones: `RECOMENDACION-001`–`RECOMENDACION-004`
- Oportunidad previa: `OPORTUNIDAD-001`
- Observación del PO: `FUENTE-003`
- Investigación documental: `FUENTE-004`
- Insight: `INSIGHT-004`
- Necesidad: `NECESIDAD-004`
- Oportunidad: `OPORTUNIDAD-002`
- Benchmarking y teoría: `FUENTE-002`
- Cambio de diseño: `CAMBIO-DISENO-004`
- Pantallas: `PANTALLAS-001`
- Alcance: `MVP`, `STORY-MAP-001`
- Brecha de despliegue: `INSIGHT-003`
- Estructura del prototipo: `ANALISIS-PROTO-001`
