---
artifact_id: "PLAN-INVESTIGACION-002"
artifact_type: "research_plan"
title: "Plan de preinvestigación comparativa — brief de negocio, requisitos y transición a generación"
version: "0.8.0"
status: pending_approval
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-05T00:00:00Z"
evidence_origin: mixed
sources: ["SESION-PRUEBA-001", "SESION-PRUEBA-001-analisis", "FUENTE-001", "FUENTE-002", "FUENTE-003", "FUENTE-004", "FUENTE-005", "FUENTE-006", "HALLAZGO-006", "HALLAZGO-007", "HALLAZGO-008", "HALLAZGO-009", "RECOMENDACION-001", "RECOMENDACION-002", "RECOMENDACION-003", "RECOMENDACION-004", "INSIGHT-003", "INSIGHT-004", "NECESIDAD-004", "OPORTUNIDAD-002"]
related_artifacts: ["ITERACION-005", "OBJETIVO-001", "GUIA-ENTREVISTA-002", "PARTICIPANTE-001", "FUENTE-002", "FUENTE-003", "FUENTE-004", "FUENTE-005", "FUENTE-006", "INSIGHT-002", "INSIGHT-003", "INSIGHT-004", "NECESIDAD-003", "NECESIDAD-004", "OPORTUNIDAD-001", "OPORTUNIDAD-002", "CAMBIO-DISENO-004", "CAMBIO-DISENO-005", "INSTRUCCION-PROTO-003", "PANTALLAS-001", "PROTOTIPO-001", "MVP", "STORY-MAP-001"]
tags: ["KOSMO", "preinvestigacion", "comparacion", "brief", "requisitos", "funcionales", "no-funcionales", "spec-driven", "negocio", "PO"]

research_mode: "pre_investigation"
interview_type: "comparative_validation"
execution_status: "planned"
product_iterations_covered: [1, 2, 3]
desk_research_status: "completed"
session_duration_minutes: 90

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Pendiente de revisión humana antes de ejecutar la preinvestigación comparativa de 90 minutos."
  requested_changes: []

change_history:
  - version: "0.8.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se enlazan las respuestas del PO de FUENTE-006. Varias preguntas de decisión quedan respondidas o parcialmente respondidas; la preinvestigación de 90 minutos sigue pendiente y el plan no se marca aprobado."
    previous_status: "pending_approval"
  - version: "0.7.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorpora FUENTE-005: comparación de frameworks de spec-driven development aplicada al flujo brief → roadmap → specs. Se registran sus hallazgos documentales, la pregunta sobre el roadmap como paso propio y una nueva vacante de conocimiento."
    previous_status: "pending_approval"
  - version: "0.6.0"
    changed_at: "2026-10-30T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorpora la observación FUENTE-003 y la investigación documental FUENTE-004: se añaden preguntas sobre el contenido del brief, el formato de requisitos funcionales/no funcionales, la trazabilidad de la spec y la generación desde el MVP. La sesión pasa a 90 minutos."
    previous_status: "pending_approval"
  - version: "0.5.0"
    changed_at: "2026-10-29T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se prioriza el cierre de la iteración 1 y los requisitos de la iteración 2; la iteración 3 se limita a una decisión de alcance. Se explicita la secuencia decisiones → diseño → prueba de usabilidad."
    previous_status: "pending_approval"
  - version: "0.4.0"
    changed_at: "2026-10-29T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorpora FUENTE-002: benchmarking y teoría aplicada para fundamentar las opciones A/B/C y las soluciones S1–S5."
    previous_status: "pending_approval"
  - version: "0.3.0"
    changed_at: "2026-10-28T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se convierte en preinvestigación comparativa de 60 minutos, con opciones para el análisis del negocio y preguntas focalizadas en decisiones."
    previous_status: "pending_approval"
  - version: "0.2.0"
    changed_at: "2026-10-28T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se amplía la ronda para cubrir el cierre de la iteración 1 y la transición a generación/despliegue de la iteración 3."
    previous_status: "pending_approval"
---

# Plan de preinvestigación comparativa — comprensión del negocio y requisitos

## 1. Objetivo

Obtener decisiones concretas para:

1. cerrar la comprensión del negocio de la **iteración 1**;
2. definir el **contenido y el mínimo suficiente del brief** de la Etapa 1;
3. elegir un **formato de requisitos** comprensible para un citizen developer, con requisitos funcionales y no funcionales verificables;
4. conectar la spec de cada funcionalidad con la selección del MVP y la generación de la **iteración 3**.

