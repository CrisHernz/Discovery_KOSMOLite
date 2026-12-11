---
artifact_id: "EVIDENCIA-020"
artifact_type: "evidence"
title: "Falta un roadmap con dependencias entre brief y specs"
version: "1.0.0"
status: documented
created_at: "2026-11-01T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-01T00:00:00Z"
evidence_origin: real
sources: ["ENTREVISTA-002-transcripcion"]
related_artifacts: ["ENTREVISTA-002", "HALLAZGO-011"]
tags: ["roadmap", "dependencias", "specs", "flujo", "iteracion-2", "KOSMO"]

evidence_type: "verbatim"
session: "ENTREVISTA-002"
timestamp: "09:41–10:47"
speaker: "PO-KOSMO"
screen: "No aplica"
task: "No aplica"
---

# EVIDENCIA-020 — Falta un roadmap con dependencias entre brief y specs

## Citas textuales

> "la pantalla uno está bien. Ya tienes la idea de lo que sería la comprensión del negocio o el brief, que debe que debe ser la primera pantalla que el usuario va a enfrentarse como segunda pantalla, los requisitos, pero posiblemente te falte un paso."

> "Porque tú tendrías el brief. Luego, para armar los requisitos o los specs, posiblemente te haga falta un product roadmap o una hoja de ruta, donde ahí posiblemente haya parte de esa información que tú pusiste en la comprensión del negocio."

> "Ese alcance, por ejemplo, que tú le pusiste ahí lo generes en esa en esa ruta, cierto, y ahí generes una tablita de dependencias."

> "Luego con el brief, con la parte del roadmap, ahora sí genera specs."

> "O los famosos módulos si los quieres ver así."

## Contexto

El PO revisa el salto entre la pantalla de brief y la pantalla de requisitos. Considera que falta un paso intermedio: un roadmap o hoja de ruta que reutilice el alcance y muestre dependencias antes de generar los specs o módulos.

## Análisis

- **Hecho observado:** el PO identifica un paso faltante entre brief y specs.
- **Inferencia:** sin roadmap, el usuario pasaría de la comprensión del negocio a los requisitos sin una hoja de ruta que ordene módulos y dependencias.
- **Cautela:** el PO propone el roadmap como posibilidad (“posiblemente”), no como una especificación cerrada.

## Relación con hallazgos

- Hallazgo: `HALLAZGO-011`
- Entrevista: `ENTREVISTA-002`
