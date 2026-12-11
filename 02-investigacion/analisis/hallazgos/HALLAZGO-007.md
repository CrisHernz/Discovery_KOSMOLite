---
artifact_id: "HALLAZGO-007"
artifact_type: "finding"
title: "Los iconos y etiquetas de acción no comunican la acción esperada"
version: "1.0.0"
status: draft
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
evidence_origin: real
sources: ["EVIDENCIA-013", "EVIDENCIA-016"]
related_artifacts: ["EVIDENCIA-013", "SESION-PRUEBA-001", "RECOMENDACION-002"]
tags: ["usabilidad", "affordance", "iconos", "etiquetas", "KOSMO"]

frequency: "1 participante, varios controles"
scope: "P-03 Definir alcance"
severity: "media"
confidence: "media"
heuristic: "H4 — Consistencia y estándares; H6 — Reconocimiento antes que recuerdo"
---

# HALLAZGO-007 — Acciones poco explícitas

## Resumen

El participante necesitó explorar los controles para descubrir qué hacían. La etiqueta “Continuar” no describe la acción, y la flecha/icono del acordeón no anticipa que abre la edición de un actor. El propio participante propone “Editar actor” como etiqueta más clara.

## Evidencias

| ID | Tipo | Fuente |
|----|------|--------|
| EVIDENCIA-013 | Verbatim | SESION-PRUEBA-001 |
| EVIDENCIA-016 | Paráfrasis | SESION-PRUEBA-001 |

## Citas clave

> "Ahora, cuando yo digo continuar en el siguiente paso, no es muy intuitivo hacer esto."

> "Pero en cambio esta flecha o este icono para abrir este como acordeón no me da, no me dice qué es lo que tengo que hacer."

## Análisis

- **Hecho observable:** los controles no comunican su función antes de la interacción.
- **Inferencia:** hay un problema de *affordance* y de etiquetado; el usuario debe probar para entender.
- **Impacto:** fricción, errores de exploración y percepción de poca intuición.

## Implicaciones para KOSMO

- Usar verbos de acción explícitos (“Editar actor”, “Añadir actor”, “Expandir”).
- Acompañar iconos ambiguos con texto o tooltip.
- Mantener consistencia entre etiquetas, iconos y resultado de la acción.

## Confianza

Media — evidencia directa de una sesión formativa; el participante tiene alto conocimiento técnico y aun así necesitó explorar.
