---
artifact_id: "OPORTUNIDAD-001"
artifact_type: "opportunity"
title: "Paquete de claridad del flujo: contexto, acciones, estados y compuertas"
version: "0.3.0"
status: draft
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-29T00:00:00Z"
evidence_origin: mixed
sources: ["NECESIDAD-003", "INSIGHT-002", "HALLAZGO-006", "HALLAZGO-007", "HALLAZGO-008", "HALLAZGO-009", "RECOMENDACION-001", "RECOMENDACION-002", "RECOMENDACION-003", "RECOMENDACION-004", "FUENTE-001", "FUENTE-002"]
related_artifacts: ["NECESIDAD-003", "INSIGHT-002", "JOURNEY-001", "FUENTE-002", "HALLAZGO-006", "HALLAZGO-007", "HALLAZGO-008", "HALLAZGO-009", "RECOMENDACION-001", "RECOMENDACION-002", "RECOMENDACION-003", "RECOMENDACION-004", "CAMBIO-DISENO-004", "ITERACION-005"]
tags: ["oportunidad", "solucion", "contexto", "acciones", "estado", "compuerta", "KOSMO"]

approval:
  required: false
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Propuesta de soluciones para validar con el PO; no es un cambio aprobado."
  requested_changes: []

change_history:
  - version: "0.3.0"
    changed_at: "2026-10-29T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se añade la base de benchmarking y teoría de FUENTE-002 para fundamentar S1–S5 sin prescribir una solución."
    previous_status: "draft"
  - version: "0.2.0"
    changed_at: "2026-10-28T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se alinea S1–S5 con la preinvestigación comparativa: las opciones se eligen, no se prescriben."
    previous_status: "draft"
---

# OPORTUNIDAD-001 — Paquete de claridad del flujo

## 1. Oportunidad

Convertir los cuatro hallazgos de la sesión en un **paquete de claridad** para el flujo de KOSMO Lite, sin rediseñar el producto ni ampliar el alcance. La oportunidad es hacer explícito el contrato de contexto, acción, estado y avance que hoy el usuario tiene que inferir.

## 2. Necesidad de origen

`NECESIDAD-003` — el usuario necesita un contrato visible de contexto, acción, estado y avance para confiar en el flujo.

## 3. Soluciones propuestas

> Las soluciones son hipótesis de diseño. Deben validarse en `GUIA-ENTREVISTA-002` antes de convertirse en un `CAMBIO-DISENO` aprobado.

### 3.1 Base documental

`FUENTE-002` revisa patrones de formularios, wizards, divulgación progresiva, estados, guardado, revisión y accesibilidad. No es evidencia de usuario; su función es evitar que las soluciones se basen solo en intuición.

| Solución | Principio documentado | Implicación |
|----------|------------------------|-------------|
| S1 | Estructura + divulgación progresiva + wizard | El contexto puede organizarse por bloques, pero el PO debe elegir si prefiere bloques, narrativa o híbrido |
| S2 | Reconocer antes que recordar; consistencia | Las acciones necesitan etiquetas textuales y un patrón estable; el icono solo no basta |
| S3 | Visibilidad del estado; guardar no es comprometer | “Guardar borrador” y “Aprobar” deben ser acciones separadas y el estado debe ser persistente |
| S4 | Prevención de errores + check answers + task list | Antes de confirmar, mostrar pendientes y un resumen; no depender solo de un botón deshabilitado |
| S5 | Control del usuario; guardar/descartar | Volver no debe destruir el trabajo; el borrador debe conservarse |

> La base documental respalda los principios, no una solución única. La elección final sigue siendo del PO y debe quedar registrada en la preinvestigación.

### S1 — Modelo de análisis del negocio en P-02

**Qué:** hacer explícitos **Público**, **Problema** y **Reglas de negocio**, con ejemplos breves y una señal de completitud. La forma de capturarlos se decide comparando tres opciones: bloques guiados, narrativa + resumen o híbrido progresivo. Añadir una advertencia no bloqueante si faltan reglas operativas.

**Responde a:** `HALLAZGO-006`, `RECOMENDACION-001`.

**Riesgo:** convertir la captura en un formulario pesado y aumentar la carga. Mitigación: ejemplos plegables, lenguaje natural y la opción que el PO elija.

