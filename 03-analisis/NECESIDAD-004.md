---
artifact_id: "NECESIDAD-004"
artifact_type: "need"
title: "El usuario necesita un brief de negocio ampliado y un formato de requisitos llano, verificable y trazable"
version: "0.3.0"
status: "draft"
created_at: "2026-10-30T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-05T00:00:00Z"
evidence_origin: "mixed"
sources: ["INSIGHT-004", "FUENTE-003", "FUENTE-004", "FUENTE-005", "FUENTE-006", "HALLAZGO-006"]
related_artifacts: ["INSIGHT-004", "FUENTE-003", "FUENTE-004", "FUENTE-005", "FUENTE-006", "HALLAZGO-006", "OPORTUNIDAD-002", "CAMBIO-DISENO-004", "CAMBIO-DISENO-005", "INSTRUCCION-PROTO-003", "ITERACION-005", "PLAN-INVESTIGACION-002", "GUIA-ENTREVISTA-002", "PANTALLAS-001", "MVP", "STORY-MAP-001"]
tags: ["need", "brief", "requisitos", "funcionales", "no-funcionales", "citizen-developer", "spec-driven", "KOSMO"]

approval:
  required: false
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Necesidad derivada de una observación del PO y de investigación documental; debe validarse en la entrevista."
  requested_changes: []

change_history:
  - version: "0.3.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorpora FUENTE-006: roadmap como pantalla propia, módulos con overview, aprobación por funcionalidad y vista previa de tareas sin autoría del usuario. Se añade NECESIDAD-004-8."
    previous_status: "draft"
  - version: "0.2.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorpora FUENTE-005 y se añade la necesidad de un roadmap de specs con dependencias entre el brief y los requisitos."
    previous_status: "draft"
---

# NECESIDAD-004 — Brief ampliado, roadmap de specs y requisitos verificables para un citizen developer

## 1. Formulación

El usuario necesita:

1. un **brief de negocio suficientemente completo** para explicar su contexto y aprobar la Etapa 1 sin sentir que falta información;
2. un **roadmap de specs** que le permita ver qué funcionalidades se construirán, en qué orden y con qué dependencias;
3. un **formato de requisitos** que le resulte fácil de escribir y revisar, pero que produzca requisitos funcionales y no funcionales verificables, ligados a un actor y a una funcionalidad;
4. una **conexión visible** entre el brief, el roadmap, la spec de cada funcionalidad, el MVP y la generación de software de la iteración 3;
5. una **vista previa de implementación** que muestre las tareas propuestas y su progreso, sin exigirle definirlas ni editarlas.

## 2. Derivada de

- **Insight:** `INSIGHT-004`
- **Observación del PO:** `FUENTE-003`
- **Investigación documental:** `FUENTE-004`, `FUENTE-005`
- **Evidencia indirecta:** `HALLAZGO-006`

## 3. Sub-necesidades

### NECESIDAD-004-1 — Brief con mínimo suficiente

El usuario necesita saber qué información del negocio es imprescindible, cuál es recomendable y cuál es opcional, y cuándo el brief está suficientemente completo para avanzar.

### NECESIDAD-004-2 — Contexto completo y separado

El usuario necesita distinguir visión, problema, público/actores, propuesta de valor, metas, reglas de negocio, alcance y restricciones sin que se mezclen ni se dupliquen.

### NECESIDAD-004-3 — Requisito comprensible y estructurado

El usuario necesita un formato de requisito que use lenguaje del negocio, pero que le pida condición, comportamiento esperado, resultado observable y criterio de aceptación.

### NECESIDAD-004-4 — Funcionales y no funcionales

El usuario necesita poder identificar y describir requisitos funcionales y no funcionales (calidad, accesibilidad, rendimiento, seguridad, privacidad, etc.) sin aprender terminología técnica.

### NECESIDAD-004-5 — Trazabilidad hasta la generación

El usuario necesita ver que cada requisito pertenece a una funcionalidad y a un actor, que la funcionalidad está incluida o no en el MVP, y que la generación se hará a partir de las specs aprobadas.

### NECESIDAD-004-6 — Control y revisión

El usuario necesita que KOSMO proponga y estructure, pero que ningún requisito, supuesto o cambio se aplique sin su revisión y aprobación.

### NECESIDAD-004-7 — Roadmap de specs y dependencias

El usuario necesita ver las specs que componen el producto, el orden en que se construirán y las dependencias entre ellas, para decidir qué entra en el MVP y qué puede esperar. El roadmap debe ser una **pantalla propia** después del descubrimiento del negocio; las specs se presentan como **módulos** y cada módulo incluye un overview.

### NECESIDAD-004-8 — Ver tareas sin definirlas

El usuario necesita ver qué tareas se están completando durante la implementación o la previsualización, agrupadas por historia y con su estado, sin tener que definirlas ni editarlas. Las tareas las propone la parte funcional; el citizen developer conserva la decisión sobre el negocio y el producto, no sobre la ejecución técnica.

## 4. Criterios de validación

1. El usuario puede explicar qué información del brief es imprescindible y cuál puede esperar.
2. El usuario distingue visión, problema, actores, propuesta, metas, reglas y alcance sin ayuda.
3. El usuario completa un requisito funcional con condición, comportamiento, resultado y criterio de aceptación.
4. El usuario identifica al menos un requisito no funcional relevante y lo expresa en lenguaje simple.
5. El usuario entiende a qué funcionalidad y actor pertenece cada requisito.
6. El usuario entiende qué funcionalidades entran en el MVP y qué se generará en la iteración 3.
7. El usuario puede corregir una propuesta de KOSMO sin perder el trabajo.
8. El usuario puede explicar qué specs existen, cuál va primero y de qué depende cada una.
9. El usuario encuentra el roadmap como pantalla propia y distingue los módulos, sus dependencias y su estado.
10. El usuario ve las tareas de implementación sin poder definirlas ni editarlas.

## 5. Qué no afirma esta necesidad

- No afirma que el brief deba tener todos los bloques propuestos.
- No afirma que el diseño del roadmap esté validado con citizen developers; el PO confirmó que debe ser una pantalla propia, no que funcione sin ayuda.
- No afirma que la ficha REQ-KOSMO sea el formato definitivo.
- No afirma que el citizen developer pueda trabajar sin ayuda en todos los casos.
- No afirma que la generación desde specs garantice software de calidad.
- No sustituye la validación con la entrevista ni la decisión del PO.
- No resuelve la brecha de despliegue de `INSIGHT-003`; el PO indicó que puede quedar para después.

## 6. Relaciones

- Insight: `INSIGHT-004`
- Observación: `FUENTE-003`
- Investigación documental: `FUENTE-004`
- Comparación de frameworks SDD: `FUENTE-005`
- Respuestas del PO: `FUENTE-006`
- Oportunidad: `OPORTUNIDAD-002`
- Iteración: `ITERACION-005`
- Plan: `PLAN-INVESTIGACION-002`
- Guía: `GUIA-ENTREVISTA-002`
- Cambio de diseño previsto: `CAMBIO-DISENO-004`
- Cambio de diseño derivado: `CAMBIO-DISENO-005`
- Instrucción derivada: `INSTRUCCION-PROTO-003`
- Pantallas: `PANTALLAS-001`
- Alcance: `MVP`, `STORY-MAP-001`
