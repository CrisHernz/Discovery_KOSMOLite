# Discovery KOSMO Lite — Artefactos del ciclo DCU

> Repositorio documental de los artefactos producidos en el ciclo de **Diseño Centrado en el Usuario (DCU)** de **KOSMO Lite**, estructurado según **ISO 9241-210:2019** y generado con el framework [Empatiaq](https://github.com/CrisHernz/Empatiaq).
>
> **Este repositorio no contiene el framework Empatiaq ejecutable.** Contiene los artefactos del proyecto, su trazabilidad y los contratos necesarios para interpretarlos. Las copias de agentes, skills y comandos se incluyen únicamente como **anexos documentales** en `anexos/`.

| Campo | Valor |
|---|---|
| `project_id` | `PROYECTO-001` |
| `project_name` | KOSMO Lite |
| `objective_active` | `OBJETIVO-001` |
| `iteration_active` | `ITERACION-005` |
| `current_stage` | `design` |
| Última actualización de artefactos | 2026-11-30 |
| Publicación del repositorio | 2026-12-10 |
| Artefactos con ID en este repo | 115 (113 activos + 2 archivados en el Anexo XXI) |
| Anexos publicados | 23 (`ANEXO-I`–`ANEXO-XXIII`) |
| Vínculos de trazabilidad | 294 |
| Artefactos aprobados | 0 |

> **Advertencia de estado:** el proyecto es documental y formativo. Ningún artefacto está aprobado formalmente. Las afirmaciones de este repositorio no sustituyen validación con usuarios ni aprobación del PO.

---

## Tabla de contenidos

- [1. Alcance del repositorio](#1-alcance-del-repositorio)
- [2. Contexto del proyecto](#2-contexto-del-proyecto)
- [3. Estado actual](#3-estado-actual)
- [4. Estructura del repositorio](#4-estructura-del-repositorio)
- [5. Las etapas del ciclo DCU](#5-las-etapas-del-ciclo-dcu)
- [6. Catálogo de artefactos](#6-catálogo-de-artefactos)
- [7. Cómo leer un artefacto](#7-cómo-leer-un-artefacto)
- [8. Trazabilidad](#8-trazabilidad)
- [9. Limitaciones y advertencias](#9-limitaciones-y-advertencias)
- [10. Cómo actualizar este repositorio](#10-cómo-actualizar-este-repositorio)
- [11. Referencias](#11-referencias)

---

## 1. Alcance del repositorio

### 1.1. Qué incluye

| Carpeta / archivo | Contenido |
|---|---|
| `01-planificacion/` | Brief inicial y feedback de alcance del profesor. |
| `02-investigacion/` | Planes, guías, entrevistas, transcripciones procesadas, evidencias, hallazgos y fuentes. |
| `03-analisis/` | Insights, necesidades, oportunidades, persona, journey map, story map y MVP. |
| `04-diseno/` | Fundamentos visuales, pantallas, mapa navegacional, instrucciones y cambios de diseño, snapshot y análisis estructural del prototipo. |
| `05-evaluacion/` | Prototipo registrado, plan y tareas de prueba, protocolo, sesión, transcripción, análisis y recomendaciones. |
| `06-iteracion/` | Iteraciones del proyecto y documento de requisitos de edición híbrida. |
| `_contracts/` | Reglas de metadatos, identificadores y aprobación. |
| `_traceability/` | Vínculos, matriz, checkpoint y registro de iteraciones. |
| `anexos/` | Anexos I–XXIII: 19 de contenido (6 agentes, 11 skills y 2 gráficos) y 4 de reproducibilidad (configuración, catálogo, muestras y guía). |
| `PROJECT_STATUS.md` | Estado operativo resumido del proyecto. |
| `README.md` | Este documento. |

### 1.2. Qué no incluye

| Excluido | Motivo |
|---|---|
| `08-bitacora/` | Sesiones, prompts y resultados de trabajo. Se excluye completa, salvo `VDIR-001` y `MOOD-001`, que se conservan como artefactos archivados en el Anexo XXI. |
| `.opencode/` | Framework Empatiaq (agentes, comandos, skills, scripts y dependencias). Las copias de agentes, skills y comandos sí están en `anexos/ANEXO-XX-catalogo-configuracion/`. |
| `templates/` | Plantillas del framework. |
| `docs/` | Tesis, metodología y documentos de apoyo externos al ciclo. |
| `opencode.json` (raíz) | Configuración del framework. La copia publicada como anexo está en `anexos/ANEXO-XX-catalogo-configuracion/opencode.json`. |
| `node_modules/`, caches y logs | Dependencias y archivos de ejecución. |
| VTT/TXT crudos de transcripción | Fuentes primarias de audio/transcripción; se conservan las transcripciones procesadas en Markdown. |
| `.../SNAPSHOT-PROTO-20261026-024855/extraido/` | Duplicado exacto de `contenido/`; se conserva una sola copia. |

### 1.3. Nota de integridad

- Las referencias a rutas `VTT`/`TXT` dentro del frontmatter son **referencias de procedencia histórica**. Los archivos crudos no se distribuyen en este repositorio; las transcripciones procesadas sí están en `02-investigacion/transcripciones/` y `05-evaluacion/transcripciones/`.
- `FUNDAMENTOS-001` menciona `VDIR-001` y `MOOD-001` como antecedentes archivados. Esos dos artefactos se conservan en `anexos/ANEXO-XXI-catalogo-artefactos/archivados/`; el resto de `08-bitacora/` no se distribuye.
- El snapshot del prototipo conserva `contenido/`, `inventario/`, `_snapshot.md` y el ZIP original para verificar los hashes. Se eliminó únicamente la copia `extraido/`, idéntica a `contenido/`.
- `PROJECT_STATUS.md` puede mencionar rutas del framework (`.opencode/scripts/...`) y comandos como `/dcu-status`. Esos comandos requieren el framework Empatiaq, que se instala aparte.

---

## 2. Contexto del proyecto

**KOSMO Lite** es una propuesta de plataforma low-code orientada a **citizen developers** (personas de negocio sin formación formal en programación). El objetivo es acompañar la traducción de una idea de negocio a un producto software, reduciendo la brecha entre el lenguaje del negocio y el lenguaje técnico.

El flujo que se está consolidando es:

```text
Brief de negocio → Roadmap de módulos/specs → Especificación por funcionalidad
→ Historias y criterios → Requisitos verificables → Vista previa de implementación
```

La iteración activa (`ITERACION-005`) es la **iteración 2 — Requisitos**. Su foco es:

- Brief de negocio ampliado y editable.
- Roadmap por capas con dependencias.
- Especificación en acordeón y requisitos en formato EARS.
- Implementación y vista previa sin código real.
- Preinvestigación comparativa de 90 minutos (planificada, aún no ejecutada).

El diseño vigente se realiza en **Figma Design** y se documenta con `DICTADO-DISENO` antes de reconciliar la navegación. El flujo **Figma Make / Magic Patterns** queda como legado y es el que produjo los artefactos de prototipo actualmente registrados.

---

## 3. Estado actual

### 3.1. Estado por etapa

| Etapa | `framework_stage` | Estado | Artefacto principal |
|---|---|---|---|
| `01-planificacion` | planning | completado | `OBJETIVO-001`, `FUENTE-001` |
| `02-investigacion` | research | en progreso | `PLAN-INVESTIGACION-001/002`, `ENTREVISTA-002`, `EVIDENCIA-017–029`, `HALLAZGO-010–016` |
| `03-analisis` | analysis | en progreso | `INSIGHT-001–004`, `PERSONA-001`, `JOURNEY-001`, `STORY-MAP-001`, `MVP` |
| `04-diseno` | design | en progreso | `FUNDAMENTOS-001`, `PANTALLAS-001`, `MAPA-NAVEGACION-001`, `ANALISIS-PROTO-001` |
| `05-evaluacion` | evaluation | en progreso | `PROTOTIPO-001`, `PLAN-PRUEBA-001`, `SESION-PRUEBA-001`, `RECOMENDACION-001–004` |
| `06-iteracion` | iteration | en progreso | `ITERACION-004`, `ITERACION-005` |

### 3.2. Conteos

| Métrica | Valor |
|---|---:|
| Artefactos con ID en este repo | 115 (113 activos + 2 archivados en el Anexo XXI) |
| Anexos publicados | 23 (`ANEXO-I`–`ANEXO-XXIII`) |
| Vínculos registrados | 294 |
| Entrevistas registradas | 2 (`ENTREVISTA-001` placeholder; `ENTREVISTA-002` de validación) |
| Evidencias | 29 (`EVIDENCIA-001–029`) |
| Hallazgos | 16 (`HALLAZGO-001–016`) |
| Fuentes de investigación | 6 (`FUENTE-001–006`) |
| Insights | 4 (`INSIGHT-001–004`) |
| Necesidades | 4 (`NECESIDAD-001–004`) |
| Oportunidades | 2 (`OPORTUNIDAD-001–002`) |
| Personas | 1 (`PERSONA-001`) |
| Journey Maps | 1 (`JOURNEY-001`) |
| Story Maps | 1 (`STORY-MAP-001`) |
| MVPs | 1 (`MVP`) |
| Pantallas descritas | 7 (`P-00–P-06`) |
| Mapas navegacionales | 1 (`MAPA-NAVEGACION-001`) |
| Snapshots de prototipo | 1 (`SNAPSHOT-PROTO-20261026-024855`) |
| Contextos estructurales | 1 (`ANALISIS-PROTO-001`) |
| Tareas de evaluación | 12 (`TAREA-PRUEBA-001–012`) |
| Recomendaciones UX | 4 (`RECOMENDACION-001–004`) |
| Cambios de diseño | 4 (`CAMBIO-DISENO-003–006`) |
| Iteraciones | 2 artefactos `ITERACION` (`ITERACION-004/005`); 3 iteraciones de producto en `registry.json` |
| Artefactos aprobados | 0 |

> Los 115 artefactos con `artifact_id` incluyen 113 activos en las etapas 01–06 y 2 archivados (`VDIR-001`, `MOOD-001`) en el Anexo XXI. `06-iteracion/requisitos-edicion-hibrida.md` es un documento de trabajo sin `artifact_id` y no se cuenta. `PROJECT_STATUS.md` reporta el mismo total de 115.

### 3.3. Distribución por estado

| `status` | Significado | Artefactos |
|---|---|---:|
| `draft` | Borrador en elaboración o pendiente de revisión. | 75 |
| `documented` | Documentado, sin aprobación formal. | 28 |
| `pending_approval` | Enviado a revisión; aún no aprobado. | 3 |
| `ready_for_analysis` | Snapshot listo para análisis. | 1 |
| `completed` | Trabajo concluido (tareas ejecutadas). | 6 |

> Los conteos de estado se calcularon sobre los 113 artefactos activos. Los dos archivados (`VDIR-001`, `MOOD-001`) están en `draft`, por lo que el total del catálogo es 77 `draft`, 28 `documented`, 6 `completed`, 3 `pending_approval` y 1 `ready_for_analysis` = 115. El documento de trabajo `06-iteracion/requisitos-edicion-hibrida.md` no tiene `artifact_id` y no se incluye en la distribución.

---

## 4. Estructura del repositorio

```text
Discovery_KOSMOLite/
├── README.md
├── PROJECT_STATUS.md
├── .gitignore
├── _contracts/
│   ├── approval.md
│   ├── identifiers.md
│   └── metadata-common.md
├── _traceability/
│   ├── _manifest.md
│   ├── checkpoint.json
│   ├── matriz-trazabilidad.md
│   ├── vinculos.json
│   ├── limpieza-2026-10-20.md
│   ├── limpieza-2026-10-25.md
│   └── iterations/
│       └── registry.json
├── 01-planificacion/
│   ├── _manifest.md
│   ├── brief-inicial.md                         # OBJETIVO-001
│   └── fuentes/
│       └── FUENTE-001-feedback-profesor-2026-10-28.md
├── 02-investigacion/
│   ├── _manifest.md
│   ├── analisis/
│   │   ├── ENTREVISTA-001-analisis.md
│   │   ├── ENTREVISTA-002-analisis.md
│   │   ├── evidencias/
│   │   │   └── EVIDENCIA-001.md … EVIDENCIA-029.md
│   │   └── hallazgos/
│   │       └── HALLAZGO-001.md … HALLAZGO-016.md
│   ├── entrevistas/
│   │   ├── entrevista.md                        # ENTREVISTA-001 (placeholder)
│   │   ├── guia-entrevista.md                   # GUIA-ENTREVISTA-001
│   │   ├── ENTREVISTA-002.md
│   │   └── GUIA-ENTREVISTA-002.md
│   ├── fuentes/
│   │   └── FUENTE-002 … FUENTE-006
│   ├── participantes/
│   │   └── PARTICIPANTE-001.md
│   ├── plan-investigacion.md                    # PLAN-INVESTIGACION-001
│   ├── plan-investigacion-002.md                # PLAN-INVESTIGACION-002
│   └── transcripciones/
│       ├── ENTREVISTA-001-transcripcion.md
│       └── ENTREVISTA-002-transcripcion.md
├── 03-analisis/
│   ├── _manifest.md
│   ├── INSIGHT-001.md … INSIGHT-004.md
│   ├── NECESIDAD-001.md … NECESIDAD-004.md
│   ├── OPORTUNIDAD-001.md … OPORTUNIDAD-002.md
│   ├── RELEASE-MVP.md                           # MVP
│   ├── journeys/
│   │   └── JOURNEY-001.md
│   ├── personas/
│   │   └── PERSONA-001.md
│   └── story-maps/
│       └── STORY-MAP-001.md
├── 04-diseno/
│   ├── _manifest.md
│   ├── figma-make/                              # Legado Figma Make / Magic Patterns
│   │   ├── _manifest.md
│   │   ├── cambios/
│   │   │   ├── CAMBIO-DISENO-003-migracion-magic-patterns.md
│   │   │   ├── CAMBIO-DISENO-004-claridad-contexto-acciones-estados.md
│   │   │   ├── CAMBIO-DISENO-005-roadmap-modulos-vista-previa.md
│   │   │   └── CAMBIO-DISENO-006-consolidacion-flujo-2026-11-11.md
│   │   └── refinamientos/
│   │       ├── INSTRUCCION-PROTO-002-migracion-magic-patterns.md
│   │       ├── INSTRUCCION-PROTO-003-roadmap-modulos-vista-previa.md
│   │       └── INSTRUCCION-PROTO-004-flujo-consolidado.md
│   ├── fundamentos/
│   │   └── FUNDAMENTOS-001.md
│   ├── mapa-navegacional/
│   │   ├── _manifest.md
│   │   └── MAPA-NAVEGACION-001.md
│   ├── pantallas/
│   │   └── PANTALLAS-001.md
│   └── prototipo-descargado/
│       ├── _manifest.md
│       ├── analisis/
│       │   ├── ANALISIS-PROTO-001.md
│       │   ├── LEEME.md
│       │   └── ANALISIS-PROTO-001/
│       │       ├── 00-overview.md … 07-uncertainties.md
│       │       └── data/prototype-context.json
│       ├── fuente/
│       │   ├── LEEME.md
│       │   ├── Prototipo web de KOSMO.zip
│       │   └── SNAPSHOT-PROTO-20261026-024855/
│       │       ├── _snapshot.md
│       │       ├── contenido/                   # Copia de solo lectura del prototipo
│       │       └── inventario/
│       └── instrucciones/
│           └── analisis-estructural.md
├── 05-evaluacion/
│   ├── _manifest.md
│   ├── analisis/
│   │   └── SESION-PRUEBA-001-analisis.md
│   ├── heuristicas/
│   │   └── .gitkeep                             # EVAL-HEURISTICA pendiente
│   ├── planes/
│   │   └── PLAN-PRUEBA-001.md
│   ├── protocolos/
│   │   └── PROTOCOLO-001.md
│   ├── prototipos/
│   │   └── PROTOTIPO-001.md
│   ├── recomendaciones/
│   │   └── RECOMENDACION-001.md … RECOMENDACION-004.md
│   ├── sesiones/
│   │   └── SESION-PRUEBA-001.md
│   ├── tareas/
│   │   └── TAREA-PRUEBA-001.md … TAREA-PRUEBA-012.md
│   └── transcripciones/
│       └── SESION-PRUEBA-001-transcripcion.md
├── 06-iteracion/
│   ├── _manifest.md
│   ├── ITERACION-004-simplificacion-diseno.md
│   ├── ITERACION-005-investigacion-aclaracion.md
│   └── requisitos-edicion-hibrida.md
└── anexos/
    ├── README.md
    ├── _manifiesto.md
    ├── manifiesto.json
    ├── SHA256SUMS
    ├── _scripts/
    ├── ANEXO-I-agente-elicitador/
    │   ├── LEEME.md
    │   └── AGENTE.md
    ├── …
    ├── ANEXO-XII-mockups-excalidraw/
    │   ├── LEEME.md
    │   └── imagenes/
    ├── ANEXO-XIII-prototipo-figma/
    │   ├── LEEME.md
    │   └── imagenes/
    ├── …
    ├── ANEXO-XX-catalogo-configuracion/
    │   ├── README.md
    │   ├── agentes/
    │   ├── skills/
    │   ├── comandos/
    │   └── opencode.json
    ├── ANEXO-XXI-catalogo-artefactos/
    │   ├── README.md
    │   ├── catalogo.md
    │   ├── catalogo.csv
    │   └── archivados/
    ├── ANEXO-XXII-muestras-artefactos/
    │   └── 01-…md … 17-…md
    └── ANEXO-XXIII-guia-figuras/
        ├── README.md
        └── FIGURAS.md
```

### 4.1. Función de cada carpeta

| Carpeta | Función | Documento de detalle |
|---|---|---|
| `01-planificacion/` | Definir el contexto inicial, el objetivo y el alcance del Discovery. | `01-planificacion/_manifest.md` |
| `02-investigacion/` | Diseñar y ejecutar la investigación: fuentes, participantes, entrevistas, evidencias y hallazgos. | `02-investigacion/_manifest.md` |
| `03-analisis/` | Convertir evidencias en insights, necesidades, personas, journeys, oportunidades, story map y MVP. | `03-analisis/_manifest.md` |
| `04-diseno/` | Producir fundamentos, pantallas, navegación, instrucciones y análisis del prototipo. | `04-diseno/_manifest.md` |
| `05-evaluacion/` | Planificar y registrar la evaluación de usabilidad, sus hallazgos y recomendaciones. | `05-evaluacion/_manifest.md` |
| `06-iteracion/` | Registrar qué se itera, por qué y qué artefactos se afectan. | `06-iteracion/_manifest.md` |
| `_contracts/` | Reglas comunes de metadatos, identificadores y aprobación. | `_contracts/*.md` |
| `_traceability/` | Vínculos, matriz, checkpoint y registro de iteraciones. | `_traceability/_manifest.md` |
| `anexos/` | Copias de agentes y skills, catálogo de artefactos, muestras y guía de figuras para el documento. | `anexos/README.md` |

### 4.2. Anexos para el documento

Los anexos conservan la numeración usada en el capítulo: **I–XIX** son las copias individuales de los 6 agentes, las 11 skills y los 2 gráficos; **XX–XXIII** son el catálogo de configuración, el catálogo de artefactos, las muestras y la guía de figuras.

| Anexo | Contenido | Entrada |
|---|---|---|
| I, III, V, X, XVI, XIX | Agentes `@elicitador`, `@investigador`, `@analista`, `@diseniador`, `@evaluador` y `@orquestador-dcu` | `anexos/ANEXO-…/AGENTE.md` |
| II, IV, VI, VII, VIII, IX, XI, XIV, XV, XVII, XVIII | Skills `context-elicitation`, `transcript-processor`, `affinity-diagram`, `persona-profile`, `journey-map`, `story-map`, `figma-context`, `design-walkthrough`, `navigation-map`, `usability-testing` y `test-transcript-analyzer` | `anexos/ANEXO-…/SKILL.md` |
| XII | Mockups de baja fidelidad (Excalidraw) | `anexos/ANEXO-XII-mockups-excalidraw/LEEME.md` |
| XIII | Prototipo de alta fidelidad (Figma Design) | `anexos/ANEXO-XIII-prototipo-figma/LEEME.md` |
| XX | Configuración completa: 7 agentes, 21 skills, 15 comandos y `opencode.json` | `anexos/ANEXO-XX-catalogo-configuracion/README.md` |
| XXI | Catálogo de los 115 artefactos (113 activos + 2 archivados) | `anexos/ANEXO-XXI-catalogo-artefactos/catalogo.md` |
| XXII | 17 muestras de artefactos para imprimir o citar | `anexos/ANEXO-XXII-muestras-artefactos/README.md` |
| XXIII | Guía de figuras 4–14 y fragmentos listos para capturar | `anexos/ANEXO-XXIII-guia-figuras/FIGURAS.md` |

> El agente `@planificador` no ocupa un anexo individual: su copia completa está dentro del Anexo XX (`agentes/planificador.md`). El índice completo, las convenciones y las notas de conteo están en `anexos/README.md`. Las imágenes de los anexos XII y XIII están pendientes; no se inventaron ni se sustituyeron por capturas del prototipo legacy.

---

## 5. Las etapas del ciclo DCU

### 5.1. `01-planificacion` — Planificación

**Propósito:** definir el contexto inicial, el objetivo de Discovery y los resultados esperados.

| Entradas | Salidas |
|---|---|
| Idea, problema, objetivo y solicitud del PO. | Brief inicial, objetivo registrado y supuestos documentados. |

| Artefacto | Versión | Estado | Función |
|---|---|---|---|
| `OBJETIVO-001` | 0.2.0 | `draft` | Brief inicial de Discovery de KOSMO. |
| `FUENTE-001` | — | `documented` | Feedback del profesor sobre alcance e iteraciones. No es evidencia de usabilidad. |

### 5.2. `02-investigacion` — Investigación

**Propósito:** obtener evidencia de usuarios, fuentes y contexto para sustentar hallazgos.

| Entradas | Salidas |
|---|---|
| Brief inicial, preguntas de investigación y plan aprobado. | Participantes, fuentes, guías, entrevistas, transcripciones, evidencias y hallazgos. |

| Artefacto | Cantidad | Estado | Función |
|---|---:|---|---|
| `PLAN-INVESTIGACION-001/002` | 2 | `draft` / `pending_approval` | Plan de discovery y plan de preinvestigación comparativa. |
| `GUIA-ENTREVISTA-001/002` | 2 | `draft` / `pending_approval` | Guías de entrevista. |
| `PARTICIPANTE-001` | 1 | `draft` | PO de KOSMO como participante. |
| `ENTREVISTA-001` | 1 | `draft` | Entrevista de discovery (placeholder). |
| `ENTREVISTA-002` | 1 | `draft` | Sesión de contextualización y validación de la iteración 2. |
| Transcripciones procesadas | 2 | `draft` / `documented` | `ENTREVISTA-001-transcripcion`, `ENTREVISTA-002-transcripcion`. |
| `EVIDENCIA-001–029` | 29 | `draft` / `documented` | Citas o hechos extraídos de entrevistas y fuentes. |
| `HALLAZGO-001–016` | 16 | `draft` | Síntesis interpretativas de las evidencias. |
| `FUENTE-002–006` | 5 | `documented` | Benchmarking, observación del PO e investigación documental. No son evidencia de usuario. |

> `ENTREVISTA-001` sigue siendo un placeholder y no se usa como evidencia. `ENTREVISTA-002` es una sesión de validación con el PO, no una entrevista de descubrimiento ni una prueba de usabilidad.

### 5.3. `03-analisis` — Análisis

**Propósito:** transformar evidencias y hallazgos en requisitos de usuario y alcance de producto.

| Entradas | Salidas |
|---|---|
| Evidencias y hallazgos de `02-investigacion/`. | Insights, necesidades, oportunidades, persona, journey, story map y MVP. |

| Artefacto | Versión | Estado | Función |
|---|---|---|---|
| `INSIGHT-001–004` | — | `draft` | Interpretaciones que explican el problema y el flujo. |
| `NECESIDAD-001–004` | — | `draft` | Necesidades formuladas desde los insights. |
| `OPORTUNIDAD-001–002` | — | `draft` | Oportunidades de diseño priorizadas. |
| `PERSONA-001` | 0.2.0 | `draft` | Arquetipo del ciudadano desarrollador; incluye barbería como hipótesis. |
| `JOURNEY-001` | 0.3.0 | `draft` | Journey del ciudadano desarrollador usando KOSMO. |
| `STORY-MAP-001` | 0.3.0 | `draft` | Story map con historias `HISTORIA-025–040` y ejemplo de barbería. |
| `MVP` | 0.2.0 | `draft` | Alcance hasta vista previa, sin código real ni despliegue. |

### 5.4. `04-diseno` — Diseño

**Propósito:** producir la solución visual, la navegación y las instrucciones de prototipado; documentar el diseño real antes de evaluarlo.

| Entradas | Salidas |
|---|---|
| Personas, journeys, story map, MVP y oportunidades. | Fundamentos, pantallas, mapa navegacional, instrucciones, cambios, snapshot y análisis del prototipo. |

| Artefacto | Versión | Estado | Función |
|---|---|---|---|
| `FUNDAMENTOS-001` | 0.1.1 | `draft` | Paleta, tipografía, accesibilidad y tokens. |
| `PANTALLAS-001` | 0.4.0 | `draft` | Descripción de `P-00–P-06`; la sección 10 es la vigente. |
| `MAPA-NAVEGACION-001` | 1.3.0 | `draft` | Navegación propuesta; no verificada contra el prototipo. |
| `INSTRUCCION-PROTO-002/003/004` | — | `draft` | Instrucciones de prototipado en Figma Make (legado). |
| `CAMBIO-DISENO-003–006` | — | `draft` | Cambios de diseño propuestos; no aprobados ni enviados. |
| `SNAPSHOT-PROTO-20261026-024855` | 1.0.0 | `ready_for_analysis` | Snapshot del prototipo exportado, con inventario de candidatos. |
| `ANALISIS-PROTO-001` | 0.2.0 | `pending_approval` | Análisis estructural del prototipo legacy; no es evidencia de usabilidad. |

> **Flujo vigente:** Figma Design + `DICTADO-DISENO`. Ese dictado aún no se ha producido. `PROTOTIPO-001`, `INSTRUCCION-PROTO-004`, `MAPA-NAVEGACION-001` y `ANALISIS-PROTO-001` corresponden al flujo anterior de Figma Make y no validan el flujo nuevo.

#### Pantallas propuestas (`PANTALLAS-001` v0.4.0, §10)

| Pantalla | Nombre | Función |
|---|---|---|
| `P-00` | Captura de la Idea | Describir la idea en una caja de texto y preparar el brief. |
| `P-01` | Página principal de proyectos | Ver proyectos y crear uno nuevo. |
| `P-02` | Workspace — Comprender el negocio | Definir y confirmar el contexto del negocio. |
| `P-03` | Workspace — Roadmap de módulos | Planificar módulos por capas y dependencias. |
| `P-04` | Workspace — Especificación | Detallar Job Stories, criterios y EARS en acordeón dentro de P-03. |
| `P-05` | Implementación | Ver tareas, progreso y acceso a la vista previa. |
| `P-06` | Vista previa | Probar el comportamiento del módulo. |

### 5.5. `05-evaluacion` — Evaluación

**Propósito:** verificar el diseño contra los requisitos mediante pruebas y evaluación.

| Entradas | Salidas |
|---|---|
| Prototipo registrado, pantallas, mapa navegacional y personas/journeys. | Plan, tareas, protocolo, sesión, transcripción, análisis, hallazgos y recomendaciones. |

| Artefacto | Versión | Estado | Función |
|---|---|---|---|
| `PROTOTIPO-001` | 1.1.1 | `draft` | Registro del prototipo legacy (KOSMO v0.1). |
| `PLAN-PRUEBA-001` | 1.1.1 | `draft` | Plan de prueba formativa con 1 participante. |
| `TAREA-PRUEBA-001–006` | — | `draft` | Tareas históricas/candidatas. |
| `TAREA-PRUEBA-007–012` | — | `completed` | Tareas ejecutadas en `SESION-PRUEBA-001`. |
| `PROTOCOLO-001` | — | `draft` | Protocolo de moderación. |
| `SESION-PRUEBA-001` | 2.0.0 | `documented` | Registro de la sesión formativa. |
| `SESION-PRUEBA-001-transcripcion` | — | `documented` | Transcripción procesada de la sesión. |
| `SESION-PRUEBA-001-analisis` | 1.0.0 | `draft` | Análisis de la sesión y hallazgos. |
| `RECOMENDACION-001–004` | — | `draft` | Recomendaciones UX derivadas de los hallazgos. |
| `EVAL-HEURISTICA` | — | pendiente | No generada; la carpeta existe con `.gitkeep`. |

### 5.6. `06-iteracion` — Iteración

**Propósito:** controlar qué se itera, por qué, qué artefactos se afectan y cómo se vuelve a una etapa anterior.

| Artefacto | Versión | Estado | Función |
|---|---|---|---|
| `ITERACION-004` | 0.4.0 | `draft` | Simplificación del diseño y migración a Magic Patterns. |
| `ITERACION-005` | 0.9.0 | `draft` | Iteración 2 — Requisitos: brief, roadmap, EARS y preinvestigación. |
| `requisitos-edicion-hibrida.md` | 1.0.0 | `working_document` | Requisitos de edición manual y asistida; documento de trabajo sin `artifact_id`. |

---

## 6. Catálogo de artefactos

| Prefijo / tipo | Función | Etapa | Ejemplo en este repo |
|---|---|---|---|
| `OBJETIVO` | Brief inicial y objetivo de Discovery. | 01 | `OBJETIVO-001` |
| `FUENTE` | Fuente de investigación o feedback de alcance. | 01–02 | `FUENTE-001` … `FUENTE-006` |
| `PLAN-INVESTIGACION` | Plan de investigación y preguntas. | 01–02 | `PLAN-INVESTIGACION-001/002` |
| `GUIA-ENTREVISTA` | Guion de entrevista. | 02 | `GUIA-ENTREVISTA-001/002` |
| `PARTICIPANTE` | Registro del participante. | 02 | `PARTICIPANTE-001` |
| `ENTREVISTA` | Registro de entrevista o sesión de validación. | 02 | `ENTREVISTA-001/002` |
| `EVIDENCIA` | Cita o hecho extraído de una fuente. | 02 | `EVIDENCIA-001–029` |
| `HALLAZGO` | Interpretación sintetizada de evidencias. | 02 | `HALLAZGO-001–016` |
| `INSIGHT` | Explicación del problema o del comportamiento. | 03 | `INSIGHT-001–004` |
| `NECESIDAD` | Necesidad de usuario formulada. | 03 | `NECESIDAD-001–004` |
| `OPORTUNIDAD` | Oportunidad de diseño priorizada. | 03 | `OPORTUNIDAD-001–002` |
| `PERSONA` | Arquetipo de usuario. | 03 | `PERSONA-001` |
| `JOURNEY` | Mapa de experiencia del usuario. | 03 | `JOURNEY-001` |
| `STORY-MAP` | Backbone, historias y línea de corte MVP. | 03 | `STORY-MAP-001` |
| `HISTORIA` | Historia de usuario dentro del story map. | 03 | `HISTORIA-025–040` |
| `MVP` | Alcance mínimo de la release. | 03 | `MVP` v0.2.0 |
| `FUNDAMENTOS` | Paleta, tipografía, accesibilidad y tokens. | 04 | `FUNDAMENTOS-001` |
| `PANTALLAS` | Descripción de pantallas y componentes. | 04 | `PANTALLAS-001` |
| `MAPA-NAVEGACION` | Nodos, transiciones y retornos. | 04 | `MAPA-NAVEGACION-001` |
| `INSTRUCCION-PROTO` | Prompt maestro o instrucción de actualización. | 04 | `INSTRUCCION-PROTO-002–004` |
| `CAMBIO-DISENO` | Cambio solicitado y su impacto. | 04 | `CAMBIO-DISENO-003–006` |
| `SNAPSHOT-PROTO` | Copia inmutable del prototipo con inventario. | 04 | `SNAPSHOT-PROTO-20261026-024855` |
| `ANALISIS-PROTO` | Análisis estructural del prototipo. | 04 | `ANALISIS-PROTO-001` |
| `DICTADO-DISENO` | Recorrido y dictado del diseño en Figma Design. | 04 | **No generado aún** |
| `PROTOTIPO` | Registro del prototipo y su versión. | 04–05 | `PROTOTIPO-001` |
| `PLAN-PRUEBA` | Plan de evaluación de usabilidad. | 05 | `PLAN-PRUEBA-001` |
| `TAREA-PRUEBA` | Tarea de prueba con criterios. | 05 | `TAREA-PRUEBA-001–012` |
| `PROTOCOLO` | Protocolo de moderación y consentimiento. | 05 | `PROTOCOLO-001` |
| `SESION-PRUEBA` | Registro de la sesión ejecutada. | 05 | `SESION-PRUEBA-001` |
| `EVAL-HEURISTICA` | Evaluación contra heurísticas y WCAG. | 05 | Pendiente |
| `RECOMENDACION` | Recomendación UX con evidencia y prioridad. | 05 | `RECOMENDACION-001–004` |
| `ITERACION` | Registro de la iteración y su disparador. | 06 | `ITERACION-004/005` |
| `_manifest` | Propósito, entradas, salidas y condiciones de una etapa. | 01–06 | `_manifest.md` |
| `_contracts` | Reglas de metadatos, IDs y aprobación. | Soporte | `metadata-common.md`, `identifiers.md`, `approval.md` |
| `_traceability` | Vínculos y estado de trazabilidad. | Soporte | `vinculos.json`, `matriz-trazabilidad.md` |

---

## 7. Cómo leer un artefacto

Cada artefacto es un archivo Markdown con **frontmatter YAML**. Los campos más importantes son:

```yaml
---
artifact_id: "PERSONA-001"
artifact_type: "persona"
title: "Ciudadano desarrollador — Arquetipo preliminar"
version: "0.2.0"
status: "draft"
evidence_origin: "mixed"
sources: ["HALLAZGO-001", "HALLAZGO-002"]
related_artifacts: ["INSIGHT-001", "JOURNEY-001"]
approval:
  required: true
  status: "pending"
  reviewed_by: null
  reviewed_at: null
---
```

### 7.1. Campos

| Campo | Para qué sirve |
|---|---|
| `artifact_id` | Identificador único y estable. Es la clave para trazar. |
| `artifact_type` | Tipo de artefacto (persona, hallazgo, pantalla, etc.). |
| `title` | Nombre legible. |
| `version` | Versión del artefacto. |
| `status` | Estado de elaboración (`draft`, `documented`, `pending_approval`, `completed`, etc.). |
| `sources` | Evidencias o artefactos de los que se alimenta. |
| `related_artifacts` | Artefactos relacionados. |
| `approval.status` | Estado de aprobación humana (`pending`, `approved`, `not_required`). |

### 7.2. Estados

| Estado | Significado |
|---|---|
| `draft` | Borrador; puede cambiar. |
| `documented` | Documentado; no implica aprobación. |
| `pending_approval` | En revisión; aún no aprobado. |
| `completed` | Trabajo concluido (por ejemplo, una tarea ejecutada). |
| `approved` | Aprobado formalmente. **No hay artefactos en este estado.** |

### 7.3. Nomenclatura

- Los IDs canónicos son los del frontmatter: `PERSONA-001`, `HALLAZGO-003`, `MAPA-NAVEGACION-001`.
- Algunos nombres de archivo son legados y no coinciden con el ID: `02-investigacion/entrevistas/entrevista.md` contiene `ENTREVISTA-001`; `guia-entrevista.md` contiene `GUIA-ENTREVISTA-001`.
- Los archivos que empiezan con `_` (`_manifest.md`, `_contracts/`, `_traceability/`) son soporte, no artefactos de usuario.
- `PROJECT_STATUS.md` es un resumen operativo; la fuente de verdad sigue siendo el frontmatter de cada artefacto.

---

## 8. Trazabilidad

### 8.1. Cadena principal

```text
OBJETIVO
→ PLAN-INVESTIGACION
→ FUENTE / ENTREVISTA
→ EVIDENCIA
→ HALLAZGO
→ INSIGHT
→ NECESIDAD
→ PERSONA
→ JOURNEY
→ OPORTUNIDAD
→ STORY-MAP
→ HISTORIA
→ MVP
→ FUNDAMENTOS
→ PANTALLAS
→ MAPA-NAVEGACION
→ INSTRUCCION-PROTO
→ PROTOTIPO
→ SNAPSHOT-PROTO
→ ANALISIS-PROTO
→ MAPA-NAVEGACION verificado
→ PLAN-PRUEBA / TAREA-PRUEBA / PROTOCOLO
→ SESION-PRUEBA
→ EVIDENCIA / HALLAZGO de usabilidad
→ RECOMENDACION
→ ITERACION
```

**Flujo vigente:** entre `PROTOTIPO` y `MAPA-NAVEGACION` se interpone `DICTADO-DISENO`. Ese artefacto aún no se ha generado; los artefactos de prototipo actuales usan el flujo legado `SNAPSHOT-PROTO → ANALISIS-PROTO`.

### 8.2. Archivos de trazabilidad

| Archivo | Función |
|---|---|
| `_traceability/vinculos.json` | 294 vínculos con origen, destino, tipo, fecha y estado. |
| `_traceability/matriz-trazabilidad.md` | Matriz legible de relaciones. |
| `_traceability/checkpoint.json` | Estado rápido del proyecto para carga. |
| `_traceability/iterations/registry.json` | Registro de iteraciones de producto. |
| `_traceability/_manifest.md` | Propósito y reglas de la trazabilidad. |
| `_traceability/limpieza-*.md` | Registro histórico de limpiezas de artefactos. |

### 8.3. Ejemplo de vínculo

```yaml
link_id: "LINK-001"
source_id: "HALLAZGO-006"
target_id: "RECOMENDACION-001"
relation_type: "derived_from"
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
status: active
validation_status: pending_approval
```

### 8.4. Reglas

1. Cada artefacto tiene un ID único.
2. Los vínculos se registran en `vinculos.json` y se reflejan en la matriz.
3. No existe propagación automática de cambios.
4. Los cambios se marcan como `review_required`.
5. La aprobación humana es requisito para avanzar.
6. `applied` no equivale a `verified`; una ruta observada no equivale a un flujo validado.

---

## 9. Limitaciones y advertencias

- **Ningún artefacto está aprobado.** La mayoría está en `draft` o `documented`.
- **La evaluación es formativa**, con **1 participante** (PO/docente), no representativo del citizen developer.
- Solo se probaron **P-01, P-02 y la versión antigua de P-03**. **P-04, P-05, P-06** y el flujo de roadmap/módulos/vista previa **no se probaron**.
- `SESION-PRUEBA-001` se ejecutó **antes** de la aprobación de `ANALISIS-PROTO-001` y de la reconciliación de `MAPA-NAVEGACION-001`. Se documenta la brecha; **no se afirma cobertura de rutas**.
- El moderador anunció **8 tareas**; se ejecutaron **6** y no se documentaron las tareas 7–8.
- La fecha de la sesión (2026-10-25) se infiere del VTT; no está confirmada.
- La transcripción es automática y contiene errores; las citas se conservan literales.
- `ITERACION-005` está abierta. La **preinvestigación comparativa de 90 minutos** está planificada, **no ejecutada**.
- `ENTREVISTA-002` es una **sesión de validación con el PO**, no una entrevista de descubrimiento ni una prueba de usabilidad. No ejecutó `GUIA-ENTREVISTA-002`.
- `ENTREVISTA-001` sigue siendo un **placeholder** y no se usa como evidencia.
- `FUENTE-001` es feedback de alcance, no evidencia de usabilidad.
- `FUENTE-002`–`006` son investigación secundaria u observaciones del PO; no son evidencia de usuario ni cierran la validación.
- Los hallazgos `HALLAZGO-010–016` son síntesis de una sola sesión con el PO; no son requisitos aprobados.
- `MVP` v0.2.0 excluye **código real y despliegue**; el alcance llega hasta la vista previa.
- `PERSONA-001`, `JOURNEY-001` y `STORY-MAP-001` distinguen al ciudadano desarrollador del dominio de ejemplo. Los perfiles de barbería son **hipótesis no validadas**.
- El flujo vigente es **Figma Design + `DICTADO-DISENO`**, pero ese dictado **no se ha producido**. `PROTOTIPO-001`, `INSTRUCCION-PROTO-004`, `MAPA-NAVEGACION-001` y `ANALISIS-PROTO-001` corresponden al flujo anterior de **Figma Make** y no validan el flujo nuevo.
- `PANTALLAS-001` v0.4.0 añade la sección 10 con `P-00–P-06`; prevalece sobre la sección 9 para `P-00` y `P-02–P-06`. Es una propuesta no validada con el PO ni con citizen developers.
- `CAMBIO-DISENO-003`–`006` no están aprobados; `004`, `005` y `006` no se enviaron a Figma Make ni se aplicaron al prototipo.
- `ANALISIS-PROTO-001` está completo pero pendiente de aprobación; `MAPA-NAVEGACION-001` sigue propuesto y no verificado contra el prototipo.
- `PLAN-PRUEBA-001` no cubre el flujo `P-00–P-06`; `PLAN-PRUEBA-002` se prepara después de la aprobación y del prototipo actualizado.
- Los archivos crudos VTT/TXT no se distribuyen; las referencias del frontmatter son de procedencia. Los artefactos archivados `VDIR-001` y `MOOD-001` sí se conservan en `anexos/ANEXO-XXI-catalogo-artefactos/archivados/`.
- Los anexos I–XIX y XX son copias literales del framework al 2026-12-10. Si el framework cambia, deben regenerarse y actualizar `anexos/manifiesto.json`.
- Los anexos XIII (Excalidraw) y XIV (Figma Design) están pendientes de imágenes o enlace. No se sustituyeron por capturas del prototipo legacy.
- La configuración real tiene **21 skills**; el texto de conclusiones dice 20. La diferencia es `forms-exporter`, una skill opcional. El Anexo XX documenta ambas lecturas.
- El texto usa **dos veces “Figura 13”**. El Anexo XXIII propone renumerar la segunda como Figura 15; la Figura 14 es la sesión de usabilidad.

---

## 10. Cómo actualizar este repositorio

Este repositorio es el **almacén de artefactos**. El framework que los genera y valida es **Empatiaq**, que se instala por separado:

```bash
git clone https://github.com/CrisHernz/Empatiaq.git
```

Flujo recomendado:

1. Trabajar en el workspace de Empatiaq con opencode.
2. Ejecutar los comandos del ciclo (`/dcu-plan`, `/dcu-status`, `/dcu-validate`, `/dcu-reporte`).
3. Revisar y aprobar los artefactos con el PO.
4. Copiar a este repositorio solo los artefactos y la trazabilidad actualizados.
5. Si cambió un agente, skill o comando, actualizar `anexos/ANEXO-XX-catalogo-configuracion/` y las copias citadas en los anexos I–XIX.
6. Regenerar las portadas, el catálogo y el manifiesto:

```bash
node anexos/_scripts/generar-leemes.mjs
node anexos/_scripts/generar-catalogo.mjs
node anexos/_scripts/generar-catalogo-configuracion.mjs
SOURCE_COMMIT=$(git -C "../Empatiaq KOSMO Lite" rev-parse HEAD) node anexos/_scripts/generar-manifiesto.mjs
```

7. Hacer commit y push.

Comandos de referencia:

| Comando | Función |
|---|---|
| `/dcu-plan` | Identificar la fase activa y coordinar el trabajo. |
| `/dcu-status` | Actualizar `PROJECT_STATUS.md` y `checkpoint.json`. |
| `/dcu-validate` | Validar IDs, frontmatter, referencias y compuertas. |
| `/dcu-reporte` | Generar un reporte del estado del proyecto. |
| `/dcu-bitacora` | Registrar un cambio en la bitácora (no se publica en este repo). |

> No edites `vinculos.json` a mano sin actualizar también la matriz y el checkpoint. Si cambias un `artifact_id`, revisa todas las referencias.

---

## 11. Referencias

- **ISO 9241-210:2019** — Ergonomics of human-system interaction. Human-centred design for interactive systems.
- **Empatiaq** — Framework DCU + opencode: <https://github.com/CrisHernz/Empatiaq>
- `PROJECT_STATUS.md` — Estado operativo y limitaciones del proyecto.
- `01-planificacion/_manifest.md` … `06-iteracion/_manifest.md` — Propósito, entradas, salidas y condiciones de cada etapa.
- `_contracts/identifiers.md` — Convención de identificadores.
- `_contracts/metadata-common.md` — Metadatos comunes.
- `_contracts/approval.md` — Reglas de aprobación y compuertas.
- `_traceability/matriz-trazabilidad.md` — Matriz legible de vínculos.
- `anexos/README.md` — Índice de los anexos I–XXIII y convenciones de cita.
- `anexos/INDICE-TESIS.md` — Correspondencia entre `escrito.md`, los anexos y las figuras.
- `anexos/manifiesto.json` — Hashes SHA-256 de las copias publicadas.
- `anexos/ANEXO-XX-catalogo-configuracion/README.md` — 7 agentes, 21 skills, 15 comandos y `opencode.json`.
- `anexos/ANEXO-XXI-catalogo-artefactos/catalogo.md` — Catálogo de los 115 artefactos.
- `anexos/ANEXO-XXII-muestras-artefactos/README.md` — 17 muestras para imprimir o citar.
- `anexos/ANEXO-XXIII-guia-figuras/FIGURAS.md` — Fragmentos y guía de captura de las figuras 4–14.
- `docs/flujo-dcu.md` — Flujo canónico completo, en el repositorio de Empatiaq (no incluido aquí).
