---
artifact_id: "FUENTE-006"
artifact_type: "source"
title: "Respuestas del PO — roadmap, módulos, requisitos EARS y vista previa de implementación"
version: "0.1.0"
status: "documented"
created_at: "2026-11-05T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-05T00:00:00Z"
evidence_origin: "real"
sources: ["ENTREVISTA-002", "FUENTE-005", "ITERACION-005"]
related_artifacts: ["FUENTE-005", "ITERACION-005", "INSIGHT-003", "INSIGHT-004", "NECESIDAD-004", "OPORTUNIDAD-002", "CAMBIO-DISENO-005", "INSTRUCCION-PROTO-003", "PANTALLAS-001", "MAPA-NAVEGACION-001", "MVP", "STORY-MAP-001"]
tags: ["po", "respuestas", "roadmap", "modulos", "specs", "ears", "vista-previa", "citizen-developer", "KOSMO"]

source_date: "2026-11-05"
source_channel: "mensaje directo del PO durante la iteración 2 (Requisitos), después de ENTREVISTA-002"
source_type: "po_validation"
evidence_type: "primary_observation"

approval:
  required: false
  status: not_required
  reviewed_by: null
  reviewed_at: null
  comments: "Respuestas directas del PO a las preguntas Q-SDD de FUENTE-005. No son una prueba de usabilidad ni evidencia de citizen developers; no aprueban por sí mismas el cambio de diseño."
  requested_changes: []

change_history: []
---

# FUENTE-006 — Respuestas del PO sobre roadmap, módulos y vista previa

> **Naturaleza de la fuente:** respuestas directas del PO a las preguntas abiertas de `FUENTE-005`. Aclaran decisiones de producto y de interfaz, pero no sustituyen la preinvestigación comparativa, no son una prueba de usabilidad y no validan el prototipo con citizen developers.

## 1. Contexto

`FUENTE-005` cerró con ocho preguntas para el PO (Q-SDD-01–08) sobre el roadmap, las dependencias, el overview, los campos EARS, la unidad de aprobación, el despliegue, la evidencia documental y el formato de la matriz. El 2026-11-05 el PO respondió directamente durante la iteración 2.

La respuesta llega después de `ENTREVISTA-002` y se usa para proponer un ajuste de prototipo, no para afirmar que el flujo ya esté validado.

## 2. Respuestas del PO

| Pregunta | Respuesta registrada | Estado |
|----------|----------------------|--------|
| `Q-SDD-01` | El roadmap debe ser una **pantalla propia**. Se da una vez hecho el descubrimiento del producto y presenta las specs como **módulos** del sistema. | Respondida |
| `Q-SDD-02` | La dependencia debe verse **entre specs/módulos**, no entre tareas. | Respondida |
| `Q-SDD-03` | El **overview** va dentro de cada módulo y ofrece un resumen rápido. | Respondida |
| `Q-SDD-04` | El citizen developer debería poder **visualizar todos los campos** del requisito EARS. El PO no está seguro de si se refiere a los cinco patrones/clases EARS o a “cinco estados”. | Ambigua |
| `Q-SDD-05` | El módulo se aprueba **por funcionalidades/specs**. Dentro de cada funcionalidad hay historias y, dentro de cada historia, tareas. | Respondida |
| `Q-SDD-06` | El **despliegue puede quedar para después**. Por ahora el alcance llega hasta la **previsualización**. | Respondida |
| `Q-SDD-07` | La evidencia documental es: comprensión del negocio → roadmap → cada funcionalidad con sus historias → requisitos y criterios de aceptación → tareas en la implementación/previsualización. | Respondida |
| `Q-SDD-08` | No se respondió si prefiere una matriz única o una tabla por etapa. | Pendiente |

## 3. Decisiones normalizadas

| ID | Decisión | Implicación |
|----|----------|-------------|
| `D-SDD-01` | El roadmap es una pantalla propia, posterior al descubrimiento del producto. | No se implementa como pestaña o sección dentro de la pantalla de negocio. |
| `D-SDD-02` | Los módulos son las specs y muestran dependencias entre sí. | La dependencia es de módulo/spec; no se modela dependencia entre tareas. |
| `D-SDD-03` | Cada módulo incluye un overview breve. | El detalle del módulo muestra resumen, historias y requisitos. |
| `D-SDD-04` | El requisito debe mostrar todos sus campos EARS. | Se muestran patrón, condición, comportamiento, resultado y criterios; no se inventan “cinco estados”. La interpretación exacta queda pendiente de confirmar. |
| `D-SDD-05` | La aprobación es por funcionalidad/spec; el módulo agrega el estado. | Las historias y tareas no son la unidad primaria de aprobación. |
| `D-SDD-06` | El despliegue se difiere; la previsualización es el límite actual. | No se incluye despliegue en el prototipo de esta ronda. |
| `D-SDD-07` | La jerarquía documental es negocio → roadmap → funcionalidad → historias → requisitos/criterios → tareas. | Las tareas se muestran al final y el usuario no las define. |
| `D-SDD-08` | El formato de la matriz sigue abierto. | No se decide entre matriz única y tabla por etapa. |

