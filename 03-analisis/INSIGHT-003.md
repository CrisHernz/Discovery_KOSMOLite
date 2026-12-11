---
artifact_id: "INSIGHT-003"
artifact_type: "insight"
title: "El MVP actual no cubre el despliegue que la iteración 3 sí incluye"
version: "0.2.0"
status: draft
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-05T00:00:00Z"
evidence_origin: mixed
sources: ["FUENTE-001", "FUENTE-006"]
related_artifacts: ["FUENTE-001", "FUENTE-006", "MVP", "STORY-MAP-001", "ITERACION-005", "PLAN-INVESTIGACION-002", "GUIA-ENTREVISTA-002", "CAMBIO-DISENO-005", "PANTALLAS-001"]
tags: ["insight", "alcance", "MVP", "despliegue", "iteracion-3", "KOSMO"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Inferencia de alcance a partir de FUENTE-001 y los artefactos de MVP; no es evidencia de usuario. Requiere decisión del PO."
  requested_changes: []

change_history:
  - version: "0.2.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorpora FUENTE-006: el PO indica que el despliegue puede quedar para después y que el alcance actual llega a la previsualización. La brecha documental se reduce, pero la formalización en MVP/STORY-MAP sigue pendiente."
    previous_status: "draft"
---

# INSIGHT-003 — El MVP actual no cubre el despliegue que la iteración 3 sí incluye

## 1. Resumen

`FUENTE-001` define la iteración 3 como **generación de código y despliegue**: el producto debe poder enviarse a un servidor o servicio y quedar funcional. Sin embargo, el `MVP` actual excluye explícitamente la descarga/despliegue (`HISTORIA-014`) y los cambios al producto generado (`HISTORIA-015`).

La consecuencia es una **brecha de alcance**: el flujo de tres iteraciones descrito por el profesor no está completamente representado en el corte MVP vigente. No se puede afirmar que la iteración 3 está cubierta sin resolver esta diferencia.

## 2. Evidencia documental

| Fuente | Señal | Lectura |
|--------|-------|---------|
| `FUENTE-001` | La iteración 3 incluye “generación de código y despliegue” y “enviarlo al servidor o servicio para desplegar la aplicación” | El despliegue forma parte de la tercera iteración |
| `MVP` | `HISTORIA-014` (descarga/despliegue) está fuera del MVP | El corte actual no incluye despliegue |
| `STORY-MAP-001` | `HISTORIA-014` y `HISTORIA-015` están marcadas como no MVP | El mapa de historias también excluye despliegue y cambios |
| `FUENTE-006` | El PO indica que el despliegue “puede quedar para después” y que “de momento se tendría hasta la previsualización” | El PO elige la opción 3: la vista previa es el límite actual; el despliegue queda para una etapa posterior |

## 3. Interpretación

Hay tres lecturas posibles, y el PO debe elegir una:

1. **Alinear el MVP con la iteración 3:** incluir el despliegue en el alcance de la tercera iteración y actualizar `MVP`/`STORY-MAP-001`.
2. **Mantener el MVP sin despliegue:** tratar el despliegue como una capacidad posterior, aunque la iteración 3 lo mencione; habría que explicitar la diferencia ante el profesor.
3. **Separar “vista previa funcional” de “despliegue real”:** considerar la vista previa como resultado de la iteración 3 y el despliegue como una extensión posterior.

La opción 3 es la más compatible con el `MVP` actual, pero no cumple literalmente la observación del profesor. La opción 1 es la más alineada con `FUENTE-001`, pero amplía el alcance del MVP.

**Decisión del PO (2026-11-05):** `FUENTE-006` registra que el despliegue puede quedar para después y que, de momento, el alcance llega hasta la previsualización. Esto equivale a la opción 3, con un matiz: no se elimina el despliegue del horizonte del producto, solo se difiere. No se modifica todavía `MVP`/`STORY-MAP-001`; la decisión queda registrada y la formalización sigue pendiente.

## 4. Por qué importa

- Afecta la definición de “producto funcional”.
- Afecta las historias de la iteración 3 y los criterios de aceptación.
- Afecta la entrevista: no se puede preguntar por el despliegue asumiendo que ya está en el MVP.
- Evita prometer una capacidad que el corte actual no incluye.

## 5. Nivel de confianza

**Alta** para la existencia de la discrepancia documental. **Media-alta** para la decisión de alcance: el PO se pronunció por diferir el despliegue, pero no se ha formalizado en `MVP`/`STORY-MAP-001` ni validado con citizen developers.

## 6. Limitaciones

- No es evidencia de usuario; es una inferencia a partir de documentos.
- `MVP` y `STORY-MAP-001` están en `draft` y no aprobados.
- `FUENTE-001` es feedback de alcance, no una especificación completa.
- `FUENTE-006` es una respuesta directa del PO; no es una validación con citizen developers.
- La decisión de incluir o excluir despliegue requiere aprobación humana y formalización en los artefactos de alcance.
- La previsualización no equivale a un producto desplegado ni a una prueba de usabilidad.

## 7. Implicaciones para la investigación

Preguntas respondidas por el PO el 2026-11-05:

- El despliegue puede quedar para después; el alcance actual llega a la previsualización.
- “Producto funcional” se limita, por ahora, a la vista previa; no se afirma que haya un producto desplegado.

Preguntas que siguen abiertas:

- ¿La vista previa es suficiente para cerrar la iteración 3 o solo la antesala?
- ¿Qué habría que cambiar en `MVP`/`STORY-MAP-001` para formalizar que el despliegue se difiere?
- ¿Qué evidencia se aceptará como cierre de la iteración 3 si no hay URL desplegada?

## 8. Relaciones

- Fuente de alcance: `FUENTE-001`
- Respuesta del PO: `FUENTE-006`
- MVP: `MVP`
- Story Map: `STORY-MAP-001`
- Iteración: `ITERACION-005`
- Plan: `PLAN-INVESTIGACION-002`
- Guía: `GUIA-ENTREVISTA-002`
- Cambio de diseño relacionado: `CAMBIO-DISENO-005`
- Pantallas: `PANTALLAS-001`
