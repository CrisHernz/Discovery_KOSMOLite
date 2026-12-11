---
artifact_id: "GUIA-ENTREVISTA-001"
artifact_type: "interview_guide"
title: "Guía de Entrevista de Descubrimiento — KOSMO (PO)"
version: "0.1.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-09-08T00:00:00Z"
evidence_origin: mixed
sources: ["OBJETIVO-001", "PLAN-INVESTIGACION-001"]
related_artifacts: ["OBJETIVO-001", "PLAN-INVESTIGACION-001"]
tags: ["entrevista", "descubrimiento", "guia", "KOSMO", "PO", "citizen-developer"]

research_plan_id: "PLAN-INVESTIGACION-001"
derived_from: "OBJETIVO-001"
research_questions:
  - "PREGUNTA-001: ¿Qué es KOSMO según su creador y para quién está dirigido?"
  - "PREGUNTA-002: ¿Qué problema resuelve KOSMO y por qué es importante?"
  - "PREGUNTA-003: ¿Cómo experimenta el PO personalmente el problema de crear soluciones sin programar?"
  - "PREGUNTA-004: ¿Qué herramientas ha intentado el PO y por qué no le satisfacen?"
  - "PREGUNTA-005: ¿Cómo se imagina el PO que funcionaría KOSMO?"
  - "PREGUNTA-006: ¿Qué le generaría confianza o desconfianza usar KOSMO?"
  - "PREGUNTA-007: ¿Cómo validaría el PO que KOSMO entendió correctamente su idea?"
  - "PREGUNTA-008: ¿Qué conceptos técnicos le resultan confusos al PO?"
knowledge_gaps:
  - "V1: Visión del proyecto según su creador (qué es, para quién, problema que resuelve)"
  - "V2: Experiencia personal del PO como citizen developer"
  - "V3: Proceso actual del PO para convertir ideas en soluciones"
  - "V4: Herramientas que el PO ha usado y por qué no le satisfacen"
  - "V5: Dificultades específicas que el PO ha enfrentado"
  - "V6: Expectativas del PO sobre cómo debería funcionar KOSMO"
  - "V7: Factores de confianza y desconfianza del PO"
  - "V8: Cómo el PO validaría que su idea quedó correctamente representada"
  - "V9: Lenguaje que el PO considera técnico o confuso"
  - "V10: Resultado ideal que el PO esperaría de KOSMO"
target_profile: "PO / Creador de KOSMO — persona que concibió la idea, tiene la visión del producto y es también un citizen developer que ha experimentado personalmente la dificultad de crear soluciones sin programar."
objectives:
  - "O1: Obtener la visión del proyecto según su creador (qué es KOSMO, para quién, qué problema resuelve)"
  - "O2: Explorar la experiencia personal del PO como citizen developer"
  - "O3: Entender el proceso actual del PO para convertir ideas en soluciones"
  - "O4: Identificar las dificultades que el PO ha enfrentado personalmente"
  - "O5: Conocer qué herramientas ha usado el PO y por qué no le satisfacen"
  - "O6: Descubrir cómo se imagina el PO que funcionaría KOSMO"
  - "O7: Identificar factores de confianza y desconfianza del PO"
  - "O8: Entender cómo el PO validaría que KOSMO entendió su idea"
  - "O9: Conocer qué conceptos técnicos le resultan confusos al PO"
  - "O10: Definir qué resultado esperaría el PO de KOSMO"
estimated_duration: "30-45 minutos"
required_when: "research_plan.interview_method includes interview"

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history: []
---

# Guía de Entrevista — GUIA-ENTREVISTA-001 (PO)

## Metadatos

### Identificador

`GUIA-ENTREVISTA-001`

### Tipo

`interview_guide`

### Tipo de entrevista asociada

`discovery`

### Requerida cuando

- [x] Plan selecciona entrevista → se requiere GUIA-ENTREVISTA aprobada
- [ ] Plan no selecciona entrevista → no se requiere GUIA-ENTREVISTA

### Plan de investigación vinculado

`PLAN-INVESTIGACION-001`

### Brief inicial derivado

`OBJETIVO-001`

### Estado

- [x] draft
- [ ] pending_approval
- [ ] approved
- [ ] rejected
- [ ] superseded
- [ ] review_required

