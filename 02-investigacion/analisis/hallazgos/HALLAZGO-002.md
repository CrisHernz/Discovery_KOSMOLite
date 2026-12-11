---
artifact_id: "HALLAZGO-002"
artifact_type: "finding"
title: "KOSMO debe seguir un flujo secuencial de tres niveles de abstracción"
version: "0.1.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-09-08T00:00:00Z"
evidence_origin: real
sources: ["EVIDENCIA-005", "EVIDENCIA-007"]
related_artifacts: ["EVIDENCIA-005", "EVIDENCIA-007", "ENTREVISTA-001", "PARTICIPANTE-001"]
tags: ["flow", "architecture", "levels", "sequential"]

frequency: "1 participante, declarado en múltiples momentos"
scope: "Diseño de interacción de KOSMO"
---

# HALLAZGO-002 — KOSMO debe navegar por tres niveles de abstracción de forma secuencial

## Resumen

El PO describe un modelo de tres niveles para KOSMO: (1) requisitos de negocio, (2) requisitos de usuario, (3) especificaciones de software. La información debe ser secuencial y cada nivel se construye sobre el anterior.

## Evidencias

| ID | Tipo | Fuente |
|----|------|--------|
| EVIDENCIA-005 | Verbatim | ENTREVISTA-001 |
| EVIDENCIA-007 | Verbatim | ENTREVISTA-001 |

## Citas clave

> "Toda esa información tiene que ser secuencial."

> "Nosotros navegaríamos aproximadamente en tres niveles: el nivel de requisitos de negocio, requisitos de usuario y requisitos de software."

> "Si es que ya está la información a partir del brief yo puedo generar un nuevo tipo de información bajando el nivel de abstracción."

## Análisis

El PO propone un flujo claro:
1. **Nivel de negocio:** Idea del producto a alto nivel (overview)
2. **Nivel de usuario:** Requisitos de usuario e interacciones
3. **Nivel de software:** Especificaciones técnicas

Cada nivel depende del anterior. La herramienta debe validar que un nivel está completo antes de pasar al siguiente.

## Implicaciones para KOSMO

- La interfaz debe reflejar estos tres niveles
- Debe haber validación entre niveles
- El usuario debe poder retroceder para corregir
- Cada nivel debe ser comprensible para un citizen developer

## Confianza

Alta — el PO declara esto como la arquitectura esperada de la herramienta.
