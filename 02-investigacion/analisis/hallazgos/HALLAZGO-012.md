---
artifact_id: "HALLAZGO-012"
artifact_type: "finding"
title: "Hay al menos tres niveles de abstracción que no deben confundirse"
version: "1.0.0"
status: draft
created_at: "2026-11-01T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-01T00:00:00Z"
evidence_origin: real
sources: ["EVIDENCIA-021", "EVIDENCIA-022", "EVIDENCIA-023"]
related_artifacts: ["ENTREVISTA-002", "EVIDENCIA-021", "EVIDENCIA-022", "EVIDENCIA-023"]
tags: ["niveles", "abstraccion", "historia-de-usuario", "ears", "specs", "iteracion-2", "KOSMO"]

frequency: "1 participante (PO), sesión de validación"
scope: "Modelo de artefactos: spec, overview, historia, requisito, tarea"
severity: "alta"
confidence: "media"
heuristic: "No aplica (validación de propuesta)"
---

# HALLAZGO-012 — Los niveles de abstracción deben separarse

## Resumen

El PO distingue la historia de usuario (nivel usuario/dominio) del requisito funcional EARS (nivel software) y de la tarea de construcción. Un spec o módulo puede contener varias historias; una historia puede generar varias tareas. Mezclar esos niveles en un mismo formato o pantalla confunde al usuario y al proceso de generación.

## Evidencias

| ID | Tipo | Fuente |
|----|------|--------|
| EVIDENCIA-021 | Verbatim | ENTREVISTA-002 |
| EVIDENCIA-022 | Verbatim | ENTREVISTA-002 |
| EVIDENCIA-023 | Verbatim | ENTREVISTA-002 |

## Citas clave

> "No tenemos que confundir lo que vendría a ser la historia de usuario, que es un nivel de usuario o de dominio, con los requisitos funcionales formato EARS, que ya es un nivel de abstracción más bajo."

> "un spec va a tener varias historias de usuario; o un módulo va a tener varias historias de usuario."

> "A partir de una historia de usuario podrías crear varias tareas."

## Análisis

- **Hecho observable:** el PO describe una jerarquía spec → overview → historia → requisito/tarea y advierte sobre confundir niveles.
- **Inferencia:** el modelo de datos y la interfaz deben explicitar en qué nivel está el usuario y qué nivel se muestra.
- **Impacto:** sin separación, el requisito EARS puede aparecer donde el usuario espera una historia, o viceversa, generando ruido y pérdida de trazabilidad.

## Implicaciones para KOSMO

- Modelar explícitamente spec, overview, historia, requisito funcional y tarea.
- Decidir qué nivel se muestra en cada pantalla y qué nivel queda interno.
- No usar “historia de usuario” y “requisito EARS” como sinónimos.

## Confianza

Media — explicación detallada del PO; falta validación con citizen developers y prueba del modelo en el prototipo.
