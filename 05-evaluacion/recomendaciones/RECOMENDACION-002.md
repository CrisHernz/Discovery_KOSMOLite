---
artifact_id: "RECOMENDACION-002"
artifact_type: "recommendation"
title: "Hacer explícitas las acciones con etiquetas y iconos"
version: "1.0.0"
status: draft
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
related_findings: ["HALLAZGO-007"]
related_evidence: ["EVIDENCIA-013"]
affected_screens: ["P-03"]
related_iteration: "ITERACION-004"
priority: "media"
effort: "bajo"
approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Pendiente de decisión del PO antes de modificar el prototipo."
  requested_changes: []
tags: ["usabilidad", "affordance", "iconos", "etiquetas", "KOSMO"]
---

# RECOMENDACION-002 — Acciones explícitas en P-03

## Hallazgo

`HALLAZGO-007`: “Continuar” no describe la acción y la flecha/icono del acordeón no anticipa que abre la edición de un actor.

## Recomendación

1. Sustituir “Continuar” por etiquetas específicas: “Editar actor”, “Guardar actor”, “Añadir actor”.
2. Acompañar el icono de acordeón con texto o tooltip (“Expandir detalle”).
3. Mantener el mismo patrón de acción en actores y funcionalidades.
4. Verificar que el icono y la etiqueta produzcan el mismo resultado.

## Criterio de éxito

- El participante identifica la acción antes de hacer clic.
- No necesita explorar varios controles para editar un actor.
- El participante puede describir qué hace cada icono.

## Impacto esperado

Reducir fricción y errores de exploración en la definición de alcance.

## Relaciones

- Hallazgo: `HALLAZGO-007`
- Evidencia: `EVIDENCIA-013`
- Sesión: `SESION-PRUEBA-001`
- Iteración: `ITERACION-004`
- Pantalla: P-03