La preinvestigación parte de la evidencia disponible y de la observación `FUENTE-003`, y presenta al PO **opciones comparables** para que elija, priorice y corrija. El resultado esperado no es una conversación exploratoria, sino un conjunto de decisiones verificables para actualizar requisitos, `CAMBIO-DISENO-004` y el alcance de la iteración 3.

**Preguntas centrales de esta ronda:**

> ¿Qué información aporta más valor a un brief inicial para comprender el negocio y cuál es el mínimo suficiente para avanzar?
>
> ¿Qué formato de requisitos permite a un citizen developer definir requisitos funcionales y no funcionales con facilidad, estructura y fundamento para construir software de calidad?

**Secuencia de valor:** primero se cierran las correcciones de la iteración 1; después se define el brief ampliado y el formato de requisitos de la iteración 2; solo al final se decide el alcance de la iteración 3. Con esas decisiones se ajusta el diseño y recién entonces se planifica la prueba de usabilidad.

## 2. Enfoque de preinvestigación

| Elemento | Decisión |
|----------|----------|
| Modalidad | Sesión remota de 90 minutos, con pantalla compartida y una pausa breve |
| Preparación | Resumen de evidencia + tarjetas de opciones A/B/C + matriz de comparación + ejemplos de brief y de requisito |
| Tipo de preguntas | Elección, priorización, checklist y confirmación; pocas preguntas abiertas |
| Foco principal | Brief de negocio: contenido, mínimo suficiente y señal de completitud |
| Foco secundario | Formato de requisito: funcional/no funcional, campos, criterio de aceptación y trazabilidad |
| Foco complementario | Acciones, estados, compuerta, prioridades y cierre de la iteración 1 |
| Foco mínimo | Iteración 3: solo decidir si el despliegue entra en el alcance; los detalles de salida no se diseñan en esta sesión |
| Prioridad de tiempo | 1) brief y requisitos de la iteración 2; 2) cierre de iteración 1; 3) alcance de iteración 3 |
| Evidencia | La sesión no genera evidencia de usabilidad; genera decisiones y aclaraciones del PO |

## 3. Cobertura de las tres iteraciones

| Iteración | Resultado esperado de la preinvestigación | Preguntas |
|-----------|-------------------------------------------|-----------|
| 1 — Refinamiento | Confirmar qué evidencia cierra la comprensión de la necesidad y qué debe conservarse | `PREGUNTA-017`, `PREGUNTA-018` |
| 2 — Brief | Definir el contenido, el mínimo suficiente y la forma de capturar el brief de negocio | `PREGUNTA-023`–`026` |
| 2 — Requisitos | Elegir el modelo de análisis del negocio, el formato de requisito, los no funcionales, la trazabilidad y las acciones/estados/compuerta | `PREGUNTA-009`–`016`, `PREGUNTA-027`–`030` |
| 3 — Generación y despliegue | Decidir cómo se marca el MVP, qué se genera desde las specs y qué evidencia da confianza; decidir si el despliegue entra en el alcance | `PREGUNTA-031`, `PREGUNTA-032`, `PREGUNTA-022`; `PREGUNTA-019`–`021` opcionales; `PREGUNTA-033` en el cierre |

## 4. Investigación documental y benchmarking

Se revisaron `FUENTE-001`, `SESION-PRUEBA-001`, `MVP`, `STORY-MAP-001`, `PANTALLAS-001`, `ANALISIS-PROTO-001`, `FUENTE-002`, `FUENTE-003`, `FUENTE-004` y `FUENTE-005`.

`FUENTE-002` sintetiza patrones publicados de formularios, wizards, divulgación progresiva, estados, guardado, revisión y accesibilidad. `FUENTE-004` revisa marcos de brief, formatos de requisitos, calidad de software y spec-driven development. `FUENTE-005` compara en profundidad Spec Kit, Kiro, OpenSpec, BMAD, Tessl, EARS e ISO 29148 contra el flujo del PO y produce la matriz de justificación. Ninguna es evidencia de usuario; sirven para fundamentar las opciones que se compararán con el PO.

