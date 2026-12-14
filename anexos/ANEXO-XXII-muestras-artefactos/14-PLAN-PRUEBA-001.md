---
artifact_id: "PLAN-PRUEBA-001"
artifact_type: "usability_test_plan"
title: "Plan de prueba de usabilidad — KOSMO (formativa, PO)"
version: "1.1.1"
status: draft
execution_status: completed
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
evaluation_target: "prototype"
related_prototype: "PROTOTIPO-001"
related_persona: "PERSONA-001"
related_screens: ["PANTALLAS-001"]
related_prototype_context: "ANALISIS-PROTO-001"
related_navigation_map: "MAPA-NAVEGACION-001"
sources: ["MVP", "STORY-MAP-001", "JOURNEY-001", "PERSONA-001", "PANTALLAS-001", "MAPA-NAVEGACION-001", "RESUMEN-SPRINT-1-PO.md"]
related_artifacts: ["PROTOTIPO-001", "PANTALLAS-001", "MAPA-NAVEGACION-001", "ANALISIS-PROTO-001", "PROTOCOLO-001", "TAREA-PRUEBA-007", "TAREA-PRUEBA-008", "TAREA-PRUEBA-009", "TAREA-PRUEBA-010", "TAREA-PRUEBA-011", "TAREA-PRUEBA-012", "SESION-PRUEBA-001", "EVIDENCIA-011", "EVIDENCIA-012", "EVIDENCIA-013", "EVIDENCIA-014", "EVIDENCIA-015", "EVIDENCIA-016", "HALLAZGO-006", "HALLAZGO-007", "HALLAZGO-008", "HALLAZGO-009", "RECOMENDACION-001", "RECOMENDACION-002", "RECOMENDACION-003", "RECOMENDACION-004"]
tags: ["evaluacion", "plan", "usabilidad", "formativa", "KOSMO"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history:
  - version: "1.1.0"
    changed_at: "2026-10-28T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se alinea el plan con la sesión real: 6 tareas, modalidad remota, 1 participante y límites de compuerta."
    previous_status: "draft"
---

# Plan de prueba de usabilidad — KOSMO

## 1. Identificación

- **ID:** `PLAN-PRUEBA-001`
- **Nombre:** Prueba formativa de usabilidad — KOSMO v0.1 con PO
- **Proyecto:** KOSMO
- **Fecha de creación:** 2026-09-08
- **Creado por:** opencode

## 2. Objetivo de evaluación

Observar cómo el PO (en rol dual: Product Owner y usuario proxy) interactúa con el prototipo de KOSMO para:

1. Validar que el flujo del prototipo representa la visión del producto según el PO
2. Identificar problemas preliminares de interacción antes de probar con citizen developers
3. Obtener decisiones del PO sobre alcance, prioridades y correcciones
4. Registrar comportamientos observados del usuario proxy como insumo para futuras pruebas

**Nota:** Esta evaluación es **formativa** y exploratoria. El participante (PO) **no es representativo** del usuario objetivo (citizen developer con menor nivel técnico). Los resultados orientan decisiones, no constituyen evidencia de usabilidad.

> **Vigencia (2026-11-07):** este plan cubre `PROTOTIPO-001` y la sesión `SESION-PRUEBA-001`. No cubre el flujo propuesto de roadmap, módulos, EARS ni vista previa. Para `PROTOTIPO-002` se requiere `PLAN-PRUEBA-002`, después de aprobar `CAMBIO-DISENO-005`/`INSTRUCCION-PROTO-003` y reconciliar `ANALISIS-PROTO-002`/`MAPA-NAVEGACION-001`. No reutilizar esta sesión como evidencia del nuevo flujo.

## 3. Preguntas de evaluación

| # | Pregunta | Relación |
|---|----------|----------|
| 1 | ¿El flujo del prototipo representa adecuadamente la conversión de idea a software? | HISTORIA-001 a HISTORIA-013, JOURNEY-001 |
| 2 | ¿El PO identifica problemas de interacción al usar el prototipo como usuario? | MVP, NECESIDAD-001 |
| 3 | ¿El prototipo permite al PO expresar una idea y navegar el flujo sin asistencia? | HISTORIA-001, HISTORIA-002, `TAREA-PRUEBA-007`–`008` |
| 4 | ¿El PO confía en que KOSMO entendió su idea al revisar las confirmaciones? | HISTORIA-002, HISTORIA-006, `TAREA-PRUEBA-009` |
| 5 | ¿El PO puede corregir información en pasos intermedios? | HISTORIA-009, `TAREA-PRUEBA-009`–`011` |
| 6 | ¿Qué correcciones y prioridades establece el PO para el siguiente Sprint? | DEC-001 a DEC-005 (no se registraron decisiones formales) |

## 4. Prototipo

- **Prototipo:** `PROTOTIPO-001`
- **Versión:** 0.1.0
- **Referencia externa:** [Pendiente — el export ZIP está disponible; no se confirmó la URL de Figma Make]
- **Herramienta:** Figma Make / Magic Patterns

## 4.1 Contexto estructural y navegación

- **Análisis estructural:** `ANALISIS-PROTO-001`
- **Estado del análisis:** completed, pendiente de aprobación humana
- **Mapa navegacional:** `MAPA-NAVEGACION-001`
- **Estado del mapa:** proposed
- **Rutas cubiertas por las tareas:** 0 verificadas
- **Limitación declarada:** `ANALISIS-PROTO-001` está completo pero no aprobado; `MAPA-NAVEGACION-001` sigue propuesto. La sesión se ejecutó antes de la aprobación; este plan no puede afirmar cobertura de rutas.

`evaluation_target` se mantiene en `prototype` como intención de prueba visual; las tareas no deben afirmar que una ruta existe.

## 5. Persona objetivo

- **Persona:** `PERSONA-001`
- **Nombre:** Andrés (arquetipo)
- **Justificación:** El prototipo fue diseñado para el perfil de PERSONA-001. El PO, como creador de KOSMO, conoce el contexto del usuario y puede actuar como proxy en esta fase formativa.

## 6. Perfil de participantes

| Criterio | Descripción |
|----------|-------------|
| Experiencia | Creador de KOSMO, experiencia en desarrollo de software |
| Conocimiento del dominio | Experto en el dominio de KOSMO |
| Dispositivo | Desktop |
| Rol dual | Product Owner + usuario proxy |
| Limitación clave | No es representativo del citizen developer promedio |

## 7. Criterios de inclusión

- Es el PO / creador de KOSMO
- Conoce la visión del producto
- Acepta participar en rol dual (PO + usuario proxy)

## 8. Criterios de exclusión

- No tiene conocimiento del proyecto KOSMO
- Es un citizen developer real (para esta sesión específica)

## 9. Número previsto de participantes

- **Número:** 1 participante (PO)
- **Justificación:** Evaluación formativa con el único stakeholder disponible. El PO actúa como usuario proxy para identificar problemas iniciales antes de reclutar citizen developers.
- **Tipo de evaluación:** formativa
- **Limitación explícita:** Los resultados no son generalizables. El PO tiene nivel técnico alto y conoce el producto.

## 10. Método

- **Método:** Prueba de usabilidad moderada (pensamiento en voz alta)
- **Modalidad:** Remota
- **Lugar o medio:** Microsoft Teams
- **Duración estimada:** 30 minutos por participante
- **Duración real:** 22:27 (6 tareas + entrevista post-test)

## 11. Escenarios

| # | Escenario | Tareas relacionadas |
|---|-----------|---------------------|
| 1 | El participante tiene una barbería y quiere una aplicación para organizar citas, evitar cruces de horarios y mantener la agenda en un solo lugar. Crea el proyecto, revisa el documento, ajusta actores y funcionalidades y confirma el alcance. | `TAREA-PRUEBA-007`–`TAREA-PRUEBA-012` |

## 12. Tareas

| # | Tarea | Story | Pantalla | Ruta (`MAPA-NAVEGACION`) | Objetivo |
|---|-------|-------|----------|--------------|----------|
| 1 | `TAREA-PRUEBA-007` | HISTORIA-001 | P-01 Página principal | `MAPA-NAVEGACION-001` (propuesto, no verificado) | Explorar la pantalla principal e identificar opciones |
| 2 | `TAREA-PRUEBA-008` | HISTORIA-001, HISTORIA-002 | P-01 / P-02 | `MAPA-NAVEGACION-001` (propuesto, no verificado) | Crear el proyecto “Barbería” y describir la idea |
| 3 | `TAREA-PRUEBA-009` | HISTORIA-002, HISTORIA-006, HISTORIA-009 | P-02 | `MAPA-NAVEGACION-001` (propuesto, no verificado) | Revisar, corregir y aprobar el documento |
| 4 | `TAREA-PRUEBA-010` | HISTORIA-007 | P-03 | `MAPA-NAVEGACION-001` (propuesto, no verificado) | Revisar y ajustar actores |
| 5 | `TAREA-PRUEBA-011` | HISTORIA-007, HISTORIA-008 | P-03 | `MAPA-NAVEGACION-001` (propuesto, no verificado) | Revisar y confirmar funcionalidades |
| 6 | `TAREA-PRUEBA-012` | HISTORIA-008, HISTORIA-009 | P-03 | `MAPA-NAVEGACION-001` (propuesto, no verificado) | Revisar requisitos y confirmar alcance |

**Nota:** las tareas `TAREA-PRUEBA-001`–`006` se conservan como antecedente del plan original, pero no describen la sesión ejecutada. Las tareas reales se registran en `TAREA-PRUEBA-007`–`012`.

## 13. Métricas observables

| Métrica | Cómo se observa | Instrumento |
|---------|----------------|-------------|
| Éxito por tarea | Observación directa | Protocolo de moderación |
| Tiempo por tarea | Cronómetro | Registro de sesión |
| Errores | Observación directa | Registro de sesión |
| Asistencia requerida | Observación directa | Registro de sesión |
| Abandono | Observación directa | Registro de sesión |

### 13.1 Resultados de la sesión ejecutada

| Métrica | Resultado |
|---------|-----------|
| Tasa de éxito | 6/6 (100 %) |
| Tareas con aclaración | 3/6 |
| Tiempo total de tareas | 00:11:22 |
| Duración total | 00:22:27 |
| Pantallas cubiertas | P-01, P-02, P-03 |
| Pantallas no cubiertas | P-04, P-05 |
| Cobertura de rutas verificada | 0 rutas |

## 14. Datos que se recopilarán

- [x] Tiempo por tarea
- [x] Éxito / fracaso / éxito parcial
- [x] Errores observados
- [x] Nivel de asistencia
- [x] Comentarios del participante
- [x] Observaciones del moderador
- [x] Emoción declarada
- [ ] Decisiones del PO sobre el producto (no se registraron decisiones formales)

## 15. Preguntas posteriores

### Post-tarea
- ¿Qué esperaba encontrar en esta pantalla?
- ¿Algo no fue lo que esperaba?

### Finales
1. ¿Cómo describiría esta experiencia general?
2. ¿Qué fue lo más fácil?
3. ¿Qué fue lo más difícil?
4. ¿Qué cambiaría del flujo?
5. ¿Qué prioridad le daría a las correcciones identificadas?

## 16. Consentimiento

- [x] El PO es stakeholder directo — consentimiento verbal registrado al inicio
- [ ] Formulario escrito de consentimiento (no registrado)
- [x] Información sobre uso de datos explicada
- [x] Derecho de retirada reconocido
- [x] Permiso para grabación de audio y pantalla/transcripción
- [x] Anonimización parcial (`PARTICIPANTE-001`; el PO es conocido)

## 17. Grabación

- [x] Grabación de pantalla / transcripción
- [x] Grabación de audio
- [ ] Grabación de video (no registrada)
- [x] Permisos de grabación preparados
- **Archivo:** `05-evaluacion/transcripciones/SESION-PRUEBA-001-transcripcion.vtt`

## 18. Anonimización

- Participante identificado mediante `PARTICIPANTE-001`
- El participante es conocido (PO) — la anonimización es parcial
- Datos personales separados de resultados

## 19. Tratamiento de datos

Los datos se almacenan en el repositorio del proyecto. El participante es el PO y stakeholder directo. Los datos se utilizan para tomar decisiones de producto.

## 20. Riesgos

| Riesgo | Impacto | Mitigación |
|--------|---------|------------|
| PO confunde rol de PO con rol de usuario | Alto | Separar claramente las fases de la sesión |
| PO valida lo que él mismo diseñó (sesgo de autorevisión) | Alto | Registrar que es formato, no validación definitiva |
| Prototipo existe, pero su estructura no está aprobada (`ANALISIS-PROTO-001` pendiente) | Alto | Documentar la brecha; no afirmar cobertura de rutas |
| 30 minutos es insuficiente | Medio | La sesión real duró 22:27 y cubrió 6 tareas; P-04/P-05 quedaron fuera |

## 21. Limitaciones

- **1 participante:** No hay representatividad estadística
- **PO no es citizen developer:** Tiene nivel técnico alto
- **Sesgo de autorevisión:** El PO valida su propio diseño
- **Formato exploratorio:** Los resultados orientan, no confirman
- **Prototipo registrado en Figma Make:** el snapshot existe, pero la instrucción de prototipado no está aprobada
- **Estructura analizada, no aprobada:** `ANALISIS-PROTO-001` está completed pero pendiente de aprobación; `MAPA-NAVEGACION-001` sigue propuesto
- **Cobertura de rutas no verificada:** no se puede afirmar que las rutas de las tareas existan en el prototipo
- **Sesión ejecutada antes de la aprobación:** se documenta la brecha de compuerta; no se presenta como validación estructural
- **Cobertura funcional incompleta:** solo se probaron P-01, P-02 y P-03; P-04 y P-05 no se probaron
- **Tareas 7 y 8 no ejecutadas:** el moderador anunció 8 tareas, pero solo se ejecutaron 6
- **Fecha inferida:** 2026-10-25 proviene del timestamp del VTT; no se confirmó con el equipo
- **Transcripción automática:** contiene errores de reconocimiento; las citas se conservan literales

## 22. Prueba piloto

- [ ] Piloto formal realizada — no se registró una prueba piloto separada
- [ ] Ajustes realizados: no aplica
- [ ] Fecha del piloto: no aplica

## 23. Criterios para iniciar

- [x] Prototipo registrado (`PROTOTIPO-001`; snapshot `SNAPSHOT-PROTO-20261026-024855`)
- [ ] Análisis estructural (`ANALISIS-PROTO-001`) aprobado — completed, pendiente de aprobación
- [ ] Mapa navegacional (`MAPA-NAVEGACION-001`) reconciliado con `ANALISIS-PROTO-001` — propuesto
- [x] Tareas definidas y ejecutadas (`TAREA-PRUEBA-007`–`012`)
- [x] Protocolo de moderación preparado (`PROTOCOLO-001`)
- [x] Consentimiento verbal registrado
- [x] Prototipo accesible para el PO

**Brecha documentada:** la sesión se ejecutó sin cumplir los criterios de aprobación estructural. Los resultados se conservan como evidencia formativa, no como validación de rutas.

## 24. Criterios para cerrar

- [x] Las 6 tareas ejecutadas
- [x] Datos registrados en `SESION-PRUEBA-001`
- [ ] Decisiones del PO documentadas — no se registraron decisiones formales
- [x] Incidentes documentados

**Cierre parcial:** la sesión cerró con 6 tareas y entrevista post-test; no se ejecutaron las tareas 7 y 8 ni se probaron P-04/P-05.

## 25. Aprobación

| Revisor | Rol | Estado |
|---------|-----|--------|
| [Pendiente] | Investigador/Evaluador UX | Pendiente |

> **Nota:** el plan se actualizó después de la sesión. La aprobación humana sigue pendiente; la ejecución no equivale a aprobación.

### Consultados

| Persona | Rol | Motivo |
|---------|-----|--------|
| PO | Product Owner | Alcance y priorización de tareas |

## Reglas

1. No fijar un número universal de participantes.
2. Justificar el número según propósito y alcance.
3. No afirmar representatividad estadística sin diseño adecuado.
4. Diferenciar evaluación formativa y sumativa.
5. No seleccionar participantes únicamente por conveniencia sin registrar limitación.
6. Relacionar preguntas con stories, pantallas, Journey o requisitos.
7. No afirmar cobertura de rutas sin `ANALISIS-PROTO` y `MAPA-NAVEGACION` verificados.
8. `ANALISIS-PROTO` describe estructura; no es evidencia de usabilidad.
9. Una ruta confirmada por código no equivale a un flujo validado con usuarios.

## Relaciones

- Prototipo: `PROTOTIPO-001`
- Contexto estructural: `ANALISIS-PROTO-001`
- Mapa navegacional: `MAPA-NAVEGACION-001`
- Persona: `PERSONA-001`
- Tareas: `TAREA-PRUEBA-007`, `TAREA-PRUEBA-008`, `TAREA-PRUEBA-009`, `TAREA-PRUEBA-010`, `TAREA-PRUEBA-011`, `TAREA-PRUEBA-012`
- Protocolo: `PROTOCOLO-001`
- Sesiones: `SESION-PRUEBA-001`
- Análisis: `05-evaluacion/analisis/SESION-PRUEBA-001-analisis.md`
- Evidencias: `EVIDENCIA-011`–`EVIDENCIA-016`
- Hallazgos: `HALLAZGO-006`–`HALLAZGO-009`
- Recomendaciones: `RECOMENDACION-001`–`RECOMENDACION-004`
