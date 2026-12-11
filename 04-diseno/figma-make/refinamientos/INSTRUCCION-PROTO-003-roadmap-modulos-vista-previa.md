---
artifact_id: "INSTRUCCION-PROTO-003"
artifact_type: "figma_make_instruction"
title: "Actualización — brief, roadmap de módulos, detalle de requisitos y vista previa de implementación"
version: "0.4.0"
status: draft
operation_mode: "update"
target_tool: "figma_make"
source_foundations: "FUNDAMENTOS-001"
source_screens: "PANTALLAS-001"
source_navigation_map: "MAPA-NAVEGACION-001"
related_changes: ["CAMBIO-DISENO-004", "CAMBIO-DISENO-005", "CAMBIO-DISENO-006"]
supersedes: "INSTRUCCION-PROTO-002"
superseded_by: "INSTRUCCION-PROTO-004"
source_prototype_id: "PROTOTIPO-001"
source_prototype_version: "0.1.0"
source_prototype_reference: "[Pendiente — Figma Make]"
target_prototype_version: "0.2.0"
created_at: "2026-11-05T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-11T00:00:00Z"
copied_at: null
copied_by: null
external_result_reference: null

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Documento histórico. La actualización vigente es INSTRUCCION-PROTO-004, alineada con CAMBIO-DISENO-006. No copiar esta versión en Figma Make."
  requested_changes: []

change_history:
  - version: "0.4.0"
    changed_at: "2026-11-11T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se marca como reemplazada por INSTRUCCION-PROTO-004. Se conserva como historial del flujo P-03 ⇄ P-04 y P-05 overlay."
    previous_status: "draft"
  - version: "0.3.0"
    changed_at: "2026-11-07T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se añade la estructura del documento de comprensión del negocio (6 mínimos + 2 recomendados + 1 opcional), el flujo P-03 ⇄ P-04 y P-03 → P-05, la jerarquía módulo → funcionalidad → historia → requisito → tarea y el checklist actualizado de la revisión final."
    previous_status: "draft"
  - version: "0.2.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se añade el contexto de transformación del prototipo actual, la preservación del contenido de P-03/P-04 y la compuerta de preparación para la prueba de usabilidad."
    previous_status: "draft"
  - version: "0.1.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se prepara la actualización selectiva para roadmap de módulos, detalle del módulo con requisitos EARS y vista previa de implementación con tareas de solo lectura."
    previous_status: "draft"
---

# Actualización — Roadmap, módulos y vista previa

> **Documento histórico.** Fue reemplazado por `INSTRUCCION-PROTO-004` v0.1.0. No copiar este bloque en Figma Make. Se conserva para trazabilidad del flujo P-03 ⇄ P-04 y P-05 overlay.

## Cómo usar este artefacto

1. **No usar este bloque.** La instrucción vigente es `INSTRUCCION-PROTO-004`.
2. Se conserva solo como historial; el bloque copiable siguiente no debe pegarse en Figma Make.
3. No copies la sección `NO COPIAR`: es el registro interno del cambio.
4. Antes de aprobar, verifica que el bloque no contenga IDs internos ni rutas del repositorio.
5. El cambio se aplica sobre el prototipo existente; no se reconstruye.

---

# Bloque copiable para Figma Make

--- COPIAR DESDE AQUÍ ---

# Actualización del prototipo en Figma Make — Roadmap, módulos y vista previa

Trabaja sobre el prototipo existente de KOSMO en Figma Make. No lo reconstruyas ni crees una versión nueva. Conserva el diseño visual, la navegación y los estados actuales; actualiza solo lo que se indica.

## 1. Estado actual que debes conservar

