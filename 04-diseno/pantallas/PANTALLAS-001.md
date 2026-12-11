---
artifact_id: "PANTALLAS-001"
artifact_type: "screen_description"
title: "Pantallas — KOSMO"
version: "0.4.0"
status: draft
created_at: "2026-10-20T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-11T00:00:00Z"
evidence_origin: "mixed"
sources: ["STORY-MAP-001", "MVP", "PERSONA-001", "JOURNEY-001", "FUNDAMENTOS-001", "MAPA-NAVEGACION-001", "FUENTE-004", "FUENTE-005", "FUENTE-006", "INSIGHT-004", "NECESIDAD-004", "OPORTUNIDAD-002", "CAMBIO-DISENO-006"]
related_artifacts: ["STORY-MAP-001", "MVP", "PERSONA-001", "JOURNEY-001", "FUNDAMENTOS-001", "MAPA-NAVEGACION-001", "INSTRUCCION-PROTO-002", "INSTRUCCION-PROTO-003", "INSTRUCCION-PROTO-004", "PROTOTIPO-001", "ANALISIS-PROTO-001", "CAMBIO-DISENO-004", "CAMBIO-DISENO-005", "CAMBIO-DISENO-006", "FUENTE-004", "FUENTE-005", "FUENTE-006", "INSIGHT-004", "NECESIDAD-004", "OPORTUNIDAD-002"]
tags: ["pantallas", "KOSMO", "workspace", "figma-make", "brief", "roadmap", "modulos", "vista-previa", "wysiwyg", "capas"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history:
  - version: "0.4.0"
    changed_at: "2026-11-11T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se consolida el flujo con P-00 Captura de la Idea, brief WYSIWYG de 6 bloques, roadmap por capas con desbloqueo progresivo, especificación en acordeón, EARS plegado, implementación y vista previa interactiva. Se añade el dominio de ejemplo de barbería como hipótesis."
    previous_status: "draft"
  - version: "0.3.0"
    changed_at: "2026-11-07T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se concreta la estructura del documento de comprensión del negocio (6 bloques mínimos + 2 recomendados + 1 opcional) y se ajusta el contenido del roadmap, el detalle del módulo, la revisión final y la vista previa al flujo de la investigación. Se explicita el paso módulo → funcionalidad → historia → requisito → tarea."
    previous_status: "draft"
  - version: "0.2.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se añade la propuesta de roadmap como pantalla propia, detalle del módulo con overview y requisitos EARS, y vista previa de implementación con tareas de solo lectura, a partir de FUENTE-006 y CAMBIO-DISENO-005."
    previous_status: "draft"
  - version: "0.1.0"
    changed_at: "2026-10-20T00:00:00Z"
    changed_by: "opencode"
    change_description: "Descripción inicial de pantallas del workspace KOSMO a partir de MAPA-NAVEGACION-001 y FUNDAMENTOS-001."
    previous_status: "draft"
---

# Pantallas — KOSMO

## 1. Contexto y entradas

- **Story Map:** STORY-MAP-001
- **MVP:** MVP
- **Personas:** PERSONA-001
- **Journey Maps:** JOURNEY-001
- **Fundamentos visuales:** FUNDAMENTOS-001
- **Oportunidades / necesidades relevantes:** NECESIDAD-001, NECESIDAD-002, NECESIDAD-004, OPORTUNIDAD-002
- **Mapa navegacional:** MAPA-NAVEGACION-001

KOSMO es una plataforma low-code que ayuda al ciudadano desarrollador a convertir una idea vaga en especificaciones claras. El prototipo de esta iteración valida el workspace de tres etapas, la captura en popups y el panel de IA inferior.

## 2. Inventario de pantallas

| Nombre estable | Historia(s) | Objetivo | Persona principal | Prioridad MVP |
|----------------|-------------|----------|-------------------|---------------|
| P-01 Página principal de proyectos | HISTORIA-001 | Ver proyectos y crear uno nuevo | PERSONA-001 | sí |
| P-00 Captura de la Idea | HISTORIA-001–HISTORIA-003 | Describir la idea en una caja de texto y preparar el brief | PERSONA-001 | sí |
| P-02 Workspace — Comprender el negocio | HISTORIA-001–HISTORIA-006, HISTORIA-016–HISTORIA-024 | Definir y confirmar el contexto del negocio | PERSONA-001 | sí |
| P-03 Workspace — Roadmap de módulos | HISTORIA-007–HISTORIA-009, HISTORIA-024 | Planificar los módulos por capas y dependencias | PERSONA-001 | sí |
| P-04 Workspace — Especificación (acordeón en P-03) | HISTORIA-010, HISTORIA-020–HISTORIA-023 | Detallar Job Stories, criterios y EARS sin salir del roadmap | PERSONA-001 | sí |
| P-05 Implementación | HISTORIA-006, HISTORIA-010, HISTORIA-023 | Ver tareas, progreso y acceso a la vista previa | PERSONA-001 | sí |
| P-06 Vista previa | HISTORIA-012–HISTORIA-013 | Probar el comportamiento del módulo | PERSONA-001 | sí |

> **Actualización 2026-11-11:** la sección 10 consolida el flujo con P-00 Captura de la Idea, brief WYSIWYG de 6 bloques, roadmap por capas, especificación en acordeón, implementación y vista previa. Prevalece sobre la sección 9 para P-00, P-02, P-03, P-04, P-05 y P-06. Las secciones 3.2–3.5 y 8–9 se conservan como historial de la propuesta anterior.

### Overlays y paneles asociados

| Overlay / panel | Pantalla base | Historia(s) | Función |
|-----------------|---------------|-------------|---------|
| O-01 Nuevo proyecto | P-01 | HISTORIA-001 | Crear proyecto |
| O-02 Idea | P-02 | HISTORIA-001 | Capturar idea en lenguaje natural |
| O-03 Aclaración | P-02 | HISTORIA-003 | Una pregunta por vez |
| O-04 Confirmación | P-02 | HISTORIA-002, HISTORIA-006 | Revisar lo entendido |
| O-05 Definición de negocio | P-02 | HISTORIA-004, HISTORIA-005 | Público, problema y propuesta de valor |
| O-06 Actor / necesidad | P-03 | HISTORIA-007 | Registrar actor y necesidad |
| O-07 Regla / excepción | P-04 | HISTORIA-005, HISTORIA-010 | Registrar reglas y excepciones |
| O-08 Alcance | P-03 | HISTORIA-007, HISTORIA-024 | Incluidos y fuera de alcance |
| O-09 Meta | P-02 | HISTORIA-006 | Meta y señal de éxito |
| O-10 Funcionalidad | P-03 | HISTORIA-007 | Registrar funcionalidad |
| O-11 Requisito | P-03 | HISTORIA-008, HISTORIA-009 | Requisito verificable |
| O-12 Escenario | P-04 | HISTORIA-010 | Escenario de uso |
| O-13 Especificación | P-04 | HISTORIA-010 | Especificación con origen |
| O-14 Revisión final | P-05 | HISTORIA-010 | Checklist de preparación |
| O-15 Validación de etapa | P-02/P-03/P-04 | HISTORIA-024 | Faltantes antes de continuar |
| O-16 Cuenta | P-01 | — | Opciones futuras deshabilitadas |
| O-17 Panel de IA | P-02/P-03/P-04 | HISTORIA-016–HISTORIA-023 | Índice, documento y cambios asistidos |
| O-18 Historial | O-17 | HISTORIA-023 | Historial de cambios |
| O-19 Confirmación de descarte | P-02/P-03/P-04 | HISTORIA-009, HISTORIA-022 | Evitar pérdida de trabajo |
| O-20 Aviso de impacto | P-02/P-03/P-04 | HISTORIA-020, HISTORIA-021 | Señalar secciones afectadas |

## 3. Detalle por pantalla

### Pantalla: P-01 Página principal de proyectos

#### Objetivo y trazabilidad
- **Objetivo:** que la persona vea sus proyectos y pueda iniciar uno nuevo sin fricción.
- **Historia(s):** HISTORIA-001
- **Persona principal:** PERSONA-001
- **Fase del journey:** JOURNEY-001, fase de inicio
- **Entrada:** apertura de KOSMO o clic en "Proyectos" desde el sidebar.
- **Salida:** workspace del proyecto (P-02/P-03/P-04) o popup O-01.

#### Alternativas consideradas y decisión
| Alternativa | Descripción | Ventajas | Riesgos | Decisión |
|-------------|-------------|----------|---------|----------|
| A | Lista vertical de proyectos | Simple, escalable, accesible | Menos visual | Aprobada |
| B | Grid de tarjetas grandes | Más visual | Ocupa espacio y complica nombres largos | Descartada |
| C | Dashboard con métricas | Da contexto | Métricas inventadas y fuera de alcance | Descartada |

- **Decisión tomada:** A, lista vertical con iniciales.
- **Justificación:** prioriza claridad, evita datos inventados y funciona en móvil.

#### Layout y jerarquía
- **Patrón de layout:** sidebar persistente + área principal.
- **Regiones:** sidebar con marca, proyectos y usuario; título "Tus proyectos"; botón "Nuevo proyecto"; lista de proyectos; estado vacío.
- **Jerarquía visual:** 1) proyectos existentes, 2) acción de nuevo proyecto, 3) navegación.
- **Grid y espaciado:** contenedor centrado, `spacing-8` entre bloques, `spacing-4` entre filas.
- **Comportamiento responsive:** en móvil el sidebar se colapsa en un menú; la lista ocupa el ancho.

#### Contenido y microcopy
| Elemento | Texto propuesto | Origen o justificación |
|----------|-----------------|------------------------|
| Título | "Tus proyectos" | Diseño |
| Descripción | "Crea y continúa tus proyectos." | Tono directo |
| Acción | "Nuevo proyecto" | Diseño |
| Vacío | "Aún no tienes proyectos" | Diseño |
| Vacío, acción | "Crear mi primer proyecto" | Diseño |

#### Componentes en lenguaje natural
- Barra lateral con la marca KOSMO, acceso a "Proyectos", lista de proyectos con iniciales y nombre, botón "Nuevo proyecto" y usuario "Andrés".
- Encabezado de página con título, descripción y acción principal.
- Lista de proyectos: cada fila muestra iniciales, nombre, etapa actual y última edición.
- Estado vacío con ilustración discreta, mensaje y acción.

#### Estados
| Estado | Comportamiento | Mensaje o señal visual |
|--------|----------------|------------------------|
| default | Lista con proyectos | Filas con iniciales y etapa |
| loading | Esqueletos de fila | Texto "Cargando proyectos" |
| empty | Sin proyectos | "Aún no tienes proyectos" + acción |
| error | No se pudieron cargar | "No pudimos cargar tus proyectos" + reintentar |
| success | Proyecto creado | Toast "Proyecto creado" |
| disabled | Cuenta futura | "Próximamente" |

