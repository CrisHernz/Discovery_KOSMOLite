---
artifact_id: "INSIGHT-001"
artifact_type: "insight"
title: "El ciudadano desarrollador necesita que la herramienta lo guíe en la traducción de ideas a requisitos, no solo en generar código"
version: "0.1.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-09-08T00:00:00Z"
evidence_origin: real
sources: ["HALLAZGO-001", "HALLAZGO-002", "HALLAZGO-003", "HALLAZGO-004", "HALLAZGO-005"]
related_artifacts: ["HALLAZGO-001", "HALLAZGO-002", "HALLAZGO-003", "HALLAZGO-004", "HALLAZGO-005", "ENTREVISTA-001", "PARTICIPANTE-001"]
tags: ["insight", "core-need", "translation", "guidance"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history: []
---

# INSIGHT-001 — El ciudadano desarrollador necesita traducción de ideas a requisitos

## Resumen

El problema central no es que el ciudadano desarrollador no sepa programar, sino que no sabe cómo formalizar una idea vaga en requisitos que una herramienta pueda procesar. KOSMO debe actuar como traductor entre el lenguaje del negocio y el lenguaje técnico, guiando al usuario por niveles de abstracción de forma secuencial, haciendo preguntas solo cuando es necesario, y generando un producto funcional como resultado final.

## Hallazgos que lo respaldan

| ID | Hallazgo | Relación |
|----|----------|----------|
| HALLAZGO-001 | Entender necesidades del cliente es más complejo que programar | El problema es la traducción, no la técnica |
| HALLAZGO-002 | Tres niveles de abstracción: negocio → usuario → software | La herramienta debe guiar esta secuencia |
| HALLAZGO-003 | Preguntas solo cuando la información es ambigua | El usuario no quiere ser interrumpido |
| HALLAZGO-004 | Preocupación por alucinaciones, necesita guardrails | La confianza requiere control y límites |
| HALLAZGO-005 | Resultado esperado: producto funcional | El usuario quiere algo tangible |

## Evidencias clave

> "Lo más difícil es poder entender las necesidades del cliente. Porque el cliente únicamente va a comprender su necesidad cuando vea el producto funcionando." — EVIDENCIA-004

> "Nosotros navegaríamos aproximadamente en tres niveles: el nivel de requisitos de negocio, requisitos de usuario y requisitos de software." — EVIDENCIA-007

> "La interacción es que yo le proponga una idea y él comience a llenarme de información. Pero si es que la información que yo le doy es ambigua, me haga preguntas." — EVIDENCIA-005

> "Tenemos que tener cuidado en el alcance y en las alucinaciones... guardrails para los agentes de inteligencia artificial, para darles un límite." — EVIDENCIA-006

> "El resultado es un producto funcional. Un producto software funcionando." — EVIDENCIA-008

## Interpretación

La barrera principal del citizen developer no es técnica sino cognitiva: no sabe qué información proporcionar ni en qué formato. KOSMO debe resolver esto mediante:

1. **Traducción gradual:** Convertir ideas vagas en requisitos estructurados paso a paso
2. **Tres niveles de abstracción:** Negocio → Usuario → Software, cada uno validado antes de avanzar
3. **Preguntas condicionales:** Solo interrogar cuando hay ambigüedad real
4. **Guardrails:** Definir límites claros de lo que la herramienta puede y no puede hacer
5. **Resultado tangible:** Generar un producto funcional, no solo documentación

## Nivel de confianza

**Alta** — Derivado de 5 hallazgos respaldados por 10 evidencias de un participante con experiencia directa en el dominio.

## Limitaciones

- Basado en un solo participante (el PO)
- El PO tiene nivel técnico alto, lo que puede influir en su percepción de lo que un citizen developer promedio necesita
- Se recomienda validar con participantes de menor conocimiento técnico

## Próximos pasos

- Formular necesidades (NECESIDAD-NNN) derivadas de este insight
- Crear Persona (PERSONA-001) basada en este insight
- Validar con entrevistas adicionales si es posible