| Iteración / tema | Observación | Implicación |
|------------------|-------------|-------------|
| 1 | Existe evidencia de refinamiento, pero no una decisión formal de cierre | Preguntar por el criterio de suficiencia y por la información que debe conservarse |
| 2 — Brief | `FUENTE-003` indica que los tres bloques son correctos pero insuficientes; `FUENTE-004` identifica visión, problema, actores, propuesta, metas, reglas, alcance, restricciones y contexto como bloques de valor | Comparar contenido, mínimo suficiente y forma de captura sin convertir la etapa en un formulario largo |
| 2 — Requisitos | La fase debe excluir diagramas y producir requisitos verificables; `FUENTE-004` muestra que la ficha estructurada, la historia con criterios y el lenguaje natural guiado tienen trade-offs | Comparar formatos y definir qué campos son indispensables para un citizen developer |
| 2 — Funcionales/no funcionales | ISO 25010 ofrece un vocabulario de calidad que debe traducirse a lenguaje simple | Preguntar qué características de calidad importan y cómo se verificarían |
| 2 — SDD | Kiro y Spec Kit muestran el patrón spec → requisitos/criterios → tareas → implementación; Böckeler advierte sobre sobrecarga y falsa sensación de control | Preguntar si la spec por funcionalidad es la unidad adecuada y cómo se conecta con el MVP |
| 2 — Roadmap y SDD | `FUENTE-005` confirma que el patrón común empieza en la spec y que el brief y el roadmap de specs no son artefactos estándar; OpenSpec aporta el cambio por capacidad y Kiro/Böckeler advierten sobre el exceso de artefactos | Validar el roadmap como paso propio de KOSMO, su dependencia con el brief y el nivel de detalle que debe ver el citizen developer |
| 3 | No hay flujo, estados ni criterios de éxito documentados; además, `MVP`/`STORY-MAP-001` excluyen el despliegue mientras `FUENTE-001` lo incluye | Preguntar por la salida esperada, la pantalla resultante y si el despliegue entra en el MVP |
| Benchmarking | Los patrones documentados favorecen estructura, progreso visible, estado persistente, acciones separadas y revisión antes de confirmar | Las opciones A/B/C y las soluciones S1–S10 quedan fundamentadas, pero la elección sigue siendo del PO |
| Teoría | La carga cognitiva, la visibilidad del estado, el control del usuario y la accesibilidad respaldan los principios, no una solución única | La sesión debe comparar trade-offs y no buscar una respuesta “correcta” |

> La revisión documental y el benchmarking son **inferencia de alcance**, no evidencia de usuario. No se usan para afirmar que el usuario ya validó estas expectativas.

## 5. Preguntas de decisión

Las preguntas se responden con opciones, checklists o priorización. Las preguntas abiertas se limitan al cierre.

