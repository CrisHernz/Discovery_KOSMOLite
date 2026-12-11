---
artifact_id: "CAMBIO-DISENO-005"
artifact_type: "design_change"
title: "Roadmap como pantalla propia, módulos con overview y vista previa de implementación"
version: "0.4.0"
status: draft
change_status: proposed
target_tool: "figma_make"

source_request: "El PO respondió las preguntas Q-SDD de FUENTE-005: el roadmap debe ser una pantalla propia después del descubrimiento; las specs se presentan como módulos con dependencias y overview; la aprobación es por funcionalidad; el citizen developer debe ver los campos EARS; las tareas se proponen y se muestran en la previsualización sin que el usuario las defina; el despliegue puede quedar para después. La consolidación del 2026-11-11 mantiene el roadmap como pantalla propia, pero lo organiza por capas y pliega EARS dentro de la spec."
source_artifacts: ["FUENTE-004", "FUENTE-005", "FUENTE-006", "INSIGHT-003", "INSIGHT-004", "NECESIDAD-004", "OPORTUNIDAD-002", "PANTALLAS-001", "MAPA-NAVEGACION-001", "FUNDAMENTOS-001", "MVP", "STORY-MAP-001", "ANALISIS-PROTO-001", "CAMBIO-DISENO-004", "CAMBIO-DISENO-006"]
source_evidence: ["ENTREVISTA-002", "FUENTE-006"]
source_screens: ["PANTALLAS-001"]

target_prototype:
  prototype_id: "PROTOTIPO-001"
  prototype_version: "0.1.0"
  external_reference: "[Pendiente — Figma Make]"

change_scope:
  type: specific
  affected_artifacts: ["PANTALLAS-001", "MAPA-NAVEGACION-001", "INSTRUCCION-PROTO-004", "PROTOTIPO-002", "ANALISIS-PROTO-002", "MVP", "STORY-MAP-001", "CAMBIO-DISENO-004", "PERSONA-001", "JOURNEY-001"]
  affected_screens: ["P-00", "P-02", "P-03", "P-04", "P-05", "P-06"]

preserve:
  artifacts: ["FUNDAMENTOS-001"]
  screens: ["P-01"]
  behaviors: ["Navegación del workspace", "Panel de IA lateral", "Estados de guardado, validación y error", "Sistema visual y accesibilidad"]
  superseded_by: "CAMBIO-DISENO-006"
  notes: ["La estructura de P-05 como overlay ya no se conserva: P-05 pasa a Implementación."]

requested_changes:
  - "P-02: ajustar el contenido del documento de comprensión del negocio a 6 bloques mínimos, 2 recomendados y 1 opcional, con mínimo suficiente y estados Confirmado/Supuesto/Pendiente"
  - "P-02: separar Público, Problema, Reglas y Alcance; mostrar preguntas abiertas como panel derivado y conservar las 13 secciones actuales en la nueva estructura"
  - "P-02: exigir 6 de 6 bloques mínimos completos para Aprobar y continuar; permitir pendientes no críticos solo en bloques recomendados u opcionales"
  - "P-02: separar Guardar borrador de Aprobar y continuar; editar después de aprobar devuelve el documento a En revisión"
  - "P-03: convertir la segunda etapa en un roadmap de módulos, como pantalla propia posterior a Comprender el negocio"
  - "P-03: mostrar los módulos/specs en orden propuesto, con nombre, propósito breve, origen en el brief, razón MVP, estado, dependencias, avance y marca de MVP"
  - "P-03: explicar el criterio de orden (dependencias → MVP → valor para el flujo) sin fechas, esfuerzo, costos ni cronograma"
  - "P-03: representar las dependencias como etiquetas o relaciones textuales entre módulos, sin grafo ni diagrama técnico"
  - "P-03: permitir abrir un módulo para revisar su detalle; no convertir las tareas en unidad de dependencia"
  - "P-03: habilitar Revisar y continuar solo cuando todos los módulos MVP estén aprobados; si el brief cambia, marcar los módulos afectados como Requiere revisión"
  - "P-04: convertir la tercera etapa en el detalle del módulo, con overview, funcionalidades/specs, historias, requisitos y criterios de aceptación"
  - "P-04: mostrar la aprobación por funcionalidad/spec y el estado agregado del módulo; la funcionalidad es la unidad de aprobación"
  - "P-04: mostrar todos los campos del requisito EARS como etiqueta de patrón, condición, comportamiento, resultado y criterio de aceptación"
  - "P-04: mantener las historias dentro de la funcionalidad y los requisitos dentro de la historia; no mostrar tareas editables"
  - "P-04: conservar escenarios, reglas y especificaciones actuales en una sección Validación del módulo; no duplicar ni eliminar"
  - "P-05: conservar la revisión final como overlay y actualizar el checklist a negocio aprobado, roadmap revisado, módulos MVP aprobados, funcionalidades aprobadas y sin pendientes críticos"
  - "P-05: habilitar Ver vista previa solo con todos los módulos MVP aprobados; no convertir el overlay en cuarta etapa"
  - "P-06: crear una vista previa de implementación con tareas propuestas, agrupadas por módulo, funcionalidad e historia, con estado y progreso"
  - "P-06: dejar las tareas en solo lectura; el citizen developer no las crea, edita ni elimina"
  - "P-06: declarar que el despliegue queda para después; no incluir botón de desplegar ni prometer una URL"
  - "Navegación: P-02 → P-03 ⇄ P-04; P-03 → P-05 cuando todos los módulos MVP estén aprobados; P-05 → P-06; retornos sin pérdida de trabajo"

