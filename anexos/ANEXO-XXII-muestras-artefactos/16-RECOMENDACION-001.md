---
artifact_id: "RECOMENDACION-001"
artifact_type: "recommendation"
title: "Guiar la captura de contexto y separar público, problema y reglas"
version: "1.0.0"
status: draft
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
related_findings: ["HALLAZGO-006"]
related_evidence: ["EVIDENCIA-011", "EVIDENCIA-012"]
affected_screens: ["P-02", "P-03"]
related_iteration: "ITERACION-004"
priority: "alta"
effort: "medio"
approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Pendiente de decisión del PO antes de modificar el prototipo."
  requested_changes: []
tags: ["usabilidad", "contexto", "reglas-de-negocio", "KOSMO"]
---

# RECOMENDACION-001 — Guiar la captura de contexto

## Hallazgo

`HALLAZGO-006`: la captura inicial mezcla público y problema y no explicita reglas de negocio; la información puede ser insuficiente para los pasos posteriores.

## Recomendación

1. Separar en la Etapa 1 tres bloques visibles: **Público**, **Problema** y **Reglas de negocio**.
2. Añadir ayudas contextuales y ejemplos breves en cada bloque.
3. Antes de aprobar el documento, mostrar una advertencia no bloqueante si faltan reglas operativas esenciales.
4. Permitir editar cada bloque sin salir del documento.

## Criterio de éxito

- El participante distingue público, problema y reglas sin explicación del moderador.
- El documento aprobado contiene al menos una regla de negocio explícita.
- El participante no considera necesario “adivinar” información para continuar.

## Impacto esperado

Mejorar la calidad de la entrada para que los requisitos y el MVP no hereden ambigüedad.

## Relaciones

- Hallazgo: `HALLAZGO-006`
- Evidencias: `EVIDENCIA-011`, `EVIDENCIA-012`
- Sesión: `SESION-PRUEBA-001`
- Iteración: `ITERACION-004`
- Pantallas: P-02, P-03