### Fecha de creación

2026-09-08

### Creado por

opencode

### Última actualización

2026-09-08

## Contexto

### Objetivo de descubrimiento

Obtener la visión del proyecto KOSMO según su creador y explorar su experiencia personal como citizen developer. Esta entrevista busca tanto comprender el contexto del proyecto (qué es, para quién, qué problema resuelve) como validar las necesidades del usuario desde la experiencia vivida del PO.

### Vacíos de conocimiento identificados

1. Visión del proyecto según su creador (V1)
2. Experiencia personal del PO como citizen developer (V2)
3. Proceso actual del PO para convertir ideas en soluciones (V3)
4. Herramientas que el PO ha usado (V4)
5. Dificultades específicas del PO (V5)
6. Expectativas sobre KOSMO (V6)
7. Factores de confianza y desconfianza (V7)
8. Validación de la representación de la idea (V8)
9. Lenguaje técnico confuso (V9)
10. Resultado ideal esperado (V10)

### Preguntas de investigación relacionadas

- `PREGUNTA-001`: Visión del proyecto
- `PREGUNTA-002`: Problema que resuelve
- `PREGUNTA-003`: Experiencia personal del PO
- `PREGUNTA-004`: Herramientas y frustraciones
- `PREGUNTA-005`: Imaginación de KOSMO
- `PREGUNTA-006`: Confianza y desconfianza
- `PREGUNTA-007`: Validación de representación
- `PREGUNTA-008`: Conceptos confusos

### Perfil de participante objetivo

PO / Creador de KOSMO — persona que concibió la idea del proyecto, tiene la visión de para qué sirve y para quién está dirigido, y es también un citizen developer que ha experimentado personalmente la dificultad de intentar crear soluciones digitales sin saber programar.

### Duración estimada

30–45 minutos

## Introducción

### Guion de presentación

```
Hola, [nombre del PO]. Mi nombre es [nombre del moderador]. Gracias por tomarte
este tiempo.

El objetivo de esta conversación es entender tu visión sobre KOSMO y tu
experiencia personal como alguien que ha intentado crear soluciones digitales sin
programar.

Quiero aclarar algo importante: no estoy evaluando tu conocimiento técnico ni tu
capacidad. No hay respuestas correctas o incorrectas. Me interesa tu experiencia
real, tus ideas y tu forma de ver el problema.

Lo que conversemos será tratado de forma confidencial y anonimizada.

¿Tienes alguna pregunta antes de comenzar?
```

### Script de consentimiento

```
Antes de comenzar, necesito tu consentimiento:

1. Esta entrevista tiene fines de investigación para el proyecto KOSMO.
2. La conversación durará entre 30 y 45 minutos.
3. Quiero grabar el audio para poder revisar lo conversado con calma.
   ¿Autorizas la grabación?
4. Lo que compartas será confidencial y anonimizado en los reportes.
5. Puedes detenerte en cualquier momento o retirar alguna respuesta sin
   explicar por qué.
6. No hay ninguna consecuencia por no responder alguna pregunta.

¿Estás de acuerdo con participar y con la grabación?

[ ] Consentimiento informado obtenido
[ ] Grabación autorizada
[ ] Uso de datos autorizado
```

## Preguntas

### Sección A — Apertura

#### Pregunta 1

- **ID:** `IGQ-001`
- **Objetivo:** O1 — Obtener la visión del proyecto según su creador
- **Vacío:** V1 — Visión del proyecto
- **Tipo:** `opening`
- **Pregunta:** Para comenzar, cuéntame sobre ti. ¿A qué te dedicas actualmente?
- **Posibles profundizaciones:**
  - ¿Cómo describirías tu actividad principal?
  - ¿Qué relación tiene con la tecnología?
- **Evitar:** Presuponer que trabaja en tecnología
- **Obligatoria:** Sí

---

### Sección B — Visión del proyecto

#### Pregunta 2