#### Interacciones y validaciones
| Acción | Resultado | Validación | Mensaje de error |
|--------|-----------|------------|------------------|
| Clic en proyecto | Abre workspace en última etapa | — | — |
| Clic en "Nuevo proyecto" | Abre O-01 | — | — |
| Guardar O-01 | Crea proyecto y abre P-02 | Nombre obligatorio | "Escribe un nombre para el proyecto" |
| Clic en usuario | Abre O-16 | — | — |

#### Accesibilidad
- **Foco y orden de tabulación:** marca → proyectos → nuevo proyecto → lista → usuario.
- **Lectores de pantalla:** iniciales decorativas con `aria-hidden`; nombre completo disponible.
- **Contraste:** texto principal y secundario según FUNDAMENTOS-001.
- **Tamaño táctil:** mínimo 44x44px.
- **Teclado:** Enter abre proyecto; Tab recorre acciones.
- **Nivel WCAG objetivo:** AA

#### Criterios de aceptación
1. Se ve el sidebar con marca, proyectos, nuevo proyecto y usuario.
2. La lista muestra iniciales, nombre y etapa.
3. El estado vacío aparece cuando no hay proyectos.
4. "Nuevo proyecto" abre O-01 sin navegar a otra página.
5. No se inventan métricas ni fechas exactas.

### Pantalla: P-02 Workspace — Comprender el negocio

#### Objetivo y trazabilidad
- **Objetivo:** capturar la idea, confirmar lo entendido y definir el contexto del negocio.
- **Historia(s):** HISTORIA-001–HISTORIA-006, HISTORIA-016–HISTORIA-024
- **Persona principal:** PERSONA-001
- **Fase del journey:** JOURNEY-001, fases 1–2
- **Entrada:** proyecto nuevo o clic en un proyecto en Etapa 1.
- **Salida:** P-03 al continuar.

#### Alternativas consideradas y decisión
| Alternativa | Descripción | Ventajas | Riesgos | Decisión |
|-------------|-------------|----------|---------|----------|
| A | Workspace con documento y popups | Mantiene contexto y progreso | Requiere gestionar foco | Aprobada |
| B | Wizard de pantallas completas | Flujo lineal simple | Pierde contexto y trabajo | Descartada |
| C | Formulario único largo | Menos pasos | Abrumador y difícil de corregir | Descartada |

- **Decisión tomada:** A.
- **Justificación:** el documento es el centro; los popups capturan sin perder el hilo.

#### Layout y jerarquía
- **Patrón de layout:** sidebar + área principal con wizard, encabezado y documento.
- **Regiones:** sidebar; wizard de 3 etapas; encabezado con título, descripción, "Continuar" e "IA"; documento con 13 secciones; panel de IA inferior.
- **Jerarquía visual:** 1) documento, 2) etapa actual, 3) acciones.
- **Grid y espaciado:** columna de lectura máxima 70 caracteres; `spacing-8` entre secciones.
- **Comportamiento responsive:** sidebar colapsable; documento a ancho completo; drawer de IA ocupa el 70% de altura.

#### Contenido y microcopy
| Elemento | Texto propuesto | Origen o justificación |
|----------|-----------------|------------------------|
| Título | "Comprender el negocio" | Diseño |
| Descripción | "Describe tu idea y revisa lo que KOSMO entendió. Aquí se define el problema, el objetivo y el contexto del negocio." | Diseño |
| Acción | "Continuar" | Diseño |
| Asistente | "IA" | Diseño |
| Vacío | "Describe tu idea para empezar" | Diseño |

Secciones: idea inicial, problema principal, cómo funciona hoy, objetivo, actores, necesidades, propuesta de valor, reglas del negocio, restricciones, alcance de la primera versión, fuera de alcance, metas y preguntas abiertas.

#### Componentes en lenguaje natural
- Barra lateral persistente.
- Wizard con tres etapas; la actual inequívoca.
- Encabezado con título, descripción y acciones.
- Documento con secciones desplegables, estado visible y acción de edición.
- Popups O-02, O-03, O-04, O-05, O-09 y O-15.
- Panel de IA O-17 con índice y documento editable.

#### Estados
| Estado | Comportamiento | Mensaje o señal visual |
|--------|----------------|------------------------|
| default | Documento parcial o completo | Secciones con estado |
| loading | Carga del proyecto | Esqueletos y texto "Cargando" |
| empty | Sin idea | "Describe tu idea para empezar" |
| error | Error al guardar | "No pudimos guardar. Intenta de nuevo" |
| success | Guardado | Toast "Guardado" |
| disabled | Etapa futura | "Completa las etapas anteriores" |

#### Interacciones y validaciones
| Acción | Resultado | Validación | Mensaje de error |
|--------|-----------|------------|------------------|
| Editar sección | Abre popup correspondiente | — | — |
| Guardar popup | Actualiza documento y estado | Campos obligatorios | Error en texto junto al campo |
| Continuar | Avanza a P-03 o abre O-15 | Información crítica | Lista de faltantes |
| IA | Abre O-17 | — | — |
| Ver origen | Navega a sección fuente | — | — |

#### Accesibilidad
- **Foco y orden de tabulación:** sidebar → wizard → documento → acciones → IA.
- **Lectores de pantalla:** documento como región principal; estados anunciados.
- **Contraste:** FUNDAMENTOS-001; estados con icono y texto.
- **Tamaño táctil:** 44x44px.
- **Teclado:** popups con trampa de foco, `Esc` y retorno.
- **Nivel WCAG objetivo:** AA

#### Criterios de aceptación
1. El wizard muestra la Etapa 1 activa.
2. El documento contiene las 13 secciones.
3. Editar abre popup, no otra pantalla.
4. Continuar valida y no inventa datos.
5. El panel IA se abre desde abajo y conserva el estado.
6. Los estados se distinguen por icono y texto.

### Pantalla: P-03 Workspace — Lo que hará la aplicación

#### Objetivo y trazabilidad
- **Objetivo:** definir actores, funcionalidades, alcance y requisitos verificables.
- **Historia(s):** HISTORIA-007–HISTORIA-009, HISTORIA-024
- **Persona principal:** PERSONA-001
- **Fase del journey:** JOURNEY-001, fase 3
- **Entrada:** P-02 completada o clic en proyecto en Etapa 2.
- **Salida:** P-04 al continuar.

#### Alternativas consideradas y decisión
| Alternativa | Descripción | Ventajas | Riesgos | Decisión |
|-------------|-------------|----------|---------|----------|
| A | Documento con requisitos en filas | Trazabilidad y edición directa | Puede ser denso | Aprobada |
| B | Tabla única de requisitos | Compacta | Difícil de leer en móvil | Descartada |
| C | Tarjetas separadas por requisito | Clara | Ocupa mucho espacio | Descartada |

- **Decisión tomada:** A, filas o tarjetas compactas con estado y edición.
- **Justificación:** mantiene legibilidad y trazabilidad sin perder el documento.

#### Layout y jerarquía
- **Patrón de layout:** igual que P-02.
- **Regiones:** sidebar; wizard con Etapa 1 completada; encabezado; documento con actores, funcionalidades, alcance, requisitos y preguntas abiertas.
- **Jerarquía visual:** 1) requisitos, 2) alcance, 3) actores.
- **Grid y espaciado:** FUNDAMENTOS-001.
- **Comportamiento responsive:** filas se apilan en móvil.

#### Contenido y microcopy
| Elemento | Texto propuesto | Origen o justificación |
|----------|-----------------|------------------------|
| Título | "Lo que hará la aplicación" | Diseño |
| Descripción | "Define actores, funcionalidades, alcance y requisitos verificables." | Diseño |
| Acción | "Continuar" | Diseño |
| Requisito vacío | "Aún no hay requisitos" | Diseño |

Cada requisito muestra: actor, acción o necesidad, beneficio, prioridad, criterio de aceptación, origen y estado.

#### Componentes en lenguaje natural
- Barra lateral persistente.
- Wizard con Etapa 2 activa.
- Documento con secciones y requisitos en filas.
- Popups O-06, O-08, O-10, O-11 y O-15.
- Panel de IA O-17.

#### Estados
| Estado | Comportamiento | Mensaje o señal visual |
|--------|----------------|------------------------|
| default | Documento con secciones | Estados por sección |
| loading | Carga | Esqueletos |
| empty | Sin requisitos | "Aún no hay requisitos" |
| error | Error al guardar | "No pudimos guardar" |
| success | Guardado | Toast |
| disabled | Etapa futura | "Completa las etapas anteriores" |

#### Interacciones y validaciones
| Acción | Resultado | Validación | Mensaje de error |
|--------|-----------|------------|------------------|
| Añadir actor | Abre O-06 | Nombre y necesidad | "Completa el nombre y la necesidad" |
| Añadir funcionalidad | Abre O-10 | Nombre y actor | "Completa el nombre y el actor" |
| Añadir requisito | Abre O-11 | Siete campos | Error por campo |
| Continuar | Avanza o abre O-15 | Requisitos mínimos | Lista de faltantes |

#### Accesibilidad
- **Foco y orden de tabulación:** sidebar → wizard → documento → requisitos → acciones.
- **Lectores de pantalla:** cada requisito con encabezado y estado.
- **Contraste:** FUNDAMENTOS-001.
- **Tamaño táctil:** 44x44px.
- **Teclado:** acciones de fila accesibles; sin trampas.
- **Nivel WCAG objetivo:** AA

#### Criterios de aceptación
1. La Etapa 2 aparece activa y la Etapa 1 completada.
2. Cada requisito muestra los siete campos.
3. Añadir o editar abre popup.
4. Continuar valida sin inventar datos.
5. El documento conserva la información al navegar.

### Pantalla: P-04 Workspace — Validar el comportamiento

#### Objetivo y trazabilidad
- **Objetivo:** revisar escenarios, reglas y especificaciones, y confirmar que la información es coherente.
- **Historia(s):** HISTORIA-010, HISTORIA-020–HISTORIA-023
- **Persona principal:** PERSONA-001
- **Fase del journey:** JOURNEY-001, fases 4–5
- **Entrada:** P-03 completada o clic en proyecto en Etapa 3.
- **Salida:** P-05 al continuar.

#### Alternativas consideradas y decisión
| Alternativa | Descripción | Ventajas | Riesgos | Decisión |
|-------------|-------------|----------|---------|----------|
| A | Documento con origen visible por especificación | Trazabilidad clara | Más denso | Aprobada |
| B | Lista sin origen | Simple | Pierde trazabilidad | Descartada |
| C | Editor técnico | Potente | Excluye a la persona | Descartada |

- **Decisión tomada:** A.
- **Justificación:** el valor está en entender y rastrear, no en editar código.

