---
artifact_id: "NECESIDAD-001"
artifact_type: "need"
title: "El ciudadano desarrollador necesita una herramienta que lo guíe en la traducción de ideas vagas a requisitos estructurados"
version: "0.1.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-09-08T00:00:00Z"
evidence_origin: real
sources: ["INSIGHT-001"]
related_artifacts: ["INSIGHT-001", "HALLAZGO-001", "HALLAZGO-002", "HALLAZGO-003", "HALLAZGO-004", "HALLAZGO-005"]
tags: ["need", "translation", "guidance", "core-need"]

approval:
  required: false
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history: []
---

# NECESIDAD-001 — Necesidad de traducción de ideas a requisitos

## Formulación

El ciudadano desarrollador necesita una herramienta que lo guíe en la conversión de ideas de negocio a requisitos de software de forma secuencial, haciendo preguntas solo cuando la información es ambigua, y generando un resultado funcional.

## Derivada de

- **Insight:** INSIGHT-001
- **Hallazgos:** HALLAZGO-001, HALLAZGO-002, HALLAZGO-003, HALLAZGO-004, HALLAZGO-005

## Evidencias

| ID | Evidencia |
|----|-----------|
| EVIDENCIA-004 | Entender necesidades del cliente es más complejo que programar |
| EVIDENCIA-005 | Flujo: idea → información → preguntas si ambigua → generar secuencialmente |
| EVIDENCIA-006 | Preocupación por alucinaciones, necesita guardrails |
| EVIDENCIA-007 | Tres niveles: negocio → usuario → software |
| EVIDENCIA-008 | Resultado esperado: producto funcional |

## Desglose de sub-necesidades

### NECESIDAD-001-1: Traducción de ideas vagas a requisitos de negocio
- El usuario tiene una idea vaga de lo que quiere
- La herramienta debe ayudar a formalizar esa idea en requisitos concretos
- Debe hacer preguntas solo cuando la información es ambigua

### NECESIDAD-001-2: Guía por niveles de abstracción
- Negocio → Usuario → Software
- Cada nivel debe ser validado antes de avanzar
- El usuario debe poder retroceder para corregir

### NECESIDAD-001-3: Control de alucinaciones y alcance
- La herramienta debe indicar qué puede y qué no puede hacer
- No debe inventar información no proporcionada
- Debe haber guardrails claros

### NECESIDAD-001-4: Generación de resultado funcional
- El usuario espera un producto software funcionando
- No se conforma con documentación ni prototipos
- El resultado debe ser tangible y utilizable

## Criterios de validación

1. ¿El usuario puede convertir una idea vaga en requisitos usando la herramienta?
2. ¿La herramienta hace preguntas solo cuando es necesario?
3. ¿El usuario entiende en qué nivel de abstracción está?
4. ¿El resultado es un producto funcional?
5. ¿El usuario confía en que la herramienta no inventa información?

## Relación con KOSMO

Esta necesidad es el **núcleo del producto**. KOSMO debe resolver esto para ser útil.