- **Pantalla principal de proyectos:** listado de proyectos, creación y continuación de un proyecto.
- **Comprender el negocio:** documento de contexto con 13 secciones, wizard, popups de definición y panel de IA inferior. Conserva la estructura visual; actualiza el contenido del documento como se indica.
- **Segunda etapa actual, “Lo que hará la aplicación”:** contiene actores, funcionalidades, alcance y requisitos. No la borres; es la base del nuevo roadmap.
- **Tercera etapa actual, “Validar el comportamiento”:** contiene escenarios, reglas, especificaciones y revisión. No la borres; su contenido se conserva en el detalle del módulo.
- **Revisión final:** es un overlay/modal de checklist, pendientes, resultado futuro y acciones de confirmación. No la conviertas en una cuarta etapa.
- **Flujo actual:** P-01 Proyectos → P-02 Comprender el negocio → segunda etapa (lo que hará la aplicación) → tercera etapa (validar el comportamiento) → overlay de revisión final.
- **Navegación:** sidebar persistente, wizard de tres etapas, navegación por estado sin rutas URL y retornos sin pérdida de trabajo.
- **Estados:** guardado, validación, error, carga, vacío y éxito.
- **Sistema visual:** colores, tipografía, espaciado, radios, sombras y accesibilidad ya definidos.
- **Panel de IA y popups:** estados de propuesta, confirmación, error y pendiente.

## 2. Antes de cambiar: transforma sin perder contenido

El prototipo actual tiene un documento de negocio, dos etapas de definición y un overlay de revisión. No los reemplaces con pantallas vacías.

- **Comprender el negocio → brief con mínimo suficiente:** conserva la estructura visual y las 13 secciones actuales, pero organízalas en 6 bloques mínimos, 2 recomendados y 1 opcional. Las 13 secciones se reubican o se transforman en el panel de preguntas abiertas; no se elimina contenido.
- **Segunda etapa → roadmap:** usa las funcionalidades existentes como módulos del roadmap. Conserva actores, alcance y requisitos y reubícalos en el detalle del módulo. No inventes módulos que no existan en los datos actuales.
- **Tercera etapa → detalle del módulo:** conserva los escenarios, reglas y especificaciones actuales como sección de validación dentro del detalle. No los elimines ni los dupliques.
- **Revisión final:** sigue siendo un overlay. Solo añade el acceso a la vista previa.
- **Vista previa:** es una pantalla nueva posterior a la revisión final; no reemplaza la revisión final.
- **Contenido sin equivalente:** si algo no encaja en la nueva estructura, mantenlo visible en una sección “Validación” del módulo y registra la decisión; no lo borres.

## 3. Cambios solicitados

1. **Comprender el negocio — documento con mínimo suficiente:** conserva la estructura visual y actualiza el documento a **9 bloques**:
   - **6 mínimos:** Visión y propósito; Problema y necesidad; Público y actores; Propuesta de valor; Reglas de negocio; Alcance de la primera versión, tner en cuenta que bloque va por separado en este caso el publico y actores son diferentes no puede haber --y---. Todo por individual
   - **2 recomendados:** Metas y señales de éxito; Restricciones y supuestos.
   - **1 opcional:** Contexto y glosario.
   Cada bloque muestra su pregunta guía, una respuesta breve, su estado (`Confirmado`, `Supuesto` o `Pendiente`), su origen (`Usuario`, `KOSMO` o `Documento`) y una acción de edición. Las preguntas abiertas se muestran en un panel derivado; no son una sección aparte. Las 13 secciones actuales se reubican o se transforman en ese panel; no se elimina contenido.
   Añade un panel de suficiencia: “X de 6 bloques mínimos completos”, “2 recomendados” y “1 opcional”. “Aprobar y continuar” solo se habilita con **6 de 6 bloques mínimos completos**; los pendientes no críticos solo se permiten en bloques recomendados u opcionales. Separa “Guardar borrador” de “Aprobar y continuar”. Editar después de aprobar devuelve el documento a `En revisión`.