#### Layout y jerarquía
- **Patrón de layout:** igual que P-02.
- **Regiones:** sidebar; wizard con Etapas 1–2 completadas; encabezado; documento con escenarios, reglas, especificaciones y revisión final.
- **Jerarquía visual:** 1) especificaciones, 2) reglas, 3) escenarios.
- **Grid y espaciado:** FUNDAMENTOS-001.
- **Comportamiento responsive:** una columna; tablas simples.

#### Contenido y microcopy
| Elemento | Texto propuesto | Origen o justificación |
|----------|-----------------|------------------------|
| Título | "Validar el comportamiento" | Diseño |
| Descripción | "Revisa escenarios, reglas, especificaciones y confirma la preparación." | Diseño |
| Acción | "Continuar" | Diseño |
| Especificación | "Ver requisito de origen" | Diseño |

#### Componentes en lenguaje natural
- Barra lateral persistente.
- Wizard con Etapa 3 activa.
- Documento con escenarios, reglas, especificaciones y revisión final.
- Popups O-07, O-12, O-13, O-14 y O-15.
- Panel de IA O-17 con historial O-18.

#### Estados
| Estado | Comportamiento | Mensaje o señal visual |
|--------|----------------|------------------------|
| default | Documento con secciones | Estados por sección |
| loading | Carga | Esqueletos |
| empty | Sin escenarios | "Aún no hay escenarios" |
| error | Error al guardar | "No pudimos guardar" |
| success | Guardado | Toast |
| disabled | Etapa futura | No aplica |

#### Interacciones y validaciones
| Acción | Resultado | Validación | Mensaje de error |
|--------|-----------|------------|------------------|
| Añadir escenario | Abre O-12 | Actor y pasos | "Completa actor y pasos" |
| Añadir regla | Abre O-07 | Regla y condición | "Completa la regla" |
| Añadir especificación | Abre O-13 | Requisito de origen | "Selecciona un requisito" |
| Continuar | Abre P-05 | Checklist | Lista de faltantes |

#### Accesibilidad
- **Foco y orden de tabulación:** sidebar → wizard → documento → acciones.
- **Lectores de pantalla:** especificaciones con origen anunciado.
- **Contraste:** FUNDAMENTOS-001.
- **Tamaño táctil:** 44x44px.
- **Teclado:** popups y drawer accesibles.
- **Nivel WCAG objetivo:** AA

#### Criterios de aceptación
1. La Etapa 3 aparece activa y las anteriores completadas.
2. Cada especificación muestra su requisito de origen.
3. Las reglas y excepciones se editan en popup.
4. Continuar abre la revisión final.
5. No se genera código ni se simula una app ejecutable.

### Pantalla: P-05 Revisión final

#### Objetivo y trazabilidad
- **Objetivo:** confirmar que la información está lista para preparar la implementación.
- **Historia(s):** HISTORIA-006, HISTORIA-010, HISTORIA-023
- **Persona principal:** PERSONA-001
- **Fase del journey:** JOURNEY-001, fase 6
- **Entrada:** P-04 al continuar.
- **Salida:** estado de éxito; posibilidad de volver a revisar.

#### Alternativas consideradas y decisión
| Alternativa | Descripción | Ventajas | Riesgos | Decisión |
|-------------|-------------|----------|---------|----------|
| A | Popup de checklist | Cierre claro y acotado | Puede ocultar contexto | Aprobada |
| B | Pantalla completa de cierre | Más espacio | Rompe el workspace | Descartada |
| C | Cierre automático | Menos pasos | Sin control del usuario | Descartada |

- **Decisión tomada:** A, popup o estado de cierre.
- **Justificación:** mantiene el workspace y da control.

#### Layout y jerarquía
- **Patrón de layout:** popup O-14 sobre P-04.
- **Regiones:** checklist, pendientes, acción principal, acción secundaria, tarjeta "Resultado futuro".
- **Jerarquía visual:** 1) checklist, 2) pendientes, 3) resultado futuro.
- **Grid y espaciado:** FUNDAMENTOS-001.
- **Comportamiento responsive:** ancho completo en móvil.

#### Contenido y microcopy
| Elemento | Texto propuesto | Origen o justificación |
|----------|-----------------|------------------------|
| Checklist | "Etapa 1 completa", "Etapa 2 completa", "Etapa 3 completa" | Diseño |
| Pendientes | "Sin correcciones críticas" | Diseño |
| Acción | "Preparar implementación" | Diseño |
| Secundaria | "Volver a revisar" | Diseño |
| Éxito | "Especificaciones listas para preparar la implementación" | Diseño |
| Futuro | "La generación de código y la vista previa del producto quedan para una siguiente iteración." | Diseño |

#### Componentes en lenguaje natural
- Popup de revisión con checklist.
- Tarjeta de resultado futuro.
- Acciones primaria y secundaria.
- Estado de éxito.

#### Estados
| Estado | Comportamiento | Mensaje o señal visual |
|--------|----------------|------------------------|
| default | Checklist visible | Ítems con check o pendiente |
| loading | Verificación | "Revisando…" |
| empty | Sin datos | No aplica |
| error | Faltantes críticos | Lista y enlaces |
| success | Confirmado | Mensaje de éxito |
| disabled | Acción sin requisitos | "Completa los pendientes críticos" |

#### Interacciones y validaciones
| Acción | Resultado | Validación | Mensaje de error |
|--------|-----------|------------|------------------|
| Preparar implementación | Estado de éxito | Sin faltantes críticos | "Revisa los pendientes críticos" |
| Volver a revisar | Cierra popup | — | — |

#### Accesibilidad
- **Foco y orden de tabulación:** checklist → acciones.
- **Lectores de pantalla:** estado de éxito anunciado con `aria-live`.
- **Contraste:** FUNDAMENTOS-001.
- **Tamaño táctil:** 44x44px.
- **Teclado:** `Esc` cierra; foco regresa al origen.
- **Nivel WCAG objetivo:** AA

#### Criterios de aceptación
1. El checklist refleja el estado de las tres etapas.
2. "Preparar implementación" solo avanza sin faltantes críticos.
3. Se muestra el resultado futuro sin código.
4. No se afirma que el producto funciona.

## 4. Reglas de consistencia global

- **Navegación:** sidebar persistente; wizard siempre visible; cambio de etapa actualiza el workspace, no abre una pantalla nueva.
- **Acciones:** primaria a la derecha; secundaria a la izquierda; "Continuar" e "IA" en el encabezado.
- **Mensajes:** claros, directos y tranquilizadores; sin tecnicismos sin explicación.
- **Estados:** Pendiente, Confirmado y Requiere corrección; las propuestas usan borde ámbar y etiqueta "Propuesta".
- **Terminología:** idea, negocio, actor, funcionalidad, requisito, escenario, regla, especificación.
- **Errores:** prevención, mensaje en texto junto al campo y recuperación sin pérdida de datos.

## 5. Navegación y flujos

```text
P-01 → O-01 → P-02 → P-03 → P-04 → P-05
P-02/P-03/P-04 → O-17 (IA) → propuesta → aplicar → historial
P-02/P-03/P-04 → O-15 (validación) → popup de faltante → retorno
```

- **Flujos principales:** creación de proyecto, captura y confirmación de idea, definición de negocio, definición de requisitos, validación y cierre.
- **Puntos de retorno:** wizard a etapas completadas; "Volver al punto de partida" desde origen; cierre de popups sin perder lo guardado.
- **Estados intermedios:** carga, guardado, validación, propuesta de IA, impacto y error.

## 6. Reconciliación con el prototipo

- **Estado:** pendiente
- **Análisis estructural:** `ANALISIS-PROTO-001` (pending)
- **Mapa navegacional:** `MAPA-NAVEGACION-001` (proposed)
- **Limitación:** las pantallas P-00 a P-06 y los overlays O-01 a O-20 están descritos, pero no se ha confirmado que existan en el prototipo de Figma Make/Magic Patterns. No usar esta descripción como evidencia de que el prototipo los implementa.
- **Procedimiento:** cuando `ANALISIS-PROTO-001` esté completo, mapear cada `PANTALLA-PROTO-NNN` a `P-00`–`P-06`/overlays y registrar diferencias como `match`, `prototype_addition`, `design_missing`, `divergence` o `unverifiable`.

## 7. Relaciones

- Story Map: STORY-MAP-001
- MVP: MVP
- Personas: PERSONA-001
- Journey Maps: JOURNEY-001
- Fundamentos visuales: FUNDAMENTOS-001
- Mapa navegacional: MAPA-NAVEGACION-001
- Instrucciones de prototipado: INSTRUCCION-PROTO-002, INSTRUCCION-PROTO-003, INSTRUCCION-PROTO-004
- Prototipo: PROTOTIPO-001
- Plan de evaluación: PLAN-PRUEBA-001
- Evaluación heurística: EVAL-HEURISTICA-NNN
- Recomendaciones: RECOMENDACION-NNN
- Respuestas del PO: FUENTE-006
- Cambios de diseño propuestos: CAMBIO-DISENO-004, CAMBIO-DISENO-005, CAMBIO-DISENO-006

## 8. Actualización propuesta 2026-11-05 — roadmap, módulos y vista previa

> **Estado:** propuesta histórica. Deriva de `FUENTE-006` y `CAMBIO-DISENO-005`. No está aprobada ni aplicada al prototipo. **La sección 10 la reemplaza para P-00/P-02–P-06.** Las secciones 3.3–3.5 describen el prototipo vigente; las secciones 8–9 se conservan como historial.

### 8.1 Inventario propuesto

| Nombre estable | Historia(s) | Objetivo | Persona principal | Prioridad MVP |
|----------------|-------------|----------|-------------------|---------------|
| P-01 Página principal de proyectos | HISTORIA-001 | Ver proyectos y crear uno nuevo | PERSONA-001 | sí |
| P-02 Workspace — Comprender el negocio | HISTORIA-001–HISTORIA-006, HISTORIA-016–HISTORIA-024 | Definir y confirmar el contexto del negocio | PERSONA-001 | sí |
| P-03 Workspace — Roadmap de módulos | HISTORIA-007–HISTORIA-009, HISTORIA-024 | Ver los módulos/specs, su orden, dependencias, avance y MVP | PERSONA-001 | sí |
| P-04 Workspace — Detalle del módulo | HISTORIA-007–HISTORIA-010, HISTORIA-020–HISTORIA-023 | Revisar overview, historias, requisitos y criterios de aceptación | PERSONA-001 | sí |
| P-05 Revisión final (overlay) | HISTORIA-006, HISTORIA-010, HISTORIA-023 | Confirmar preparación y abrir la vista previa | PERSONA-001 | sí |
| P-06 Vista previa de implementación | HISTORIA-012–HISTORIA-013 | Ver tareas propuestas y progreso sin editarlas | PERSONA-001 | sí |

