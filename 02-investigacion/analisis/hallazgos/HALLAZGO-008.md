---
artifact_id: "HALLAZGO-008"
artifact_type: "finding"
title: "El estado de aprobación del documento no es evidente"
version: "1.0.0"
status: draft
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
evidence_origin: real
sources: ["EVIDENCIA-014"]
related_artifacts: ["EVIDENCIA-014", "SESION-PRUEBA-001", "RECOMENDACION-003"]
tags: ["usabilidad", "feedback", "estado", "aprobacion", "KOSMO"]

frequency: "1 participante, tarea 3 y post-test"
scope: "P-02 Comprender el negocio"
severity: "media"
confidence: "media"
heuristic: "H1 — Visibilidad del estado del sistema; H2 — Correspondencia con el mundo real"
---

# HALLAZGO-008 — Aprobación y guardado poco visibles

## Resumen

El participante guardó los cambios y dio la tarea por terminada; no advirtió que aún debía aprobar el documento para continuar. En el post-test confirmó que tardó en encontrar el estado “aprobado”. Guardar y aprobar no se perciben como acciones distintas ni con consecuencias claras.

## Evidencias

| ID | Tipo | Fuente |
|----|------|--------|
| EVIDENCIA-014 | Verbatim | SESION-PRUEBA-001 |

## Citas clave

> "Entonces mando a guardar los cambios y con eso sería la tarea."

> "Ya, por ejemplo, aquí me tardé un poco en tratar de ver el aprobado, ¿no es cierto?"

## Análisis

- **Hecho observable:** el estado de aprobación no se encuentra de inmediato y la diferencia guardar/aprobar no es clara.
- **Inferencia:** falta visibilidad del estado y una jerarquía visual que separe “guardar borrador” de “aprobar y continuar”.
- **Impacto:** riesgo de abandono o de creer que la tarea terminó antes de tiempo.

## Implicaciones para KOSMO

- Mostrar el estado del documento de forma persistente (borrador, en revisión, aprobado).
- Diferenciar visualmente “Guardar” de “Aprobar y continuar”.
- Confirmar el cambio de estado con feedback inmediato.

## Confianza

Media — evidencia directa; el participante completó la tarea tras una aclaración.