- **ID:** `IGQ-002`
- **Objetivo:** O1 — Obtener la visión del proyecto según su creador
- **Vacío:** V1 — Visión del proyecto
- **Tipo:** `context`
- **Pregunta:** Cuéntame sobre KOSMO. ¿Qué es, según tu idea?
- **Posibles profundizaciones:**
  - ¿Cómo lo describirías a alguien que nunca lo ha escuchado?
  - ¿Qué problema específico resuelve?
  - ¿Por qué crees que es importante?
- **Evitar:** Guiar con "¿es una aplicación?" o "¿es una plataforma?"
- **Obligatoria:** Sí

#### Pregunta 3

- **ID:** `IGQ-003`
- **Objetivo:** O1 — Obtener la visión del proyecto según su creador
- **Vacío:** V1 — Visión del proyecto
- **Tipo:** `context`
- **Pregunta:** ¿Para quién es KOSMO? ¿Quiénes son las personas que usarían esta herramienta?
- **Posibles profundizaciones:**
  - ¿Cómo describirías a esa persona?
  - ¿Qué tienen en común esas personas?
  - ¿Por qué essa persona necesitaría KOSMO y no otra cosa?
- **Evitar:** Usar el término "citizen developer" antes de que el PO lo mencione
- **Obligatoria:** Sí

#### Pregunta 4

- **ID:** `IGQ-004`
- **Objetivo:** O1 — Obtener la visión del proyecto según su creador
- **Vacío:** V1 — Visión del proyecto
- **Tipo:** `context`
- **Pregunta:** ¿Cómo te imaginas que alguien usaría KOSMO? Cuéntame cómo te gustaría que fuera la experiencia.
- **Posibles profundizaciones:**
  - ¿Por dónde empezaría el usuario?
  - ¿Qué haría paso a paso?
  - ¿Qué resultado esperaría obtener?
- **Evitar:** Proponer interfaces o funcionalidades específicas
- **Obligatoria:** Sí

#### Pregunta 5

- **ID:** `IGQ-005`
- **Objetivo:** O2 — Explorar la experiencia personal del PO como citizen developer
- **Vacío:** V2 — Experiencia personal del PO
- **Tipo:** `motivation`
- **Pregunta:** ¿Por qué decidiste crear KOSMO? ¿Qué te motivó a concebir esta idea?
- **Posibles profundizaciones:**
  - ¿Hubo un momento específico en que pensaste "esto necesita existir"?
  - ¿Qué problema personal o de otros te hizo pensar en KOSMO?
  - ¿Qué experiencia previa te llevó a esta idea?
- **Evitar:** Asumir que la motivación es "ayudar a otros"
- **Obligatoria:** Sí

---

### Sección C — Experiencia del PO como citizen developer

#### Pregunta 6

- **ID:** `IGQ-006`
- **Objetivo:** O2 — Explorar la experiencia personal del PO como citizen developer
- **Vacío:** V2 — Experiencia personal del PO
- **Tipo:** `behavior`
- **Pregunta:** ¿Has intentado alguna vez crear algo digital por tu cuenta? Puede ser una aplicación, una página web, una automatización, una herramienta para organizar información, cualquier cosa.
- **Posibles profundizaciones:**
  - ¿Qué intentaste crear?
  - ¿Qué herramienta usaste?
  - ¿Lograste lo que querías o te quedaste a mitad?
- **Evitar:** Limitar la respuesta a "aplicaciones móviles"
- **Obligatoria:** Sí

#### Pregunta 7

- **ID:** `IGQ-007`
- **Objetivo:** O3 — Entender el proceso actual del PO
- **Vacío:** V3 — Proceso actual del PO
- **Tipo:** `behavior`
- **Pregunta:** Cuando te surge una idea para algo digital, ¿qué haces con ella? ¿Cómo pasas de la idea a algo más concreto?
- **Posibles profundizaciones:**
  - ¿La anotas en algún lugar? ¿Se la cuantas a alguien?
  - ¿Intentas buscar cómo hacerla realidad?
  - ¿O la dejas pasar?
- **Evitar:** Presuponer que busca ayuda profesional
- **Obligatoria:** Sí

#### Pregunta 8