> **Límite de trazabilidad:** las historias existentes no describen explícitamente un roadmap de módulos. La reutilización de HISTORIA-007–HISTORIA-009 y HISTORIA-024 para P-03, y de HISTORIA-020–HISTORIA-023 para P-04, es una propuesta de mapeo, no una historia nueva validada. P-06 reutiliza HISTORIA-012–HISTORIA-013, que originalmente cubren generación y vista previa; el alcance se limita a la preview y excluye generación/despliegue. Este mapeo debe validarse con el PO antes de aprobar la pantalla.

> **Transformación del prototipo actual:** P-03 y P-04 no se crean desde cero. P-03 actual (“Lo que hará la aplicación”) contiene actores, funcionalidades, alcance y requisitos; sus funcionalidades se leen como módulos y el resto se reubica en P-04. P-04 actual (“Validar el comportamiento”) contiene escenarios, reglas y especificaciones; se conservan como validación dentro del detalle del módulo. P-05 sigue siendo un overlay, no una cuarta etapa; P-06 es una pantalla posterior. No se elimina contenido sin aprobación.

### 8.1.1 Correspondencia con el prototipo actual

| Contenido actual | Nuevo lugar propuesto | Regla |
|------------------|-----------------------|-------|
| Actores, funcionalidades, alcance | P-03 roadmap y P-04 detalle | Las funcionalidades se convierten en módulos; actores y alcance se conservan como contexto |
| Requisitos de 7 campos de P-03 | P-04 requisitos del módulo | Se reubican; no se duplican |
| Escenarios, reglas, especificaciones de P-04 | P-04 sección de validación del módulo | Se conservan; no se eliminan |
| Overlay de revisión final | P-05 | Se conserva como overlay; solo añade acceso a P-06 |
| Tareas existentes o simuladas | P-06 | Se muestran agrupadas y en solo lectura; no se editan |
| Navegación por estado | P-02 → P-03 → P-04 → P-05 → P-06 | Sin rutas URL ni cuarta etapa |

### 8.2 P-03 Workspace — Roadmap de módulos

#### Objetivo y trazabilidad
- **Objetivo:** que el usuario vea los módulos/specs que componen el producto, su orden, dependencias, estado, avance y relación con el MVP.
- **Historia(s):** HISTORIA-007–HISTORIA-009, HISTORIA-024.
- **Entrada:** P-02 completada.
- **Salida:** P-04 al abrir un módulo; P-02 al volver.

#### Layout y jerarquía
- **Patrón:** sidebar persistente + wizard de tres etapas + área principal.
- **Regiones:** encabezado con título y descripción; lista/board de módulos; leyenda de estados; resumen de avance; acción de continuar cuando el roadmap esté revisado.
- **Jerarquía visual:** 1) módulos y dependencias; 2) estado y avance; 3) marca de MVP.
- **Responsive:** una columna en móvil; etiquetas de dependencia se apilan.

#### Contenido y microcopy
| Elemento | Texto propuesto |
|----------|-----------------|
| Título | "Roadmap de módulos" |
| Descripción | "Revisa los módulos que construiremos, en qué orden y de qué dependen." |
| Módulo | Nombre + propósito breve |
| Dependencia | "Depende de: [módulo]" / "Habilita: [módulo]" |
| Estado | "No iniciado", "En definición", "Aprobado" |
| Avance | "3 de 5 historias definidas" |
| MVP | "MVP" / "Después" |
| Acción | "Abrir módulo" |

#### Componentes
- Lista o board de módulos, no un grafo.
- Tarjeta/fila por módulo con nombre, propósito, estado, dependencias, avance y marca de MVP.
- Indicador de progreso agregado.
- Acción para abrir el detalle.
- Módulos derivados de las funcionalidades existentes; si no hay datos, estado vacío sin módulos inventados.
- Estados vacío, carga, error y éxito.

#### Estados
| Estado | Comportamiento | Señal |
|--------|----------------|-------|
| default | Módulos propuestos | Lista con estados |
| empty | Aún no hay módulos | "KOSMO propondrá los módulos a partir del negocio" |
| loading | Cargando roadmap | Esqueletos |
| error | No se pudo cargar | "No pudimos cargar el roadmap" + reintentar |
| success | Roadmap revisado | Confirmación visible |
| disabled | Sin negocio completo | "Completa Comprender el negocio" |

#### Interacciones y validaciones
| Acción | Resultado | Validación |
|--------|-----------|------------|
| Abrir módulo | P-04 con el módulo seleccionado | — |
| Revisar orden | Reordena la lista | No romper dependencias |
| Confirmar roadmap | Habilita el detalle y la aprobación | Módulos mínimos definidos |
| Volver | P-02 sin perder datos | — |

#### Accesibilidad
- Foco: encabezado → resumen → módulos → acciones.
- Cada módulo con encabezado y estado anunciados.
- Dependencias en texto, no solo color.
- Objetivo WCAG 2.2 AA.

#### Criterios de aceptación
1. El roadmap es una pantalla propia después de Comprender el negocio.
2. Cada módulo muestra nombre, propósito, estado, dependencias, avance y MVP.
3. Las dependencias se leen entre módulos, no entre tareas.
4. No se usa un grafo ni un diagrama técnico.
5. Abrir un módulo lleva a P-04.
6. Volver a P-02 conserva el trabajo.
7. Los módulos provienen de las funcionalidades existentes; no se inventan datos cuando falta información.

### 8.3 P-04 Workspace — Detalle del módulo

#### Objetivo y trazabilidad
- **Objetivo:** revisar el overview del módulo, sus historias, requisitos y criterios de aceptación, y aprobar por funcionalidad/spec.
- **Historia(s):** HISTORIA-007–HISTORIA-010, HISTORIA-020–HISTORIA-023.
- **Entrada:** P-03 con un módulo seleccionado.
- **Salida:** P-05 al completar la revisión; P-03 al volver.

#### Layout y jerarquía
- **Regiones:** encabezado del módulo con estado y dependencias; overview; lista de historias; requisitos dentro de cada historia; sección de validación (escenarios, reglas y especificaciones actuales); criterios de aceptación; acción de aprobar funcionalidad; progreso del módulo.
- **Jerarquía visual:** 1) overview; 2) historias; 3) requisitos y criterios; 4) aprobación.
- **Responsive:** una columna; requisitos apilados.

#### Contenido y microcopy
| Elemento | Texto propuesto |
|----------|-----------------|
| Título | Nombre del módulo |
| Overview | Resumen breve del propósito |
| Historias | "Historias del módulo" |
| Requisitos | "Requisitos" |
| Patrón EARS | Etiqueta visible: evento, estado, comportamiento no deseado, característica opcional o ubicuo |
| Acción | "Aprobar funcionalidad" |
| Estado | "En definición" / "Aprobado" |
| Validación | “Escenarios, reglas y especificaciones” del módulo |
| Tareas | No se muestran en esta pantalla |

#### Requisito EARS — campos visibles
Todos los campos deben estar visibles, sin plegar:
- patrón EARS (etiqueta);
- actor;
- funcionalidad;
- historia;
- condición o disparador;
- comportamiento esperado;
- resultado observable;
- criterio de aceptación;
- prioridad;
- estado.

> **Supuesto registrado:** “todos los campos EARS” se interpreta como los campos del requisito y el patrón como etiqueta. No se representan “cinco estados EARS” porque EARS define patrones, no estados. La interpretación queda pendiente de confirmar con el PO.

#### Componentes
- Encabezado del módulo con estado y dependencias.
- Tarjeta de overview.
- Lista de historias.
- Tarjetas de requisito con todos los campos.
- Criterios de aceptación.
- Control de aprobación por funcionalidad.
- Progreso del módulo.
- Estados vacío, carga, error, éxito y disabled.

#### Interacciones y validaciones
| Acción | Resultado | Validación |
|--------|-----------|------------|
| Editar overview | Guarda el resumen | No vacío |
| Añadir/editar historia | Actualiza la historia | Título y necesidad |
| Añadir/editar requisito | Actualiza el requisito | Campos mínimos |
| Aprobar funcionalidad | Marca la funcionalidad como aprobada | Sin pendientes críticos |
| Volver | P-03 sin perder datos | — |
| Continuar | P-05 cuando el módulo esté revisado | Funcionalidades aprobadas |

#### Accesibilidad
- Foco: encabezado → overview → historias → requisitos → aprobación.
- Cada requisito con encabezado, patrón y estado anunciados.
- Etiquetas textuales, no solo color.
- Objetivo WCAG 2.2 AA.

#### Criterios de aceptación
1. El detalle muestra overview, historias, requisitos y criterios.
2. Todos los campos EARS están visibles.
3. El patrón EARS se muestra como etiqueta.
4. La aprobación es por funcionalidad/spec.
5. El estado agregado del módulo refleja las funcionalidades aprobadas.
6. Las tareas no se editan en esta pantalla.
7. Los escenarios, reglas y especificaciones actuales se conservan en la sección de validación; no se eliminan.

### 8.4 P-05 Revisión final (preservada)

- Se conserva la estructura descrita en 3.5.
- Se conserva como **overlay/modal**, no como una cuarta etapa del wizard.
- Se añade una acción para **ver la vista previa** cuando las funcionalidades estén aprobadas.
- No se cambia el checklist, el resultado futuro ni el sistema visual.
- La revisión final no despliega ni genera código.

#### Criterios de aceptación adicionales
1. La acción "Ver vista previa" aparece solo con funcionalidades aprobadas.
2. El flujo hacia P-06 no pierde el estado de la revisión.
3. La revisión final sigue siendo un overlay y no se convierte en una cuarta etapa.

### 8.5 P-06 Vista previa de implementación

#### Objetivo y trazabilidad
- **Objetivo:** mostrar las tareas propuestas y su progreso, sin que el citizen developer las defina ni las edite.
- **Historia(s):** HISTORIA-012–HISTORIA-013.
- **Entrada:** P-05 con funcionalidades aprobadas.
- **Salida:** P-05 al volver; no hay despliegue.

#### Layout y jerarquía
- **Regiones:** encabezado con título y estado; resumen de progreso; lista de tareas agrupadas por módulo e historia; nota de solo lectura; nota de despliegue diferido; acción de volver.
- **Jerarquía visual:** 1) progreso; 2) tareas; 3) nota de alcance.
- **Responsive:** una columna; tareas apiladas.

#### Contenido y microcopy
| Elemento | Texto propuesto |
|----------|-----------------|
| Título | "Vista previa de implementación" |
| Descripción | "Así avanza la construcción de tu producto." |
| Progreso | "3 de 8 tareas completadas" |
| Tarea | Nombre de la tarea + estado |
| Nota de tareas | "Las tareas las propone KOSMO; no se editan." |
| Nota de despliegue | "El despliegue queda para una etapa posterior." |
| Acción | "Volver a la revisión" |

#### Tareas
- Agrupadas por módulo e historia.
- Estado: pendiente, en curso, completada.
- Progreso general y por módulo.
- Solo lectura: sin crear, editar, eliminar ni reordenar.
- Sin dependencias entre tareas.
- Sin botón de publicar, URL ni promesa de despliegue.

