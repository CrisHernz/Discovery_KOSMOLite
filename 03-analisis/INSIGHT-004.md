---
artifact_id: "INSIGHT-004"
artifact_type: "insight"
title: "El brief de tres bloques, el requisito genérico y la falta de roadmap no alcanzan para generar software desde el negocio"
version: "0.3.0"
status: "draft"
created_at: "2026-10-30T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-05T00:00:00Z"
evidence_origin: "mixed"
sources: ["FUENTE-003", "FUENTE-004", "FUENTE-005", "FUENTE-006", "HALLAZGO-006"]
related_artifacts: ["FUENTE-003", "FUENTE-004", "FUENTE-005", "FUENTE-006", "HALLAZGO-006", "ITERACION-005", "PLAN-INVESTIGACION-002", "GUIA-ENTREVISTA-002", "NECESIDAD-004", "OPORTUNIDAD-002", "CAMBIO-DISENO-004", "CAMBIO-DISENO-005", "INSTRUCCION-PROTO-003", "PANTALLAS-001"]
tags: ["insight", "brief", "requisitos", "citizen-developer", "spec-driven", "KOSMO"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Síntesis de una observación del PO y de investigación documental (FUENTE-004, FUENTE-005); no es un hallazgo validado. Requiere revisión y validación en la entrevista."
  requested_changes: []

change_history:
  - version: "0.3.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorpora FUENTE-006: el PO confirma el roadmap como pantalla propia, los módulos con overview, la aprobación por funcionalidad y la vista previa con tareas internas. La brecha sigue siendo una síntesis, no una validación con citizen developers."
    previous_status: "draft"
  - version: "0.2.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorpora FUENTE-005 y se amplía la brecha: además del brief y del requisito, falta un roadmap de specs que los conecte y ordene. Se añaden implicaciones y límites."
    previous_status: "draft"
---

# INSIGHT-004 — El brief de tres bloques, el requisito genérico y la falta de roadmap no alcanzan

## 1. Declaración

La Etapa 1 necesita un **brief de negocio más completo y jerarquizado** que los tres bloques visibles (público, problema y reglas); la Etapa 2 necesita un **formato de requisitos diseñado para un citizen developer**: fácil de escribir y revisar, pero con la estructura suficiente para distinguir requisitos funcionales y no funcionales, verificar su cumplimiento y conectarlos con la generación de software basada en specs. Entre ambas falta un **roadmap de specs** que haga explícitos la unidad de trabajo, el orden y las dependencias, porque ningún framework SDD lo ofrece como artefacto estándar.

## 2. Evidencia de origen

| Fuente | Señal | Lectura |
|--------|-------|---------|
| `FUENTE-003` | El PO afirma que la separación de los tres bloques es correcta, pero “faltaba información”; propone visión, contexto/espacio, actores, propuesta de valor, metas, reglas de negocio y alcance | La Etapa 1 requiere un brief más amplio y un mínimo suficiente explícito |
| `FUENTE-003` | El PO valida actor → funcionalidad → requisitos y pide distinguir funcionales y no funcionales | La jerarquía se conserva; el formato de requisito es el objeto de investigación |
| `FUENTE-003` | El PO relaciona los requisitos con spec-driven development, el MVP y la generación de la iteración 3 | La spec por funcionalidad puede ser la unidad de trazabilidad |
| `FUENTE-004` | Los marcos de visión, análisis de negocio e ingeniería de requisitos coinciden en visión, problema, actores, valor, metas, reglas, alcance y restricciones | Existe base documental para un brief ampliado, pero no un formato único |
| `FUENTE-004` | Los formatos de requisitos varían en estructura, facilidad y verificabilidad; la SDD aporta criterios de aceptación y trazabilidad, pero también riesgos de sobrecarga | Se deben comparar opciones, no imponer una |
| `FUENTE-005` | Spec Kit, Kiro y OpenSpec parten de una spec o cambio; el brief de negocio y el roadmap de specs no son artefactos estándar. Las dependencias suelen vivir en tareas o historias | El roadmap es un aporte de KOSMO y debe diseñarse como paso propio, no presentarse como práctica estándar |
| `FUENTE-005` | Kiro usa EARS de forma nativa; Spec Kit y OpenSpec usan escenarios y criterios de aceptación; Böckeler advierte sobre carga y fuga técnica | La verificabilidad tiene base documental, pero la interfaz debe traducirla y plegar el detalle |
| `FUENTE-006` | El PO indica que el roadmap debe ser una pantalla propia después del descubrimiento y que las specs se presentan como módulos con dependencias | El roadmap deja de ser una hipótesis de pantalla y se convierte en una decisión de producto del PO |
| `FUENTE-006` | El PO pide un overview dentro de cada módulo y la aprobación por funcionalidad/spec; las tareas son internas y no las define el usuario | La brecha se concreta en la jerarquía módulo → historias → requisitos → tareas |
| `HALLAZGO-006` | En la sesión previa, el contexto fue insuficiente y se mezclaron público y problema | Evidencia indirecta que refuerza la necesidad de estructura y señal de suficiencia |

## 3. Interpretación

Hay dos brechas relacionadas, pero distintas:

### 3.1 Brecha del brief

La Etapa 1 no falla solo por falta de campos. Falla porque no está claro:

- cuál es el **mínimo suficiente** para aprobar el negocio;
- cómo se relacionan los tres bloques visibles con las secciones del documento;
- qué información es **confirmada** y cuál es **supuesto**;
- qué señal indica que el brief está listo para pasar a requisitos.

Añadir ítems sin resolver esto puede convertir la etapa en un formulario más largo sin mejorar la comprensión.

### 3.2 Brecha del requisito

La Etapa 2 tiene la jerarquía correcta, pero el requisito actual:

- no distingue de forma visible entre funcional y no funcional;
- no siempre obliga a un criterio de aceptación verificable;
- no muestra con claridad qué spec se generará ni qué parte entra en el MVP;
- puede quedar en lenguaje natural sin estructura suficiente para construir software de calidad.

El citizen developer necesita un formato que **no le exija hablar como ingeniero**, pero que produzca información que un proceso de generación pueda usar y verificar.

### 3.3 Brecha del roadmap

Entre el brief y la spec falta una pieza que el flujo del PO sí incluye: el **roadmap de specs con dependencias**. Los frameworks revisados no lo ofrecen como artefacto propio; ordenan tareas o historias, pero no muestran qué specs deben construirse, en qué orden y qué depende de qué. Sin esa vista, el usuario puede completar un brief y una spec sin saber si el conjunto tiene sentido o si el MVP está bien acotado.

La brecha no se resuelve añadiendo otro formulario. Se resuelve con una vista simple de specs, dependencias y estado, conectada al brief y al MVP.

El PO confirmó el 2026-11-05 que esa vista debe ser una **pantalla propia**, no una pestaña de la pantalla de negocio. Cada módulo debe incluir un overview, las historias y los requisitos; la aprobación se hace por funcionalidad/spec y las tareas se muestran solo al final, en la implementación o la previsualización. La confirmación del PO reduce la ambigüedad de producto, pero no valida la solución con citizen developers.

## 4. Nivel de confianza

**Medio.** La definición del PO es directa y la investigación documental es consistente; la validación con citizen developers sigue ausente. La relación entre el formato y la calidad del software generado es una hipótesis.

## 5. Supuestos

- El PO puede evaluar qué información le resulta suficiente para explicar su negocio.
- El citizen developer prefiere lenguaje simple, pero acepta estructura si se presenta con ejemplos y divulgación progresiva.
- La generación de software se beneficia de requisitos con criterios de aceptación verificables.
- La spec por funcionalidad es una unidad viable para KOSMO.
- El despliegue sigue siendo una decisión separada de la generación.

## 6. Implicaciones

- La investigación debe separar **contenido del brief**, **formato del requisito** y **roadmap de specs**.
- La entrevista debe comparar opciones de brief y de requisito, no preguntar solo “¿qué falta?”.
- El brief debe tener un mínimo suficiente y una señal de completitud.
- El roadmap debe mostrar specs, orden, dependencias y relación con el MVP sin convertirse en un diagrama técnico.
- El requisito debe distinguir tipo, condición, comportamiento, resultado y criterio de aceptación.
- La trazabilidad debe conectar brief → roadmap → spec → historia → requisito → MVP → generación.
- Cualquier cambio al prototipo requiere decisión del PO y un `CAMBIO-DISENO` aprobado.

## 7. Limitaciones

- No es evidencia de usabilidad.
- `FUENTE-003` es una observación de una sola persona con rol dual PO/usuario.
- `FUENTE-004` es investigación secundaria, no validación con citizen developers.
- `FUENTE-005` es investigación secundaria y comparativa; no valida el roadmap con el PO ni con citizen developers.
- `FUENTE-006` registra una respuesta directa del PO; confirma decisiones de producto, no usabilidad ni adopción por citizen developers.
- `HALLAZGO-006` pertenece a otra sesión y se usa como evidencia indirecta.
- El formato REQ-KOSMO es una propuesta, no un estándar adoptado.
- El roadmap es una propuesta de KOSMO; ningún framework revisado lo ofrece como artefacto estándar.
- El PO indicó que el despliegue puede quedar para después y que el alcance actual llega a la previsualización; la formalización en `MVP`/`STORY-MAP-001` sigue pendiente (`INSIGHT-003`).

## 8. Relaciones

- Observación del PO: `FUENTE-003`
- Investigación documental: `FUENTE-004`
- Comparación de frameworks SDD: `FUENTE-005`
- Respuestas del PO: `FUENTE-006`
- Hallazgo indirecto: `HALLAZGO-006`
- Iteración: `ITERACION-005`
- Plan: `PLAN-INVESTIGACION-002`
- Guía: `GUIA-ENTREVISTA-002`
- Necesidad: `NECESIDAD-004`
- Oportunidad: `OPORTUNIDAD-002`
- Cambio de diseño: `CAMBIO-DISENO-004`
- Cambio de diseño derivado: `CAMBIO-DISENO-005`
- Instrucción derivada: `INSTRUCCION-PROTO-003`
- Pantallas: `PANTALLAS-001`
