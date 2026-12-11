---
artifact_id: "CAMBIO-DISENO-006"
artifact_type: "design_change"
title: "Consolidación del flujo: captura de idea, brief WYSIWYG, roadmap por capas y spec en acordeón"
version: "0.1.0"
status: draft
change_status: proposed
target_tool: "figma_make"

source_request: "Consolidación de decisiones de diseño del 2026-11-11: P-00 como caja de texto; brief WYSIWYG con 6 bloques; roadmap de módulos por capas con desbloqueo progresivo; especificación en acordeón dentro del roadmap; EARS plegado; copiloto contextual; implementación con tareas y vista previa; dominio de ejemplo de barbería."
source_artifacts: ["FUENTE-004", "FUENTE-005", "FUENTE-006", "ENTREVISTA-002", "INSIGHT-004", "NECESIDAD-004", "OPORTUNIDAD-002", "PERSONA-001", "JOURNEY-001", "STORY-MAP-001", "MVP", "PANTALLAS-001", "MAPA-NAVEGACION-001", "CAMBIO-DISENO-004", "CAMBIO-DISENO-005"]
source_evidence: ["ENTREVISTA-002", "FUENTE-006", "HALLAZGO-010", "HALLAZGO-011", "HALLAZGO-012", "HALLAZGO-013", "HALLAZGO-014", "HALLAZGO-015", "HALLAZGO-016"]
source_screens: ["PANTALLAS-001"]

target_prototype:
  prototype_id: "PROTOTIPO-001"
  prototype_version: "0.1.0"
  external_reference: "[Pendiente — Figma Make]"

change_scope:
  type: specific
  affected_artifacts: ["PANTALLAS-001", "MAPA-NAVEGACION-001", "INSTRUCCION-PROTO-004", "PROTOTIPO-002", "ANALISIS-PROTO-002", "PERSONA-001", "JOURNEY-001", "STORY-MAP-001", "MVP", "CAMBIO-DISENO-004", "CAMBIO-DISENO-005"]
  affected_screens: ["P-00", "P-02", "P-03", "P-04", "P-05", "P-06"]

preserve:
  artifacts: ["FUNDAMENTOS-001"]
  screens: ["P-01"]
  behaviors: ["Navegación por estado sin rutas URL", "Panel de IA contextual", "Estados de guardado, validación, error, carga, vacío y éxito", "Sistema visual y accesibilidad", "Retornos sin pérdida de trabajo", "Contenido actual de actores, funcionalidades, alcance, requisitos, escenarios, reglas y especificaciones"]

requested_changes:
  - "P-00: añadir Captura de la Idea como textarea grande, sin formulario de título/descripción; la IA analiza y pre-puebla el brief"
  - "P-02: convertir el brief en editor WYSIWYG con barra lateral y 6 bloques: Visión, Problema a resolver, Actores, Propuesta de valor, Reglas de negocio y Alcance (Incluido / Excluido / Futuro potencial)"
  - "P-02: mantener metas, restricciones y glosario como campos opcionales dentro de los bloques, no como bloques laterales adicionales"
  - "P-02: compuerta con 6 bloques con contenido, al menos 2 ítems en Incluido y 1 en Excluido"
  - "P-02: el copiloto propone mejoras sin sobrescribir el texto; Aceptar sugerencia y Deshacer"
  - "P-03: roadmap vertical por capas Cimientos, Operación y Resultados; sin fechas ni estimaciones"
  - "P-03: una tarjeta por funcionalidad incluida; dependencias automáticas; tarjetas bloqueadas con candado y texto de desbloqueo"
  - "P-03: Aprobar Roadmap desbloquea la Capa 1; aprobar una spec desbloquea la siguiente capa"
  - "P-04: la especificación se expande como acordeón dentro de P-03; no abre una página nueva"
  - "P-04: mostrar overview, Job Stories, criterios de aceptación, reglas heredadas y EARS plegado en Ver sintaxis técnica"
  - "P-04: Guardar y Aprobar contrae la tarjeta, marca check y desbloquea la siguiente capa"
  - "P-05: convertir la revisión final en Implementación con progreso de tareas y acceso a la vista previa por módulo"
  - "P-06: vista previa interactiva del módulo; permite probar validaciones; no muestra código ni despliegue"
  - "Análisis: mantener PERSONA-001 como ciudadano desarrollador y añadir un dominio de ejemplo de barbería con Administrador, Barbero y Cliente; marcar esos perfiles como hipótesis no validadas"
  - "Análisis: añadir al journey el flujo consolidado y un journey de ejemplo de barbería desde la llegada hasta la salida, marcado como hipótesis"
  - "Análisis: añadir al story map las actividades del flujo consolidado y un story map de ejemplo de barbería, sin renumerar HISTORIA-001–024"
  - "MVP: formalizar el alcance hasta la vista previa, sin generación de código real ni despliegue; el ejemplo de barbería incluye registrar clientes, agendar citas y generar facturas"

