---
artifact_id: "EVIDENCIA-021"
artifact_type: "evidence"
title: "Ruta de refinamiento: brief → roadmap → specs → overview → historias → requisitos → generación"
version: "1.0.0"
status: documented
created_at: "2026-11-01T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-01T00:00:00Z"
evidence_origin: real
sources: ["ENTREVISTA-002-transcripcion"]
related_artifacts: ["ENTREVISTA-002", "HALLAZGO-011", "HALLAZGO-012"]
tags: ["flujo", "roadmap", "specs", "historias", "requisitos", "generacion", "iteracion-2", "KOSMO"]

evidence_type: "verbatim"
session: "ENTREVISTA-002"
timestamp: "11:02–13:30"
speaker: "PO-KOSMO"
screen: "No aplica"
task: "No aplica"
---

# EVIDENCIA-021 — Ruta de refinamiento propuesta

## Citas textuales

> "El siguiente paso es generar los specs. Entonces comienzas a generar los espacios de trabajo para esos specs luego de cada spec."

> "Tú generas un overview y a partir de ese overview, de ese spec que tú tienes, generas ahora sí los requisitos funcionales o las historias de usuario en tu caso."

> "Y hasta ahí tú tendrías ya un mapa de lo que vendría a ser la parte del brief, perdón, la parte del refinamiento de las ideas a partir del brief hacia las historias de usuario."

> "El paso que posiblemente te invito a reflexionar es que a partir de las historias de usuario se generen requisitos funcionales o tareas de construcción."

> "A partir de eso se genera los specs. Para cada spec generas el overview y generas. También las historias de usuario o los requisitos de usuario, y mírales si es que tú necesitas generar los requisitos funcionales."

> "De generar sí se debe generar, pero la cuestión es cómo presentas esos requisitos a usuarios Citizen Developers."

> "Y a partir de esos requisitos, obviamente tú mandas a generar de esos requisitos funcionales. Ahí recién mandas a generar el producto software para su posterior despliegue."

## Contexto

El PO describe una ruta completa: brief, roadmap, specs o módulos, overview por spec, historias de usuario o requisitos de usuario, requisitos funcionales o tareas, generación del producto y despliegue. Insiste en que la generación se produce después de los requisitos funcionales.

## Análisis

- **Hecho observado:** el PO explicita una secuencia de artefactos y una separación entre spec, overview, historia y requisito funcional.
- **Inferencia:** el flujo actual de KOSMO Lite se queda corto si pasa directamente de brief a requisitos sin roadmap ni specs.
- **Cautela:** la secuencia es una recomendación del PO; no está validada con un citizen developer ni implementada en el prototipo.

## Relación con hallazgos

- Hallazgos: `HALLAZGO-011`, `HALLAZGO-012`
- Entrevista: `ENTREVISTA-002`
