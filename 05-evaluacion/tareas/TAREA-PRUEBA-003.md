---
artifact_id: "TAREA-PRUEBA-003"
artifact_type: "usability_task"
title: "Tarea — Revise y corrija lo que KOSMO entendió"
version: "1.0.0"
status: draft
related_plan: "PLAN-PRUEBA-001"
source_stories: ["HISTORIA-006", "HISTORIA-009"]
source_screens: ["P-02", "P-03"]
related_journey_phases: ["FASE-JOURNEY-003", "FASE-JOURNEY-004"]
sources: ["STORY-MAP-001", "MVP", "JOURNEY-001"]
related_artifacts: ["PLAN-PRUEBA-001", "TAREA-PRUEBA-002"]
tags: ["evaluacion", "tarea", "usabilidad", "KOSMO", "correccion"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history: []
---

# Tarea de usabilidad — Revise y corrija

## 1. Identificación

- **ID:** `TAREA-PRUEBA-003`
- **Plan:** `PLAN-PRUEBA-001`
- **Nombre:** Revise y corrija lo que KOSMO entendió
- **Orden:** 3 dentro del plan

## 2. Objetivo

Evaluar si el participante puede:
1. Revisar un resumen de información que KOSMO generó
2. Identificar información que necesita corrección
3. Usar la función de corrección para modificar datos
4. Confirmar que la corrección fue aplicada

## 3. Relación con stories

| Story | Pantalla | Relación |
|-------|------|----------|
| `HISTORIA-006` | `P-02` | Directa — resumen de negocio |
| `HISTORIA-009` | `P-03` | Directa — corrección de requisitos |

## 3.1 Verificación estructural

- **Contexto estructural:** `ANALISIS-PROTO-001` (pending)
- **Mapa navegacional:** `MAPA-NAVEGACION-001` (proposed)
- **Rutas cubiertas:** P-02 → P-03, pendiente de reconciliación
- **Limitación:** no afirmar que la edición y el retorno existen en el prototipo hasta completar `ANALISIS-PROTO-001` y `MAPA-NAVEGACION-001`.

## 4. Escenario presentado al participante

```
KOSMO le muestra un resumen de lo que entendió sobre su negocio y sus requisitos.
Revise la información y corrija algo que no esté correcto.
```

## 5. Instrucción para el participante

```
Revise el resumen de KOSMO y corrija algo que no coincida con su idea.
```

## 6. Estado inicial

- Tarea TAREA-PRUEBA-002 completada (negocio definido)
- Prototipo en el workspace de la Etapa 1 (P-02) o Etapa 2 (P-03), según el punto de corrección
- La información del negocio ya fue ingresada

## 7. Datos iniciales

| Dato | Valor | Propósito |
|------|-------|-----------|
| Negocio definido | "Gestión de inscripciones para clientes" | Contexto para revisión |
| Público | Clientes del negocio | Información para corregir |
| Problema | Dificultad para administrar inscripciones | Información para corregir |

## 8. Resultado esperado

El participante:
1. Lee el resumen de información
2. Identifica algo que quiere corregir
3. Clickea "Corregir" o "Corregir requisitos"
4. Modifica la información
5. Confirma la corrección

## 9. Criterio de éxito

- [ ] El participante leyó el resumen
- [ ] El participante identificó algo para corregir
- [ ] El participante encontró el botón de corrección
- [ ] El participante modificó la información
- [ ] La corrección se reflejó en el resumen

## 10. Criterio de éxito parcial

- [ ] El participante leyó el resumen pero no encontró cómo corregir
- [ ] El participante corrigió pero la corrección no se reflejó
- [ ] El participante no vio nada que corregir (decisión válida)

## 11. Criterio de fallo

- [ ] El participante no entendió el resumen
- [ ] El participante no encontró la función de corrección
- [ ] El participante abandonó la tarea

## 12. Condición de abandono

- Tiempo máximo: 4 minutos
- Intentos máximos: 3
- Otra condición: El participante expresa frustración clara

## 13. Tiempo observado

- **Tiempo máximo:** 4 minutos
- **Justificación del límite:** La corrección es una función crítica. Si toma más de 4 minutos, hay un problema de usabilidad importante.

## 14. Errores observables

| Error | Descripción | Tipo |
|-------|-------------|------|
| No lee el resumen | El participante avanza sin revisar | Comprensión |
| No encuentra "Corregir" | El participante busca pero no localiza el botón | Navegación |
| No sabe qué corregir | El participante no identifica información incorrecta | Comprensión |
| Corrección no se aplica | El participante modifica pero no guarda | Acción |
| Confirma sin corregir | El participante avanza sin verificar | Comprensión |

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

1. ¿Le pareció correcta la información que KOSMO entendió?
2. ¿Fue fácil encontrar cómo corregir?
3. ¿La corrección se reflejó como esperaba?
4. ¿Qué cambiaría del proceso de corrección?

## 17. Riesgos de sesgo

| Sesgo | Descripción | Mitigación |
|-------|-------------|------------|
| El PO no correge nada | El PO puede validar todo porque lo diseñó | Indicar que la tarea es explorar la corrección |
| El PO sabe dónde está "Corregir" | El PO conoce la interfaz | Observar si busca o va directo |

## 18. Elementos que el moderador no debe revelar

- Que hay un botón "Corregir" o "Corregir requisitos"
- Dónde está ubicado el botón de corrección
- Qué información se puede corregir
- Que la corrección afecta el resumen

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
- Stories: `HISTORIA-006`, `HISTORIA-009`
- Pantallas: `P-02`, `P-03`
- Journey: `FASE-JOURNEY-003`, `FASE-JOURNEY-004`
- Protocolo: `PROTOCOLO-001`
- Sesiones: `SESION-PRUEBA-001`