2. **Segunda etapa — Roadmap de módulos:** conviértela en una pantalla propia posterior a “Comprender el negocio”. Usa las funcionalidades existentes como módulos; no inventes módulos nuevos. Debe mostrar los módulos del sistema en orden propuesto. Cada módulo debe incluir:
   - nombre y propósito breve;
   - origen en el brief: bloque o actor del que se deriva; si falta, “Sin origen registrado”;
   - razón por la que está en el MVP; si falta, “Sin justificación registrada”;
   - estado: no iniciado, en definición, en revisión, aprobado o requiere revisión;
   - dependencias: “Depende de: [módulo]”, “Habilita: [módulo]” o “Sin dependencias”;
   - avance: funcionalidades aprobadas / total e historias definidas / total;
   - marca de MVP o “después”.
   Explica el criterio de orden —dependencias, luego MVP, luego valor para el flujo principal— sin fechas, esfuerzo, costos ni cronograma. Las dependencias se muestran como etiquetas o relaciones textuales entre módulos; no crees un grafo ni un diagrama técnico. Al seleccionar un módulo, se abre su detalle. Si el brief cambia, marca los módulos afectados como “Requiere revisión”.

3. **Tercera etapa — Detalle del módulo:** muestra el módulo seleccionado con:
   - un **overview** breve: propósito, problema/actor, razón MVP, origen en el brief y qué incluye o no;
   - sus **funcionalidades/specs**, que son la unidad de aprobación;
   - sus **historias**, dentro de cada funcionalidad;
   - los **requisitos** de cada historia;
   - los **criterios de aceptación**.
   Cada requisito debe mostrar **todos los campos visibles**: patrón EARS, tipo funcional/no funcional, actor, funcionalidad, historia, condición o disparador, comportamiento esperado, resultado observable, criterio de aceptación, prioridad, estado y origen. El patrón EARS se muestra como una etiqueta (por ejemplo, “evento”, “estado”, “comportamiento no deseado”, “característica opcional”, “ubicuo”). No inventes “cinco estados EARS”: los patrones son clases de requisito, no estados de la interfaz.
   Conserva escenarios, reglas y especificaciones actuales en una sección **Validación del módulo**; no los dupliques ni los elimines. Las tareas no se muestran ni se editan aquí.

4. **Aprobación por funcionalidad:** permite aprobar cada funcionalidad/spec. El módulo muestra el estado agregado y el avance. Las historias y los requisitos heredan el estado de la funcionalidad; no uses las tareas como unidad de aprobación. Si se edita una funcionalidad aprobada, vuelve a “En revisión” y el módulo pierde el estado “Aprobado” hasta que se revise.

5. **Revisión final:** conserva la estructura visual del overlay, pero actualiza el checklist a: negocio aprobado; roadmap revisado; módulos MVP aprobados; funcionalidades aprobadas; sin pendientes críticos; vista previa disponible. Añade la acción **Ver vista previa** solo cuando todos los módulos MVP estén aprobados; si no, muéstrala deshabilitada con la razón. No conviertas el overlay en una cuarta etapa.

6. **Vista previa de implementación:** crea una pantalla posterior a la revisión final. Debe mostrar:
   - las tareas propuestas por KOSMO, agrupadas por módulo, funcionalidad e historia;
   - el estado de cada tarea: pendiente, en curso o completada;
   - el progreso general y por módulo;
   - una nota visible: “Las tareas las propone KOSMO; no se editan”.
   Las tareas son de **solo lectura**. No permitas crearlas, editarlas, eliminarlas ni reordenarlas. No muestres dependencias entre tareas.

7. **Despliegue:** la vista previa es el límite actual. No incluyas botón de publicar, URL desplegada ni promesa de despliegue. Muestra: “El despliegue queda para una etapa posterior”.

8. **Navegación:** el flujo debe ser: Comprender el negocio → Roadmap de módulos ⇄ Detalle del módulo; desde el roadmap se llega a la Revisión final cuando todos los módulos MVP estén aprobados; desde la revisión se abre la Vista previa. Conserva los retornos y el trabajo escrito al volver atrás.

## 4. Dónde aplicarlo

