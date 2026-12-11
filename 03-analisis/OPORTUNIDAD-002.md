---
artifact_id: "OPORTUNIDAD-002"
artifact_type: "opportunity"
title: "Brief ampliado, roadmap de specs y especificación por funcionalidad para spec-driven development"
version: "0.3.0"
status: "draft"
created_at: "2026-10-30T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-05T00:00:00Z"
evidence_origin: "mixed"
sources: ["NECESIDAD-004", "INSIGHT-004", "FUENTE-003", "FUENTE-004", "FUENTE-005", "FUENTE-006", "FUENTE-002", "HALLAZGO-006"]
related_artifacts: ["NECESIDAD-004", "INSIGHT-004", "FUENTE-003", "FUENTE-004", "FUENTE-005", "FUENTE-006", "FUENTE-002", "HALLAZGO-006", "CAMBIO-DISENO-004", "CAMBIO-DISENO-005", "INSTRUCCION-PROTO-003", "ITERACION-005", "PLAN-INVESTIGACION-002", "GUIA-ENTREVISTA-002", "PANTALLAS-001", "MAPA-NAVEGACION-001", "MVP", "STORY-MAP-001"]
tags: ["oportunidad", "solucion", "brief", "requisitos", "funcionales", "no-funcionales", "spec-driven", "KOSMO"]

approval:
  required: false
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Propuesta de soluciones para validar con el PO; no es un cambio aprobado. Se amplía con FUENTE-005."
  requested_changes: []

change_history:
  - version: "0.3.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorpora FUENTE-006: S11 se concreta como pantalla propia de módulos con dependencias, overview y aprobación por funcionalidad; se añade S12, vista previa de implementación con tareas de solo lectura."
    previous_status: "draft"
  - version: "0.2.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorpora FUENTE-005 y se añade S11: roadmap de specs con dependencias entre el brief y la especificación por funcionalidad."
    previous_status: "draft"
---

# OPORTUNIDAD-002 — Brief ampliado, roadmap de specs y especificación por funcionalidad

## 1. Oportunidad

Convertir la Etapa 1 en un **brief de negocio con mínimo suficiente**, añadir un **roadmap de specs con dependencias** y convertir la Etapa 2 en una **especificación por funcionalidad** que un citizen developer pueda completar y revisar, y que sirva como fuente para seleccionar el MVP y generar software en la iteración 3.

La oportunidad no es añadir más campos por añadir. Es hacer que la información correcta sea visible, comprensible y trazable hasta la generación.

## 2. Necesidad de origen

`NECESIDAD-004` — el usuario necesita un brief de negocio ampliado y un formato de requisitos llano, verificable y trazable.

## 3. Soluciones propuestas

> Las soluciones son hipótesis de diseño. Deben validarse en `GUIA-ENTREVISTA-002` antes de convertirse en un `CAMBIO-DISENO` aprobado.

### 3.1 Base documental

`FUENTE-004` revisa marcos de visión de producto, análisis de negocio, ingeniería de requisitos, calidad de software y spec-driven development. `FUENTE-005` compara en profundidad Spec Kit, Kiro, OpenSpec, BMAD, Tessl, EARS e ISO 29148 y justifica el roadmap como aporte propio. `FUENTE-006` registra las respuestas del PO que concretan el roadmap, los módulos, la aprobación y la vista previa. Ninguna es evidencia de usuario; su función es fundamentar las opciones y evitar que se basen solo en intuición.