prohibited_changes:
  - "No rediseñar P-01 ni la estructura visual de P-02; P-02 solo actualiza el contenido del documento y sus estados"
  - "No cambiar la estructura visual de P-05; solo su checklist y la llamada a la vista previa"
  - "No cambiar el sistema visual de FUNDAMENTOS-001"
  - "No reconstruir el prototipo desde cero"
  - "No eliminar actores, funcionalidades, alcance, requisitos, escenarios, reglas ni especificaciones del contenido actual"
  - "No convertir P-05 en una cuarta etapa ni añadir rutas URL"
  - "No incluir despliegue, URL ni botón de publicar"
  - "No permitir que el citizen developer defina o edite tareas"
  - "No mostrar tareas como unidad de aprobación"
  - "No inventar cinco estados EARS; los patrones EARS son clases de requisito, no estados"
  - "No crear un grafo de dependencias ni diagramas técnicos"
  - "No incluir métricas, plazos, precios ni datos que el PO no haya proporcionado"
  - "No generar software a partir de requisitos no aprobados"
  - "No enviar el cambio a Figma Make antes de la aprobación"

verification_criteria:
  - "P-02 muestra 6 bloques mínimos, 2 recomendados y 1 opcional; el mínimo suficiente es visible y el documento distingue Confirmado, Supuesto y Pendiente"
  - "P-02 exige 6 de 6 bloques mínimos completos para Aprobar y continuar y permite pendientes no críticos solo en bloques recomendados u opcionales"
  - "El roadmap aparece como pantalla propia después de Comprender el negocio, no como pestaña o sección de esa pantalla"
  - "Cada módulo muestra propósito, origen en el brief, razón MVP, estado, dependencias, avance y marca de MVP"
  - "Las dependencias se leen entre módulos/specs, no entre tareas"
  - "El detalle del módulo muestra overview, funcionalidades/specs, historias, requisitos y criterios de aceptación"
  - "El requisito muestra todos los campos EARS visibles y el patrón como etiqueta"
  - "La aprobación por funcionalidad/spec se distingue del estado agregado del módulo"
  - "La revisión final refleja negocio aprobado, roadmap revisado, módulos MVP aprobados, funcionalidades aprobadas y pendientes"
  - "La vista previa muestra tareas agrupadas por módulo, funcionalidad e historia, y su progreso"
  - "Las tareas son de solo lectura y no se confunden con requisitos"
  - "No hay despliegue ni promesa de URL"
  - "P-01, la estructura visual de P-02, P-05 y el sistema visual se conservan"
  - "La navegación conserva el trabajo al volver atrás"
  - "El contenido existente de P-03 y P-04 se reubica o conserva; no se elimina sin aprobación"
  - "La etapa 2 y la etapa 3 actuales se transforman sin agregar una cuarta etapa al wizard; P-05 sigue como overlay y P-06 es una pantalla posterior"

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Borrador v0.4 alineado con la consolidación del 2026-11-11: roadmap por capas, spec en acordeón, EARS plegado y P-05 como Implementación. No enviar a Figma Make hasta aprobar la estructura del brief, confirmar el destino del contenido de P-04 y aprobar el cambio."
  requested_changes: []