| ID | Pregunta | Formato | Opciones / foco |
|----|----------|---------|-----------------|
| `PREGUNTA-009` | ¿Cuál modelo de análisis del negocio representa mejor cómo quieres explicar tu negocio? | Elección única | A. Bloques guiados; B. Narrativa + resumen; C. Híbrido progresivo |
| `PREGUNTA-010` | ¿Qué datos son imprescindibles y qué ejemplo ayuda a completarlos? | Checklist + ejemplo | Público, problema, reglas, ejemplos, criterio de suficiencia |
| `PREGUNTA-011` | ¿Qué etiqueta y presentación debe tener cada acción? | Elección múltiple | “Editar actor”, “Editar”, “Modificar actor”, icono + tooltip |
| `PREGUNTA-012` | ¿Qué diferencia debe existir entre guardar y aprobar? | Elección múltiple | Borrador, guardado, aprobado; acciones separadas |
| `PREGUNTA-013` | ¿Dónde debe verse el estado del documento? | Elección única | Cabecera, banner, chip persistente, combinación |
| `PREGUNTA-014` | ¿Qué regla debe aplicar la compuerta de confirmación? | Elección única | Bloquear, advertir con pendientes, permitir con registro, híbrido |
| `PREGUNTA-015` | ¿Qué prioridad tiene cada cambio S1–S10? | Priorización | P0, P1, P2 |
| `PREGUNTA-016` | ¿Qué queda fuera del alcance? | Checklist | Agendas, reuniones, diagramas, rediseño, otras |
| `PREGUNTA-017` | ¿Qué evidencia cierra la iteración 1? | Checklist | Persona, journey, hallazgos, sesión, aprobación del PO |
| `PREGUNTA-018` | ¿Qué información del refinamiento debe conservarse? | Checklist | Problema, público, reglas, restricciones, decisiones |
| `PREGUNTA-019` | ¿Qué esperas ver al confirmar los requisitos? | Elección múltiple | Resumen, especificación, código, vista previa, despliegue |
| `PREGUNTA-020` | ¿Qué significa que el producto sea funcional? | Elección única | Vista previa usable, código generado, URL desplegada, usuario final puede usarlo |
| `PREGUNTA-021` | ¿Qué señales de éxito y error debe mostrar la generación/despliegue? | Checklist | Estado, progreso, error, URL, logs, reintento |
| `PREGUNTA-022` | ¿El despliegue entra en la iteración 3/MVP o queda para después? | Elección única | Sí, en iteración 3; no, después; solo vista previa; en iteración 4 |
| `PREGUNTA-023` | ¿Qué información del negocio debe contener el brief inicial para que te sientas comprendido y puedas avanzar? | Checklist + ejemplo | Visión, contexto, actores, propuesta de valor, metas, reglas, alcance, restricciones, supuestos, glosario |
| `PREGUNTA-024` | ¿Cuál es el conjunto mínimo de información que hace suficiente el brief para aprobar la Etapa 1? | Priorización | Imprescindible / recomendado / opcional |
| `PREGUNTA-025` | ¿Cómo prefieres que KOSMO te pida la información del brief? | Elección única | Bloques guiados; narrativa + resumen; híbrido progresivo |
| `PREGUNTA-026` | ¿Qué actores deben definirse en la Etapa 1 y cuáles deben aparecer en la Etapa 2? | Elección / checklist | Actores del negocio; actores de la aplicación; ambos; depende |
| `PREGUNTA-027` | ¿Qué formato de requisito te resulta más fácil de escribir y revisar? | Elección única + ejemplo | Ficha estructurada; historia + criterios; lenguaje natural guiado + extracción |
| `PREGUNTA-028` | ¿Qué requisitos no funcionales importan y cómo los explicarías en lenguaje simple? | Checklist | Usabilidad, accesibilidad, rendimiento, seguridad, privacidad, fiabilidad, compatibilidad, mantenibilidad |
| `PREGUNTA-029` | ¿Qué campos debe tener un requisito para considerarse listo para construir? | Checklist | ID, tipo, actor, funcionalidad, necesidad, condición, comportamiento, resultado, criterio, prioridad, estado |
| `PREGUNTA-030` | ¿Cómo quieres que se relacionen funcionalidad, requisitos y generación de software? | Elección única | Spec por funcionalidad; spec global; híbrido |
| `PREGUNTA-031` | ¿Cómo se decide qué funcionalidades entran en el MVP y qué se genera en la iteración 3? | Elección / checklist | Toggle por funcionalidad; aprobación de spec; prioridad; dependencias |
| `PREGUNTA-032` | ¿Qué evidencia te daría confianza de que el software generado cumple los requisitos? | Checklist | Trazabilidad, pruebas, demo/vista previa, revisión de criterios, comparación spec/producto |
| `PREGUNTA-033` | ¿Qué información del negocio o del requisito nunca puede faltar y qué te haría abandonar el formato? | Abierta breve | Cierre |

> **Respuestas del PO (2026-11-05):** `FUENTE-006` registra respuestas sobre roadmap, módulos, overview, aprobación, vista previa, evidencia documental y despliegue. Esto cubre parte de `PREGUNTA-019`–`PREGUNTA-022` y las preguntas Q-SDD-01–07 de `FUENTE-005`. No cubre Q-SDD-04 (campos EARS) ni Q-SDD-08 (formato de matriz), y no sustituye la preinvestigación ni la aprobación del plan.

## 6. Vacíos de conocimiento

| ID | Vacío |
|----|-------|
| V11 | Criterio de suficiencia del contexto inicial |
| V12 | Contenido y ejemplos de los bloques público, problema y reglas |
| V13 | Semántica esperada de las acciones de la interfaz |
| V14 | Diferencia mental entre guardar y aprobar |
| V15 | Feedback visual y estado esperado después de aprobar |
| V16 | Condiciones para habilitar la confirmación de funcionalidades |
| V17 | Prioridad de los cambios para la siguiente versión |
| V18 | Límites de alcance de KOSMO Lite y de las tres iteraciones |
| V19 | Criterio de cierre de la iteración 1 |
| V20 | Información de refinamiento que debe preservarse |
| V21 | Expectativa de la salida de requisitos y de la pantalla resultante |
| V22 | Criterios de despliegue exitoso y señales de error |
| V23 | Ubicación del despliegue en el MVP y en la iteración 3 |
| V24 | Contenido del brief que aporta valor y contenido que sobra |
| V25 | Mínimo suficiente para aprobar la Etapa 1 |
| V26 | Forma de captura del brief: bloques, narrativa o híbrido |
| V27 | Separación de actores entre Etapa 1 y Etapa 2 |
| V28 | Formato de requisito preferido por el citizen developer |
| V29 | Requisitos no funcionales relevantes y su traducción a lenguaje simple |
| V30 | Campos indispensables para que un requisito esté “listo para construir” |
| V31 | Unidad de spec y relación con funcionalidad, MVP y generación |
| V32 | Regla para incluir funcionalidades en el MVP y decidir qué se genera |
| V33 | Evidencia que da confianza en el software generado |
| V34 | Límites del formato: qué información nunca puede faltar y qué haría abandonarlo |
| V35 | Roadmap de specs: unidad, dependencias, orden y nivel de detalle visible para el citizen developer |