## 4. Jerarquía de artefactos y responsabilidad

```text
Comprensión del negocio
  → Roadmap de módulos/specs (con dependencias)
    → Funcionalidad/spec (unidad de aprobación)
      → Historias
        → Requisitos EARS
          → Criterios de aceptación
            → Tareas (propuestas desde la parte funcional)
              → Implementación / vista previa
```

- El **citizen developer** trabaja en el negocio, el roadmap, las funcionalidades, las historias y los requisitos.
- Las **tareas** se proponen desde la parte funcional y se muestran como una lista que se completa durante la implementación o la previsualización.
- El usuario **no define tareas**; su capacidad de decisión es de negocio y de producto, no técnica.
- La previsualización muestra las tareas en curso o completadas; el despliegue queda fuera del alcance actual.

## 5. Implicaciones para el prototipo

| Elemento | Implicación |
|----------|-------------|
| Pantalla de roadmap | Debe existir como pantalla propia después de “Comprender el negocio”. |
| Módulos | Se presentan como specs con nombre, propósito breve, estado, dependencias, avance y marca de MVP. |
| Detalle del módulo | Debe incluir overview, historias, requisitos y criterios de aceptación. |
| Requisitos EARS | Todos los campos visibles; el patrón EARS se muestra como etiqueta, no como “estado”. |
| Aprobación | Por funcionalidad/spec; el módulo muestra el estado agregado. |
| Vista previa | Pantalla posterior a la revisión final; tareas de solo lectura, agrupadas y con progreso. |
| Despliegue | Fuera del alcance de esta propuesta. |

## 6. Ambigüedades y supuestos

- **Campos EARS vs. patrones vs. estados:** se registra la ambigüedad. Para la propuesta se asume que “todos los campos” significa mostrar el patrón EARS y los campos del requisito (condición, comportamiento, resultado, criterio), no inventar cinco estados. Los patrones EARS son clases de requisito, no estados de la interfaz.
- **Módulo, funcionalidad, spec e historia:** el PO usa los términos de forma intercambiable en algunos pasajes. La normalización adoptada es: módulo = spec de una funcionalidad; dentro del módulo hay historias; dentro de las historias hay requisitos y tareas. Esta cardinalidad debe confirmarse al revisar el prototipo.
- **Aprobación:** “el módulo se aprueba por funcionalidades” se interpreta como aprobación por funcionalidad/spec, con un estado agregado del módulo. No se interpreta como aprobación de cada tarea.
- **Q-SDD-08:** no hay respuesta; la matriz única sigue siendo una propuesta de apoyo, no una decisión del PO.

## 7. Límites

- Es una respuesta directa del PO, no una sesión de usabilidad ni una validación con citizen developers.
- No ejecuta `GUIA-ENTREVISTA-002` ni la preinvestigación comparativa de 90 minutos.
- No aprueba `CAMBIO-DISENO-005` ni autoriza enviar cambios a Figma Make.
- No resuelve la brecha de alcance de `INSIGHT-003` más allá de indicar que el despliegue puede quedar para después.
- No convierte las decisiones en requisitos aprobados; son insumos para el análisis y el diseño.

## 8. Relaciones

- Preguntas de origen: `FUENTE-005`
- Sesión previa: `ENTREVISTA-002`
- Iteración: `ITERACION-005`
- Insight de alcance: `INSIGHT-003`
- Insight de brief, roadmap y requisitos: `INSIGHT-004`
- Necesidad: `NECESIDAD-004`
- Oportunidad: `OPORTUNIDAD-002`
- Cambio de diseño: `CAMBIO-DISENO-005`
- Instrucción: `INSTRUCCION-PROTO-003`
- Pantallas: `PANTALLAS-001`
- Mapa navegacional: `MAPA-NAVEGACION-001`
- Alcance: `MVP`, `STORY-MAP-001`