- **En Comprender el negocio:** conserva la estructura visual, el sidebar, los popups y el panel de IA; actualiza el documento a 9 bloques, añade el panel de suficiencia y separa “Guardar borrador” de “Aprobar y continuar”.
- **En la segunda etapa actual:** transforma “Lo que hará la aplicación” en el roadmap. Conserva el encabezado, el sidebar, el panel de IA y los popups; reutiliza las funcionalidades existentes como módulos y añade origen en el brief, razón MVP, estado, dependencias, avance y criterio de orden.
- **En la tercera etapa actual:** transforma “Validar el comportamiento” en el detalle del módulo. Conserva escenarios, reglas y especificaciones en una sección de validación; añade overview, funcionalidades, historias, requisitos y criterios.
- **En la revisión final:** es un overlay; actualiza el checklist y añade el acceso a la vista previa, sin cambiar su estructura visual.
- **En una pantalla nueva:** crea la vista previa después de la revisión final, agrupada por módulo, funcionalidad e historia.
- **En la navegación:** actualiza el flujo y los estados sin introducir rutas URL ni una cuarta etapa.

## 5. Comportamiento esperado

- El documento de negocio muestra el mínimo suficiente, distingue Confirmado/Supuesto/Pendiente y no permite aprobar con bloques mínimos vacíos.
- El roadmap se entiende como una vista de producto, no como un diagrama técnico.
- Las dependencias se leen entre módulos, nunca entre tareas.
- Cada módulo muestra su origen en el brief, su razón MVP, su overview y su avance.
- Las funcionalidades/specs son la unidad de aprobación; el módulo muestra el estado agregado.
- Los requisitos muestran todos los campos EARS visibles y distinguen funcional/no funcional.
- La revisión final refleja negocio, roadmap, módulos y funcionalidades aprobadas.
- La vista previa muestra tareas y progreso, sin edición.
- El despliegue no aparece como acción disponible.
- Al volver atrás, no se pierde el trabajo.
- Si no hay módulos, historias, requisitos o tareas, se muestra un estado vacío claro; no se inventan datos.
- El contenido actual de Comprender el negocio, la segunda y la tercera etapa se conserva; la transformación no elimina secciones, actores, funcionalidades, alcance, requisitos, escenarios, reglas ni especificaciones.
- La revisión final sigue siendo un overlay y el wizard conserva tres etapas; la vista previa es una pantalla posterior.

## 6. Qué no debes cambiar

- No rediseñes la pantalla principal de proyectos.
- No rediseñes la estructura visual de Comprender el negocio; solo actualiza el contenido del documento, sus estados y sus acciones.
- No cambies la estructura visual de la revisión final; solo actualiza el checklist y añade el acceso a la vista previa.
- No cambies colores, tipografía, espaciado, radios, sombras ni accesibilidad.
- No elimines el panel de IA, los popups ni los estados existentes.
- No elimines las 13 secciones actuales de Comprender el negocio: reubícalas o transfórmalas en el panel de preguntas abiertas.
- No elimines actores, funcionalidades, alcance, requisitos, escenarios, reglas ni especificaciones del contenido actual.
- No conviertas la revisión final en una cuarta etapa del wizard.
- No agregues despliegue, URL, publicación, rutas ni edición de tareas.
- No agregues funcionalidades, módulos, métricas, plazos, fechas, costos ni datos no solicitados.
- No reconstruyas el prototipo desde cero.

## 7. Criterios de aceptación