#### Estados
| Estado | Comportamiento | Señal |
|--------|----------------|-------|
| default | Tareas y progreso | Lista con estados |
| loading | Preparando vista previa | Esqueletos |
| empty | Aún no hay tareas | "La implementación aún no ha comenzado" |
| error | No se pudo cargar | "No pudimos cargar la vista previa" |
| success | Vista previa disponible | Progreso visible |
| disabled | Sin funcionalidades aprobadas | "Aprueba las funcionalidades para ver la vista previa" |

#### Accesibilidad
- Foco: encabezado → progreso → tareas → volver.
- Estado de cada tarea anunciado.
- Progreso con texto además del indicador visual.
- Objetivo WCAG 2.2 AA.

#### Criterios de aceptación
1. La vista previa aparece después de la revisión final.
2. Las tareas están agrupadas por módulo e historia.
3. Cada tarea muestra su estado.
4. El progreso se entiende sin color.
5. Las tareas son de solo lectura.
6. No hay despliegue ni URL.
7. Volver a P-05 conserva el estado.

### 8.6 Navegación propuesta

> **Flujo vigente:** ver §9.7. Este bloque se conserva como registro de la primera propuesta; no debe usarse para implementar el prototipo.

```text
P-01 → P-02 → P-03 (Roadmap) → P-04 (Detalle del módulo) → P-05 (Revisión final) → P-06 (Vista previa)
P-02/P-03/P-04 → O-17 (IA) → propuesta → aplicar → historial
P-03 → P-04 → P-03 (retorno)
P-04 → P-05 → P-04 (retorno)
P-05 → P-06 → P-05 (retorno)
```

- **Puntos de retorno:** roadmap, detalle del módulo y revisión final.
- **Sin despliegue:** P-06 es el límite actual.
- **Sin tareas editables:** las tareas solo se consultan.

### 8.7 Relaciones de la propuesta

- Respuestas del PO: `FUENTE-006`
- Cambio de diseño: `CAMBIO-DISENO-005`
- Instrucción: `INSTRUCCION-PROTO-003`
- Mapa navegacional: `MAPA-NAVEGACION-001`
- Prototipo objetivo: `PROTOTIPO-002` (pendiente)
- Análisis estructural: `ANALISIS-PROTO-002` (pendiente)
- Iteración: `ITERACION-005`

## 9. Ajuste de contenido y flujo 2026-11-07 — negocio, roadmap y módulos

> **Estado:** propuesta histórica. Deriva de `FUENTE-004`, `FUENTE-005`, `FUENTE-006`, `INSIGHT-004`, `NECESIDAD-004` y `OPORTUNIDAD-002`. No está aprobada ni aplicada al prototipo. **La sección 10 la reemplaza para P-00/P-02–P-06.** Se conserva como historial de la propuesta del 2026-11-07.

### 9.1 Decisión de estructura para P-02

El documento actual tiene 13 secciones planas. `FUENTE-004` muestra que el problema no es la cantidad, sino la falta de un mínimo suficiente, de separación entre hechos y supuestos y de una señal clara para avanzar.

| Alternativa | Descripción | Ventajas | Riesgos | Decisión |
|-------------|-------------|----------|---------|----------|
| A | 6 bloques mínimos + 2 recomendados + 1 opcional, con divulgación progresiva | Hace visible qué falta y reduce la carga; conserva todo el contenido actual | Requiere una compuerta de suficiencia clara | **Elegida** |
| B | Mantener 13 secciones planas | No hay migración | El usuario no sabe qué es imprescindible; sigue mezclando hechos y supuestos | Descartada |
| C | Reducir a Público, Problema y Reglas | Simple | Pierde visión, propuesta, alcance, metas y restricciones; no alcanza para el roadmap | Descartada |

**Decisión:** A. El documento se organiza en **9 bloques** —6 mínimos, 2 recomendados y 1 opcional— y un panel transversal de preguntas abiertas. Los bloques recomendados y el opcional se revelan de forma progresiva; no bloquean la aprobación si quedan pendientes.

### 9.2 Estructura del documento de comprensión del negocio

#### 9.2.1 Bloques y mínimo suficiente

| # | Bloque | Pregunta guía | Contenido mínimo | Nivel | Criterio de suficiencia |
|---|--------|---------------|------------------|-------|--------------------------|
| 1 | Visión y propósito | ¿Qué quieres crear y para qué? | Idea, objetivo y cambio esperado | Imprescindible | Una respuesta que distinga qué se crea y para qué; no una lista de funciones |
| 2 | Problema y necesidad | ¿Qué dificultad existe, a quién afecta y cómo se resuelve hoy? | Problema, afectado, necesidad y alternativa actual | Imprescindible | Problema y afectado explícitos; “cómo funciona hoy” puede quedar como supuesto |
| 3 | Público y actores | ¿Quién usa o participa y qué necesita? | Actor principal, rol y necesidad | Imprescindible | Al menos un actor con una necesidad; no se mezcla con el problema |
| 4 | Propuesta de valor | ¿Qué cambia para el usuario? | Beneficio y diferencia frente a la alternativa actual | Imprescindible | Beneficio distinto de la lista de funcionalidades |
| 5 | Reglas de negocio | ¿Qué condiciones, políticas o excepciones aplican? | Regla, condición y excepción; o “no hay reglas adicionales” | Imprescindible | Al menos una regla o una negativa explícita; no se inventan reglas |
| 6 | Alcance de la primera versión | ¿Qué entra y qué no entra? | Incluido, excluido y criterio de corte | Imprescindible | Al menos un elemento incluido y uno excluido; el despliegue no se promete |
| 7 | Metas y señales de éxito | ¿Cómo sabremos que funcionó? | Meta y señal observable | Recomendado | Puede quedar pendiente; se muestra como “completar después” |
| 8 | Restricciones y supuestos | ¿Qué límites o creencias condicionan el diseño? | Restricción o supuesto e impacto | Recomendado | Puede quedar pendiente; el supuesto debe ser visible |
| 9 | Contexto y glosario | ¿Qué términos o procesos deben entenderse igual? | Término y definición breve | Opcional | Se revela cuando aporta; no bloquea la aprobación |

**Panel transversal — Preguntas abiertas:** se deriva de los ítems `Pendiente` y `Supuesto`. No es un bloque que se edite aparte; cada pregunta enlaza al bloque de origen. Sustituye la sección “preguntas abiertas” del documento actual.

#### 9.2.2 Mínimo suficiente y compuerta

- **Bloque completo:** tiene al menos un ítem con contenido y no está formado solo por ítems `Pendiente`.
- **Bloque mínimo vacío:** bloquea “Aprobar y continuar”.
- **Supuesto:** cuenta como contenido, pero se muestra con estado ámbar y debe revisarse en la aprobación. El usuario puede confirmarlo o mantenerlo explícitamente como supuesto.
- **Pendiente no crítico:** solo se permite en bloques recomendados u opcionales. No bloquea el avance y queda visible en el panel de preguntas abiertas.
- **Reglas:** si no hay reglas adicionales, el usuario puede confirmar “No hay reglas adicionales”; eso cuenta como bloque completo.
- **Aprobación:** “Aprobar y continuar” exige **6 de 6 bloques mínimos completos**. Abre O-15 con el resumen de confirmados, supuestos y pendientes; no aprueba en silencio.
- **Después de aprobar:** si el usuario edita un bloque, el documento vuelve a `En revisión`. El roadmap debe marcar los módulos afectados como `Requiere revisión`; no se actualizan en silencio.

**Estados del documento:** `Borrador` → `En revisión` → `Aprobado`. La edición posterior a la aprobación devuelve a `En revisión`.

**Estados de cada ítem:** `Confirmado` (revisado por el usuario), `Supuesto` (propuesto por KOSMO o inferido, pendiente de confirmación) y `Pendiente` (sin contenido o desconocido). No se usan “cinco estados EARS” ni se confunden con los patrones EARS.

**Origen visible:** `Usuario`, `KOSMO` o `Documento`. Todo ítem propuesto por KOSMO nace como `Supuesto`; la IA no puede sobrescribir un ítem `Confirmado` sin una propuesta y aprobación explícitas.

#### 9.2.3 Correspondencia con las 13 secciones actuales

| Contenido actual | Nuevo lugar | Regla |
|------------------|-------------|-------|
| Idea inicial | Visión y propósito | Se conserva; no se duplica |
| Objetivo | Visión y propósito | Se integra con la idea |
| Problema principal | Problema y necesidad | Se conserva y se separa de público |
| Cómo funciona hoy | Problema y necesidad | Se conserva como contexto actual; puede ser supuesto |
| Actores | Público y actores | Se conserva; una fila por actor |
| Necesidades | Problema y necesidad / Público y actores | Se vinculan al actor y al problema, sin duplicar |
| Propuesta de valor | Propuesta de valor | Se conserva |
| Reglas del negocio | Reglas de negocio | Se conserva; admite “no aplica” explícito |
| Restricciones | Restricciones y supuestos | Se conserva en bloque recomendado |
| Alcance de la primera versión | Alcance de la primera versión | Se conserva |
| Fuera de alcance | Alcance de la primera versión | Se conserva como columna “No entra” |
| Metas | Metas y señales de éxito | Se conserva en bloque recomendado |
| Preguntas abiertas | Panel transversal | Se deriva; no se edita como bloque |

> No se elimina ninguna de las 13 secciones actuales: todas tienen un lugar o se transforman en un panel derivado. La correspondencia es una propuesta y debe revisarse con el PO.

#### 9.2.4 Contenido y microcopy

| Elemento | Texto propuesto | Origen o justificación |
|----------|-----------------|------------------------|
| Título | “Comprender el negocio” | Se conserva |
| Descripción | “Construye el contexto del negocio. Marca qué está confirmado, qué es un supuesto y qué falta.” | `FUENTE-004` |
| Panel de suficiencia | “Para avanzar necesitas 6 bloques mínimos” | Mínimo suficiente |
| Progreso | “4 de 6 bloques mínimos completos” | Señal de avance |
| Recomendados | “2 bloques recomendados · puedes completarlos después” | Divulgación progresiva |
| Opcional | “Contexto y glosario · opcional” | Divulgación progresiva |
| Estado confirmado | “Confirmado” | Usuario |
| Estado supuesto | “Supuesto · revísalo” | KOSMO |
| Estado pendiente | “Pendiente” | Sin contenido |
| Origen | “Origen: usuario / KOSMO / documento” | Trazabilidad |
| Acción secundaria | “Guardar borrador” | No aprueba |
| Acción principal | “Aprobar y continuar” | Abre la revisión O-15 |
| Revisión | “Revisa lo que está confirmado antes de continuar” | Control del usuario |
| Pendiente no crítico | “Puedes continuar; esto quedará como pendiente visible” | HISTORIA-024 |
| Vacío | “Describe tu idea para empezar” | Se conserva |
| Error de guardado | “No pudimos guardar. Intenta de nuevo” | Se conserva |

