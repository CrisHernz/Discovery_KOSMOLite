---
artifact_id: "FUENTE-002"
artifact_type: "source"
title: "Benchmarking y teoría aplicada — claridad de contexto, acciones, estados y compuertas"
version: "0.1.0"
status: documented
created_at: "2026-10-29T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-29T00:00:00Z"
evidence_origin: inferred
sources: []
related_artifacts: ["PLAN-INVESTIGACION-002", "GUIA-ENTREVISTA-002", "OPORTUNIDAD-001", "CAMBIO-DISENO-004", "ITERACION-005", "INSIGHT-002", "INSIGHT-003", "NECESIDAD-003", "HALLAZGO-006", "HALLAZGO-007", "HALLAZGO-008", "HALLAZGO-009"]
tags: ["benchmarking", "teoria", "formularios", "wizard", "estado", "aprobacion", "accesibilidad", "KOSMO"]

source_date: "2026-10-29"
source_channel: "investigación documental en línea"
source_type: "desk_research"
evidence_type: "secondary_synthesis"

approval:
  required: false
  status: not_required
  reviewed_by: null
  reviewed_at: null
  comments: "Síntesis documental para fundamentar opciones de diseño; no es evidencia de usuario ni sustituye la preinvestigación."
  requested_changes: []

change_history: []
---

# FUENTE-002 — Benchmarking y teoría aplicada

> **Naturaleza de la fuente:** investigación documental sobre patrones publicados. No es evidencia de usuario, no prueba que KOSMO sea usable y no sustituye la preinvestigación con `PARTICIPANTE-001`. Las decisiones de alcance siguen siendo del PO.

## 1. Pregunta de investigación

¿Qué patrones y principios documentados pueden ayudar a KOSMO a que un citizen developer:

1. explicite el contexto de su negocio sin sentirse frente a un formulario interminable;
2. entienda qué hace cada acción;
3. distinga **guardar** de **aprobar**;
4. sepa cuándo puede confirmar o avanzar; y
5. pueda corregir sin perder trabajo?

La respuesta se usa para fundamentar las opciones A/B/C y las soluciones S1–S5, no para elegirlas por el PO.

## 2. Método

- Revisión de guías públicas de sistemas de diseño, investigación UX, estándares de accesibilidad y documentación de productos de referencia.
- Criterios de selección: fuente pública y verificable; relación directa con captura estructurada, estados, aprobación o accesibilidad; ausencia de datos personales.
- Fecha de consulta: **2026-10-29**.
- Se distingue **patrón observado** de **inferencia para KOSMO**. La inferencia está marcada como hipótesis.
- No se realizaron pruebas con usuarios ni auditoría de accesibilidad del prototipo.

## 3. Benchmark de patrones

| Referencia | Patrón observado | Qué aporta | Límite o riesgo | Transferencia a KOSMO |
|------------|------------------|------------|-----------------|------------------------|
| **Google Forms** | Secciones, preguntas obligatorias y lógica de salto | Estructura familiar y explícita; permite agrupar por tema | No resuelve por sí solo estados, guardado ni aprobación | Base para la opción **A** y para la compuerta S4 |
| **Typeform** | Una pregunta por pantalla, barra de progreso y lógica | Baja carga visual; el avance se siente conversacional | Más pasos; con ramificaciones el progreso puede parecer no lineal | Base para **B/C**; útil si el PO prefiere bajo esfuerzo |
| **GOV.UK Task list** | Lista de tareas con estado textual y color; se avanza cuando todas están completas | Hace visible qué falta y qué está completo | Los estados no deben parecer botones; requiere disciplina de contenido | Base para S3/S4 y para la señal de completitud |
| **GOV.UK Check answers** | Resumen antes de enviar, con enlaces para cambiar respuestas | Aumenta confianza y reduce errores antes del compromiso | No sustituye la aprobación; es un paso de revisión | Base para S4: resumen antes de confirmar |
| **Shopify Polaris / Save Bar** | Barra contextual de “cambios sin guardar” con Guardar/Descartar y confirmación al salir | Separa edición de compromiso y protege el trabajo | Es un patrón de administración; no define un flujo de aprobación | Base para S3: guardar borrador vs aprobar |
| **Carbon Design System** | Indicadores de estado con color y texto; gris para borrador; evitar más de 5–6 indicadores | Reconocimiento rápido del estado | El color solo no basta; el exceso de indicadores satura | Base para S3: estado persistente y legible |
| **Atlassian Design System** | “Lozenge” y “progress tracker” para estado y posición | Estado visible y consistente en flujos largos | Un estado sin explicación puede convertirse en jerga | Refuerza S3 y la señal de avance |

