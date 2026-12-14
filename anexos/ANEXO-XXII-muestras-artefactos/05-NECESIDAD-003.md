---
artifact_id: "NECESIDAD-003"
artifact_type: "need"
title: "El usuario necesita un contrato visible de contexto, acción, estado y avance para confiar en el flujo"
version: "0.1.0"
status: draft
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
evidence_origin: mixed
sources: ["INSIGHT-002", "HALLAZGO-006", "HALLAZGO-007", "HALLAZGO-008", "HALLAZGO-009", "RECOMENDACION-001", "RECOMENDACION-002", "RECOMENDACION-003", "RECOMENDACION-004"]
related_artifacts: ["INSIGHT-002", "HALLAZGO-006", "HALLAZGO-007", "HALLAZGO-008", "HALLAZGO-009", "RECOMENDACION-001", "RECOMENDACION-002", "RECOMENDACION-003", "RECOMENDACION-004", "OPORTUNIDAD-001", "ITERACION-005"]
tags: ["need", "contrato-de-interaccion", "contexto", "acciones", "estado", "KOSMO"]

approval:
  required: false
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Necesidad derivada de evidencia existente; debe validarse con la entrevista de seguimiento."
  requested_changes: []

change_history: []
---

# NECESIDAD-003 — Contrato visible de contexto, acción, estado y avance

## 1. Formulación

El usuario necesita saber, sin adivinar ni preguntar:

- qué información es suficiente para que KOSMO entienda el negocio;
- qué hace cada acción antes de ejecutarla;
- en qué estado está el documento y qué está aprobado;
- cuándo puede avanzar y qué falta para completar el paso actual.

## 2. Derivada de

- **Insight:** `INSIGHT-002`
- **Hallazgos:** `HALLAZGO-006`, `HALLAZGO-007`, `HALLAZGO-008`, `HALLAZGO-009`
- **Evidencias:** `EVIDENCIA-011`–`EVIDENCIA-016`
- **Recomendaciones existentes:** `RECOMENDACION-001`–`RECOMENDACION-004`

## 3. Sub-necesidades

### NECESIDAD-003-1 — Contexto suficiente y separado

El usuario necesita distinguir **público**, **problema** y **reglas de negocio**, y saber cuándo la información es suficiente para avanzar.

### NECESIDAD-003-2 — Acciones reconocibles

El usuario necesita que las etiquetas, los iconos y los tooltips le permitan anticipar qué hace cada control.

### NECESIDAD-003-3 — Estado comprensible

El usuario necesita distinguir **borrador**, **guardado** y **aprobado**, y ver el estado de forma persistente.

### NECESIDAD-003-4 — Avance controlado

El usuario necesita saber qué falta para confirmar un paso y qué consecuencias tiene confirmar antes de tiempo.

### NECESIDAD-003-5 — Retorno seguro

El usuario necesita corregir o volver atrás sin perder el trabajo ya realizado.

## 4. Criterios de validación

1. El usuario puede explicar qué información falta sin ayuda del moderador.
2. El usuario anticipa la función de un control antes de hacer clic.
3. El usuario distingue guardar de aprobar y encuentra el estado aprobado.
4. El usuario sabe cuándo se habilita la confirmación y qué falta para completarla.
5. El usuario puede volver atrás sin perder información.

## 5. Qué no afirma esta necesidad

- No afirma que las soluciones propuestas sean las correctas.
- No afirma que el problema afecte a todos los citizen developers.
- No sustituye la validación con la entrevista de seguimiento.
- No convierte `FUENTE-001` en evidencia de usabilidad.

## 6. Relaciones

- Insight: `INSIGHT-002`
- Oportunidad: `OPORTUNIDAD-001`
- Iteración: `ITERACION-005`
- Recomendaciones: `RECOMENDACION-001`–`RECOMENDACION-004`
- Cambio de diseño previsto: `CAMBIO-DISENO-004`