- **ID:** `IGQ-008`
- **Objetivo:** O4 — Identificar las dificultades del PO
- **Vacío:** V5 — Dificultades específicas
- **Tipo:** `problem`
- **Pregunta:** Cuando intentaste hacer realidad esa idea, ¿qué fue lo más difícil?
- **Posibles profundizaciones:**
  - ¿En qué momento te sentiste más atascado?
  - ¿Algún punto donde no supiste qué hacer ni a quién preguntar?
  - ¿Qué hubiera hecho falta para que fuera más fácil?
- **Evitar:** Sugerir que la dificultad fue "no saber programar"
- **Obligatoria:** Sí

#### Pregunta 9

- **ID:** `IGQ-009`
- **Objetivo:** O4 — Identificar las dificultades del PO
- **Vacío:** V5 — Dificultades específicas
- **Tipo:** `problem`
- **Pregunta:** ¿Alguna vez sentiste que tenías claro lo que querías pero no podías explicarlo o formalizarlo de una manera que alguien o algo pudiera entender?
- **Posibles profundizaciones:**
  - ¿Qué parte te costó más explicar?
  - ¿Intentaste describirlo de alguna manera?
  - ¿La persona o herramienta entendió lo que querías?
- **Evitar:** Asumir que el problema es la comunicación técnica
- **Obligatoria:** Sí

#### Pregunta 10

- **ID:** `IGQ-010`
- **Objetivo:** O5 — Conocer qué herramientas ha usado el PO
- **Vacío:** V4 — Herramientas que el PO ha usado
- **Tipo:** `behavior`
- **Pregunta:** ¿Qué herramientas o plataformas has usado para intentar crear o prototipar algo digital? Cuéntame cómo te fue con cada una.
- **Posibles profundizaciones:**
  - ¿Qué te gustó y qué no te gustó?
  - ¿Por qué dejaste de usar alguna?
  - ¿Alguna vez sentiste que una herramienta te limitaba?
- **Evitar:** Nombrar herramientas específicas antes de que el participante lo haga
- **Obligatoria:** Sí

---

### Sección D — Expectativas sobre KOSMO

#### Pregunta 11

- **ID:** `IGQ-011`
- **Objetivo:** O6 — Descubrir cómo se imagina el PO que funcionaría KOSMO
- **Vacío:** V6 — Expectativas sobre KOSMO
- **Tipo:** `expectation`
- **Pregunta:** Si KOSMO existiera y pudieras usarlo, ¿cómo te imaginas que sería la experiencia? ¿Qué esperarías que hiciera por ti?
- **Posibles profundizaciones:**
  - ¿Qué tipo de ayuda esperarías al principio?
  - ¿Qué tipo de ayuda durante el proceso?
  - ¿Qué resultado esperarías al final?
- **Evitar:** Mencionar "inteligencia artificial" antes de esta pregunta
- **Obligatoria:** Sí

#### Pregunta 12

- **ID:** `IGQ-012`
- **Objetivo:** O6 — Descubrir cómo se imagina el PO que funcionaría KOSMO
- **Vacío:** V6 — Expectativas sobre KOSMO
- **Tipo:** `need`
- **Pregunta:** Cuando una herramienta necesita obtener información sobre tu idea para ayudarte, ¿cómo preferirías que te hiciera las preguntas?
- **Posibles profundizaciones:**
  - ¿Una pregunta a la vez o varias juntas?
  - ¿Qué tipo de ejemplos te ayudarían a entender qué te está pidiendo?
  - ¿Qué pasaría si no supieras la respuesta?
- **Evitar:** Usar términos como "flujo conversacional"
- **Obligatoria:** Sí

#### Pregunta 13

- **ID:** `IGQ-013`
- **Objetivo:** O8 — Entender cómo el PO validaría la representación
- **Vacío:** V8 — Validación de la representación
- **Tipo:** `expectation`
- **Pregunta:** Si KOSMO interpretara tu idea y te mostrara lo que entendió, ¿cómo sabrías si quedó bien representada?
- **Posibles profundizaciones:**
  - ¿Qué necesitarías ver para sentir que te entendió?
  - ¿Cómo detectarías si algo quedó mal interpretado?
  - ¿Qué harías si algo no coincide con lo que querías?
- **Evitar:** Sugerir que la validación es "revisar un documento"
- **Obligatoria:** Sí

#### Pregunta 14