change_history:
  - version: "0.4.0"
    changed_at: "2026-11-11T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se alinea con CAMBIO-DISENO-006: P-03 se organiza en capas Cimientos/Operación/Resultados; P-04 se expande como acordeón; EARS queda plegado; P-05 pasa a Implementación y P-06 a Vista previa. Las secciones anteriores se conservan como historial y quedan subordinadas a la sección 19."
    previous_status: "draft"
  - version: "0.3.0"
    changed_at: "2026-11-07T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se ajusta el contenido de P-02 (brief con mínimo suficiente), se añaden origen en el brief, razón MVP y criterio de orden a P-03, se explicita funcionalidad/spec como unidad de aprobación en P-04, se actualiza el checklist de P-05 y se agrupa P-06 por módulo, funcionalidad e historia. El flujo pasa a P-03 ⇄ P-04 y P-03 → P-05."
    previous_status: "draft"
  - version: "0.2.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se añade el estado actual del prototipo, la transformación explícita de P-03/P-04, la preservación del contenido existente y la compuerta de preparación para la prueba de usabilidad."
    previous_status: "draft"
  - version: "0.1.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se propone el roadmap como pantalla propia, el detalle de módulo con overview e historias, la aprobación por funcionalidad y la vista previa de implementación con tareas de solo lectura."
    previous_status: "draft"
---

# Cambio de diseño — Roadmap, módulos y vista previa

> **Aviso:** las secciones 1–18 describen la propuesta del 2026-11-07. La sección 19 (2026-11-11) la reemplaza: roadmap por capas, spec en acordeón, EARS plegado, P-05 Implementación y P-06 Vista previa.

## 1. Origen del cambio

- **Fuente:** respuestas directas del PO registradas en `FUENTE-006`.
- **Referencia:** mensaje del 2026-11-05, posterior a `ENTREVISTA-002`.
- **Motivo:** `FUENTE-005` dejó abiertas las preguntas Q-SDD-01–08. El PO aclaró que el roadmap debe ser una pantalla propia, que las specs se presentan como módulos con dependencias y overview, que la aprobación es por funcionalidad y que las tareas se muestran en la previsualización sin que el usuario las defina.

## 2. Solicitud original

```text
para la parte de roadmap debe ser una pantalla propia, pues sí, una vez se haga el descubrimiento del producto se debe dar un roadmap con las specs, ya que bueno, la dependencia obviamente debe ser las specs, en este caso llamándolas de diferente manera, como módulos que va a tener el sistema, donde dentro de cada módulo obviamente va a haber historias y una vez definidas todas esas historias se pasaría a la implementación, donde se previsualizaría las tareas que se están completando en ese caso, pero las tareas realmente pues se las propondría desde la parte funcional, el usuario no debería tocar eso realmente.

Y el overview viene dentro de cada módulo obviamente y pues nos daría un resumen rápido. Entonces esto permitiría tener una mejor trazabilidad principalmente.

Y qué campos el EAR, en este caso el usuario, el citizen developer, debería poder visualizar todos los campos, no sé si se refiere a los cinco estados o las clases de los EARs.

Los módulos se aprueban por funcionalidad o por historia. Se aprobarían pues por las specs, se aprueban por funcionalidad o historia. En este caso el módulo se aprobaría por funcionalidades, dentro de cada funcionalidad debería estar una historia, muchas historias dentro de historias, de cada historia pues habría tareas, un montón de tareas.

el despliegue entre el MVP puede quedar para después, de momento se tendría hasta la previsualización.

En este caso, la evidencia documental sería la comprensión del negocio, después el roadmap que vamos a llevar y después sería cada una de las funcionalidades con sus historias correspondientes y dentro de cada historia, pues los requisitos y los criterios de aceptación. Las tareas ya al momento de la implementación o de una cuando vamos a pasar a la previsualización como una lista de tareas, las cuales se van a ir completando en la creación que se vayan presentando eso, ya que el usuario no va a definir tareas por su capacidad en este caso técnica, ya que es un sitio sin developer.
```

## 3. Interpretación normalizada

El flujo de producto queda así:

```text
P-01 Proyectos
  → P-02 Comprender el negocio
    → P-03 Roadmap de módulos/specs
      ⇄ P-04 Detalle del módulo
        → P-03 (guardar/volver)
          → P-05 Revisión final (cuando todos los módulos MVP están aprobados)
            → P-06 Vista previa de implementación
```

- El **roadmap** no es una pestaña de P-02 ni una sección de P-03: es una pantalla propia.
- El **brief** se aprueba con 6 de 6 bloques mínimos; los pendientes no críticos solo quedan en bloques recomendados u opcionales.
- Las **specs** se llaman **módulos** en la interfaz.
- Cada módulo tiene un **overview**, funcionalidades/specs, historias, requisitos y criterios de aceptación.
- La **aprobación** es por funcionalidad/spec; el módulo muestra el estado agregado.
- Las **tareas** se proponen desde la parte funcional y se muestran en la vista previa; el citizen developer no las define ni las edita.
- El **despliegue** queda para después; la previsualización es el límite actual.

