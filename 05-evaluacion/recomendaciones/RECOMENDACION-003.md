---
artifact_id: "RECOMENDACION-003"
artifact_type: "recommendation"
title: "Hacer visible el estado de aprobación y separar guardar de aprobar"
version: "1.0.0"
status: draft
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
related_findings: ["HALLAZGO-008"]
related_evidence: ["EVIDENCIA-014"]
affected_screens: ["P-02"]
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
tags: ["usabilidad", "feedback", "estado", "aprobacion", "KOSMO"]
---

# RECOMENDACION-003 — Estado de aprobación visible

## Hallazgo

`HALLAZGO-008`: el participante guardó y dio la tarea por terminada; tardó en encontrar el estado aprobado. Guardar y aprobar no se perciben como acciones distintas.

## Recomendación

1. Mostrar un indicador persistente de estado: **Borrador**, **En revisión**, **Aprobado**.
2. Separar visualmente “Guardar” (secundario) de “Aprobar y continuar” (primario).
3. Confirmar el cambio de estado con un mensaje breve y visible.
4. Si el documento tiene cambios sin guardar, advertir antes de aprobar.

## Criterio de éxito

- El participante encuentra la aprobación sin ayuda.
- El participante explica la diferencia entre guardar y aprobar.
- El estado aprobado se percibe de inmediato.

## Impacto esperado

Evitar que el usuario crea que terminó la tarea antes de tiempo y reducir bloqueos en el avance.

## Relaciones

- Hallazgo: `HALLAZGO-008`
- Evidencia: `EVIDENCIA-014`
- Sesión: `SESION-PRUEBA-001`
- Iteración: `ITERACION-004`
- Pantalla: P-02
