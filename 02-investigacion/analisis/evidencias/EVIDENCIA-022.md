---
artifact_id: "EVIDENCIA-022"
artifact_type: "evidence"
title: "Historia de usuario y requisito EARS pertenecen a niveles distintos"
version: "1.0.0"
status: documented
created_at: "2026-11-01T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-01T00:00:00Z"
evidence_origin: real
sources: ["ENTREVISTA-002-transcripcion"]
related_artifacts: ["ENTREVISTA-002", "HALLAZGO-012"]
tags: ["historia-de-usuario", "ears", "niveles", "abstraccion", "requisitos", "iteracion-2", "KOSMO"]

evidence_type: "verbatim"
session: "ENTREVISTA-002"
timestamp: "12:03–12:39"
speaker: "PO-KOSMO"
screen: "No aplica"
task: "No aplica"
---

# EVIDENCIA-022 — Historia de usuario y requisito EARS pertenecen a niveles distintos

## Citas textuales

> "Pero ahí tú estabas hablando de formatos ears, estabas formando hablando también de historias de usuario. No tenemos que confundir lo que vendría a ser la historia de usuario, que es un nivel de usuario de dominio con o requisitos funcionales formato ears, que ya es un nivel de abstracción más bajo."

> "Donde tú ya especificas lo de que vas a construir, entonces ese paso de tareas o de requisitos funcionales tendrías que pensarlo si es que merece la pena mostrarlo al usuario."

> "¿Y cómo lo vas a mostrar? Porque recuerda que esto es para un citizen developer."

## Contexto

El PO corrige la mezcla entre historia de usuario y requisito funcional EARS. La historia se sitúa en el nivel de usuario/dominio; EARS desciende al nivel software. La decisión pendiente es si ese nivel inferior se muestra al citizen developer y cómo.

## Análisis

- **Hecho observado:** el PO distingue dos niveles de abstracción y advierte sobre confundirlos.
- **Inferencia:** el formato de requisito no puede tratarse como un único nivel; la interfaz debe decidir qué nivel muestra en cada momento.
- **Cautela:** el PO no descarta EARS; lo considera valioso para el flujo SDD, pero cuestiona su exposición al usuario.

## Relación con hallazgos

- Hallazgo: `HALLAZGO-012`
- Entrevista: `ENTREVISTA-002`