#### 9.2.5 Estados, interacciones y accesibilidad

- **Regiones:** sidebar; wizard de tres etapas; encabezado con estado del documento y acciones; panel de suficiencia; documento con 6 bloques mínimos y 3 bloques progresivos; panel de preguntas abiertas; panel de IA.
- **Jerarquía visual:** 1) mínimo suficiente y estado; 2) bloques mínimos; 3) recomendados/opcionales; 4) preguntas abiertas y acciones.
- **Interacciones:** editar bloque abre el popup correspondiente (O-02, O-03, O-04, O-05 u O-09); guardar actualiza el estado; “Confirmar” cambia a `Confirmado`; “Aprobar y continuar” abre O-15; “Ver origen” lleva al bloque; el panel O-17 propone y muestra el diff sin aplicar.
- **Retorno:** volver desde P-03 o P-04 conserva el estado del documento; si el brief estaba aprobado y se edita, vuelve a `En revisión`.
- **Accesibilidad:** foco sidebar → encabezado → panel de suficiencia → bloques → acciones → IA; estados con icono y texto; contraste `FUNDAMENTOS-001`; objetivos táctiles 44×44 px; popups con trampa de foco, `Esc` y retorno; WCAG 2.2 AA.

#### 9.2.6 Criterios de aceptación de P-02

1. Se ven los 6 bloques mínimos y el progreso “X de 6”.
2. Los bloques recomendados y el opcional se revelan de forma progresiva y no bloquean.
3. Cada bloque muestra pregunta guía, estado, origen y acción de edición.
4. Público y Problema no se mezclan; Reglas y Alcance tienen bloque propio.
5. “Aprobar y continuar” solo se habilita con 6 de 6 bloques mínimos completos.
6. O-15 muestra confirmados, supuestos y pendientes antes de aprobar.
7. Un pendiente no crítico se permite solo en bloques recomendados u opcionales.
8. Editar después de aprobar devuelve el documento a `En revisión`.
9. Las 13 secciones actuales tienen correspondencia y no se elimina contenido.
10. La IA no sobrescribe información confirmada sin aprobación.
11. No se inventan reglas, metas, métricas ni datos del negocio.
12. El documento aprobado es la fuente del roadmap; no se puede saltar a P-03 con bloques mínimos vacíos.

### 9.3 P-03 Workspace — Roadmap de módulos

#### 9.3.1 Objetivo y trazabilidad

- **Objetivo:** que el usuario vea los módulos/specs que componen el producto, su orden propuesto, sus dependencias, su estado, su avance y su relación con el brief y el MVP.
- **Historia(s):** HISTORIA-007–HISTORIA-009, HISTORIA-024; mapeo propuesto, no validado.
- **Entrada:** P-02 con el brief aprobado.
- **Salida:** P-04 al abrir un módulo; P-05 cuando todos los módulos MVP estén aprobados; P-02 al volver.

#### 9.3.2 Alternativas y decisión

| Alternativa | Descripción | Ventajas | Riesgos | Decisión |
|-------------|-------------|----------|---------|----------|
| A | Lista ordenada de módulos con etiquetas textuales de dependencia | Simple, legible, conserva orden y dependencias | Requiere explicar bien el orden | **Elegida** |
| B | Tablero por estado | Visual para el avance | Pierde el orden y las dependencias | Descartada |
| C | Grafo de dependencias | Muestra relaciones | Técnico, denso y excluido por el encargo | Descartada |

**Decisión:** A. El roadmap es una vista de producto, no un diagrama técnico ni un tablero de tareas.

#### 9.3.3 Layout y contenido

- **Regiones:** encabezado con título, descripción, estado del brief y retorno; leyenda “Cómo leer el roadmap”; resumen de módulos MVP/aprobados; lista ordenada de módulos; acción “Revisar y continuar”.
- **Jerarquía visual:** 1) orden y dependencias; 2) MVP y estado; 3) avance y acción de abrir.
- **Orden propuesto:** primero las dependencias, después la prioridad MVP y después el valor para el flujo principal. Es una propuesta revisable, no un cronograma; no se muestran fechas, esfuerzo ni costos.
- **Dependencias:** solo las relevantes, como texto: “Depende de: [módulo]”, “Habilita: [módulo]” o “Sin dependencias”. No se dibuja un grafo.

| Campo de la tarjeta | Propósito | Regla |
|---------------------|-----------|-------|
| Orden | Ubicar el módulo en la secuencia | Número visible; no es una fecha |
| Nombre | Identificar el módulo/spec | Estable y en lenguaje del negocio |
| Propósito breve | Explicar para qué existe | Una frase; no una lista de tareas |
| Origen en el brief | Mostrar de dónde sale | Bloque o actor del brief; si falta, “Sin origen registrado” |
| Por qué está en el MVP | Justificar la prioridad | Razón concreta; si falta, “Sin justificación registrada” |
| Estado | Mostrar el avance | `No iniciado`, `En definición`, `En revisión`, `Aprobado` o `Requiere revisión` |
| Dependencias | Explicar el orden | Texto entre módulos; nunca entre tareas |
| Avance | Mostrar progreso | “X de Y funcionalidades aprobadas · A de B historias definidas” |
| MVP | Separar alcance | `MVP` o `Después` |
| Acción | Abrir el detalle | “Abrir módulo” |

- **Resumen:** “Módulos MVP: 3 · Aprobados: 1 · En definición: 2”; “2 de 3 módulos MVP aprobados”.
- **Acción de avance:** “Revisar y continuar” se habilita solo cuando todos los módulos MVP están aprobados. Si falta alguno, se muestra “Aprueba las funcionalidades de los módulos MVP”.
- **Brief desactualizado:** si el brief se edita después de aprobado, se muestra “El brief cambió. Revisa los módulos afectados antes de continuar”; los módulos afectados pasan a `Requiere revisión`.
- **Vacío:** “Aún no hay módulos. Completa y aprueba Comprender el negocio para que KOSMO proponga el roadmap.” No se inventan módulos.
- **Sin datos:** si falta una dependencia, un origen o una justificación, se dice “Sin registro”; no se completa con datos inventados.

#### 9.3.4 Estados, interacciones y accesibilidad

| Estado | Comportamiento | Señal |
|--------|----------------|-------|
| default | Lista ordenada de módulos | Orden, estado y avance |
| empty | Sin módulos | Mensaje y enlace a P-02 |
| loading | Cargando roadmap | Esqueletos |
| error | No se pudo cargar | “No pudimos cargar el roadmap” + reintentar |
| success | Roadmap revisado | Confirmación visible |
| disabled | Brief no aprobado | “Aprueba Comprender el negocio para continuar” |
| requires_review | Brief modificado | Banner y marca por módulo |

- **Interacciones:** abrir módulo; volver a P-02; revisar la leyenda; “Revisar y continuar” cuando la compuerta se cumple. El orden es de solo lectura en esta ronda: no hay arrastre ni edición de dependencias. Un cambio de orden se propone y se revisa, no se aplica en silencio.
- **Accesibilidad:** foco encabezado → resumen → módulos → acción; cada módulo con nombre, estado y dependencias anunciados; dependencias en texto, no solo color; WCAG 2.2 AA.

#### 9.3.5 Criterios de aceptación de P-03

1. El roadmap es una pantalla propia posterior a P-02.
2. Cada módulo muestra nombre, propósito, origen en el brief, razón MVP, estado, dependencias, avance y marca MVP.
3. Las dependencias se leen entre módulos/specs, no entre tareas.
4. El orden se explica y no se presenta como cronograma.
5. “Revisar y continuar” solo se habilita con todos los módulos MVP aprobados.
6. Abrir un módulo lleva a P-04.
7. Volver a P-02 conserva el trabajo.
8. Si el brief cambia, los módulos afectados se marcan `Requiere revisión`.
9. No se inventan módulos, dependencias, fechas ni justificaciones.
10. No hay grafo ni diagrama técnico.

### 9.4 P-04 Workspace — Detalle del módulo

#### 9.4.1 Objetivo y estructura

- **Objetivo:** revisar el módulo, sus funcionalidades/specs, historias, requisitos y criterios, y aprobar por funcionalidad/spec.
- **Entrada:** P-03 con un módulo seleccionado.
- **Salida:** P-03 al guardar o volver; P-05 solo desde P-03 cuando todos los módulos MVP estén aprobados.

**Estructura del detalle:**

1. **Encabezado del módulo:** nombre, estado agregado, marca MVP, dependencias y “Volver al roadmap”.
2. **Overview:** propósito, problema/actor al que sirve, “por qué está en el MVP”, “origen en el brief”, “qué incluye / qué no incluye”.
3. **Funcionalidades/specs:** unidad de aprobación. Cada una muestra nombre, propósito breve, estado, número de historias y requisitos, y “Aprobar funcionalidad”.
4. **Historias:** dentro de cada funcionalidad, con actor, necesidad y estado.
5. **Requisitos EARS:** dentro de cada historia, con todos los campos visibles.
6. **Validación del módulo:** escenarios, reglas y especificaciones actuales, conservados sin duplicar.
7. **Progreso del módulo:** funcionalidades aprobadas / total; historias definidas / total.

#### 9.4.2 Requisito EARS — campos visibles

Todos los campos deben estar visibles en la tarjeta o fila del requisito:

- patrón EARS como etiqueta: evento, estado, comportamiento no deseado, característica opcional o ubicuo;
- tipo: funcional o no funcional;
- actor;
- funcionalidad/spec;
- historia;
- condición o disparador;
- comportamiento esperado;
- resultado observable;
- criterio de aceptación;
- prioridad: MVP o posterior;
- estado: borrador, en revisión o aprobado;
- origen: brief, actor o propuesta de KOSMO.

> **Supuesto registrado:** “todos los campos EARS” se interpreta como los campos del requisito y el patrón como etiqueta. No se representan “cinco estados EARS” porque EARS define patrones, no estados. Q-SDD-04 sigue pendiente de confirmación.

#### 9.4.3 Aprobación y estados

- La aprobación se registra **por funcionalidad/spec**, no por tarea.
- El módulo muestra el estado agregado: `No iniciado`, `En definición`, `En revisión`, `Aprobado` o `Requiere revisión`.
- Al aprobar una funcionalidad se muestra el resumen de lo aprobado y el impacto en el módulo.
- Si se edita una funcionalidad aprobada, vuelve a `En revisión` y el módulo pierde el estado `Aprobado` hasta que se revise.
- Las tareas no se muestran ni se editan en esta pantalla; se anuncian como “Las tareas se verán en la vista previa”.
- La sección de validación conserva escenarios, reglas y especificaciones actuales; no se elimina ni se duplica en requisitos.