**Validación:** Q01, Q02, Q03, Q04.

### S2 — Lenguaje de acciones en P-03

**Qué:** sustituir etiquetas genéricas por verbos específicos y acompañar iconos ambiguos con texto o tooltip. La etiqueta final (“Editar actor”, “Editar”, “Modificar actor”) se elige en la preinvestigación y se mantiene el mismo patrón en actores y funcionalidades.

**Responde a:** `HALLAZGO-007`, `RECOMENDACION-002`.

**Riesgo:** sobrecargar la interfaz con texto. Mitigación: texto en acciones primarias y tooltip en iconos secundarios.

**Validación:** Q05, Q06.

### S3 — Estado de aprobación persistente en P-02

**Qué:** mostrar un estado visible del documento (borrador, guardado, aprobado) y separar “Guardar borrador” de “Aprobar y continuar”. El modelo y la ubicación del estado se eligen en la preinvestigación; confirmar el cambio con feedback inmediato.

**Responde a:** `HALLAZGO-008`, `RECOMENDACION-003`.

**Riesgo:** duplicar estados o generar ruido visual. Mitigación: un solo indicador persistente y feedback solo en transiciones.

**Validación:** Q07, Q08.

### S4 — Compuerta de avance en P-03

**Qué:** definir una regla para “Confirmar funcionalidades” —bloquear, advertir con pendientes, permitir con registro o híbrido— e incluir un resumen de lo revisado antes de confirmar. La regla final se elige en la preinvestigación.

**Responde a:** `HALLAZGO-009`, `RECOMENDACION-004`.

**Riesgo:** bloquear al usuario por reglas demasiado estrictas. Mitigación: advertencia con opción de continuar y registro de la decisión.

**Validación:** Q09, Q10.

### S5 — Retorno seguro

**Qué:** permitir volver al paso anterior sin perder lo escrito, con un resumen de cambios y una acción clara para regresar.

**Responde a:** `NECESIDAD-003-5`.

**Riesgo:** aumentar la complejidad del estado. Mitigación: conservar el borrador y mostrar solo los cambios relevantes.

**Validación:** Q09, Q13.

## 4. Priorización propuesta

| Prioridad | Solución | Motivo |
|-----------|----------|--------|
| P0 | S1 — Modelo de análisis del negocio | Afecta la calidad de todos los pasos posteriores |
| P0 | S3 — Estado de aprobación | Afecta la confianza y el control del usuario |
| P1 | S2 — Lenguaje de acciones | Reduce fricción y errores de exploración |
| P1 | S4 — Compuerta de avance | Evita confirmaciones prematuras |
| P2 | S5 — Retorno seguro | Mejora la corrección, pero puede esperar |

## 5. Qué no incluye

- Nuevas funcionalidades fuera de KOSMO Lite.
- Coordinación de horarios o reuniones (`FUENTE-001`).
- Diagramas en la fase de requisitos (`FUENTE-001`).
- Rediseño de P-01, P-04 o P-05.
- Cambios en el sistema visual de `FUNDAMENTOS-001`.
- Reconstrucción del prototipo.

## 6. Criterios de aceptación de la propuesta

1. Cada solución se conecta con un hallazgo y una necesidad.
2. Cada solución tiene una pregunta de validación.
3. El PO puede aceptar, rechazar o ajustar cada solución.
4. Ninguna solución se envía al prototipo sin `CAMBIO-DISENO` aprobado.
5. El alcance de tres iteraciones se mantiene.

## 7. Relación con el cambio de diseño

`CAMBIO-DISENO-004` es el borrador que materializa estas soluciones. **No debe enviarse a Figma Make** hasta que:

- `GUIA-ENTREVISTA-002` se haya ejecutado y procesado;
- el PO haya aceptado o ajustado las soluciones;
- `CAMBIO-DISENO-004` esté aprobado.

## 8. Relaciones

- Necesidad: `NECESIDAD-003`
- Insight: `INSIGHT-002`
- Journey: `JOURNEY-001`
- Hallazgos: `HALLAZGO-006`–`HALLAZGO-009`
- Recomendaciones: `RECOMENDACION-001`–`RECOMENDACION-004`
- Cambio de diseño: `CAMBIO-DISENO-004`
- Iteración: `ITERACION-005`
- Fuente de alcance: `FUENTE-001`