## 4. Evidencia

| Tipo | Fuente | Descripción |
|------|--------|-------------|
| Respuesta del PO | `FUENTE-006` | Roadmap como pantalla propia, módulos, overview, aprobación y vista previa |
| Preguntas de origen | `FUENTE-005` | Q-SDD-01–08 y vacíos de los frameworks SDD |
| Insight de alcance | `INSIGHT-003` | El despliegue puede diferirse; la vista previa es el límite actual |
| Insight de brief y roadmap | `INSIGHT-004` | Brecha entre brief, roadmap y requisitos |
| Necesidad | `NECESIDAD-004` | Roadmap, requisitos y tareas sin autoría técnica |
| Oportunidad | `OPORTUNIDAD-002` | Soluciones S11 y S12 |
| Sesión previa | `ENTREVISTA-002` | Contexto de validación con el PO; no prueba de usabilidad |
| Pantallas | `PANTALLAS-001` | P-03 y P-04 evolucionan; P-06 es nueva |

## 5. Justificación

La propuesta no añade una funcionalidad fuera de KOSMO Lite. Reorganiza la segunda y la tercera etapa para que el flujo que el PO ya describió —negocio, roadmap, funcionalidades, historias, requisitos y tareas— sea visible y trazable. El roadmap deja de ser una hipótesis de `FUENTE-005` y se convierte en una decisión de producto del PO.

La vista previa responde a una distinción importante: el citizen developer necesita ver el avance, pero no debe convertirse en jefe de proyecto técnico. Las tareas se muestran, no se editan.

## 6. Artefactos fuente

| Artefacto | ID | Relación |
|-----------|-----|----------|
| Respuestas del PO | `FUENTE-006` | Decisión de producto |
| Preguntas de investigación | `FUENTE-005` | Origen de Q-SDD-01–08 |
| Insight de alcance | `INSIGHT-003` | Despliegue diferido |
| Insight de brief y requisitos | `INSIGHT-004` | Brecha del roadmap |
| Necesidad | `NECESIDAD-004` | Sub-necesidades 004-7 y 004-8 |
| Oportunidad | `OPORTUNIDAD-002` | S11 y S12 |
| Pantallas | `PANTALLAS-001` | P-03, P-04, P-05 y P-06 |
| Mapa navegacional | `MAPA-NAVEGACION-001` | Nueva transición propuesta |
| Fundamentos | `FUNDAMENTOS-001` | Sistema visual preservado |
| Prototipo | `PROTOTIPO-001` | Base de la actualización |
| Iteración | `ITERACION-005` | Iteración activa |

## 7. Alcance del cambio

- **Tipo:** específico.
- **Pantallas afectadas:** P-02 Comprender el negocio (contenido del brief); P-03 Roadmap de módulos; P-04 Detalle del módulo; P-05 Revisión final (checklist y llamada a la vista previa); P-06 Vista previa de implementación (nueva).
- **Artefactos afectados:** `PANTALLAS-001`, `MAPA-NAVEGACION-001`, `INSTRUCCION-PROTO-003`, `PROTOTIPO-002`, `ANALISIS-PROTO-002`, `MVP`, `STORY-MAP-001`.
- **Comportamientos afectados:** roadmap, dependencias, overview, historias, requisitos EARS, aprobación por funcionalidad, vista previa y tareas de solo lectura.
- **Navegación:** P-02 → P-03 ⇄ P-04; P-03 → P-05 cuando todos los módulos MVP estén aprobados; P-05 → P-06; se conservan los retornos y el wizard de tres etapas.
- **Límite de trazabilidad:** no existe una historia explícita para el roadmap de módulos; HISTORIA-007–HISTORIA-009 y HISTORIA-024 para P-03, y HISTORIA-020–HISTORIA-023 para P-04, se reutilizan como mapeo propuesto. P-06 reutiliza HISTORIA-012–HISTORIA-013 con alcance limitado a preview, sin generación ni despliegue. El mapeo requiere validación del PO.

### 7.1 Estado actual del prototipo y transformación

El prototipo registrado (`PROTOTIPO-001` v0.1.0) tiene 4 pantallas, 18 overlays/paneles, 21 transiciones y 0 rutas URL. La navegación es por estado (`screen`/`stage`), no por router. La transformación debe conservar esa base.

