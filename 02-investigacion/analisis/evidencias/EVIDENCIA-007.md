---
artifact_id: "EVIDENCIA-007"
artifact_type: "evidence"
title: "Tres niveles de abstracción: negocio → usuario → software"
version: "0.1.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-09-08T00:00:00Z"
evidence_origin: real
sources: ["ENTREVISTA-001-transcripcion"]
related_artifacts: ["ENTREVISTA-001", "PARTICIPANTE-001"]
tags: ["architecture", "levels", "abstraction"]

evidence_type: "verbatim"
---

# EVIDENCIA-007 — Modelo de tres niveles de requisitos

## Cita textual

> "Básicamente es que el usuario pueda definir un overview del producto. Basado en ese overview o de ideas del negocio a muy alto nivel que luego pueda pasar a un nivel de interacción usuario-máquina o requisitos de usuario. A partir de esos requisitos de usuario que él pueda generar especificaciones de software."
>
> "Entonces nosotros navegaríamos aproximadamente en tres niveles: el nivel de requisitos de negocio, requisitos de usuario y requisitos de software."

## Contexto

El PO describe la experiencia que imagina para el usuario de KOSMO.

## Análisis

- Tres niveles de abstracción: negocio → usuario → software
- Cada nivel baja la abstracción del anterior
- El usuario comienza con una idea de negocio de alto nivel
- La herramienta guía la transición entre niveles
- Los niveles deben ser entendibles para citizen developers

## Relación con preguntas de investigación

- PREGUNTA-005: Cómo se imagina el PO que funcionaría KOSMO
- PREGUNTA-008: Arquitectura de la solución