prohibited_changes:
  - "No rediseñar P-01"
  - "No cambiar el sistema visual de FUNDAMENTOS-001"
  - "No eliminar el contenido actual de actores, funcionalidades, alcance, requisitos, escenarios, reglas ni especificaciones"
  - "No convertir P-04 en una página separada del roadmap"
  - "No mostrar EARS como capa principal; va plegado"
  - "No permitir que la IA sobrescriba texto confirmado sin aprobación"
  - "No inventar módulos, dependencias, tareas, métricas, fechas ni datos de la barbería"
  - "No incluir despliegue, URL ni botón de publicar"
  - "No afirmar que los perfiles de barbería están validados con usuarios"
  - "No enviar a Figma Make antes de la aprobación humana"

verification_criteria:
  - "P-00 existe y permite describir la idea sin pedir título ni descripción"
  - "P-02 se percibe como editor WYSIWYG con barra lateral, no como formulario rígido"
  - "P-02 muestra los 6 bloques y la compuerta exige contenido, 2 incluidos y 1 excluido"
  - "P-03 muestra capas, candados y desbloqueo progresivo sin fechas"
  - "P-03 asigna dependencias desde los ítems incluidos y no inventa módulos"
  - "P-04 se expande en la misma pantalla y muestra Job Story, criterios y EARS plegado"
  - "P-04 aprobar una spec desbloquea la siguiente capa"
  - "P-05 muestra tareas y progreso; las tareas no se editan"
  - "P-06 permite probar una validación y no muestra código ni despliegue"
  - "PERSONA-001, JOURNEY-001 y STORY-MAP-001 distinguen ciudadano desarrollador de dominio de ejemplo"
  - "Los perfiles y el journey de barbería están marcados como hipótesis no validadas"
  - "MVP limita el alcance a la vista previa y no promete código ni despliegue"

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Consolidación de decisiones de diseño del 2026-11-11. No aprobada, no enviada a Figma Make. Requiere confirmar que la barbería es un dominio de ejemplo y no un cambio del objetivo de KOSMO."
  requested_changes: []

change_history:
  - version: "0.1.0"
    changed_at: "2026-11-11T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se registra la consolidación de decisiones: P-00, brief WYSIWYG de 6 bloques, roadmap por capas con desbloqueo, spec en acordeón, EARS plegado, copiloto contextual, implementación y preview. Se añade el dominio de ejemplo de barbería como hipótesis."
    previous_status: "draft"
---

# Cambio de diseño — Consolidación del flujo 2026-11-11

## 1. Origen

Consolidación de decisiones de diseño proporcionada por el usuario el 2026-11-11. Se apoya en la investigación documental (`FUENTE-004`, `FUENTE-005`), en las respuestas del PO (`FUENTE-006`), en la sesión de validación (`ENTREVISTA-002`) y en los hallazgos `HALLAZGO-010`–`HALLAZGO-016`.