#### 9.4.4 Criterios de aceptación de P-04

1. El detalle muestra overview, funcionalidades, historias, requisitos y criterios.
2. Cada funcionalidad es la unidad de aprobación y el módulo muestra el estado agregado.
3. Todos los campos EARS están visibles y el patrón se muestra como etiqueta.
4. Se distingue requisito funcional de no funcional.
5. Los escenarios, reglas y especificaciones actuales se conservan en “Validación del módulo”.
6. Las tareas no se editan ni se usan como unidad de aprobación.
7. Volver al roadmap conserva el trabajo y actualiza el estado.
8. No se inventan requisitos, historias, patrones ni criterios.

### 9.5 P-05 Revisión final (overlay)

- Se conserva como overlay/modal, no como cuarta etapa.
- El checklist se actualiza a la jerarquía de la investigación:

| Ítem | Señal | Acción si falta |
|------|-------|-----------------|
| Negocio aprobado | P-02 en `Aprobado` | “Volver a Comprender el negocio” |
| Roadmap revisado | P-03 sin módulos MVP en `No iniciado` | “Volver al roadmap” |
| Módulos MVP aprobados | “3 de 3 módulos aprobados” | “Abrir módulos pendientes” |
| Funcionalidades aprobadas | “8 de 8 funcionalidades aprobadas” | “Revisar funcionalidades” |
| Sin pendientes críticos | Lista vacía | “Revisar pendientes” |
| Vista previa disponible | Todas las funcionalidades MVP aprobadas | Acción deshabilitada con razón |

- **Acción principal:** “Ver vista previa”, solo con todos los módulos MVP aprobados.
- **Acción secundaria:** “Volver a revisar”, que regresa a P-03 o al módulo de origen sin perder estado.
- **Resultado futuro:** “La vista previa muestra las tareas propuestas. El despliegue queda para una etapa posterior.”
- No se genera código, no se publica y no se promete una URL.
- **Criterios:** el checklist refleja el estado real; no se puede abrir P-06 con módulos MVP pendientes; el overlay conserva su estructura visual y no se convierte en cuarta etapa.

### 9.6 P-06 Vista previa de implementación

- **Agrupación:** módulo → funcionalidad/spec → historia → tarea. Esto conserva la jerarquía del PO y evita que las tareas se confundan con requisitos.
- **Encabezado:** título, estado y nota “Solo lectura”.
- **Resumen:** “3 de 8 tareas completadas”; “2 de 3 módulos en curso”; progreso general y por módulo.
- **Tareas:** nombre, estado (`Pendiente`, `En curso`, `Completada`), módulo, funcionalidad e historia a la que pertenecen.
- **Nota visible:** “Las tareas las propone KOSMO; no se editan.”
- **Despliegue:** “El despliegue queda para una etapa posterior”; sin botón de publicar, sin URL y sin promesa de producto funcionando.
- **Sin dependencias entre tareas**, sin creación, edición, eliminación ni reordenamiento.
- **Vacío:** “La implementación aún no ha comenzado” o “Aprueba las funcionalidades para ver la vista previa”.
- **Criterios:** la vista previa aparece solo después de P-05; las tareas están agrupadas por módulo, funcionalidad e historia; el progreso se entiende sin color; volver a P-05 conserva el estado; no hay despliegue.

### 9.7 Flujo propuesto y compuertas

```text
P-01 Proyectos
  → P-02 Comprender el negocio
    → P-03 Roadmap de módulos
      ⇄ P-04 Detalle del módulo
        → P-03 (guardar/volver)
          → P-05 Revisión final (cuando todos los módulos MVP están aprobados)
            → P-06 Vista previa de implementación
              → P-05 (volver)
```

| Transición | Condición | Si no se cumple |
|------------|-----------|-----------------|
| P-02 → P-03 | Brief `Aprobado` y 6/6 bloques mínimos completos | “Completa el mínimo suficiente” |
| P-03 → P-04 | Brief aprobado y módulo seleccionado | “Abre un módulo con datos” |
| P-04 → P-03 | Guardar o volver | Conserva el trabajo |
| P-03 → P-05 | Todos los módulos MVP aprobados y sin pendientes críticos | “Aprueba las funcionalidades de los módulos MVP” |
| P-05 → P-06 | Vista previa disponible | Acción deshabilitada con razón |
| P-06 → P-05 | Volver | Conserva el estado |
| Brief editado | Documento vuelve a `En revisión` | P-03 marca módulos afectados `Requiere revisión`; no se actualiza en silencio |

**Jerarquía documental que el flujo hace visible:**

```text
Brief aprobado
  → Roadmap de módulos
    → Funcionalidad/spec (unidad de aprobación)
      → Historias
        → Requisitos EARS + criterios de aceptación
          → Tareas propuestas (solo lectura)
            → Vista previa
```

**Reglas del flujo:**

- El citizen developer trabaja en el negocio, el roadmap, las funcionalidades, las historias y los requisitos; no define tareas.
- La IA propone y el usuario revisa; ningún cambio se aplica sin aprobación.
- Las correcciones vuelven al origen y muestran el impacto en los derivados (HISTORIA-019–HISTORIA-022).
- El brief aprobado es la fuente del roadmap; el roadmap es la fuente de los módulos; los módulos contienen funcionalidades e historias.
- El despliegue no forma parte del flujo actual.

### 9.8 Trazabilidad con la investigación y las necesidades

| Necesidad | Dónde se resuelve |
|-----------|-------------------|
| NECESIDAD-004-1 — mínimo suficiente | Panel de suficiencia de P-02 y compuerta 6/6 |
| NECESIDAD-004-2 — contexto separado | 9 bloques de P-02 y correspondencia de las 13 secciones |
| NECESIDAD-004-3 — requisito comprensible | Ficha EARS visible en P-04 |
| NECESIDAD-004-4 — funcionales y no funcionales | Campo “tipo” visible en cada requisito |
| NECESIDAD-004-5 — trazabilidad | Origen en brief, módulo, funcionalidad, historia y requisito; estados agregados |
| NECESIDAD-004-6 — control y revisión | Estados Confirmado/Supuesto/Pendiente, O-15, aprobación por funcionalidad y diff de IA |
| NECESIDAD-004-7 — roadmap y dependencias | P-03 con orden, dependencias textuales, MVP y avance |
| NECESIDAD-004-8 — ver tareas sin definirlas | P-06 agrupada y de solo lectura |

**Límites de esta propuesta:**

- Q-SDD-04 sigue ambigua: no se decide si “todos los campos EARS” incluye otros campos; se asume patrón + campos del requisito.
- Q-SDD-08 sigue pendiente: no se define matriz única o por etapa.
- La correspondencia de las 13 secciones y el mapeo de historias son propuestas, no validaciones con el PO ni con citizen developers.
- El contenido actual de P-04 se conserva como “Validación del módulo”; su reubicación definitiva requiere aprobación.
- La estructura de P-02 y el flujo no se han probado con un citizen developer real.
- `PROTOTIPO-002`, `ANALISIS-PROTO-002`, `MAPA-NAVEGACION-001` reconciliado y `PLAN-PRUEBA-002` siguen pendientes.

## 10. Consolidación de diseño 2026-11-11 — P-00, brief WYSIWYG, roadmap por capas y spec en acordeón

> **Estado:** propuesta de diseño derivada de `CAMBIO-DISENO-006`. Prevalece sobre la sección 9 para P-00, P-02, P-03, P-04, P-05 y P-06. No está aprobada ni aplicada al prototipo. El dominio de barbería es un ejemplo; no cambia el objetivo de KOSMO.

### 10.1 Decisiones que gobiernan el flujo

| Decisión | Efecto en la interfaz |
|----------|-----------------------|
| P-00 es una caja de texto | No hay formulario de título/descripción; la IA extrae el contexto y pre-puebla el brief |
| El brief es WYSIWYG | Barra lateral de bloques + área de escritura; el ciudadano escribe en lenguaje natural |
| El brief tiene 6 bloques | Visión, Problema, Actores, Propuesta de valor, Reglas de negocio y Alcance |
| El roadmap usa capas | Cimientos, Operación y Resultados; sin fechas ni estimaciones |
| La spec es un acordeón | P-04 se expande dentro de P-03; no es una página separada |
| EARS va plegado | La capa visible es Job Story + criterios; “Ver sintaxis técnica” muestra EARS |
| El copiloto es contextual | Propone, muestra diff y exige “Aceptar sugerencia” o “Deshacer” |
| P-05 es Implementación | Tareas, progreso y acceso a vista previa; no es una revisión final separada |
| P-06 es Vista previa | Simulación interactiva por módulo; sin código ni despliegue |

**Flujo consolidado:**

```text
P-01 Proyectos
  → P-00 Captura de la Idea
    → P-02 Brief de Negocio (WYSIWYG)
      → P-03 Roadmap de módulos (capas)
        ⇄ P-04 Especificación (acordeón)
          → P-05 Implementación
            → P-06 Vista previa
```

### 10.2 P-00 — Captura de la Idea

- **Objetivo:** convertir la idea inicial en un texto lo bastante rico para pre-poblar el brief.
- **Entrada:** P-01, después de crear o abrir un proyecto.
- **Salida:** P-02 con el brief pre-poblado; el ciudadano revisa y corrige.
- **Layout:** una sola área central; sin formulario de título ni descripción; sidebar persistente.
- **Contenido:**
  - título “Cuéntanos tu idea”;
  - textarea grande con placeholder inspirador: “Ejemplo: Tengo una barbería. Actualmente anoto las citas en un cuaderno y a veces se me cruzan los horarios...”;
  - ayuda breve: “No necesitas títulos ni términos técnicos. Escribe como se lo contarías a otra persona”;
  - acción principal “Empezar con IA ✨”;
  - acción secundaria “Escribir sin IA”.
- **Estados:** default, escribiendo, cargando (“Identificando actores clave...”, “Extrayendo reglas de negocio...”, “Preparando el brief...”), error y success.
- **Interacciones:** “Empezar con IA” analiza el texto y abre P-02; “Escribir sin IA” abre P-02 vacío. Si el texto es demasiado corto, se pide ampliar sin bloquear.
- **Accesibilidad:** textarea con label visible; foco inicial; mensajes de carga anunciados; contraste AA; 44×44 px.
- **Criterios:**
  1. No se pide título antes de escribir.
  2. La idea se captura en una sola caja de texto.
  3. La IA muestra un estado de análisis comprensible.
  4. P-02 se abre pre-poblado o vacío según la acción.
  5. No se inventan datos que el ciudadano no escribió; los agregados por IA se marcan como `Supuesto`.

### 10.3 P-02 — Brief de Negocio (WYSIWYG)

