---
artifact_id: "HALLAZGO-014"
artifact_type: "finding"
title: "El refinamiento concentra el valor; generación y despliegue son secundarios"
version: "1.0.0"
status: draft
created_at: "2026-11-01T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-01T00:00:00Z"
evidence_origin: real
sources: ["EVIDENCIA-027", "EVIDENCIA-028"]
related_artifacts: ["ENTREVISTA-002", "EVIDENCIA-027", "EVIDENCIA-028"]
tags: ["refinamiento", "generacion", "despliegue", "valor", "iteracion-2", "KOSMO"]

frequency: "1 participante (PO), sesión de validación"
scope: "Priorización de etapas del producto"
severity: "media"
confidence: "media"
heuristic: "No aplica (validación de propuesta)"
---

# HALLAZGO-014 — El valor está en el refinamiento, no en la generación

## Resumen

El PO sostiene que la generación es “uno o dos clics” y el despliegue una conexión sencilla; el esfuerzo y el valor diferencial están en el refinamiento de la idea. Esto sugiere concentrar el diseño de KOSMO Lite en brief, roadmap, specs e historias, y tratar generación/despliegue como etapas de menor complejidad.

## Evidencias

| ID | Tipo | Fuente |
|----|------|--------|
| EVIDENCIA-027 | Verbatim | ENTREVISTA-002 |
| EVIDENCIA-028 | Verbatim | ENTREVISTA-002 |

## Citas clave

> "la generación es básicamente hacer uno o dos clics y hacer un visor."

> "El fuerte que tú tienes es el refinamiento de las ideas."

> "El despliegue es solamente, entre comillas, hacer una pantalla."

## Análisis

- **Hecho observable:** el PO prioriza el refinamiento sobre la generación y el despliegue.
- **Inferencia:** la inversión de diseño y de investigación debe estar en las etapas de refinamiento; generación y despliegue pueden resolverse con interacciones simples.
- **Impacto:** si el prototipo dedica la misma complejidad a todas las etapas, diluye el valor diferencial y aumenta el riesgo de sobrecarga.

## Implicaciones para KOSMO

- Priorizar el diseño detallado del refinamiento en la iteración 2.
- Mantener generación y despliegue como pasos simples, sin carga conceptual adicional.
- Evitar que la complejidad técnica de la generación contamine las pantallas de refinamiento.

## Confianza

Media — apreciación del PO, no una medición de esfuerzo ni una validación con usuarios.