## 4. Teoría aplicada

| Principio | Qué dice la fuente | Implicación para KOSMO | Fuente |
|-----------|--------------------|------------------------|--------|
| **Estructura, transparencia, claridad y soporte** | Agrupar campos relacionados, explicar lo que se espera y reducir el esfuerzo cognitivo | El contexto debe tener una estructura comprensible, no solo campos | S02 |
| **Wizards para usuarios novatos o procesos poco frecuentes** | Dividir un proceso en pasos ordenados y mostrar solo lo necesario | Un citizen developer puede beneficiarse de pasos guiados, pero el wizard no debe imponer un camino rígido | S01 |
| **Divulgación progresiva** | Diferir opciones avanzadas o poco frecuentes para reducir complejidad | No mostrar todas las reglas y ejemplos a la vez; revelarlos cuando sean relevantes | S03 |
| **Visibilidad del estado del sistema** | Informar qué está pasando y qué ocurrió con la acción | Guardar, aprobar y avanzar deben dejar una señal visible e inmediata | S04 |
| **Reconocer antes que recordar** | Hacer visibles elementos y opciones; evitar memoria innecesaria | Etiquetas textuales y resúmenes persistentes; no depender de iconos ambiguos | S04 |
| **Prevención de errores y control del usuario** | Prevenir el error y permitir salir, deshacer o corregir | Revisión antes de confirmar; opción de volver sin perder el borrador | S04, S08 |
| **Mensajes de estado accesibles** | Los mensajes de estado deben poder determinarse programáticamente | El feedback de guardado/aprobación debe anunciarse, no solo cambiar de color | S11 |
| **Botones deshabilitados** | Un botón deshabilitado puede confundir si no explica por qué | La compuerta no debe depender solo de un botón gris; debe mostrar pendientes y una salida | S05, S06 |
| **Guardar no es comprometer** | La edición en curso se protege con guardar/descartar; el compromiso requiere una acción distinta | “Guardar borrador” y “Aprobar” deben ser acciones separadas y nombradas | S09 |
| **Revisión antes del envío** | Un resumen con opción de cambio reduce errores y aumenta confianza | Antes de confirmar funcionalidades, mostrar un resumen editable | S08 |

## 5. Hipótesis de diseño para la preinvestigación

| ID | Hipótesis | Base | Cómo se valida |
|----|-----------|------|----------------|
| `H-B1` | No hay una opción A/B/C universalmente mejor; la elección depende del modelo mental del PO y del nivel de control que quiera conservar | S01, S02, S03 | Q01–Q04 |
| `H-B2` | La estructura visible y la señal de completitud reducen el contexto faltante, pero demasiados campos aumentan la carga | S02, S06 | Q03–Q04, Q09 |
| `H-B3` | El usuario distingue mejor guardar de aprobar cuando hay dos acciones separadas y un estado persistente | S04, S09, S10 | Q07–Q08 |
| `H-B4` | Una compuerta que solo deshabilita el botón se entiende peor que una que muestra pendientes y permite decidir con información | S05, S06, S08 | Q09 |
| `H-B5` | Preservar el trabajo y permitir volver reduce la percepción de riesgo al probar el flujo | S04, S08, S09 | Q09, Q13 |

> Las hipótesis no son hallazgos. Se validan, se ajustan o se descartan con la sesión y la evidencia resultante.

## 6. Implicaciones para las opciones A/B/C

| Opción | Apoyo documental | Riesgo principal | Qué debe explorar la sesión |
|--------|------------------|------------------|-----------------------------|
| **A. Bloques guiados** | Google Forms por secciones; task list de GOV.UK; wizards de NN/g | Convertirse en un formulario largo y repetitivo | Si el PO valora estructura y revisión; cuántos bloques tolera; qué señal le basta |
| **B. Narrativa + resumen** | Typeform de una pregunta por pantalla; divulgación progresiva | Exigir al PO confiar en una extracción que aún no ha visto funcionar | Si el resumen le da control; qué corregiría; qué evidencia necesita para confiar |
| **C. Híbrido progresivo** | Divulgación progresiva + Typeform + resumen de GOV.UK | Más pasos y cambios de contexto | Si el equilibrio esfuerzo/control compensa; en qué momento quiere el resumen |

**Lectura condicional, no recomendación cerrada:**

- Si el PO prioriza **control y auditabilidad**, A ofrece más estructura.
- Si prioriza **bajo esfuerzo inicial**, B reduce la interacción.
- Si prioriza **equilibrio y corrección**, C combina avance guiado con resumen editable.

La sesión debe elegir con el PO; KOSMO no debe asumir que una opción es superior sin evidencia.

## 7. Implicaciones para S1–S5