| Elemento actual | Contenido actual | Transformación propuesta | Qué no se pierde |
|-----------------|------------------|--------------------------|------------------|
| P-01 Página principal | Proyectos, nuevo proyecto, abrir/continuar | Sin cambios | Lista, estados vacíos, modales de creación |
| P-02 Comprender el negocio | 13 secciones, popups, panel de IA | Se ajusta el contenido a 6 bloques mínimos + 2 recomendados + 1 opcional; se conserva la estructura visual, los popups y la IA | Las 13 secciones se reubican o se transforman en el panel de preguntas abiertas; no se elimina contenido |
| P-03 Lo que hará la aplicación | Actores, funcionalidades, alcance, requisitos de 7 campos | Pasa a **Roadmap de módulos**: las funcionalidades existentes se leen como módulos/specs; se añaden orden, dependencias, avance y MVP | Actores, alcance y requisitos deben reubicarse en el detalle del módulo; no se borran |
| P-04 Validar el comportamiento | Escenarios, reglas, especificaciones, revisión | Pasa a **Detalle del módulo**: overview, historias, requisitos EARS y criterios; los escenarios/reglas/especificaciones se conservan como validación del módulo | Contenido de validación existente; no se elimina sin aprobación |
| P-05 Revisión final | Overlay de checklist, pendientes y resultado futuro | Se conserva como overlay; el checklist se actualiza a negocio, roadmap y módulos aprobados, y añade el acceso a la vista previa | Estructura visual, pendientes y resultado futuro; el contenido del checklist cambia |
| P-06 Vista previa | No existe | Nueva pantalla posterior a la revisión final: tareas propuestas, estado y progreso de solo lectura | — |

Reglas de transformación:

1. No se añade una cuarta etapa al wizard: el wizard sigue teniendo tres etapas; P-05 sigue siendo un overlay y P-06 es una pantalla posterior.
2. Los módulos se derivan de las funcionalidades existentes; no se inventan módulos nuevos.
3. Los requisitos actuales de P-03 y los escenarios/reglas/especificaciones de P-04 se reubican, no se duplican ni se eliminan.
4. Si un contenido no tiene equivalente en la nueva estructura, se conserva en una sección de validación del módulo y se registra la decisión.
5. Los datos de ejemplo existentes se conservan; no se inventan métricas, fechas ni tareas.
6. La navegación por estado y los retornos se mantienen; no se introducen URLs ni rutas nuevas.

## 8. Elementos que deben preservarse

| Elemento | Razón |
|----------|-------|
| P-01 Página principal de proyectos | No es objeto de esta ronda |
| P-02 Comprender el negocio | Se conserva la estructura visual; el contenido del brief se ajusta con `CAMBIO-DISENO-004` y `PANTALLAS-001` §9.2 |
| P-05 Revisión final | Se conserva como overlay/modal; se actualiza el checklist y se añade el acceso a la vista previa |
| Wizard de tres etapas | Define el flujo de KOSMO Lite; P-05 sigue siendo overlay y P-06 no es una cuarta etapa |
| Panel de IA inferior y popups | Forman parte de la experiencia existente |
| Sistema visual y accesibilidad | No cambia `FUNDAMENTOS-001` |
| Navegación y retornos | Se conserva el trabajo al volver atrás |
| Alcance de tres iteraciones | `FUENTE-001` lo confirma |

## 9. Cambios solicitados

| # | Cambio | Pantalla | Prioridad | Evidencia |
|---|--------|----------|-----------|-----------|
| 1 | Brief con 6 bloques mínimos, 2 recomendados y 1 opcional; mínimo suficiente visible | P-02 | P0 | `FUENTE-004`, `NECESIDAD-004-1` |
| 2 | Estados Confirmado/Supuesto/Pendiente y compuerta 6/6 | P-02 | P0 | `FUENTE-004`, `NECESIDAD-004-6` |
| 3 | Roadmap como pantalla propia después de Comprender el negocio | P-03 | P0 | `FUENTE-006` D-SDD-01 |
| 4 | Módulos/specs con propósito, origen en el brief, razón MVP, estado, dependencias, avance y MVP | P-03 | P0 | `FUENTE-006` D-SDD-02, `NECESIDAD-004-7` |
| 5 | Dependencias como etiquetas entre módulos, sin grafo | P-03 | P0 | `FUENTE-006` D-SDD-02 |
| 6 | Detalle del módulo con overview, funcionalidades/specs, historias y requisitos | P-04 | P0 | `FUENTE-006` D-SDD-03, `NECESIDAD-004-5` |
| 7 | Requisito con todos los campos EARS visibles y patrón como etiqueta | P-04 | P0 | `FUENTE-006` D-SDD-04 |
| 8 | Aprobación por funcionalidad/spec y estado agregado del módulo | P-04 | P0 | `FUENTE-006` D-SDD-05 |
| 9 | Revisión final con checklist de negocio, roadmap, módulos y funcionalidades | P-05 | P1 | `FUENTE-006` D-SDD-06 |
| 10 | Vista previa con tareas agrupadas por módulo, funcionalidad e historia | P-06 | P0 | `FUENTE-006` D-SDD-07 |
| 11 | Tareas de solo lectura; sin creación ni edición por el usuario | P-06 | P0 | `FUENTE-006` D-SDD-07 |
| 12 | Declaración de despliegue diferido; sin URL ni botón de publicar | P-06 | P0 | `FUENTE-006` D-SDD-06 |

