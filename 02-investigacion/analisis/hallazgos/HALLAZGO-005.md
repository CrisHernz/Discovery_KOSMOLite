---
artifact_id: "HALLAZGO-005"
artifact_type: "finding"
title: "El resultado esperado es un producto software funcionando, no documentación"
version: "0.1.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-09-08T00:00:00Z"
evidence_origin: real
sources: ["EVIDENCIA-008"]
related_artifacts: ["EVIDENCIA-008", "ENTREVISTA-001", "PARTICIPANTE-001"]
tags: ["outcome", "expectation", "functional-product"]

frequency: "1 participante, declaración directa"
scope: "Resultado esperado de KOSMO"
---

# HALLAZGO-005 — El usuario espera un producto funcional como resultado de KOSMO

## Resumen

Cuando se le pregunta qué resultado necesitaría de KOSMO para sentir que fue útil, el PO responde sin dudar: "un producto funcional. Un producto software funcionando." No menciona prototipos, mockups, documentos ni especificaciones como resultado final.

## Evidencias

| ID | Tipo | Fuente |
|----|------|--------|
| EVIDENCIA-008 | Verbatim | ENTREVISTA-001 |

## Citas clave

> "El resultado es un producto funcional. Un producto software funcionando."

## Análisis

- El criterio de utilidad es que el software funcione
- No se conforma con documentación ni prototipos
- Esto alinea con el objetivo de KOSMO como plataforma low-code
- El usuario quiere un resultado tangible y utilizable

## Implicaciones para KOSMO

- La herramienta debe generar código ejecutable, no solo especificaciones
- Debe haber un mecanismo para desplegar o probar el producto generado
- El usuario debe poder usar el resultado final
- Las especificaciones intermedias son útiles pero no son el resultado final

## Confianza

Alta — respuesta directa y sin ambigüedad.
