---
artifact_id: "PLAN-INVESTIGACION-001"
artifact_type: "research_plan"
title: "Plan de investigación — KOSMO"
version: "0.1.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-09-08T00:00:00Z"
evidence_origin: mixed
sources: ["OBJETIVO-001"]
related_artifacts: ["OBJETIVO-001"]
tags: ["KOSMO", "discovery", "citizen-developer"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history: []
---

# Plan de investigación — KOSMO

## Campos

### Objetivo

Investigar el espacio del problema de los citizen developers para fundamentar el diseño de KOSMO. Se busca comprender quiénes son, cómo trabajan actualmente, qué dificultades enfrentan y qué esperan de una herramienta que los guíe para crear soluciones digitales sin programar.

### Preguntas de investigación

1. ¿Quiénes son los citizen developers y qué perfil tecnológico y de negocio tienen?
2. ¿Cómo convierten actualmente una idea en una solución digital, y qué pasos siguen?
3. ¿Qué dificultades encuentran durante ese proceso y a quién recurren por ayuda?
4. ¿Qué herramientas utilizan hoy y por qué no les satisfacen?
5. ¿Qué esperarían de una herramienta guiada por inteligencia artificial?
6. ¿Qué les genera confianza o desconfianza al usar herramientas de creación de software?
7. ¿Cómo validan que su idea quedó correctamente representada en una herramienta?
8. ¿Qué conceptos técnicos les resultan confusos o inaccesibles?

### Método

Investigación cualitativa exploratoria

- [x] Entrevistas en profundidad
- [ ] Encuestas
- [ ] Observación
- [ ] Benchmarking
- [ ] Otro:

### Participantes buscados

| Perfil | Cantidad | Criterios |
|--------|----------|-----------|
| PO / Creador de KOSMO | 1 | Creador de la idea, visionario del producto, y citizen developer por experiencia propia |

### Criterios de selección

- El PO es el creador de la idea de KOSMO y tiene la visión del producto
- El PO es también un citizen developer que ha intentado o deseado crear soluciones digitales sin programar
- El PO conoce el problema que KOSMO quiere resolver por experiencia propia
- Disponibilidad para una entrevista de 30-45 minutos

### Técnicas

- [x] Entrevista semiestructurada
- [ ] Entrevista en profundidad
- [ ] Group discussion
- [ ] Observación contextual
- [ ] Diary study
- [ ] Otro:

### Guía de entrevista

- [x] Se requiere guía de entrevista generativa de descubrimiento (`GUIA-ENTREVISTA-001`) — seleccionada "Entrevista semiestructurada"
- [x] La guía debe ser aprobada por el profesional UX antes de su uso
- **Regla aplicada**: Se selecciona entrevista semiestructurada → se requiere `GUIA-ENTREVISTA-001`

### Tipo de entrevista

`interview_type`: **discovery** — exploración del espacio del problema (implementado)

### Guion o protocolo relacionado

- Guía de entrevista: `GUIA-ENTREVISTA-001` (borrador pendiente de aprobación)

### Información esperada

- Perfil demográfico y tecnológico de los citizen developers
- Proceso actual para convertir ideas en soluciones digitales
- Herramientas utilizadas y nivel de satisfacción
- Dificultades específicas y puntos de dolor
- Expectativas de una herramienta guiada
- Factores de confianza y desconfianza
- Lenguaje preferido y términos confusos
- Nivel de conocimiento técnico real

### Consentimiento

- Consentimiento informado verbal antes de iniciar la entrevista
- Autorización de grabación audio o video
- Autorización de uso de datos con fines de investigación
- Derecho a detenerse o retirar respuestas en cualquier momento

### Anonimización

- Nombres reales reemplazados por seudónimos en transcripciones
- Datos identificadores personales eliminados de evidencias
- Información confidencial no compartida fuera del equipo de investigación

### Riesgos

- Bajo: la entrevista es no intrusiva y no involucra tareas de alto riesgo
- Posible incomodidad al hablar de fracasos o dificultades técnicas → el moderador debe normalizar la experiencia

### Limitaciones

- Muestra única (1 participante: PO) — resultados exploratorios, no generalizables
- El PO puede tener sesgo hacia su propia solución
- Sin observación directa de comportamiento
- Dependencia de la autoreportación del participante

### Criterios de cierre

- 1 entrevista con el PO completada y transcrita
- Contexto del proyecto documentado
- Perfil de citizen developer validado desde la experiencia del PO
- Necesidades principales identificadas con evidencia
- Vacíos críticos de conocimiento cubiertos

### Aprobación

Estado: pendiente de revisión y aprobación por profesional UX

## Referencias

- `OBJETIVO-001` — Brief inicial de Discovery de KOSMO