| Solución | Fundamento documental | Implicación |
|----------|------------------------|-------------|
| S6 | Product Vision Board, Lean Canvas, Project Charter/BABOK, ISO 29148 | El brief puede organizarse por bloques con un mínimo suficiente, sin convertirse en un formulario interminable |
| S7 | ISO 25010, EARS, Given-When-Then, user stories | El requisito puede combinar lenguaje natural con condición, comportamiento, resultado y criterio verificable; los no funcionales necesitan un tratamiento explícito |
| S8 | Kiro, Spec Kit, Böckeler | La spec por funcionalidad con criterios de aceptación es una unidad viable para conectar requisitos y generación |
| S9 | SDD y control de alcance | El MVP debe marcar qué funcionalidades se generan; no todo lo definido se construye |
| S10 | Principio “KOSMO propone, el usuario aprueba” | La IA puede reducir esfuerzo, pero no aplicar cambios sin revisión |
| S11 | `FUENTE-005`: Spec Kit, Kiro, OpenSpec y BMAD ordenan tareas o historias, pero no ofrecen un roadmap de specs como artefacto estándar | El roadmap es un aporte de KOSMO; debe conectar brief, specs, dependencias y MVP sin convertirse en un diagrama técnico |

### S6 — Brief de negocio con mínimo suficiente

**Qué:** organizar la Etapa 1 en bloques comprensibles y jerarquizados:

1. Visión / idea.
2. Problema / necesidad.
3. Público / actores.
4. Propuesta de valor.
5. Metas / señales de éxito.
6. Reglas de negocio.
7. Alcance (incluido / excluido).
8. Restricciones y supuestos.
9. Contexto / glosario (progresivo).

Cada bloque debe tener:

- una pregunta guía en lenguaje simple;
- un ejemplo breve;
- una marca de **confirmado / supuesto / pendiente**;
- una señal de si es **imprescindible, recomendado u opcional**;
- una acción para editarlo sin perder el resto del documento.

El brief debe mostrar un **mínimo suficiente** y no exigir todos los bloques para avanzar.

**Responde a:** `NECESIDAD-004-1`, `NECESIDAD-004-2`.

**Riesgo:** convertir la etapa en un formulario largo. Mitigación: divulgación progresiva, ejemplos plegables y mínimo suficiente explícito.

**Validación:** Q19, Q20, Q21, Q22.

### S7 — Ficha de requisito KOSMO

**Qué:** definir un formato de requisito que combine lenguaje natural y estructura verificable. La base propuesta tiene estos campos:

| Campo | Propósito |
|-------|-----------|
| ID | Identificador estable |
| Tipo | Funcional o no funcional |
| Actor | Quién lo necesita |
| Funcionalidad | A qué funcionalidad pertenece |
| Necesidad | Qué quiere conseguir |
| Condición / disparador | Cuándo aplica |
| Comportamiento esperado | Qué debe permitir o impedir el sistema |
| Resultado observable | Qué verá o recibirá el usuario |
| Criterio de aceptación | Cómo se comprueba |
| Prioridad | MVP o posterior |
| Estado | Borrador, en revisión o aprobado |
| Supuestos / pendientes | Qué falta confirmar |

Para requisitos no funcionales, la ficha sustituye condición y resultado por **característica de calidad**, **contexto de medición** y **criterio verificable**.

**Responde a:** `NECESIDAD-004-3`, `NECESIDAD-004-4`.

**Riesgo:** que el formato se perciba como técnico. Mitigación: preguntas guía, ejemplos y campos plegables; validar si el usuario prefiere historia, ficha o lenguaje natural guiado.

**Validación:** Q23, Q24, Q25.

### S8 — Spec por funcionalidad y trazabilidad

**Qué:** cada funcionalidad contiene una spec con:

- sus requisitos funcionales;
- sus requisitos no funcionales;
- sus criterios de aceptación;
- su estado de revisión;
- su origen (actor, necesidad, brief);
- su vínculo con el MVP y con la generación.

La spec es la unidad que se revisa y se aprueba. No se genera software a partir de requisitos sueltos ni de funcionalidades sin aprobar.

**Responde a:** `NECESIDAD-004-5`, `NECESIDAD-004-6`.

**Riesgo:** sobrecarga de documentos. Mitigación: spec corta por funcionalidad, resumen y checklists; no duplicar el brief.

**Validación:** Q26, Q27.

### S9 — Compuerta de MVP y generación

**Qué:** hacer explícito qué funcionalidades entran en el MVP y qué se generará en la iteración 3. El control de inclusión del prototipo se mantiene, pero debe mostrar:

- funcionalidades incluidas y excluidas;
- requisitos aprobados por funcionalidad;
- dependencias o pendientes;
- qué se generará y qué no;
- que la generación no equivale a despliegue.

**Responde a:** `NECESIDAD-004-5`.

**Riesgo:** que el usuario crea que todo lo definido se construye. Mitigación: resumen antes de generar y estado visible.

**Validación:** Q27, Q28.

### S10 — Asistente que propone y el usuario aprueba

**Qué:** KOSMO puede proponer actores, funcionalidades, requisitos, supuestos y criterios de aceptación a partir del brief. La propuesta debe mostrarse como borrador editable y requerir aprobación explícita.

**Responde a:** `NECESIDAD-004-6`.

**Riesgo:** que la IA invente información o aplique cambios. Mitigación: marcar supuestos, mostrar origen, no modificar lo confirmado y pedir aprobación.

**Validación:** Q25, Q29.

### S11 — Roadmap de módulos y dependencias

**Qué:** añadir una **pantalla propia** después del descubrimiento del negocio que muestre:

- las specs que componen el producto, presentadas como **módulos**;
- el orden propuesto de construcción;
- las dependencias entre módulos/specs;
- qué módulos están incluidos en el MVP y cuáles quedan para después;
- el estado de cada módulo (borrador, en revisión, aprobado);
- el vínculo con el brief y con las historias.

El roadmap no es un diagrama técnico ni una lista de tareas. Es una vista de producto que ayuda al citizen developer a entender qué se construye, en qué orden y por qué. Las dependencias se muestran como etiquetas o relaciones textuales, no como un grafo obligatorio.

**Responde a:** `NECESIDAD-004-7`, `NECESIDAD-004-5`.

**Riesgo:** que se convierta en un grafo complejo o en una duplicación del story map. Mitigación: mostrar solo dependencias relevantes, usar una lista de módulos con etiquetas de dependencia y no exigir que el usuario dibuje nada.

**Validación:** el PO confirmó en `FUENTE-006` que debe ser una pantalla propia y que las dependencias son entre specs/módulos. Falta validar la solución con citizen developers.

### S12 — Vista previa de implementación con tareas internas

**Qué:** añadir una pantalla posterior a la revisión final que muestre:

- las tareas propuestas desde la parte funcional;
- el agrupamiento por módulo e historia;
- el estado de cada tarea (pendiente, en curso, completada);
- el progreso de la implementación o previsualización;
- una nota de que el despliegue queda para después.

Las tareas son de **solo lectura** para el citizen developer. No se crean, editan ni eliminan desde esta vista; el usuario no define tareas técnicas. La vista previa no genera código ni despliega el producto.

**Responde a:** `NECESIDAD-004-8`, `NECESIDAD-004-5`.

**Riesgo:** que la vista parezca un editor de tareas o prometa despliegue. Mitigación: etiquetar las tareas como propuestas, ocultar acciones de edición y declarar que el despliegue es posterior.

**Validación:** el PO indicó en `FUENTE-006` que la previsualización muestra las tareas en curso y que el usuario no las toca. Falta validar la solución con citizen developers.

## 4. Opciones de formato de requisitos

| Opción | Cómo funciona | Ventaja | Riesgo |
|--------|---------------|---------|--------|
| **A. Ficha estructurada** | El usuario completa los campos de la ficha REQ-KOSMO | Trazabilidad y verificabilidad | Puede sentirse como formulario técnico |
| **B. Historia + criterios** | “Como… quiero… para…” + Dado/Cuando/Entonces | Lenguaje natural y foco en valor | Puede omitir reglas y calidad |
| **C. Lenguaje natural guiado + extracción** | El usuario describe; KOSMO propone la ficha y el usuario corrige | Bajo esfuerzo inicial | Depende de la confianza en la extracción |

La elección no se prescribe: se compara con el PO. Es posible una combinación: narrativa para el primer borrador, ficha para revisar y aprobar.