| Solución | Fundamento documental | Límite que debe respetar |
|----------|------------------------|--------------------------|
| **S1 — Modelo de análisis del negocio** | Estructura + divulgación progresiva + wizard | No convertir los tres bloques en un formulario obligatorio si el PO prefiere narrativa |
| **S2 — Lenguaje de acciones** | Reconocer antes que recordar; consistencia | No depender de iconos sin texto; la etiqueta final se elige con el PO |
| **S3 — Estado de aprobación persistente** | Visibilidad del estado; save bar; indicadores con texto | No usar solo color; no confundir “guardado” con “aprobado” |
| **S4 — Compuerta de avance** | Task list + check answers + prevención de errores | No bloquear sin explicar; mostrar pendientes y permitir una salida |
| **S5 — Retorno seguro** | Control del usuario; guardar/descartar; revisión | No perder el borrador ni obligar a recordar lo escrito |

## 8. Lo que este benchmark no permite afirmar

- Que una opción sea la preferida por el PO.
- Que el prototipo actual sea usable o accesible.
- Que los patrones de otras herramientas funcionen igual en KOSMO.
- Que la implementación de Figma Make reproduzca estos patrones sin instrucción explícita.
- Que la investigación documental cierre la iteración 1; solo informa las opciones que se validarán.

## 9. Fuentes consultadas

| ID | Fuente | Uso en este documento | URL |
|----|--------|----------------------|-----|
| S01 | Nielsen Norman Group — *Wizards: Definition and Design Recommendations* (2017) | Wizards, pasos, usuarios novatos | https://www.nngroup.com/articles/wizards/ |
| S02 | Nielsen Norman Group — *Few Guesses, More Success: 4 Principles to Reduce Cognitive Load in Forms* (2025) | Estructura, transparencia, claridad y soporte | https://www.nngroup.com/articles/4-principles-reduce-cognitive-load/ |
| S03 | Nielsen Norman Group — *Progressive Disclosure* (2006) | Diferir opciones secundarias | https://www.nngroup.com/articles/progressive-disclosure/ |
| S04 | Nielsen Norman Group — *10 Usability Heuristics for User Interface Design* (1994; revisado 2024) | Estado, control, prevención de errores, reconocimiento | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| S05 | Nielsen Norman Group — *Why Disabled Buttons Hurt UX (and How to Fix Them)* (2025) | Riesgo de botones deshabilitados | https://www.nngroup.com/videos/why-disabled-buttons-hurt-ux-and-how-to-fix-them/ |
| S06 | GOV.UK Design System — *Task list* | Estados de tarea y avance | https://design-system.service.gov.uk/components/task-list/ |
| S07 | GOV.UK Design System — *Complete multiple tasks* | Completitud y decisión del usuario | https://design-system.service.gov.uk/patterns/complete-multiple-tasks/ |
| S08 | GOV.UK Design System — *Check answers* | Resumen y cambio antes de enviar | https://design-system.service.gov.uk/patterns/check-answers/ |
| S09 | Shopify — *Save Bar API* | Cambios sin guardar, guardar/descartar, salida | https://shopify.dev/docs/api/app-home/apis/user-interface-and-interactions/save-bar-api |
| S10 | Carbon Design System — *Status indicators* | Estado con color y texto; borrador | https://carbondesignsystem.com/patterns/status-indicator-pattern |
| S11 | W3C WAI — *Understanding Success Criterion 4.1.3: Status Messages* | Accesibilidad del feedback de estado | https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html |
| S12 | Typeform — *Activate the Progress bar* | Progreso y efecto de las ramificaciones | https://help.typeform.com/hc/en-us/articles/360051557892-Activate-the-Progress-bar |
| S13 | Typeform — *How to add multiple questions to a form page* | Una pregunta por pantalla / página | https://help.typeform.com/hc/en-us/articles/38099463383188-How-to-add-multiple-questions-to-a-form-page |
| S14 | Google Forms Help — *Edit your form* | Secciones y preguntas obligatorias | https://support.google.com/docs/answer/2839737 |
| S15 | Google Forms Help — *Show questions based on answers* | Lógica de salto | https://support.google.com/docs/answer/141062 |

## 10. Relaciones

- Informa el plan: `PLAN-INVESTIGACION-002`.
- Informa la guía: `GUIA-ENTREVISTA-002`.
- Fundamenta las soluciones: `OPORTUNIDAD-001`.
- Informa el borrador de cambio: `CAMBIO-DISENO-004`.
- Se usa en la iteración: `ITERACION-005`.
- No sustituye `SESION-PRUEBA-001`, `HALLAZGO-006`–`009` ni la preinvestigación.