- **ID:** `IGQ-014`
- **Objetivo:** O6 — Descubrir cómo se imagina el PO que funcionaría KOSMO
- **Vacío:** V6 — Expectativas sobre KOSMO
- **Tipo:** `need`
- **Pregunta:** Si KOSMO te mostrara una interpretación equivocada de tu idea, ¿cómo preferirías corregirla?
- **Posibles profundizaciones:**
  - ¿Escribir una corrección, seleccionar entre opciones, o algo diferente?
  - ¿Qué tan específico necesitarías ser?
  - ¿Qué pasaría si KOSMO no entiende tu corrección?
- **Evitar:** Proponer interfaces específicas
- **Obligatoria:** Sí

#### Pregunta 15

- **ID:** `IGQ-015`
- **Objetivo:** O7 — Identificar factores de confianza y desconfianza
- **Vacío:** V7 — Factores de confianza y desconfianza
- **Tipo:** `motivation`
- **Pregunta:** ¿Qué necesitarías para confiar en que KOSMO puede ayudarte realmente?
- **Posibles profundizaciones:**
  - ¿Qué te haría dudar de que funciona?
  - ¿Qué te daría seguridad de que vale la pena tu tiempo?
  - ¿Alguna experiencia previa te hizo ser cauteloso con herramientas nuevas?
- **Evitar:** Usar términos como "adopción tecnológica"
- **Obligatoria:** Sí

#### Pregunta 16

- **ID:** `IGQ-016`
- **Objetivo:** O10 — Definir el resultado ideal esperado
- **Vacío:** V10 — Resultado ideal
- **Tipo:** `need`
- **Pregunta:** ¿Qué resultado necesitarías obtener de KOSMO para sentir que te fue útil? Por ejemplo, un documento, un prototipo, una lista de pasos, algo diferente.
- **Posibles profundizaciones:**
  - ¿Qué formato esperarías?
  - ¿Qué tan detallado necesitaría ser?
  - ¿Lo usarías tú solo o lo compartirías con alguien?
- **Evitar:** Limitar a "código fuente" o "aplicación funcionando"
- **Obligatoria:** Sí

---

### Sección E — Lenguaje y carga cognitiva

#### Pregunta 17

- **ID:** `IGQ-017`
- **Objetivo:** O9 — Conocer qué conceptos técnicos le resultan confusos
- **Vacío:** V9 — Lenguaje técnico confuso
- **Tipo:** `context`
- **Pregunta:** Cuando escuchas términos técnicos sobre tecnología o desarrollo de software, ¿cuáles te resultan más confusos o inaccesibles?
- **Posibles profundizaciones:**
  - ¿Alguno que hayas tenido que buscar para entender?
  - ¿Alguna vez te sentiste perdido por un término?
  - ¿Qué términos sí entiendes bien?
- **Evitar:** Listar términos técnicos antes de que el participante los mencione
- **Obligatoria:** Sí

#### Pregunta 18

- **ID:** `IGQ-018`
- **Objetivo:** O6 — Descubrir cómo se imagina el PO que funcionaría KOSMO
- **Vacío:** V9 — Lenguaje técnico confuso
- **Tipo:** `context`
- **Pregunta:** Si KOSMO te explicara algo técnico para ayudarte a decidir, ¿cómo preferirías que te lo explicara?
- **Posibles profundizaciones:**
  - ¿Con palabras simples, con ejemplos, con imágenes?
  - ¿Te gustaría poder saltarte las explicaciones técnicas?
  - ¿Qué nivel de detalle necesitarías para decidir?
- **Evitar:** Asumir que no quiere saber nada técnico
- **Obligatoria:** Sí

---

### Sección F — Cierre

#### Pregunta 19

- **ID:** `IGQ-019`
- **Objetivo:** O4 — Identificar dificultades no exploradas
- **Vacío:** V5 — Dificultades específicas
- **Tipo:** `closing`
- **Pregunta:** ¿Hay algo que te haya costado explicar durante esta conversación, o algo que sientas que no te pregunté y debería saber?
- **Posibles profundizaciones:**
  - ¿Alguna dificultad que no hayamos tocado?
  - ¿Alguna experiencia que quieras compartir?
- **Evitar:** Presuponer que hay algo más que decir
- **Obligatoria:** Sí