## 2. Decisiones

| ID | Decisión | Justificación | Tipo |
|----|----------|--------------|------|
| D-01 | P-00 es una caja de texto grande, no un formulario de título/descripción | La carga de pedir estructura antes de pensar bloquea al citizen developer; la IA puede extraer título, actores y alcance | Decisión de diseño |
| D-02 | El brief es un editor WYSIWYG con barra lateral | La evidencia documental sobre citizen developers y herramientas SDD muestra que los formularios rígidos aumentan la carga; el editor mantiene la sensación de escribir en un procesador de texto | Inferencia razonable |
| D-03 | El brief tiene 6 bloques: Visión, Problema, Actores, Propuesta de valor, Reglas de negocio y Alcance (Incluido / Excluido / Futuro potencial) | Mantiene el mínimo suficiente y hace visible el alcance que alimenta el roadmap | Decisión de diseño |
| D-04 | Metas, restricciones y glosario quedan como campos opcionales dentro de los bloques | Conserva el contenido de la propuesta anterior sin añadir bloques laterales | Decisión de diseño |
| D-05 | La compuerta exige 6 bloques con contenido, ≥2 incluidos y ≥1 excluido | El roadmap necesita ítems incluidos y una frontera explícita; no basta con que el documento “tenga texto” | Decisión de diseño |
| D-06 | El roadmap es una lista vertical por capas: Cimientos, Operación, Resultados | Los grafos y cronogramas abruman; las capas comunican orden lógico sin falsa precisión | Inferencia razonable |
| D-07 | Las tarjetas se generan desde los ítems de “Incluido” y las dependencias se asignan automáticamente | Evita que el usuario invente módulos y mantiene la trazabilidad brief → roadmap | Decisión de diseño |
| D-08 | Las tarjetas bloqueadas muestran candado y “Se desbloquea al aprobar [spec]” | Hace visible el desbloqueo progresivo y reduce la incertidumbre | Decisión de diseño |
| D-09 | Aprobar Roadmap desbloquea la Capa 1; aprobar una spec desbloquea la siguiente capa | Convierte la aprobación en una acción con consecuencia visible | Decisión de diseño |
| D-10 | La especificación se expande como acordeón dentro de P-03 | Evita la pérdida de contexto y mantiene visible el resto del roadmap | Decisión de diseño |
| D-11 | La capa visible usa Job Stories y criterios en lenguaje natural; EARS va plegado en “Ver sintaxis técnica” | EARS es útil para la IA y la verificación, pero tiene alta carga para el citizen developer | Inferencia razonable |
| D-12 | El copiloto propone y nunca sobrescribe sin “Aceptar sugerencia” o “Deshacer” | Preserva el control y la confianza del usuario | Decisión de diseño |
| D-13 | P-05 es Implementación con tareas y progreso; no es una revisión final separada | La aprobación por spec ya actúa como compuerta; la implementación muestra el avance | Decisión de diseño |
| D-14 | P-06 es una vista previa interactiva por módulo, sin código ni despliegue | El citizen developer necesita comportamiento observable, no código; el despliegue queda para después | Decisión de diseño |
| D-15 | La barbería es un dominio de ejemplo, no un cambio del objetivo de KOSMO | KOSMO sigue siendo la herramienta de autoría; la barbería ilustra el producto que el citizen developer quiere crear | Supuesto de alcance |

## 3. Flujo consolidado

```text
P-01 Proyectos
  → P-00 Captura de la Idea
    → P-02 Brief de Negocio (WYSIWYG)
      → P-03 Roadmap de módulos (capas)
        ⇄ P-04 Especificación (acordeón dentro de P-03)
          → P-05 Implementación (tareas y progreso)
            → P-06 Vista previa (simulación interactiva)
```