## 10. Acciones prohibidas

| # | Acción prohibida | Razón |
|---|------------------|-------|
| 1 | Rediseñar P-01 o la estructura visual de P-02 | P-02 solo actualiza contenido y estados |
| 2 | Cambiar la estructura visual de P-05 | Solo se actualiza el checklist y se añade el acceso a la vista previa |
| 3 | Cambiar el sistema visual | No es necesario para el flujo |
| 4 | Reconstruir el prototipo | Se actualiza de forma selectiva |
| 5 | Incluir despliegue, URL o botón de publicar | El PO lo difirió |
| 6 | Permitir que el usuario defina o edite tareas | El usuario no tiene capacidad técnica para hacerlo |
| 7 | Usar tareas como unidad de aprobación | La aprobación es por funcionalidad/spec |
| 8 | Inventar cinco estados EARS | EARS define patrones, no estados |
| 9 | Crear un grafo de dependencias o un diagrama técnico | El PO pidió una vista simple; el profesor excluyó diagramas en requisitos |
| 10 | Inventar métricas, plazos o datos | No fueron proporcionados |
| 11 | Generar software sin requisitos aprobados | La aprobación es la compuerta |
| 12 | Enviar a Figma Make sin aprobación | Viola la compuerta de diseño |

## 11. Criterios de verificación

| # | Criterio | Verificado |
|---|----------|------------|
| 1 | P-02 muestra 6 bloques mínimos, 2 recomendados y 1 opcional | [ ] |
| 2 | P-02 distingue Confirmado, Supuesto y Pendiente y exige 6/6 para aprobar | [ ] |
| 3 | El roadmap es una pantalla propia, no una pestaña de P-02 | [ ] |
| 4 | Cada módulo muestra propósito, origen en el brief, razón MVP, estado, dependencias, avance y MVP | [ ] |
| 5 | Las dependencias se leen entre módulos/specs | [ ] |
| 6 | El detalle del módulo muestra overview, funcionalidades, historias y requisitos | [ ] |
| 7 | El requisito muestra todos los campos EARS y el patrón como etiqueta | [ ] |
| 8 | La aprobación por funcionalidad se distingue del estado agregado del módulo | [ ] |
| 9 | La revisión final refleja negocio, roadmap, módulos y funcionalidades aprobadas | [ ] |
| 10 | La vista previa agrupa por módulo, funcionalidad e historia y muestra progreso | [ ] |
| 11 | Las tareas son de solo lectura | [ ] |
| 12 | No hay despliegue ni promesa de URL | [ ] |
| 13 | P-01, la estructura visual de P-02, P-05 y el sistema visual se conservan | [ ] |
| 14 | La navegación conserva el trabajo al volver atrás | [ ] |

## 12. Análisis de impacto

| Artefacto | Impacto |
|-----------|---------|
| `PANTALLAS-001` | Afectado; se añade la propuesta de P-03, P-04 y P-06 |
| `MAPA-NAVEGACION-001` | Afectado; nueva transición propuesta y nodo P-06 |
| `FUNDAMENTOS-001` | Preservado |
| `P-01`, `P-02`, `P-05` | P-01 preservada; P-02 conserva la estructura visual y actualiza el contenido del brief; P-05 conserva el overlay y actualiza el checklist |
| `INSTRUCCION-PROTO-003` | Creada como borrador |
| `PROTOTIPO-002` | Pendiente; no se ha generado |
| `ANALISIS-PROTO-002` | Pendiente; se ejecuta sobre el nuevo snapshot |
| `MVP` | Sin cambio de alcance; el despliegue sigue fuera y la vista previa ya está en `HISTORIA-013` |
| `STORY-MAP-001` | Sin cambio de alcance; se revisará si la nueva pantalla requiere una historia propia |
| `PLAN-PRUEBA-002` | Pendiente; evaluación posterior |
| `ITERACION-005` | Relacionada; no se cierra con este borrador |

