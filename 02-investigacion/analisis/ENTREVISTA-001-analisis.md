---
artifact_id: "ENTREVISTA-001-analisis"
artifact_type: "analysis"
title: "Análisis de Entrevista 1 — KOSMO (PO)"
version: "0.1.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-09-08T00:00:00Z"
evidence_origin: real
sources: ["ENTREVISTA-001-transcripcion"]
related_artifacts: ["ENTREVISTA-001", "PARTICIPANTE-001", "GUIA-ENTREVISTA-001"]
tags: ["KOSMO", "analysis", "discovery", "PO"]

interview_id: "ENTREVISTA-001"
participant_id: "PARTICIPANTE-001"
---

# Análisis de Entrevista 1 — KOSMO (PO)

## Resumen ejecutivo

Se realizó una entrevista de descubrimiento al PO y creador de KOSMO. El PO es docente e investigador con amplia experiencia en desarrollo de software y gestión de proyectos. La entrevista cubrió la visión del proyecto, la experiencia del PO como citizen developer, las dificultades del proceso actual, las expectativas sobre KOSMO y factores de confianza.

## Datos de la entrevista

| Campo | Valor |
|-------|-------|
| Entrevista | ENTREVISTA-001 |
| Participante | PARTICIPANTE-001 (PO / Creador de KOSMO) |
| Fecha | 2026-09-08 |
| Duración | ~25 minutos |
| Moderador | [Investigador] |
| Consentimiento | Obtenido |

## Evidencias extraídas

| ID | Descripción | Tipo |
|----|-------------|------|
| EVIDENCIA-001 | KOSMO es una plataforma low-code con Spec-driven Development | Verbatim |
| EVIDENCIA-002 | KOSMO está orientado a citizen developers (gente de negocio) | Verbatim |
| EVIDENCIA-003 | Experiencia del PO: desarrollador y gestor de proyectos | Verbatim |
| EVIDENCIA-004 | Lo más difícil es entender las necesidades del cliente | Verbatim |
| EVIDENCIA-005 | Interacción deseada: idea → preguntas si ambigua → generar secuencialmente | Verbatim |
| EVIDENCIA-006 | Preocupación por alucinaciones y necesidad de guardrails | Verbatim |
| EVIDENCIA-007 | Tres niveles de abstracción: negocio → usuario → software | Verbatim |
| EVIDENCIA-008 | Resultado esperado: producto funcional | Verbatim |
| EVIDENCIA-009 | El PO diferencia entre rol de usuario y product owner | Verbatim |
| EVIDENCIA-010 | El PO domina los términos técnicos | Verbatim |

## Hallazgos principales

### HALLAZGO-001: Entender necesidades del cliente es más complejo que programar

- **Evidencias:** EVIDENCIA-004
- **Frecuencia:** 1 participante, declaración enfática
- **Alcance:** Proceso de desarrollo de software
- **Implicación:** KOSMO debe enfocarse en ayudar a formalizar necesidades, no solo generar código

### HALLAZGO-002: KOSMO debe navegar por tres niveles de abstracción secuencialmente

- **Evidencias:** EVIDENCIA-005, EVIDENCIA-007
- **Frecuencia:** 1 participante, declarado en múltiples momentos
- **Alcance:** Diseño de interacción de KOSMO
- **Implicación:** La interfaz debe reflejar niveles de negocio → usuario → software

### HALLAZGO-003: Las preguntas de la herramienta son condicionales a la ambigüedad

- **Evidencias:** EVIDENCIA-005
- **Frecuencia:** 1 participante, declaración explícita
- **Alcance:** Interacción con KOSMO
- **Implicación:** El usuario no quiere ser interrumpido constantemente; preguntas solo cuando es necesario

### HALLAZGO-004: La confianza requiere controlar alucinaciones y definir alcance

- **Evidencias:** EVIDENCIA-006
- **Frecuencia:** 1 participante, mencionado espontáneamente
- **Alcance:** Confianza en la herramienta
- **Implicación:** La herramienta debe indicar límites y validar información

### HALLAZGO-005: El usuario espera un producto funcional, no documentación

- **Evidencias:** EVIDENCIA-008
- **Frecuencia:** 1 participante, declaración directa
- **Alcance:** Resultado esperado de KOSMO
- **Implicación:** La herramienta debe generar código ejecutable

## Preguntas que no se abordaron

- **Expectativas de lenguaje técnico:** El PO declara que no le confunden los términos técnicos, pero esto es específico de su perfil y no representativo del citizen developer promedio. Se recomienda explorar con participantes de menor conocimiento técnico.
- **Comparación con herramientas existentes:** No se profundizó en por qué las herramientas actuales no satisfacen al PO para el caso específico de citizen developers.
- **Costo o modelo de negocio:** No se abordó en la entrevista.

## Limitaciones del análisis

1. **Muestra única:** Solo 1 participante (el PO). Los hallazgos son exploratorios y no generalizables.
2. **Sesgo del PO:** El PO es el creador de KOSMO y puede tener una visión sesgada hacia su propia solución.
3. **Nivel técnico del PO:** El PO tiene un nivel técnico alto, por lo que sus respuestas sobre lenguaje和技术 no son representativas del citizen developer promedio.
4. **Duración corta:** La entrevista duró ~25 minutos, menos de los 30-45 planificados. Algunos temas podrían haberse profundizado más.

## Recomendaciones

1. **Entrevistar a participantes adicionales** con menor conocimiento técnico para validar los hallazgos
2. **Profundizar en el flujo de interacción** con el PO para definir los niveles de abstracción
3. **Explorar herramientas existentes** que el PO haya usado y por qué no le satisfacen para el caso de citizen developers
4. **Validar el modelo de tres niveles** con usuarios de perfil menos técnico

## Archivos generados

| Archivo | ID | Ubicación |
|---------|-----|-----------|
| Transcripción | ENTREVISTA-001-transcripcion | `02-investigacion/transcripciones/` |
| Participante | PARTICIPANTE-001 | `02-investigacion/participantes/` |
| Evidencias | EVIDENCIA-001 a EVIDENCIA-010 | `02-investigacion/analisis/evidencias/` |
| Hallazgos | HALLAZGO-001 a HALLAZGO-005 | `02-investigacion/analisis/hallazgos/` |