- **Objetivo:** documentar el negocio con un mínimo suficiente y un alcance parseable.
- **Entrada:** P-00 o un proyecto existente.
- **Salida:** P-03 Roadmap si la compuerta se cumple.
- **Estructura visible:** barra lateral con 6 bloques exactos:
  1. Visión.
  2. Problema a resolver.
  3. Actores.
  4. Propuesta de valor.
  5. Reglas de negocio.
  6. Alcance: Incluido / Excluido / Futuro potencial.
- **Contenido opcional dentro de los bloques:** metas y señales de éxito en Visión; restricciones y supuestos en Visión/Reglas; glosario en un panel “Contexto opcional”. No se añaden bloques laterales.
- **Comportamiento WYSIWYG:** el área principal es editable; el ciudadano puede escribir, pegar, usar listas y viñetas; la IA no reemplaza el texto, solo propone.
- **Viñetas de alcance:** en “Incluido”, cada funcionalidad debe escribirse como una viñeta independiente (ej. “Registrar clientes”, “Agendar citas”). Son la fuente del roadmap.
- **Copiloto:** panel lateral con “Mejorar con IA”; muestra propuesta y diff; acciones “Aceptar sugerencia”, “Editar” y “Deshacer”.
- **Compuerta:** “Continuar” se habilita con los 6 bloques con contenido, al menos 2 ítems en “Incluido” y 1 en “Excluido”. Si falta, se muestra qué falta y un enlace al bloque.
- **Estados:** Borrador, En revisión, Aprobado; por ítem: Confirmado, Supuesto, Pendiente.
- **Microcopy:** “Escribe como si se lo contaras a otra persona”; “Cada funcionalidad incluida será una tarjeta del roadmap”; “La IA propone; tú decides”.
- **Accesibilidad:** sidebar navegable por teclado; editor con estructura semántica; estados con texto e icono; foco visible; AA.
- **Criterios:**
  1. Se percibe como editor, no como formulario rígido.
  2. Los 6 bloques son visibles y editables.
  3. “Incluido” exige viñetas y alimenta el roadmap.
  4. La compuerta exige 6 bloques, 2 incluidos y 1 excluido.
  5. La IA nunca sobrescribe sin aprobación.
  6. Editar después de aprobar devuelve a “En revisión”.

### 10.4 P-03 — Roadmap de módulos por capas

- **Objetivo:** convertir las viñetas incluidas en módulos/specs ordenados por dependencia y valor.
- **Entrada:** P-02 aprobado.
- **Salida:** P-04 en acordeón; P-05 cuando todas las specs del alcance estén aprobadas.
- **Layout:** lista vertical por capas: 🟢 Cimientos, 🟡 Operación, 🔵 Resultados. Cada capa contiene tarjetas; no hay grafo ni cronograma.
- **Generación:** una tarjeta por ítem de “Incluido”; si el brief no tiene ítems, estado vacío y enlace a P-02; no se inventan módulos.
- **Dependencias:** se asignan desde el orden lógico y se muestran como texto: “Depende de: [módulo]”, “Desbloquea: [módulo]” o “Sin dependencias”.
- **Tarjeta bloqueada:** candado + “Se desbloquea al aprobar [Nombre de la spec]”; no se puede abrir la spec.
- **Acción de capa:** “Aprobar Roadmap” valida el orden y desbloquea la Capa 1. Aprobar una spec desbloquea la siguiente capa.
- **Contenido de tarjeta:** nombre, propósito breve, origen en el brief, estado (`Bloqueado`, `Disponible`, `En definición`, `En revisión`, `Aprobado`), dependencias, avance y marca `MVP`.
- **Estados:** default, empty, loading, error, roadmap_approved, layer_unlocked, spec_approved, requires_review.
- **Microcopy:** “Este orden es una propuesta lógica, no un cronograma”; “Cada tarjeta sale de una funcionalidad incluida”; “Aprueba el roadmap para empezar por los cimientos”.
- **Accesibilidad:** capas con encabezados reales; candados con texto alternativo; dependencias en texto; foco visible; AA.
- **Criterios:**
  1. El roadmap es una lista vertical por capas, no un grafo.
  2. Las tarjetas salen de “Incluido”; no se inventan módulos.
  3. Las dependencias se leen entre specs.
  4. Las tarjetas bloqueadas no se abren.
  5. “Aprobar Roadmap” desbloquea la Capa 1.
  6. Aprobar una spec desbloquea la siguiente capa.
  7. No hay fechas, esfuerzo ni costos.

### 10.5 P-04 — Especificación en acordeón

- **Objetivo:** detallar una spec sin perder el contexto del roadmap.
- **Entrada:** tarjeta disponible en P-03.
- **Comportamiento:** la tarjeta se expande en la misma pantalla; el resto de la lista permanece visible pero atenuado. No hay página nueva ni ruta separada.
- **Contenido:**
  - overview de una frase;
  - Job Stories: “Cuando [situación], quiero [acción] para [beneficio]”;
  - criterios de aceptación en lenguaje natural;
  - reglas de negocio heredadas del brief;
  - EARS plegado en “Ver sintaxis técnica”; el patrón se infiere y se muestra como etiqueta;
  - acciones “Guardar borrador”, “Guardar y Aprobar”, “Pedir ayuda a la IA”.
- **Copiloto:** sugiere borradores de historias y criterios; el ciudadano edita o pide cambios en el chat lateral; nunca sobrescribe sin aprobación.
- **Aprobación:** “Guardar y Aprobar” contrae la tarjeta, muestra ✅ y desbloquea la siguiente capa. Editar después de aprobar devuelve a “En revisión”.
- **Estados:** colapsada, expandida, editando, con sugerencia IA, guardando, error, aprobada.
- **Microcopy:** “EARS es la sintaxis técnica; puedes trabajar con Job Stories y criterios”; “Esta spec desbloquea [módulo]”; “La IA propone, tú apruebas”.
- **Accesibilidad:** acordeón con `aria-expanded`; foco al abrir/cerrar; EARS plegado no oculta el criterio visible; AA.
- **Criterios:**
  1. La spec se abre en la misma pantalla.
  2. Se ven overview, Job Stories y criterios.
  3. EARS está plegado y no es la capa principal.
  4. Las reglas del brief se muestran como heredadas.
  5. Aprobar contrae la tarjeta y desbloquea la siguiente capa.
  6. No se pierde el contexto del roadmap.

### 10.6 P-05 — Implementación

- **Objetivo:** mostrar el avance de construcción y habilitar la vista previa por módulo.
- **Entrada:** todas las specs del alcance aprobadas.
- **Contenido:** progreso simplificado (“Generando base de datos... ✅”, “Creando pantalla de registro... ⏳”), tareas agrupadas por módulo/spec, estado (`Pendiente`, `En curso`, `Completada`) y botón “Ver vista previa de [Módulo]” cuando las tareas del módulo estén completas.
- **Reglas:** las tareas las propone KOSMO; el ciudadano no las crea, edita ni elimina. No se muestran dependencias entre tareas.
- **Estados:** empty, loading, in_progress, module_ready, completed, error.
- **Microcopy:** “Las tareas las propone KOSMO; no se editan”; “El despliegue queda para una etapa posterior”.
- **Accesibilidad:** progreso con texto y valor, no solo color; lista semántica; AA.
- **Criterios:**
  1. Se ve el progreso por módulo.
  2. Las tareas son de solo lectura.
  3. “Ver vista previa” se habilita por módulo completado.
  4. No hay despliegue ni URL.

### 10.7 P-06 — Vista previa interactiva

- **Objetivo:** probar el comportamiento observable del módulo y sus validaciones.
- **Entrada:** “Ver vista previa de [Módulo]” desde P-05.
- **Contenido:** simulación de la interfaz del producto (ej. barbería: registrar cliente, agendar cita, generar factura); estados de éxito, error y vacío; validaciones definidas en la spec (ej. teléfono obligatorio, duplicados).
- **Reglas:** no se muestra código; no se despliega; no se edita la spec desde aquí; se puede volver a P-05 sin perder estado.
- **Estados:** default, empty, validation_error, success, loading, error.
- **Microcopy:** “Esto es una vista previa generada a partir de la spec”; “El despliegue queda para una etapa posterior”; “Prueba el flujo y observa las validaciones”.
- **Accesibilidad:** la simulación mantiene foco, teclado y contraste; mensajes de error asociados al campo; AA.
- **Criterios:**
  1. La vista previa es interactiva.
  2. Permite probar al menos una validación.
  3. No muestra código ni botón de publicar.
  4. Volver a P-05 conserva el estado.
  5. Los datos de ejemplo están marcados como ejemplo.

### 10.8 Compuertas y trazabilidad del flujo consolidado

| Transición | Condición | Si no se cumple |
|------------|-----------|-----------------|
| P-00 → P-02 | Idea escrita o “Escribir sin IA” | “Cuéntanos tu idea para empezar” |
| P-02 → P-03 | 6 bloques con contenido + ≥2 incluidos + ≥1 excluido | “Completa el alcance para generar el roadmap” |
| P-03 → P-04 | Roadmap aprobado y tarjeta disponible | “Aprueba el roadmap para desbloquear” |
| P-04 → P-03 | Guardar y Aprobar o cerrar | Conserva el estado |
| P-03 → P-05 | Todas las specs del alcance aprobadas | “Aprueba las specs pendientes” |
| P-05 → P-06 | Tareas del módulo completadas | “La vista previa estará disponible al completar el módulo” |
| P-06 → P-05 | Volver | Conserva el estado |
| Brief editado | P-02 vuelve a En revisión | P-03 marca specs afectadas como “Requiere revisión” |

**Trazabilidad contextual:** cada spec muestra su origen en el brief; cada Job Story muestra su spec; cada criterio muestra su Job Story; cada tarea muestra su spec. No se crea una matriz global. Q-SDD-08 se resuelve como trazabilidad por etapa + resumen de cobertura en P-05.

**Límites:**

- Q-SDD-04 se resuelve por decisión de diseño: EARS plegado; no es una validación con el PO.
- Los perfiles, journey y story map de barbería son hipótesis de dominio; no son evidencia de usuarios.
- La vista previa no es código real ni despliegue.
- El flujo no se ha probado con citizen developers.
- `PROTOTIPO-002`, `ANALISIS-PROTO-002` y `PLAN-PRUEBA-002` siguen pendientes.

## Reglas

1. Este artefacto es la única fuente de pantallas para `INSTRUCCION-PROTO` y evaluación.
2. No define componentes atómicos, tokens nuevos ni implementación.
3. Cada pantalla debe estar vinculada a una historia del MVP o registrar su exclusión.
4. Los estados y criterios de aceptación son obligatorios.
5. La accesibilidad WCAG 2.2 AA se especifica por pantalla.
6. Requiere aprobación humana: Diseñador/Investigador UX y PO.
7. Los cambios posteriores a evaluación se registran en `ITER` y, si afectan diseño, en `CAMBIO-DISENO`.