## 13. Versionado

| Campo | Valor |
|-------|-------|
| **Instrucción anterior** | `INSTRUCCION-PROTO-002` v1.0.0 (legado Magic Patterns) |
| **Instrucción nueva** | `INSTRUCCION-PROTO-003` v0.3.0 |
| **Prototipo anterior** | `PROTOTIPO-001` v0.1.0 |
| **Prototipo objetivo** | `PROTOTIPO-002` (pendiente) |

## 14. Instrucción generada

| Campo | Valor |
|-------|-------|
| **ID de instrucción** | `INSTRUCCION-PROTO-003` |
| **Operación** | `update` |
| **Herramienta** | Figma Make |
| **Supersedes** | `INSTRUCCION-PROTO-002` |
| **Requisito** | `CAMBIO-DISENO-005` aprobado |

## 15. Resultado esperado

El flujo de KOSMO Lite se mantiene, pero el usuario puede:

- reconocer el mínimo suficiente del brief y distinguir Confirmado, Supuesto y Pendiente;
- ver el roadmap como una pantalla propia después de comprender el negocio;
- entender qué módulos/specs componen el producto, en qué orden, de qué dependen y por qué están en el MVP;
- abrir un módulo y revisar su overview, funcionalidades, historias y requisitos;
- ver todos los campos del requisito EARS sin confundir patrones con estados;
- aprobar por funcionalidad/spec y ver el estado agregado del módulo;
- previsualizar las tareas de implementación sin definirlas ni editarlas;
- entender que el despliegue queda para después.

## 16. Resultado observado

No ejecutado. El cambio está en estado `proposed` y no se ha enviado a Figma Make.

## 17. Verificación pendiente

- [ ] Q-SDD-04 aclarada: “todos los campos EARS” vs. patrones/clases vs. “cinco estados”.
- [ ] Q-SDD-08 respondida: matriz única o tabla por etapa.
- [ ] El PO revisa y aprueba la estructura del brief (P-02), el roadmap (P-03), el detalle del módulo (P-04) y la vista previa (P-06).
- [ ] `CAMBIO-DISENO-005` aprobado por revisión humana.
- [ ] `PANTALLAS-001` actualizado y aprobado.
- [ ] `MAPA-NAVEGACION-001` reconciliado.
- [ ] `INSTRUCCION-PROTO-003` revisada y aprobada.
- [ ] `PROTOTIPO-002` generado y verificado.
- [ ] `ANALISIS-PROTO-002` ejecutado sobre el nuevo snapshot.
- [ ] `PLAN-PRUEBA-002` preparado para evaluar el cambio.

### 17.1 Preparación para la prueba de usabilidad

La prueba futura debe evaluar el cambio, no repetir la evidencia de `SESION-PRUEBA-001`. La sesión anterior cubrió P-01, P-02 con el documento anterior y la versión antigua de P-03; no cubre el brief con mínimo suficiente, roadmap, módulos, EARS, aprobación por funcionalidad ni vista previa.

**Qué debe poder observar la prueba:**

1. Reconoce el mínimo suficiente del brief y distingue Confirmado, Supuesto y Pendiente.
2. Distingue negocio, roadmap, módulo, funcionalidad, historia, requisito y tarea.
3. Lee las dependencias entre módulos sin interpretarlas como tareas.
4. Reconoce el overview como resumen del módulo.
5. Interpreta los campos EARS como información del requisito, no como estados de la interfaz.
6. Aprueba una funcionalidad y entiende el estado agregado del módulo.
7. Abre la vista previa, entiende el progreso y sabe que las tareas son de solo lectura.
8. Entiende que no hay despliegue ni URL publicada.
9. Puede volver atrás sin perder el trabajo.

**Compuerta antes de ejecutar:**

- `CAMBIO-DISENO-004`, `CAMBIO-DISENO-005` e `INSTRUCCION-PROTO-003` aprobados.
- `PROTOTIPO-002` exportado y registrado con snapshot.
- `ANALISIS-PROTO-002` con alcance y rutas revisadas.
- `MAPA-NAVEGACION-001` reconciliado con el prototipo actualizado.
- `PLAN-PRUEBA-002` y sus tareas aprobados.
- La prueba no puede afirmar cobertura de rutas no verificadas ni sustituir la validación con citizen developers.

## 18. Compuerta de decisión