## 7. Método

Preinvestigación cualitativa con estímulos comparables:

- [x] Análisis documental de `SESION-PRUEBA-001`, `HALLAZGO-006`–`009`, `FUENTE-001`, `FUENTE-002`, `MVP`, `STORY-MAP-001` y `PANTALLAS-001`
- [x] Investigación documental sobre brief, requisitos y SDD (`FUENTE-004`)
- [x] Comparación de frameworks SDD y roadmap de specs (`FUENTE-005`)
- [x] Registro de la observación del PO (`FUENTE-003`)
- [x] Preparación del resumen de evidencia y de las opciones A/B/C
- [ ] Sesión comparativa de 90 minutos con `PARTICIPANTE-001`
- [ ] Observación contextual
- [ ] Encuestas
- [x] Benchmarking documental y teoría aplicada (`FUENTE-002`, `FUENTE-004`)

### Tipo de sesión

`interview_type`: **comparative_validation** — el participante compara opciones basadas en evidencia y elige la que mejor representa su modelo mental. No es una prueba de usabilidad ni una entrevista exploratoria abierta. La sesión incluye una pausa breve por su duración de 90 minutos.

## 8. Participantes

| Perfil | Cantidad | Criterios |
|--------|----------|-----------|
| PO / usuario proxy | 1 | `PARTICIPANTE-001`; creador de KOSMO, conoce el dominio y participó en `SESION-PRUEBA-001` |

- **Participante principal:** `PARTICIPANTE-001` (PO/docente, usuario proxy).
- **Participante adicional opcional:** si aparece un citizen developer no técnico, registrarlo como `PARTICIPANTE-002`; no sustituye la evidencia actual ni se simula.
- **Sesgo:** el PO tiene alto conocimiento técnico y conoce el producto; sus respuestas no representan al citizen developer promedio.

## 9. Cronograma de cuatro bloques de dos semanas

> Supuesto de planificación relativo. Las fechas absolutas quedan pendientes de confirmación.

| Bloque | Semanas | Foco | Salida esperada | Estado |
|--------|---------|------|-----------------|--------|
| 1 | 1–2 | Refinamiento inicial | Evidencia, persona, journey y hallazgos | Completado como base de evidencia |
| 2 | 3–4 | Requisitos y comprensión del negocio | Preinvestigación, requisitos y `CAMBIO-DISENO-004` decidido | En curso; semana 1 de 2 |
| 3 | 5–6 | Generación | Flujo de generación y pantalla resultante | No iniciado |
| 4 | 7–8 | Despliegue y cierre | Despliegue, verificación y cierre de la iteración 3 | No iniciado |

La preinvestigación debe ejecutarse en la **semana 1 del bloque 2** para que la semana 2 se dedique a procesar decisiones y actualizar artefactos.

## 10. Información esperada

- Contenido del brief que el PO considera imprescindible, recomendado y opcional.
- Mínimo suficiente y señal de completitud para aprobar la Etapa 1.
- Forma de captura del brief y separación de actores entre Etapa 1 y Etapa 2.
- Modelo de análisis del negocio elegido y motivo de descarte de las otras opciones.
- Formato de requisito elegido y motivo de descarte de los otros.
- Requisitos no funcionales relevantes y su traducción a lenguaje simple.
- Campos indispensables para que un requisito esté “listo para construir”.
- Unidad de spec y relación con funcionalidad, MVP y generación.
- Roadmap de specs: unidad, dependencias, orden y nivel de detalle visible.
- Regla para incluir funcionalidades en el MVP y decidir qué se genera.
- Evidencia que da confianza en el software generado.
- Etiquetas y presentación de acciones elegidas.
- Modelo de estados y ubicación del estado.
- Regla de compuerta elegida.
- Priorización P0/P1/P2 de S1–S10.
- Criterio de cierre de la iteración 1 y datos que deben conservarse.
- Salida esperada de requisitos y definición de “producto funcional”.
- Decisión sobre el despliegue en el MVP/iteración 3.
- Señales de éxito y error de generación/despliegue.