- [ ] Comprender el negocio muestra 6 bloques mínimos, 2 recomendados y 1 opcional; el mínimo suficiente es visible.
- [ ] Cada bloque distingue Confirmado, Supuesto y Pendiente, muestra su origen y se puede editar sin perder el resto.
- [ ] “Aprobar y continuar” solo se habilita con 6 de 6 bloques mínimos completos; los pendientes no críticos solo se permiten en bloques recomendados u opcionales.
- [ ] Guardar borrador y aprobar se distinguen; editar después de aprobar devuelve el documento a “En revisión”.
- [ ] Las 13 secciones actuales se conservan en la nueva estructura o en el panel de preguntas abiertas.
- [ ] El roadmap aparece como pantalla propia después de Comprender el negocio.
- [ ] Cada módulo muestra propósito, origen en el brief, razón MVP, estado, dependencias, avance y marca de MVP.
- [ ] Las dependencias se leen entre módulos/specs, no entre tareas.
- [ ] El detalle del módulo muestra overview, funcionalidades/specs, historias, requisitos y criterios de aceptación.
- [ ] El requisito muestra todos los campos EARS visibles y el patrón como etiqueta.
- [ ] La aprobación por funcionalidad se distingue del estado agregado del módulo.
- [ ] La revisión final refleja negocio, roadmap, módulos y funcionalidades aprobadas.
- [ ] La vista previa muestra tareas agrupadas por módulo, funcionalidad e historia, y su progreso.
- [ ] Las tareas son de solo lectura.
- [ ] No hay despliegue ni promesa de URL.
- [ ] La pantalla principal de proyectos, la estructura visual de Comprender el negocio, la revisión final y el sistema visual se conservan.
- [ ] La revisión final sigue siendo un overlay y el wizard conserva tres etapas.
- [ ] El contenido actual de negocio, segunda y tercera etapa se conserva y se reubica; no se eliminó.
- [ ] Los estados vacíos de módulos, funcionalidades, historias, requisitos y tareas son claros y no inventan datos.
- [ ] La navegación conserva el trabajo al volver atrás.

## 8. Entrega

- Actualiza solo las pantallas y los comportamientos indicados.
- Conserva la navegación, los datos y los estados existentes.
- Incluye una lista de correspondencia: contenido actual → nuevo lugar (por ejemplo, “idea/objetivo → Visión y propósito”, “problema/cómo funciona hoy → Problema y necesidad”, “funcionalidad actual → módulo del roadmap”, “escenario actual → validación del módulo”).
- Al terminar, resume qué cambiaste, confirma qué conservaste y señala cualquier contenido que no pudo reubicarse.
- No afirmes que el producto está desplegado ni que las tareas se pueden editar.

--- FIN ---

---

# NO COPIAR — Registro interno del cambio

## 1. Solicitud original

```text
para la parte de roadmap debe ser una pantalla propia, pues sí, una vez se haga el descubrimiento del producto se debe dar un roadmap con las specs, ya que bueno, la dependencia obviamente debe ser las specs, en este caso llamándolas de diferente manera, como módulos que va a tener el sistema, donde dentro de cada módulo obviamente va a haber historias y una vez definidas todas esas historias se pasaría a la implementación, donde se previsualizaría las tareas que se están completando en ese caso, pero las tareas realmente pues se las propondría desde la parte funcional, el usuario no debería tocar eso realmente.

Y el overview viene dentro de cada módulo obviamente y pues nos daría un resumen rápido. Entonces esto permitiría tener una mejor trazabilidad principalmente.

Y qué campos el EAR, en este caso el usuario, el citizen developer, debería poder visualizar todos los campos, no sé si se refiere a los cinco estados o las clases de los EARs.

Los módulos se aprueban por funcionalidad o por historia. Se aprobarían pues por las specs, se aprueban por funcionalidad o historia. En este caso el módulo se aprobaría por funcionalidades, dentro de cada funcionalidad debería estar una historia, muchas historias dentro de historias, de cada historia pues habría tareas, un montón de tareas.

el despliegue entre el MVP puede quedar para después, de momento se tendría hasta la previsualización.

En este caso, la evidencia documental sería la comprensión del negocio, después el roadmap que vamos a llevar y después sería cada una de las funcionalidades con sus historias correspondientes y dentro de cada historia, pues los requisitos y los criterios de aceptación. Las tareas ya al momento de la implementación o de una cuando vamos a pasar a la previsualización como una lista de tareas, las cuales se van a ir completando en la creación que se vayan presentando eso, ya que el usuario no va a definir tareas por su capacidad en este caso técnica, ya que es un sitio sin developer.
```