Este cambio **no se envía** hasta que se cumplan estas condiciones:

1. El PO confirme la interpretación de “todos los campos EARS”.
2. El PO revise y apruebe la estructura del brief, el roadmap, el módulo y la vista previa.
3. `CAMBIO-DISENO-005` esté aprobado por revisión humana.
4. `INSTRUCCION-PROTO-003` esté revisada y aprobada.
5. Se confirme que el despliegue queda fuera de esta ronda.

## 19. Ajuste 2026-11-11 — roadmap por capas y spec en acordeón

> **Prevalece sobre las secciones 1–18.** El roadmap sigue siendo una pantalla propia, pero su representación y el detalle de la spec cambian.

### 19.1 Roadmap por capas

| Capa | Propósito | Ejemplos de tarjetas |
|------|-----------|----------------------|
| 🟢 Cimientos | Datos y estructura base | Registrar clientes, servicios, barberos |
| 🟡 Operación | Flujo diario | Agendar citas, consultar agenda |
| 🔵 Resultados | Valor visible | Generar facturas, marcar citas completadas |

- Una tarjeta por ítem de “Incluido”.
- Sin fechas, estimaciones, esfuerzo ni costos.
- Dependencias como texto: “Depende de”, “Desbloquea” o “Sin dependencias”.
- Tarjetas bloqueadas con candado y “Se desbloquea al aprobar [spec]”.
- “Aprobar Roadmap” desbloquea la Capa 1; aprobar una spec desbloquea la siguiente capa.

### 19.2 Spec en acordeón

- P-04 se expande dentro de P-03; no es una página separada.
- La capa visible es overview + Job Stories + criterios de aceptación.
- Las reglas de negocio se muestran como heredadas del brief.
- EARS queda plegado en “Ver sintaxis técnica”; el patrón se muestra como etiqueta.
- “Guardar y Aprobar” contrae la tarjeta, muestra ✅ y desbloquea la siguiente capa.
- Editar después de aprobar devuelve la spec a “En revisión”.

### 19.3 Implementación y vista previa

- P-05 pasa a Implementación: progreso, tareas de solo lectura y “Ver Vista Previa de [Módulo]”.
- P-06 es una simulación interactiva; no muestra código, URL ni despliegue.
- Las tareas no se editan; el ciudadano no las define.

### 19.4 Correcciones a la propuesta anterior

- Q-SDD-04 se resuelve por decisión de diseño: EARS plegado; no se muestran todos los campos como capa principal.
- Q-SDD-08 se resuelve como trazabilidad contextual por etapa; no se crea matriz global.
- La estructura visual de P-05 como overlay ya no se conserva.
- El contenido de P-04 se integra en el acordeón; “Validar el comportamiento” se convierte en criterios y validaciones de la spec.
- El dominio de barbería es un ejemplo; no cambia el alcance de KOSMO.

### 19.5 Límites

- Estas decisiones no se han validado con el PO ni con citizen developers.
- No hay `PROTOTIPO-002` ni evidencia de uso del flujo.
- La vista previa no es código real ni despliegue.

## Reglas

1. No se modifica el prototipo sin aprobación.
2. No se reconstruye el prototipo.
3. No se amplía el alcance de KOSMO Lite.
4. No se cambia P-01. P-02 actualiza contenido; P-05 cambia a Implementación por `CAMBIO-DISENO-006`.
5. Todo cambio se registra en `CAMBIO-DISENO-005` y `ITERACION-005`.
6. `applied` no equivale a `verified`.
7. No se inventan datos del negocio, métricas ni tareas.
8. No se genera software a partir de requisitos no aprobados.
9. Las tareas se muestran, no se editan.
10. El despliegue no forma parte de esta propuesta.

## Relaciones

- Respuestas del PO: `FUENTE-006`
- Preguntas de origen: `FUENTE-005`
- Insight de alcance: `INSIGHT-003`
- Insight de brief y requisitos: `INSIGHT-004`
- Necesidad: `NECESIDAD-004`
- Oportunidad: `OPORTUNIDAD-002`
- Cambio de diseño previo: `CAMBIO-DISENO-004`
- Instrucción: `INSTRUCCION-PROTO-004`
- Consolidación de diseño: `CAMBIO-DISENO-006`
- Pantallas: `PANTALLAS-001`
- Mapa navegacional: `MAPA-NAVEGACION-001`
- Fundamentos: `FUNDAMENTOS-001`
- Prototipo: `PROTOTIPO-001`
- Iteración: `ITERACION-005`
- Alcance: `MVP`, `STORY-MAP-001`
