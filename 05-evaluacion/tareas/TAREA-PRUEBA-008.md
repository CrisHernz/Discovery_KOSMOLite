---
artifact_id: "TAREA-PRUEBA-008"
artifact_type: "usability_task"
title: "Tarea 2 — Crear un proyecto nuevo"
version: "1.0.0"
status: completed
created_at: "2026-10-25T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
related_plan: "PLAN-PRUEBA-001"
related_session: "SESION-PRUEBA-001"
source_stories: ["HISTORIA-001", "HISTORIA-002"]
source_screens: ["PANTALLAS-001"]
related_journey_phases: []
sources: ["PANTALLAS-001", "MAPA-NAVEGACION-001"]
related_artifacts: ["PLAN-PRUEBA-001", "SESION-PRUEBA-001", "PANTALLAS-001", "MAPA-NAVEGACION-001"]
tags: ["evaluacion", "tarea", "usabilidad", "KOSMO", "crear-proyecto"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Tarea definida a partir de la sesión; no estaba en la versión original del plan."
  requested_changes: []

change_history:
  - version: "1.0.0"
    changed_at: "2026-10-28T00:00:00Z"
    changed_by: "opencode"
    change_description: "Registro de la tarea 2 realmente ejecutada en SESION-PRUEBA-001."
    previous_status: "draft"
---

# Tarea 2 — Crear un proyecto nuevo

## 1. Identificación

- **ID:** `TAREA-PRUEBA-008`
- **Plan:** `PLAN-PRUEBA-001`
- **Sesión:** `SESION-PRUEBA-001`
- **Orden:** 2 de 6 tareas ejecutadas
- **Pantallas:** P-01 Página principal / P-02 Comprender el negocio (`PANTALLAS-001`)

## 2. Objetivo

Observar si el participante puede iniciar un proyecto, nombrarlo, describir la idea y llegar a la Etapa 1 sin asistencia.

## 3. Instrucción

> "Imagina que tienes una barbería y deseas crear una aplicación para tu negocio. Inicia un nuevo proyecto con el nombre barbería y añade una breve descripción del negocio si lo consideras necesario."

## 4. Criterio de éxito

El participante:
1. Abre el flujo de nuevo proyecto.
2. Escribe el nombre "Barbería".
3. Añade una descripción de la idea.
4. Responde la aclaración de KOSMO.
5. Confirma y crea el proyecto.
6. Llega a la Etapa 1.

## 5. Verificación estructural

- **Contexto estructural:** `ANALISIS-PROTO-001` (completado, pendiente de aprobación).
- **Mapa navegacional:** `MAPA-NAVEGACION-001` (propuesto).
- **Ruta cubierta:** `SCR-001` → `OVL-001` → `OVL-002` → `OVL-003` → `OVL-004` → `SCR-002` según `ANALISIS-PROTO-001`; no aprobada.
- **Limitación:** la sesión se ejecutó antes de la aprobación de `ANALISIS-PROTO-001`; no se afirma cobertura de rutas.

## 6. Resultado observado

- **Resultado:** `success`
- **Tiempo:** 00:05:56–00:08:44 (00:02:48)
- **Asistencia:** `none`
- **Evidencia:** `SESION-PRUEBA-001`, `EVIDENCIA-016`
