---
artifact_id: "HALLAZGO-015"
artifact_type: "finding"
title: "Validar un prototipo general de bajo nivel antes de detallar iteraciones"
version: "1.0.0"
status: draft
created_at: "2026-11-01T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-01T00:00:00Z"
evidence_origin: real
sources: ["EVIDENCIA-025", "EVIDENCIA-028", "EVIDENCIA-029"]
related_artifacts: ["ENTREVISTA-002", "EVIDENCIA-025", "EVIDENCIA-028", "EVIDENCIA-029"]
tags: ["prototipo", "bajo-nivel", "iteraciones", "alcance", "iteracion-2", "KOSMO"]

frequency: "1 participante (PO), sesión de validación"
scope: "Estrategia de prototipado y planificación de iteraciones"
severity: "alta"
confidence: "media"
heuristic: "No aplica (validación de propuesta)"
---

# HALLAZGO-015 — Primero el prototipo general, después el detalle

## Resumen

El PO recomienda construir un prototipo general de bajo nivel que muestre el flujo completo —brief, roadmap, specs— y usarlo para validar la necesidad con el cliente antes de detallar cada iteración. Sin esa visión general, el alcance no se estabiliza y las iteraciones se multiplican.

## Evidencias

| ID | Tipo | Fuente |
|----|------|--------|
| EVIDENCIA-025 | Verbatim | ENTREVISTA-002 |
| EVIDENCIA-028 | Verbatim | ENTREVISTA-002 |
| EVIDENCIA-029 | Verbatim | ENTREVISTA-002 |

## Citas clave

> "generaría un prototipo de bajo nivel [...] básicamente mostraría el flujo."

> "con eso yo conversaría con el cliente y le pediría retroalimentación basado en eso."

> "si no presentas ese prototipo general y tratas de ir descubriendo iteración tras iteración [...] en lugar de hacer cuatro iteraciones pueden ser doce."

## Análisis

- **Hecho observable:** el PO propone explícitamente un prototipo general de bajo nivel como paso previo al detalle.
- **Inferencia:** el prototipo general actúa como contrato visual de alcance y reduce el retrabajo entre iteraciones.
- **Impacto:** detallar pantallas antes de validar el flujo completo puede producir cambios en cascada y pérdida de dirección.

## Implicaciones para KOSMO

- Evaluar un prototipo general de bajo nivel antes de la siguiente ronda de detalle.
- Usarlo para conversar con el cliente y validar el flujo brief → roadmap → specs.
- Definir iteraciones solo después de estabilizar el alcance general.

## Confianza

Media — recomendación reiterada del PO; no se probó con un cliente ni con un citizen developer.