## 2. Interpretación y supuestos

- El roadmap es una pantalla propia, no una pestaña de “Comprender el negocio”.
- El brief se organiza en 6 bloques mínimos, 2 recomendados y 1 opcional; el mínimo suficiente se muestra y la aprobación exige 6/6.
- “Specs” y “módulos” se usan como el mismo nivel; cada módulo contiene funcionalidades/specs, y cada funcionalidad contiene historias.
- Cada módulo tiene un overview y un estado agregado; la aprobación es por funcionalidad/spec.
- Las tareas se proponen desde la parte funcional y se muestran en la vista previa; el usuario no las edita.
- El despliegue queda fuera de esta ronda; la previsualización es el límite.
- “Todos los campos EARS” se interpreta como mostrar el patrón y los campos del requisito, no inventar cinco estados. La ambigüedad queda registrada.
- El contenido actual de negocio, segunda y tercera etapa se transforma, no se descarta: 13 secciones → 9 bloques + panel de preguntas; funcionalidades → módulos; actores, alcance y requisitos → detalle; escenarios, reglas y especificaciones → validación del módulo.
- No se añade una cuarta etapa: P-05 sigue siendo un overlay y P-06 es una pantalla posterior.
- Los módulos se derivan de las funcionalidades existentes; si faltan datos, se usa un estado vacío, no datos inventados.

## 3. Pantallas afectadas y preservadas

| Pantalla | Acción |
|----------|--------|
| P-01 Página principal de proyectos | Preservada |
| P-02 Comprender el negocio | Estructura visual preservada; contenido del brief actualizado a 9 bloques, mínimo suficiente y estados Confirmado/Supuesto/Pendiente |
| P-03 Lo que hará la aplicación | Evoluciona a Roadmap de módulos; funcionalidades existentes → módulos; actores, alcance y requisitos se reubican en el detalle |
| P-04 Validar el comportamiento | Evoluciona a Detalle del módulo; escenarios, reglas y especificaciones se conservan como validación |
| P-05 Revisión final | Overlay preservado; checklist actualizado y acceso a la vista previa |
| P-06 Vista previa de implementación | Nueva pantalla posterior a la revisión final |

## 4. Registro de cambios

| Campo | Valor |
|-------|-------|
| **Cambios de diseño** | `CAMBIO-DISENO-004` (brief) y `CAMBIO-DISENO-005` (roadmap, módulos y vista previa) |
| **Instrucción anterior** | `INSTRUCCION-PROTO-002` v1.0.0 (legado Magic Patterns) |
| **Instrucción nueva** | `INSTRUCCION-PROTO-003` v0.3.0 |
| **Prototipo objetivo** | `PROTOTIPO-002` v0.2.0 |
| **Herramienta** | Figma Make |
| **Estado** | draft |
| **Aprobación** | Pendiente |
| **Verificación** | Pendiente |

## 5. Verificación antes de aprobar

- [ ] El bloque copiable no contiene IDs internos.
- [ ] El bloque copiable no contiene rutas del repositorio.
- [ ] Se conservan P-01, la estructura visual de P-02, P-05 y el sistema visual.
- [ ] No se solicita reconstrucción ni rediseño general.
- [ ] No se incluye despliegue ni edición de tareas.
- [ ] `CAMBIO-DISENO-004` y `CAMBIO-DISENO-005` están registrados.
- [ ] La ambigüedad Q-SDD-04 está marcada y no se presenta como decidida.
- [ ] El bloque copiable explica cómo transformar el brief, P-03 y P-04 sin perder contenido.
- [ ] El bloque copiable conserva P-05 como overlay y no añade una cuarta etapa.
- [ ] El bloque copiable incluye el mínimo suficiente de P-02 y las compuertas del flujo.
- [ ] La compuerta de prueba (`PLAN-PRUEBA-002` después del prototipo actualizado) está registrada.