## 11. Consentimiento

- Consentimiento informado verbal antes de iniciar la sesión.
- Autorización de grabación de audio y transcripción.
- Autorización de uso de datos con fines de investigación.
- Derecho a detenerse, omitir preguntas o retirar respuestas.

## 12. Anonimización

- Nombres reales reemplazados por seudónimos en transcripciones y evidencias.
- Datos identificadores eliminados de los artefactos de análisis.
- Las citas se conservan literales solo cuando aportan evidencia; se marca la transcripción automática como tal.

## 13. Riesgos

- **Sesgo de confirmación:** el PO puede elegir la opción que ya conoce. Mitigación: pedir motivo de descarte y un contraejemplo por opción.
- **Deseabilidad social:** puede suavizar críticas. Mitigación: normalizar el desacuerdo y pedir ejemplos concretos.
- **Sobrecarga de opciones:** tres opciones pueden confundir. Mitigación: mostrar una tarjeta por vez y una matriz breve.
- **Tiempo limitado:** 90 minutos. Mitigación: preguntas cerradas, prelectura, pausa breve y moderador con cronómetro; si se agota, se priorizan brief y formato de requisitos y se reprograma el resto.
- **Sobrecarga de contenido:** el brief ampliado puede tentar a añadir demasiados campos. Mitigación: mínimo suficiente y divulgación progresiva.
- **Confusión de roles:** PO y usuario proxy. Mitigación: separar preguntas de producto y de uso.
- **Sobreinterpretación:** una elección aislada no se convierte en necesidad general. Mitigación: triangular con evidencia de la sesión.

## 14. Limitaciones

- Una sola persona, con rol dual PO/usuario.
- No hay observación de uso real en esta ronda; es una preinvestigación comparativa.
- No valida usabilidad ni rendimiento.
- Los resultados no son generalizables.
- Cualquier cambio al prototipo requiere aprobación humana y un `CAMBIO-DISENO`.

## 15. Criterios de cierre

- [ ] `PLAN-INVESTIGACION-002` aprobado por revisión humana.
- [ ] `GUIA-ENTREVISTA-002` aprobada antes de su uso.
- [ ] Preinvestigación ejecutada por un moderador humano y registrada como `ENTREVISTA-002`.
- [ ] Transcripción procesada y decisiones verificables.
- [ ] Contenido y mínimo suficiente del brief definidos.
- [ ] Formato de requisito elegido y requisitos funcionales/no funcionales aclarados.
- [ ] Modelo de análisis del negocio elegido.
- [ ] Criterio de cierre de la iteración 1 confirmado.
- [ ] Prioridades P0/P1/P2 registradas.
- [ ] Regla de MVP y generación registrada.
- [ ] Decisión de alcance de la iteración 3 registrada; `INSIGHT-003` actualizado.
- [ ] `CAMBIO-DISENO-004` aprobado, rechazado o ajustado.
- [ ] Secuencia posterior registrada: diseño/prototipo ajustado y prueba de usabilidad planificada.

## 16. Aprobación

Estado: **pendiente de revisión y aprobación por profesional UX/PO**.

## Referencias

- `OBJETIVO-001` — Brief inicial
- `ITERACION-005` — Iteración 2 (Requisitos) de KOSMO Lite
- `SESION-PRUEBA-001` — Sesión formativa previa
- `FUENTE-001` — Feedback de alcance
- `FUENTE-003` — Observación del PO sobre el brief y los requisitos
- `FUENTE-004` — Investigación documental sobre brief, requisitos y SDD
- `FUENTE-005` — Frameworks SDD aplicados al flujo brief → roadmap → specs
- `INSIGHT-003` — Brecha documental entre MVP y despliegue
- `INSIGHT-004` — Brecha entre el brief actual y el contexto necesario
- `NECESIDAD-004` — Necesidad de brief ampliado y requisitos verificables
- `OPORTUNIDAD-002` — Propuesta de brief y especificación por funcionalidad
- `MVP` — Corte actual, que excluye despliegue
- `STORY-MAP-001` — Historias que excluyen descarga/despliegue
- `GUIA-ENTREVISTA-002` — Instrumento de esta ronda
- `FUENTE-002` — Benchmarking y teoría aplicada
