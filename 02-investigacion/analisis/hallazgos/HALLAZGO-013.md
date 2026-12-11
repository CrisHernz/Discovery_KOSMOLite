---
artifact_id: "HALLAZGO-013"
artifact_type: "finding"
title: "Mostrar todos los campos técnicos sobrecarga al citizen developer"
version: "1.0.0"
status: draft
created_at: "2026-11-01T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-01T00:00:00Z"
evidence_origin: real
sources: ["EVIDENCIA-023", "EVIDENCIA-024", "EVIDENCIA-025"]
related_artifacts: ["ENTREVISTA-002", "EVIDENCIA-023", "EVIDENCIA-024", "EVIDENCIA-025"]
tags: ["carga-cognitiva", "campos", "citizen-developer", "interfaz", "iteracion-2", "KOSMO"]

frequency: "1 participante (PO), sesión de validación"
scope: "Ficha de requisito y pantallas de refinamiento"
severity: "media"
confidence: "media"
heuristic: "No aplica (validación de propuesta)"
---

# HALLAZGO-013 — La ficha técnica completa sobrecarga al citizen developer

## Resumen

El PO cuestiona que la ficha de requisito muestre siempre ID, actor, resultado, comportamiento, prioridad y estado. Esos campos pueden conservarse para trazabilidad, pero no todos aportan al citizen developer. El prototipo debe ayudar a refinar la idea, no a leer una especificación técnica completa.

## Evidencias

| ID | Tipo | Fuente |
|----|------|--------|
| EVIDENCIA-023 | Verbatim | ENTREVISTA-002 |
| EVIDENCIA-024 | Verbatim | ENTREVISTA-002 |
| EVIDENCIA-025 | Verbatim | ENTREVISTA-002 |

## Citas clave

> "No es necesario que tú en tu estudio comiences a decir que tiene un ID, que aparezca claramente el actor, que veas el resultado, el comportamiento."

> "eso tienes que evaluarlo siempre y cuando valga la pena que el citizen developer lo modifique o lo entienda."

> "que no tenga mucha carga cognitiva en cuanto a la parte técnica."

## Análisis

- **Hecho observable:** el PO pide evaluar la pertinencia de cada campo antes de mostrarlo.
- **Inferencia:** la interfaz necesita divulgación progresiva: mostrar lo esencial y permitir acceso al detalle cuando aporte.
- **Impacto:** una ficha con todos los campos puede hacer que el citizen developer perciba la herramienta como técnica y abandone el refinamiento.

## Implicaciones para KOSMO

- Separar campos esenciales de campos internos de trazabilidad.
- Evaluar visibilidad y editabilidad por campo según el nivel del usuario.
- Usar divulgación progresiva en la ficha de requisito.

## Confianza

Media — recomendación del PO; no hay prueba de usabilidad que mida la carga cognitiva real.