## 6. Preguntas abiertas

- ¿El PO aprueba los 9 bloques del brief y el mínimo de 6 bloques para avanzar?
- ¿“Todos los campos EARS” significa el patrón y los campos del requisito, o el PO se refería a otra cosa?
- ¿La aprobación es por funcionalidad/spec o por historia? La interpretación adoptada es por funcionalidad/spec.
- ¿El módulo contiene una o varias funcionalidades/specs? La interpretación adoptada es que contiene funcionalidades y el estado del módulo es agregado.
- ¿El contenido actual de P-04 (“Validar el comportamiento”) se conserva como sección de validación del módulo o se transforma en criterios de aceptación? La interpretación adoptada es conservarlo y reubicarlo.
- ¿La vista previa debe mostrar tareas simuladas o un estado vacío hasta que exista implementación?
- ¿La matriz de justificación será única o por etapa (Q-SDD-08)?

## 7. Preparación para la prueba de usabilidad

La prueba futura no puede reutilizar `SESION-PRUEBA-001` como evidencia del nuevo flujo. Aquella sesión cubrió P-01, P-02 con el documento anterior y la versión antigua de P-03; no cubrió el brief con mínimo suficiente, roadmap, módulos, EARS, aprobación por funcionalidad ni vista previa.

**Observaciones que debe permitir la prueba:**

1. Reconocer el mínimo suficiente del brief y distinguir Confirmado, Supuesto y Pendiente.
2. Distinguir negocio, roadmap, módulo, funcionalidad, historia, requisito y tarea.
3. Leer dependencias entre módulos sin confundirlas con tareas.
4. Interpretar el overview y el avance del módulo.
5. Leer los campos EARS como requisito, no como estados de interfaz.
6. Aprobar por funcionalidad y entender el estado agregado.
7. Entender la vista previa y el carácter de solo lectura de las tareas.
8. Entender que el despliegue queda fuera.
9. Volver atrás sin perder trabajo.

**Compuerta:**

- [ ] `CAMBIO-DISENO-004` y `CAMBIO-DISENO-005` aprobados.
- [ ] `INSTRUCCION-PROTO-003` aprobada.
- [ ] `PROTOTIPO-002` exportado y registrado con snapshot.
- [ ] `ANALISIS-PROTO-002` ejecutado.
- [ ] `MAPA-NAVEGACION-001` reconciliado.
- [ ] `PLAN-PRUEBA-002` y sus tareas aprobados.
- [ ] La prueba no afirma cobertura de rutas no verificadas ni sustituye la validación con citizen developers.

## Reglas

1. No reconstruir el prototipo.
2. No rediseñar P-01 ni la estructura visual de P-02/P-05; actualizar solo contenido, estados, checklist y acceso a la vista previa.
3. No cambiar el sistema visual.
4. No incluir despliegue ni edición de tareas.
5. No inventar datos, métricas, módulos ni tareas.
6. No borrar el contenido actual de P-02/P-03/P-04; reubicarlo.
7. No convertir P-05 en una cuarta etapa ni añadir rutas URL.
8. No copiar en Figma Make sin aprobación.
9. No marcar `applied` sin ejecución humana.
10. No marcar `verified` sin confirmación humana.
11. No afirmar que la prueba de usabilidad está lista antes de la compuerta.

## Relaciones

- Cambios de diseño: `CAMBIO-DISENO-004` (brief) y `CAMBIO-DISENO-005` (roadmap, módulos y vista previa)
- Respuestas del PO: `FUENTE-006`
- Preguntas de origen: `FUENTE-005`
- Pantallas: `PANTALLAS-001`
- Mapa navegacional: `MAPA-NAVEGACION-001`
- Fundamentos: `FUNDAMENTOS-001`
- Prototipo: `PROTOTIPO-001`
- Análisis estructural: `ANALISIS-PROTO-001`
- Prueba futura: `PLAN-PRUEBA-002` (pendiente)
- Iteración: `ITERACION-005`