#### Pregunta 20

- **ID:** `IGQ-020`
- **Objetivo:** O6 — Descubrir cómo se imagina el PO que funcionaría KOSMO
- **Vacío:** V6 — Expectativas sobre KOSMO
- **Tipo:** `closing`
- **Pregunta:** Si pudieras pedirle a KOSMO que te ayudara con una sola cosa, ¿cuál sería?
- **Posibles profundizaciones:**
  - ¿Por qué esa cosa y no otra?
  - ¿Qué diferencia haría en tu proceso?
- **Evitar:** Sugerir funcionalidades específicas
- **Obligatoria:** Sí

#### Pregunta 21

- **ID:** `IGQ-021`
- **Objetivo:** O7 — Identificar factores de confianza y desconfianza
- **Vacío:** V7 — Factores de confianza y desconfianza
- **Tipo:** `closing`
- **Pregunta:** ¿Cuál es tu mayor temor cuando piensas en usar KOSMO para crear algo?
- **Posibles profundizaciones:**
  - ¿Alguna vez tuviste una mala experiencia con una herramienta nueva?
  - ¿Qué te haría desistir?
  - ¿Qué te haría persistir?
- **Evitar:** Minimizar el temor
- **Obligatoria:** Sí

## Notas del moderador

### Antes de la entrevista

- Verificar que el PO entiende que no está siendo evaluado
- Confirmar que la grabación está funcionando
- Recordar que no hay respuestas incorrectas
- El participante es PARTICIPANTE-001 (PO de KOSMO)

### Durante la entrevista

- Seguir el orden de las preguntas como guía, pero permitir flexibilidad
- Si el PO se desvía hacia un tema relevante, explorarlo antes de volver al guion
- Usar las profundizaciones solo cuando la respuesta sea demasiado breve
- No corregir ni juzgar las respuestas
- Evitar mencionar "inteligencia artificial" hasta que el PO lo haga o hasta la sección D
- Anotar silencios largos, titubeos o emociones observadas
- Si el PO pregunta "¿es correcto?", responder: "No hay respuestas correctas"
- **Importante:** El PO puede mezclar su rol de creador con su rol de usuario — mantener ambos contextos

### Después de la entrevista

- Completar notas de campo inmediatamente
- Registrar observaciones no verbales
- Identificar momentos clave para la transcripción
- Verificar que la grabación se guardó correctamente

## Detección de problemas en preguntas

### Verificado

- [x] Ninguna pregunta es inductiva
- [x] Ninguna pregunta es doble
- [x] Ninguna pregunta es técnica
- [x] Ninguna pregunta es ambigua
- [x] Todas las preguntas son comprensibles
- [x] Todas las preguntas son abiertas y neutrales
- [x] Ninguna pregunta confunde PO con usuario participante (el PO ES el usuario)
- [x] Cada pregunta se relaciona con un objetivo o vacío

### Notas de verificación

- Se evitó mencionar "inteligencia artificial" antes de la sección D
- Todas las preguntas usan lenguaje coloquial y no técnico
- No se presupone que KOSMO es útil — se pregunta qué esperarían
- Las preguntas priorizan experiencias reales del PO sobre opiniones hipotéticas
- Cada pregunta de profundización es neutra y no sugiere la respuesta
- El PO es tratado como fuente de contexto Y como usuario objetivo

## Aprobación

### Estado de aprobación

- [x] Borrador generado por Empatiaq
- [ ] Revisado por profesional UX
- [ ] Aprobado por profesional UX
- [ ] Rechazado con observaciones

### Reglas

1. La IA genera un borrador
2. Un profesional humano revisa el instrumento
3. Solo una guía aprobada puede considerarse lista para ejecución
4. Un rechazo debe incluir observaciones
5. La guía aprobada no puede modificarse silenciosamente
6. La aprobación de la guía no significa que la entrevista ya fue realizada

## Relaciones de trazabilidad

- Brief: `OBJETIVO-001`
- Plan de investigación: `PLAN-INVESTIGACION-001`
- Entrevista asociada: `ENTREVISTA-001`
- Transcripción: hereda de `ENTREVISTA-001`
- Evidencias: `EVIDENCIA-NNN` (cuando existan)
