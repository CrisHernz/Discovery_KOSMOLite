---
artifact_id: "HALLAZGO-016"
artifact_type: "finding"
title: "El detalle SDD puede ser interno; el citizen developer necesita información mínima"
version: "1.0.0"
status: draft
created_at: "2026-11-01T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-01T00:00:00Z"
evidence_origin: real
sources: ["EVIDENCIA-024", "EVIDENCIA-025", "EVIDENCIA-026"]
related_artifacts: ["ENTREVISTA-002", "EVIDENCIA-024", "EVIDENCIA-025", "EVIDENCIA-026"]
tags: ["sdd", "informacion-minima", "citizen-developer", "developers", "tesis", "iteracion-2", "KOSMO"]

frequency: "1 participante (PO), sesión de validación"
scope: "Relación entre artefactos SDD y producto final"
severity: "media"
confidence: "media"
heuristic: "No aplica (validación de propuesta)"
---

# HALLAZGO-016 — El detalle SDD no es la interfaz del citizen developer

## Resumen

El PO separa el valor documental y técnico del SDD de lo que debe ver el citizen developer. El detalle puede ser útil para developers o para la tesis, pero el producto final debe identificar la información mínima necesaria y justificarla. Esto implica una capa de selección, no una exposición completa de artefactos.

## Evidencias

| ID | Tipo | Fuente |
|----|------|--------|
| EVIDENCIA-024 | Verbatim | ENTREVISTA-002 |
| EVIDENCIA-025 | Verbatim | ENTREVISTA-002 |
| EVIDENCIA-026 | Verbatim | ENTREVISTA-002 |

## Citas clave

> "Todo esto que tú estás viendo o que estamos viendo en el SDD [...] eso podría ser información más para los developers o para que escribas tu tesis."

> "tu trabajo como Discovery es descubrir qué información es la mínima necesaria, justificada."

> "Yo me estoy refiriendo más al producto final."

## Análisis

- **Hecho observable:** el PO distingue el artefacto SDD del producto para citizen developers.
- **Inferencia:** KOSMO Lite necesita una capa de curación de información; el detalle completo puede quedar accesible pero no ser la vista principal.
- **Impacto:** confundir ambos niveles produce una herramienta que documenta bien pero no ayuda a decidir.

## Implicaciones para KOSMO

- Definir la información mínima por pantalla y justificarla.
- Mantener el detalle SDD disponible para auditoría, developers o tesis, sin exponerlo por defecto.
- Validar la selección con citizen developers reales.

## Confianza

Media — distinción explícita del PO; la información mínima aún no está definida ni probada.
