---
artifact_id: "TAREA-PRUEBA-002"
artifact_type: "usability_task"
title: "Tarea — Converse con KOSMO para definir negocio"
version: "1.0.0"
status: draft
related_plan: "PLAN-PRUEBA-001"
source_stories: ["HISTORIA-002", "HISTORIA-003", "HISTORIA-004", "HISTORIA-005"]
source_screens: ["P-02", "P-02", "P-02", "P-02"]
related_journey_phases: ["FASE-JOURNEY-002", "FASE-JOURNEY-003"]
sources: ["STORY-MAP-001", "MVP", "JOURNEY-001"]
related_artifacts: ["PLAN-PRUEBA-001", "TAREA-PRUEBA-001", "TAREA-PRUEBA-003"]
tags: ["evaluacion", "tarea", "usabilidad", "KOSMO", "conversacion"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history: []
---

# Tarea de usabilidad — Converse con KOSMO

## 1. Identificación

- **ID:** `TAREA-PRUEBA-002`
- **Plan:** `PLAN-PRUEBA-001`
- **Nombre:** Converse con KOSMO para definir negocio
- **Orden:** 2 dentro del plan

## 2. Objetivo

Evaluar si el participante puede:
1. Revisar la confirmación de que KOSMO entendió su idea
2. Responder preguntas condicionales de KOSMO
3. Definir el negocio (público objetivo y problema)
4. Revisar el resumen del negocio

## 3. Relación con stories

| Story | Pantalla | Relación |
|-------|------|----------|
| `HISTORIA-002` | `P-02` | Directa — confirmación de idea |
| `HISTORIA-003` | `P-02` | Directa — preguntas condicionales |
| `HISTORIA-004` | `P-02` | Directa — definir público |
| `HISTORIA-005` | `P-02` | Directa — definir problema |
| `HISTORIA-006` | `P-02` | Directa — resumen de negocio |

## 3.1 Verificación estructural

- **Contexto estructural:** `ANALISIS-PROTO-001` (pending)
- **Mapa navegacional:** `MAPA-NAVEGACION-001` (proposed)
- **Rutas cubiertas:** pendientes de reconciliación
- **Limitación:** no afirmar que las transiciones de P-02 existen en el prototipo hasta completar `ANALISIS-PROTO-001` y `MAPA-NAVEGACION-001`.

## 4. Escenario presentado al participante

```
KOSMO procesó su idea y ahora le muestra lo que entendió.
Revise si la información es correcta y continúe con el proceso.
KOSMO le hará algunas preguntas para completar la definición de su negocio.
```

## 5. Instrucción para el participante

```
Revise lo que KOSMO entendió, responda las preguntas que le haga y defina su negocio.
```

## 6. Estado inicial

- Tarea TAREA-PRUEBA-001 completada (idea ingresada)
- Prototipo en el workspace de la Etapa 1 (P-02)
- La idea del participante ya fue ingresada

## 7. Datos iniciales

| Dato | Valor | Propósito |
|------|-------|-----------|
| Idea previamente ingresada | "Gestión de inscripciones" | Contexto para revisión |
| Público esperado | Clientes del negocio | El participante debe definir esto |
| Problema esperado | Dificultad para administrar inscripciones manualmente | El participante debe definir esto |

## 8. Resultado esperado

El participante:
1. Revisa la confirmación de idea en el popup de confirmación y elige "Esto está correcto"
2. Si aparecen preguntas de aclaración, las responde una por una
3. Define público y problema en el popup de definición de negocio
4. Revisa el resumen del documento y avanza con "Continuar"

## 9. Criterio de éxito

- [ ] El participante revisó la confirmación de idea
- [ ] El participante respondió preguntas condicionales (si aparecieron)
- [ ] El participante definió público objetivo
- [ ] El participante definió el problema
- [ ] El participante revisó el resumen de negocio
- [ ] El participante avanzó al siguiente paso

## 10. Criterio de éxito parcial

- [ ] El participante revisó la confirmación pero no definió negocio
- [ ] El participante definió negocio pero no revisó el resumen
- [ ] El participante necesitó asistencia para definir negocio

## 11. Criterio de fallo

- [ ] El participante no entendió la confirmación de idea
- [ ] El participante no supo qué definir en negocio
- [ ] El participante abandonó la tarea

## 12. Condición de abandono

- Tiempo máximo: 5 minutos
- Intentos máximos: 3
- Otra condición: El participante expresa frustración clara

## 13. Tiempo observado

- **Tiempo máximo:** 5 minutos
- **Justificación del límite:** Esta tarea involucra múltiples pasos y popups. Si toma más de 5 minutos, hay problemas de flujo o comprensión.

## 14. Errores observables

| Error | Descripción | Tipo |
|-------|-------------|------|
| No revisa la confirmación | El participante avanza sin leer | Comprensión |
| No entiende las preguntas | El participante duda sobre qué responder | Comprensión |
| No sabe qué definir | El participante no sabe qué poner en público/problema | Comprensión |
| No avanza del resumen | El participante no busca "Continuar" | Navegación |
| Corrige innecesariamente | El participante cambia información correcta | Acción |

## 15. Tipos de asistencia

| Nivel | Descripción | Indicador |
|-------|-------------|-----------|
| Ninguna | El participante completa sin ayuda | — |
| Aclaración | El moderador aclara la instrucción | Pregunta de comprensión |
| Pista general | El moderador da una orientación vaga | Sin resultado tras 60s |
| Pista específica | El moderador indica qué buscar | Sin resultado tras 120s |
| Instrucción directa | El moderador dice qué hacer | Sin resultado tras 180s |
| Finalización por moderador | El moderador completa la tarea | Participante no puede continuar |

## 16. Preguntas posteriores

1. ¿Le pareció correcto lo que KOSMO entendió?
2. ¿Las preguntas que le hicieron fueron claras?
3. ¿Fue fácil definir su negocio?
4. ¿El resumen reflejó lo que usted definió?

## 17. Riesgos de sesgo

| Sesgo | Descripción | Mitigación |
|-------|-------------|------------|
| El PO sabe qué responder | El PO conoce el dominio y puede responder automáticamente | Observar si el PO responde sin leer |
| Confirmación automática | El PO puede clickear "Esto está correcto" sin revisar | Observar si el PO lee la confirmación |

## 18. Elementos que el moderador no debe revelar

- Qué información se espera en cada campo
- Que las preguntas son condicionales
- Qué significa "resumen de negocio"
- Que puede corregir con "Corregir"

## Reglas

1. Redactar en lenguaje natural.
2. No indicar los pasos exactos.
3. No mencionar etiquetas de interfaz si eso revela la solución.
4. No convertir la tarea en una pregunta de opinión.
5. Debe poder observarse inicio y final.
6. Debe relacionarse con al menos una story o propósito transversal justificado.
7. Una tarea puede cubrir varias stories.
8. Una story puede evaluarse mediante varias tareas.
9. No declarar éxito basándose únicamente en satisfacción.

## Relaciones

- Plan: `PLAN-PRUEBA-001`
- Stories: `HISTORIA-002`, `HISTORIA-003`, `HISTORIA-004`, `HISTORIA-005`, `HISTORIA-006`
- Pantallas: `P-02`, `P-02`, `P-02`, `P-02`
- Journey: `FASE-JOURNEY-002`, `FASE-JOURNEY-003`
- Protocolo: `PROTOCOLO-001`
- Sesiones: `SESION-PRUEBA-001`