- P-00 no es una etapa del wizard: es la entrada al proyecto.
- P-02 conserva la barra lateral y el editor; los 6 bloques son la estructura visible.
- P-03 y P-04 comparten pantalla; P-04 no es una ruta separada.
- P-05 y P-06 son posteriores a la aprobación de todas las specs del alcance incluido.
- El despliegue no forma parte del flujo actual.

## 4. Justificación por artefacto

| Artefacto | Cambio | Evidencia |
|-----------|--------|-----------|
| `PANTALLAS-001` | Nueva sección 10 con P-00, brief WYSIWYG, roadmap por capas, spec en acordeón, implementación y preview | `FUENTE-004`, `FUENTE-005`, `FUENTE-006`, `ENTREVISTA-002` |
| `MAPA-NAVEGACION-001` | Nuevo flujo P-00 → P-02 → P-03 ⇄ P-04 → P-05 → P-06 | `FUENTE-006`, `CAMBIO-DISENO-004`, `CAMBIO-DISENO-005` |
| `PERSONA-001` | Se conserva el ciudadano desarrollador y se añade el dominio de ejemplo de barbería como hipótesis | `PERSONA-001`, `ENTREVISTA-002`; los perfiles de barbería no tienen evidencia |
| `JOURNEY-001` | Se añade el flujo consolidado y un journey de ejemplo de barbería | `JOURNEY-001`, `ENTREVISTA-002`; el journey de barbería es hipótesis |
| `STORY-MAP-001` | Se añaden actividades y historias del flujo consolidado y del ejemplo de barbería | `STORY-MAP-001`, `FUENTE-006`; el mapa de barbería es hipótesis |
| `MVP` | Se formaliza el alcance hasta la vista previa, sin código ni despliegue | `FUENTE-006`, `INSIGHT-003`, `NECESIDAD-004` |
| `INSTRUCCION-PROTO-004` | Nueva instrucción autocontenida para Figma Make | `PANTALLAS-001` §10, `MAPA-NAVEGACION-001` v1.3.0 |

## 5. Límites

- No hay evidencia empírica de que este flujo funcione con citizen developers reales.
- Los perfiles, el journey y el story map de barbería son hipótesis de dominio, no evidencia de usuarios.
- Q-SDD-04 queda resuelto por decisión de diseño (EARS plegado), no por validación con el PO.
- Q-SDD-08 se resuelve como trazabilidad contextual por etapa; no se crea una matriz global.
- La vista previa no es despliegue ni código real.
- `PROTOTIPO-002`, `ANALISIS-PROTO-002` y `PLAN-PRUEBA-002` siguen pendientes.

## 6. Estado de aplicación

| Artefacto | Versión aplicada | Estado |
|-----------|------------------|--------|
| `PANTALLAS-001` | 0.4.0 | Aplicado como propuesta |
| `MAPA-NAVEGACION-001` | 1.3.0 | Propuesto, no verificado |
| `PERSONA-001` | 0.2.0 | Aplicado como propuesta |
| `JOURNEY-001` | 0.3.0 | Aplicado como propuesta |
| `STORY-MAP-001` | 0.3.0 | Aplicado como propuesta |
| `MVP` | 0.2.0 | Aplicado como propuesta |
| `CAMBIO-DISENO-004` | 0.6.0 | Alineado, pendiente de aprobación |
| `CAMBIO-DISENO-005` | 0.4.0 | Alineado, pendiente de aprobación |
| `INSTRUCCION-PROTO-004` | 0.1.0 | Creado, no enviado |
| `PROTOTIPO-002` | — | No existe |
| `ANALISIS-PROTO-002` | — | No existe |
| `PLAN-PRUEBA-002` | — | No existe |

**Validador:** 115 artefactos, 294 vínculos y 4 advertencias legacy. No hay artefactos aprobados.

**Pendiente de confirmación:** si la app de barbería es solo el ejemplo de P-06 o el producto completo a prototipar.