## 5. Priorización propuesta

| Prioridad | Solución | Motivo |
|-----------|----------|--------|
| P0 | S6 — Brief con mínimo suficiente | Afecta la calidad de todo lo posterior |
| P0 | S7 — Ficha de requisito | Define la unidad de trabajo de la Etapa 2 |
| P0 | S8 — Spec por funcionalidad y trazabilidad | Conecta negocio, requisitos y generación |
| P0 | S11 — Roadmap de módulos y dependencias | Ordena las specs y hace visible qué depende de qué antes de generar; el PO confirmó que debe ser una pantalla propia |
| P1 | S12 — Vista previa de implementación con tareas internas | Muestra el avance sin pedir al usuario que defina tareas técnicas |
| P1 | S9 — Compuerta de MVP y generación | Evita construir o generar de más |
| P2 | S10 — Asistente que propone y el usuario aprueba | Reduce esfuerzo, pero depende de confianza y control |

## 6. Qué no incluye

- Nuevas funcionalidades fuera de KOSMO Lite.
- Diagramas en la fase de requisitos (`FUENTE-001`).
- Coordinación de horarios o reuniones (`FUENTE-001`).
- Rediseño de P-01, P-04 o P-05.
- Cambios en el sistema visual de `FUNDAMENTOS-001`.
- Reconstrucción del prototipo.
- Una decisión definitiva sobre el despliegue; el PO indicó que puede quedar para después, pero la formalización sigue en `INSIGHT-003`.
- Un diagrama técnico de dependencias ni una reconstrucción del story map.
- Un editor de tareas para el citizen developer; las tareas se muestran, no se editan.
- Un formato único obligatorio para todos los usuarios.

## 7. Criterios de aceptación de la propuesta

1. Cada solución se conecta con una necesidad y una pregunta de validación.
2. El PO puede aceptar, rechazar o ajustar cada solución.
3. El brief tiene un mínimo suficiente explícito.
4. El requisito distingue funcional y no funcional.
5. La spec por funcionalidad es trazable a actor, necesidad y MVP.
6. El roadmap es una pantalla propia que muestra módulos, orden, dependencias y relación con el MVP sin exigir un diagrama técnico.
7. La vista previa muestra tareas de solo lectura y no promete despliegue.
8. La generación no se ejecuta sin specs aprobadas.
9. Ninguna solución se envía al prototipo sin `CAMBIO-DISENO` aprobado.

## 8. Relación con el cambio de diseño

`CAMBIO-DISENO-004` materializa las soluciones de brief y requisitos. `CAMBIO-DISENO-005` materializa S11 y S12 (roadmap, módulos y vista previa). **Ninguno debe enviarse a Figma Make** hasta que:

- `GUIA-ENTREVISTA-002` se haya ejecutado y procesado, o el PO haya decidido explícitamente qué preguntas quedan cerradas;
- el PO haya aceptado o ajustado las soluciones;
- el `CAMBIO-DISENO` correspondiente esté aprobado.

## 9. Relaciones

- Necesidad: `NECESIDAD-004`
- Insight: `INSIGHT-004`
- Observación del PO: `FUENTE-003`
- Investigación documental: `FUENTE-004`
- Comparación de frameworks SDD: `FUENTE-005`
- Respuestas del PO: `FUENTE-006`
- Antecedente interno: `FUENTE-002`
- Hallazgo indirecto: `HALLAZGO-006`
- Cambio de diseño: `CAMBIO-DISENO-004`
- Cambio de diseño derivado: `CAMBIO-DISENO-005`
- Instrucción derivada: `INSTRUCCION-PROTO-003`
- Iteración: `ITERACION-005`
- Plan: `PLAN-INVESTIGACION-002`
- Guía: `GUIA-ENTREVISTA-002`
- Pantallas: `PANTALLAS-001`
- Mapa navegacional: `MAPA-NAVEGACION-001`
- Alcance: `MVP`, `STORY-MAP-001`
