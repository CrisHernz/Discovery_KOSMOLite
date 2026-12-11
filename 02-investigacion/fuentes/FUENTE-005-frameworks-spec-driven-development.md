---
artifact_id: "FUENTE-005"
artifact_type: "source"
title: "Frameworks de spec-driven development — comparación aplicada al flujo brief → roadmap → specs de KOSMO"
version: "0.2.0"
status: "documented"
created_at: "2026-11-05T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-05T00:00:00Z"
evidence_origin: "inferred"
sources: ["FUENTE-002", "FUENTE-003", "FUENTE-004", "ENTREVISTA-002"]
related_artifacts: ["FUENTE-004", "FUENTE-006", "ENTREVISTA-002", "ENTREVISTA-002-analisis", "HALLAZGO-010", "HALLAZGO-011", "HALLAZGO-012", "HALLAZGO-013", "HALLAZGO-014", "HALLAZGO-015", "HALLAZGO-016", "INSIGHT-004", "NECESIDAD-004", "OPORTUNIDAD-002", "PLAN-INVESTIGACION-002", "ITERACION-005", "CAMBIO-DISENO-004", "CAMBIO-DISENO-005", "INSTRUCCION-PROTO-003", "PANTALLAS-001", "MVP", "STORY-MAP-001"]
tags: ["benchmarking", "spec-driven", "sdd", "brief", "roadmap", "specs", "ears", "citizen-developer", "KOSMO"]

source_date: "2026-11-05"
source_channel: "investigación documental en línea"
source_type: "desk_research"
evidence_type: "secondary_synthesis"

approval:
  required: false
  status: not_required
  reviewed_by: null
  reviewed_at: null
  comments: "Síntesis documental para justificar el flujo brief → roadmap → specs; no es evidencia de usuario ni sustituye la validación con el PO."
  requested_changes: []

change_history:
  - version: "0.2.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se enlazan las respuestas del PO registradas en FUENTE-006 y se actualiza el estado de Q-SDD-01–08 y de las hipótesis H13–H16."
    previous_status: "documented"
---

# FUENTE-005 — Frameworks de spec-driven development aplicados al flujo de KOSMO

> **Naturaleza de la fuente:** investigación documental sobre frameworks y estándares publicados. No es evidencia de usuario, no prueba que un citizen developer pueda usar KOSMO y no decide por el PO. Su función es justificar con criterios y fuentes por qué el flujo propuesto —brief, roadmap, specs, overview, historias, requisitos EARS, tareas, generación y despliegue— tiene base metodológica y qué vacíos sigue cubriendo KOSMO.
>
> **Advertencia de vigencia:** el campo cambia rápido. Tessl retiró la funcionalidad de su Framework y reposicionó su producto; Spec Kit y Kiro también evolucionan sus comandos y artefactos. Las conclusiones se fechan el **2026-11-05** y no deben presentarse como una verdad permanente.

---

## 1. Preguntas de investigación

1. ¿Qué frameworks de spec-driven development (SDD) existen y cómo estructuran el paso de una intención a software?
2. ¿Qué partes del flujo del PO están cubiertas por esos frameworks y cuáles no?
3. ¿Qué vacíos quedan para un **citizen developer** y qué debe aportar KOSMO?
4. ¿Qué riesgos documentados —sobrecarga, falsa sensación de control, no determinismo, mezcla de niveles— debe evitar el diseño?
5. ¿Qué principios se pueden derivar para el prototipo low-fi y para los artefactos de investigación, análisis y diseño del repositorio?

---

## 2. Método

- Revisión de documentación oficial de Spec Kit, Kiro, OpenSpec, BMAD, Tessl, EARS e ISO/IEC/IEEE 29148.
- Revisión de análisis independientes sobre SDD, en particular el de Birgitta Böckeler en Martin Fowler y el perfil de Tessl en el landscape de spec-driven.com.
- Criterios de selección: fuente pública y verificable; relación directa con brief, roadmap, specs, requisitos o generación; ausencia de datos personales.
- Fecha de consulta: **2026-11-05**.
- Se distingue **patrón documentado** de **inferencia para KOSMO**. Las inferencias se marcan como hipótesis.
- No se realizaron pruebas con usuarios, auditorías de herramientas ni mediciones de calidad del software generado.
- La matriz usa **Sí / Parcial / No / Propuesto** como lectura analítica, no como certificación de producto.
- Se conservan los identificadores de fuente `S16`–`S28` de `FUENTE-004` y se añaden `S29`–`S38`.

---

## 3. Flujo de referencia del PO

El flujo que se compara es el registrado en `ENTREVISTA-002`, `HALLAZGO-011`, `HALLAZGO-012` y en `docs/iteracion-2-plan-actividades-kpis.md`:

| # | Paso | Pregunta que responde | Salida esperada | Visibilidad para el citizen developer |
|---|------|-----------------------|-----------------|----------------------------------------|
| 1 | **Brief de negocio** | ¿Qué negocio queremos y por qué? | Visión, problema, público, propuesta de valor, reglas y alcance | Alta |
| 2 | **Roadmap de specs** | ¿Qué specs construimos, en qué orden y con qué dependencias? | Hoja de ruta con módulos y dependencias | Alta |
| 3 | **Spec por funcionalidad** | ¿Qué funcionalidad resolvemos? | Spec acotada con propósito y límites | Alta |
| 4 | **Overview de la spec** | ¿Qué incluye y qué no incluye esta spec? | Resumen legible y boundaries | Alta |
| 5 | **Historias de usuario** | ¿Qué quiere lograr un actor? | Historia con actor, necesidad y beneficio | Alta |
| 6 | **Requisitos EARS** | ¿Qué debe hacer el sistema, en qué condición y con qué resultado? | Requisito verificable | Media / plegada |
| 7 | **Tareas de construcción** | ¿Qué hay que implementar? | Tarea técnica trazable | Baja / interna |
| 8 | **Generación** | ¿Cómo se convierte la spec en software? | Código o artefacto generado | Baja |
| 9 | **Vista previa / despliegue** | ¿Cómo se comprueba y se entrega? | Preview o URL desplegada | Media / pendiente |

> El flujo no es una copia de ningún framework. Es una **cadena de reducción de ambigüedad** que el PO describió y que KOSMO debe hacer visible sin exponer todo el detalle técnico.

---

## 4. Perfiles de frameworks y estándares

### 4.1 GitHub Spec Kit

**Qué es:** toolkit open source de GitHub para SDD con agentes de código. Instala comandos y plantillas en el agente; el flujo mínimo es constitución → especificar → planificar → tareas → implementar → converger. El flujo completo añade aclaración, checklists y análisis de consistencia.

**Artefactos principales:**

- **Constitución:** principios estables del proyecto.
- **Spec:** qué y por qué, con historias y requisitos; no el stack técnico.
- **Plan:** cómo se implementa, con decisiones técnicas.
- **Tasks:** desglose ordenado por dependencias y por historia, con marcadores de paralelismo.
- **Checklists y análisis:** compuertas de calidad; el análisis es de solo lectura y reporta conflictos, huecos y ambigüedades.

**Fortalezas para KOSMO:**

- Separa explícitamente el **qué/por qué** (spec) del **cómo** (plan).
- Tiene compuertas de calidad antes de implementar.
- Los tasks se ordenan por dependencias y por historia.
- El análisis cruzado refuerza la trazabilidad spec → plan → tasks.

**Límites para KOSMO:**

- Parte de una **feature** descrita por un usuario técnico; no incluye un brief de negocio.
- No tiene un **product roadmap** con dependencias entre specs; solo dependencias de tareas.
- El plan es técnico y está pensado para un agente de código, no para un citizen developer.
- La interfaz es CLI/agente; no hay una UI guiada para el usuario final.
- La constitución es un concepto de proyecto técnico, no un acuerdo de negocio.

**Lectura:** adoptar la separación de niveles y las compuertas; adaptar el análisis de consistencia a una vista comprensible; no copiar el plan técnico ni la interfaz.

### 4.2 AWS Kiro

**Qué es:** IDE/agente de AWS con specs estructuradas. El flujo estándar es requisitos → diseño → tareas, con dos variantes: requirements-first y design-first. También ofrece Quick Spec, que genera los tres artefactos en una pasada sin compuertas de aprobación.

**Artefactos principales:**

- **requirements.md:** historias de usuario con criterios de aceptación y requisitos en formato EARS (`WHEN ... THE SYSTEM SHALL ...`).
- **design.md:** arquitectura, diagramas de secuencia, modelos de datos, manejo de errores y estrategia de pruebas.
- **tasks.md:** tareas discretas, con dependencias y ejecución en olas.

**Fortalezas para KOSMO:**

- EARS es el formato nativo de requisitos; aporta verificabilidad.
- Las fases tienen revisión y aprobación humana antes de avanzar.
- Existe un análisis de requisitos para detectar inconsistencias, ambigüedades y huecos.
- Los tasks se organizan por dependencias, lo que da una base para el roadmap.

**Límites para KOSMO:**

- Empieza en requisitos de una feature; no incluye brief de negocio ni roadmap de producto.
- El diseño es técnico y está pensado para developers.
- Quick Spec demuestra el riesgo de saltarse las compuertas cuando se prioriza la velocidad.
- La interfaz es de IDE/agente, no de citizen developer.

**Lectura:** adoptar EARS y las compuertas; adaptar el análisis de requisitos a lenguaje simple; no exponer design.md al citizen developer.

### 4.3 OpenSpec

**Qué es:** CLI open source para SDD centrada en cambios sobre un sistema existente. El esquema por defecto produce cuatro artefactos: propuesta, specs delta, diseño y tareas. El flujo se completa con apply, sync y archive.

**Artefactos principales:**

- **proposal.md:** por qué y qué cambia; alcance e impacto.
- **specs/<capability>/spec.md:** delta de comportamiento por capacidad, con ADDED/MODIFIED/REMOVED/RENAMED y escenarios WHEN/THEN.
- **design.md:** cómo se implementa; es opcional cuando no hay complejidad técnica.
- **tasks.md:** checklist de implementación ordenada por dependencias.
- **archive:** consolida los deltas en las specs permanentes y conserva el historial.

**Fortalezas para KOSMO:**

- La propuesta separa el **por qué** del **cómo**.
- Las specs se organizan por **capacidad**, no por pantalla.
- Los deltas y el archivo preservan la trazabilidad del cambio.
- El flujo es fluido: se puede volver a actualizar la planificación.

**Límites para KOSMO:**

- La propuesta es de **cambio**, no un brief de negocio.
- No tiene roadmap de producto; las dependencias aparecen en las tareas.
- El diseño y las specs están pensados para agentes de código.
- El archive es un concepto de repositorio, no una experiencia de usuario.

**Lectura:** adoptar la spec por capacidad y el principio de propuesta; adaptar el delta a una revisión humana simple; no copiar el vocabulario de repositorio.

### 4.4 BMAD Method

**Qué es:** método open source de agentes y workflows ágiles. Se organiza en análisis → planificación → implementación → verificación. Es adyacente a SDD, pero pone más énfasis en el proceso de producto y en los agentes con roles.

**Artefactos principales:**

- **Brief / PRD:** problema, usuarios, objetivos, alcance, requisitos funcionales y no funcionales.
- **Requisitos:** líneas estables con identificadores y origen; el contrato que lee la implementación.
- **Epics e historias:** desglose por valor, con dependencias y cobertura de requisitos.
- **Spec de cinco campos:** por qué, capacidades, restricciones, no-objetivos y señal de éxito.
- **Memlog:** registro append-only de decisiones, supuestos y preguntas abiertas.
- **Verificación:** revisión, pruebas mapeadas a requisitos y retrospectiva.

**Fortalezas para KOSMO:**

- Reconoce un nivel de **brief/PRD** anterior a las historias.
- Usa identificadores estables y trazabilidad bidireccional.
- Distingue requisitos, arquitectura, UX y stories.
- La verificación se conecta con lo prometido en la spec.

**Límites para KOSMO:**

- Es un proceso más pesado, con agentes/personas y ceremonias.
- No está diseñado para un citizen developer ni para una UI guiada.
- El nivel de detalle puede ser excesivo para la primera versión.
- No es un framework SDD puro; se usa aquí como referencia adyacente.

**Lectura:** adoptar la idea de brief/PRD y de identificadores estables; adaptar el memlog a un historial visible y simple; no copiar la ceremonia ni los roles.

### 4.5 Tessl (caso límite)

**Qué fue:** Tessl promovió el SDD con un Framework basado en specs como fuente del código, directivas de generación y una relación 1:1 entre spec y archivo de código. Fue uno de los casos más citados de **spec-as-source**.

**Qué es ahora:** Tessl reposicionó su producto hacia una plataforma de agent skills, registry y evaluaciones. Según su changelog y análisis independientes, la funcionalidad de Framework ya no forma parte del CLI actual; el material histórico sigue online y no debe presentarse como el producto vigente sin aclaración.

**Fortalezas como caso de estudio:**

- Lleva al extremo la idea de que la spec es el artefacto principal.
- Aporta el concepto de specs versionadas y reutilizables como dependencias.
- Obliga a pensar en verificación y en relación spec-código.

**Límites y riesgos:**

- **No determinismo:** la misma spec puede generar implementaciones distintas.
- La spec como fuente única depende de que la generación sea repetible, algo que no está garantizado.
- El Framework no llegó a ser un modelo estable; el producto cambió de dirección.
- No es una experiencia para citizen developers.

**Lectura:** usar Tessl como **caso límite** y como advertencia; KOSMO debe ser **spec-anchored**, no spec-as-source. La spec se conserva para evolucionar, pero el usuario no queda atado a una generación no determinista.

### 4.6 EARS (Easy Approach to Requirements Syntax)

**Qué es:** notación ligera para escribir requisitos en lenguaje natural con una estructura estable. Define patrones:

- **Ubicuo:** el sistema debe…
- **Estado:** mientras…, el sistema debe…
- **Evento:** cuando…, el sistema debe…
- **Característica opcional:** donde…, el sistema debe…
- **Comportamiento no deseado:** si…, entonces el sistema debe…

**Fortalezas:**

- Reduce ambigüedad y obliga a explicitar condición, disparador y respuesta.
- Es verificable y trazable.
- Es ligero y no requiere herramientas especiales.
- Kiro lo usa de forma nativa.

**Límites:**

- Requiere entrenamiento y puede sentirse técnico.
- No cubre por sí solo la relación entre requisitos.
- No es un flujo ni una interfaz; es una notación.
- Para un citizen developer necesita traducción, ejemplos y campos plegables.

**Lectura:** adoptar los patrones como estructura interna y mostrar una versión en lenguaje simple; no exigir que el usuario escriba la sintaxis EARS completa.

### 4.7 ISO/IEC/IEEE 29148

**Qué es:** estándar internacional de ingeniería de requisitos. Define procesos, ítems de información (BRS, StRS, SyRS, SRS, OpsCon), atributos y criterios de calidad.

**Fortalezas:**

- Distingue requisitos de negocio, de interesados, de sistema y de software.
- Aporta criterios medibles: necesario, completo, singular, no ambiguo, correcto, verificable, apropiado y factible.
- Refuerza la trazabilidad y la gestión del cambio.

**Límites:**

- Es un estándar formal, no una experiencia de producto.
- El conjunto completo de documentos es pesado para un citizen developer.
- Su lenguaje es técnico.
- El texto completo es de pago; esta revisión se basa en el resumen oficial y en guías secundarias.

**Lectura:** adoptar los criterios de calidad y la distinción BRS/StRS/SRS como referencia conceptual; no trasladar el set documental completo a la interfaz.

### 4.8 Böckeler: niveles y riesgos de la SDD

Birgitta Böckeler distingue tres niveles:

| Nivel | Qué implica | Lectura para KOSMO |
|-------|-------------|--------------------|
| **Spec-first** | Se escribe una spec antes de generar; después puede descartarse | Útil para generar, pero no conserva la fuente |
| **Spec-anchored** | La spec se conserva y se usa para evolucionar y mantener | Nivel recomendado para KOSMO |
| **Spec-as-source** | La spec es el artefacto principal; la persona no edita el código | Ambicioso y riesgoso; no recomendado para la primera versión |

Riesgos documentados:

- **Sobrecarga de revisión:** demasiados artefactos y campos repetidos.
- **Falsa sensación de control:** la IA puede ignorar instrucciones o generar de más.
- **No determinismo:** la misma spec produce resultados distintos.
- **Mezcla de funcional y técnico:** el requisito incluye decisiones de implementación.
- **Citizen developer convertido en analista técnico:** se le exige lenguaje de ingeniería.

**Lectura:** la SDD justifica la estructura, pero no exonera de diseñar la experiencia. KOSMO debe reducir la carga, no trasladar el proceso completo al usuario.

---

## 5. Matriz de correspondencia

### 5.1 Cobertura del flujo

| Paso del flujo | Spec Kit | Kiro | OpenSpec | BMAD | Tessl (histórico) | EARS / ISO 29148 | KOSMO (propuesta) |
|----------------|----------|------|----------|------|-------------------|------------------|-------------------|
| 1. Brief de negocio | No | No | Parcial | Sí | No | Parcial | Sí |
| 2. Roadmap de specs y dependencias | Parcial | Parcial | Parcial | Parcial | No | No | Propuesto |
| 3. Spec por funcionalidad | Sí | Sí | Sí | Sí | Sí | Parcial | Sí |
| 4. Overview por spec | Parcial | Parcial | Parcial | Parcial | Parcial | Parcial | Propuesto |
| 5. Historias de usuario | Sí | Sí | Parcial | Sí | Parcial | Parcial | Sí |
| 6. Requisitos EARS | Parcial | Sí | Parcial | Parcial | Parcial | Sí | Propuesto |
| 7. Tareas de construcción | Sí | Sí | Sí | Sí | Sí | No | Sí |
| 8. Generación | Sí | Sí | Sí | Sí | Sí | No | Iteración 3 |
| 9. Vista previa / despliegue | Parcial | Parcial | No | No | No | No | Pendiente |
| 10. Compuertas de aprobación | Sí | Sí | Sí | Sí | Parcial | No | Propuesto |
| 11. Trazabilidad | Sí | Sí | Sí | Sí | Parcial | Sí | Propuesto |
| 12. Interfaz para citizen developer | No | No | No | No | No | No | Contribución |

**Lectura de la tabla:**

- El patrón común es **spec → diseño/plan → tareas → implementación**; el brief y el roadmap no son estándar.
- El **roadmap con dependencias entre specs** no aparece como artefacto propio en ningún framework; las dependencias existen a nivel de tareas.
- El **overview por spec** no es un artefacto estándar; lo más cercano es la propuesta de OpenSpec, el resumen de la spec de Spec Kit o el contexto de diseño de Kiro.
- **EARS** es una notación, no un flujo; Kiro la integra y los demás la usan de forma parcial o indirecta.
- La **interfaz para citizen developer** no está cubierta por ninguno; es el aporte diferencial de KOSMO.
- **Tessl** se marca como histórico: su Framework no es el producto vigente.

### 5.2 Criterios de diseño y soporte documental

| Criterio | Pregunta | Decisión KOSMO | Fuente que la sustenta |
|----------|----------|----------------|------------------------|
| **Dirección** | ¿Ayuda a saber para dónde va el producto? | Brief con visión, problema y propuesta; roadmap con orden y dependencias | Product Vision Board (S16), Lean Canvas (S17), BMAD (S37) |
| **Suficiencia** | ¿Permite avanzar sin información crítica faltante? | Mínimo suficiente visible y señal de completitud | ISO 29148 (S20), BABOK (S19), `HALLAZGO-010` |
| **Verificabilidad** | ¿Se puede comprobar que el producto cumple? | EARS en lenguaje simple + criterios de aceptación | EARS (S22), Kiro (S31), ISO 29148 (S20) |
| **Carga cognitiva** | ¿Se puede capturar sin convertirlo en un formulario largo? | Divulgación progresiva; campos internos plegados | Böckeler (S25), `HALLAZGO-013`, `HALLAZGO-016` |
| **Trazabilidad** | ¿Conecta brief → roadmap → spec → historia → requisito → tarea? | Trazabilidad visible y ligera, no una matriz técnica completa | Spec Kit (S29, S30), OpenSpec (S33), BMAD (S37) |
| **Control de alcance** | ¿Evita que el MVP crezca sin decisión? | Roadmap y marca explícita de MVP; generación solo desde specs aprobadas | Spec Kit (S29), OpenSpec (S33), `HALLAZGO-011` |
| **Separación de niveles** | ¿Distingue negocio, producto, software y tarea? | Cuatro capas: brief, roadmap/spec, historia/EARS, tarea interna | Spec Kit (S29), Kiro (S31), `HALLAZGO-012` |
| **Revisión humana** | ¿Permite aprobar, corregir y volver atrás? | KOSMO propone; el usuario revisa y aprueba | Kiro (S31), Spec Kit (S30), Böckeler (S25) |
| **Adecuación al citizen developer** | ¿Usa lenguaje y estructura comprensibles? | Preguntas guía, ejemplos, resumen y campos plegables | `HALLAZGO-013`, `HALLAZGO-016`; inferencia KOSMO |

> La versión presentable al PO/profesor, con las matrices A/B/C, está en `docs/matriz-justificacion-flujo-sdd.md`.

---

## 6. Hallazgos documentales

> Estos hallazgos son **documentales**, no evidencia de usuario. No deben registrarse como `HALLAZGO` de una sesión ni usarse para afirmar que el citizen developer ya validó el flujo.

### HD-01 — La SDD empieza en la feature, no en el brief de negocio

Los frameworks revisados parten de una feature, un cambio o una historia; no incluyen un brief de negocio como artefacto propio. BMAD es la excepción parcial, con brief/PRD, pero no está diseñado para citizen developers.

**Implicación:** el brief de negocio de KOSMO es un aporte propio y necesita justificación específica, no solo la copia de un framework.

### HD-02 — El patrón común es spec → plan/diseño → tareas → implementación

Spec Kit, Kiro y OpenSpec comparten esa secuencia, con variantes de nombre y de compuertas. Esto respalda la separación de niveles del flujo del PO.

**Implicación:** el flujo de KOSMO no es arbitrario; su novedad está en añadir brief, roadmap y una interfaz guiada.

### HD-03 — EARS y los criterios de aceptación son el mecanismo más claro de verificabilidad

Kiro usa EARS de forma nativa; Spec Kit y OpenSpec usan escenarios y criterios de aceptación. Los tres obligan a explicitar condición y resultado.

**Implicación:** KOSMO debe conservar la estructura de condición, comportamiento y resultado, pero mostrarla en lenguaje simple.

### HD-04 — El roadmap de specs con dependencias no es un artefacto estándar

Los frameworks tienen dependencias de **tareas** o de **historias**, no un roadmap de **specs** que conecte el brief con la construcción. BMAD ordena epics e historias; Spec Kit y Kiro ordenan tareas.

**Implicación:** el roadmap propuesto por el PO es un aporte original. Debe diseñarse como paso propio y validarse con él, no presentarse como una práctica estándar.

### HD-05 — El overview por spec tampoco es estándar

Lo más cercano es la propuesta de OpenSpec, el resumen de la spec de Spec Kit o el contexto de diseño de Kiro. Ninguno ofrece una vista de "qué incluye y qué no" pensada para un usuario no técnico.

**Implicación:** el overview puede ser una vista derivada de la spec, no un documento adicional; su valor está en la claridad, no en la cantidad.

### HD-06 — Las compuertas de aprobación son comunes, pero de nivel herramienta

Spec Kit, Kiro y OpenSpec tienen revisión antes de implementar; BMAD tiene aprobación de plan y verificación. Quick Spec de Kiro muestra qué se pierde cuando se saltan las compuertas.

**Implicación:** el principio "KOSMO propone, el usuario aprueba" tiene respaldo; la compuerta debe ser visible y explicable, no un simple botón deshabilitado.

### HD-07 — La sobrecarga de artefactos y la fuga de detalle técnico son riesgos documentados

Böckeler advierte sobre la sobrecarga de revisión y la mezcla de lo funcional con lo técnico. Los frameworks generan varios documentos y campos que un developer puede manejar, pero un citizen developer no.

**Implicación:** divulgación progresiva, campos plegables, resumen y lenguaje del negocio son requisitos de diseño, no adornos.

### HD-08 — Spec-as-source es el nivel más ambicioso y el más riesgoso

Tessl llevó la idea al extremo y luego retiró la funcionalidad de Framework. Böckeler documenta el no determinismo y la dificultad de mantener la spec como fuente única.

**Implicación:** KOSMO debe ser **spec-anchored**: conservar la spec para evolucionar y mantener, pero no prometer que el código se regenera de forma determinista.

### HD-09 — La trazabilidad existe, pero a nivel de ingeniería

Spec Kit la verifica con análisis cruzado; OpenSpec la conserva con deltas y archivo; BMAD usa identificadores estables y memlog. Son mecanismos potentes, pero no están pensados para que un citizen developer los lea.

**Implicación:** KOSMO necesita una trazabilidad **ligera y visible**: origen, spec, MVP y estado, sin matrices completas.

### HD-10 — El campo cambia rápido y el diseño no debe atarse a una herramienta

Tessl cambió de dirección; Spec Kit y Kiro evolucionan sus comandos y artefactos. Una investigación fechada es más honesta que una conclusión permanente.

**Implicación:** el prototipo debe basarse en principios y en el flujo del PO, no en la sintaxis de una herramienta concreta.

---

## 7. Qué adopta, adapta y descarta KOSMO

| Framework / estándar | Adoptar | Adaptar | Descartar o no copiar |
|----------------------|---------|---------|-----------------------|
| **Spec Kit** | Separación spec / plan / tasks; compuertas; análisis de consistencia | El análisis como resumen legible; los tasks como vista interna | Plan técnico y CLI como experiencia de usuario |
| **Kiro** | EARS; revisión por fases; análisis de requisitos | EARS en lenguaje simple; diseño como detalle interno | Quick Spec sin compuertas; design.md expuesto |
| **OpenSpec** | Spec por capacidad; propuesta con por qué/qué; archivo e historial | El delta como cambio revisable; el archivo como historial visible | Vocabulario de repositorio y CLI |
| **BMAD** | Brief/PRD; identificadores estables; verificación | Memlog como historial simple; epics/stories como roadmap | Ceremonia, roles y agentes |
| **Tessl** | Spec versionada; verificación | Registro de contexto como idea de reutilización | Spec-as-source y generación determinista |
| **EARS** | Patrones de condición, evento y respuesta | Traducción a preguntas guía y ejemplos | Exigir sintaxis completa al citizen developer |
| **ISO 29148** | Criterios de calidad; BRS/StRS/SRS como referencia | Checklist de "listo para construir" | Set documental completo |
| **Böckeler** | Niveles spec-first / anchored / source; riesgos | Spec-anchored como decisión de KOSMO | Spec-as-source en la primera versión |

---

## 8. Principios de diseño para el prototipo low-fi

1. **Business-first:** el flujo empieza en el brief de negocio, no en una feature técnica.
2. **Una spec por capacidad:** la unidad de trabajo es una funcionalidad acotada, no una pantalla ni una tabla.
3. **Cuatro niveles separados:** brief, roadmap/spec, historia/EARS y tarea interna; no mezclarlos en la misma vista.
4. **Divulgación progresiva:** mostrar lo esencial y plegar el detalle técnico; el usuario decide cuándo profundizar.
5. **Revisión humana:** KOSMO propone, estructura y explica; el usuario aprueba o corrige.
6. **Trazabilidad visible:** origen, spec, MVP y estado; no una matriz de ingeniería completa.
7. **Roadmap como paso propio:** hacer visibles las specs y sus dependencias antes de generar requisitos.
8. **Spec-anchored:** conservar la spec para evolucionar; no prometer generación determinista.
9. **EARS en lenguaje simple:** condición, comportamiento y resultado, con ejemplos y sin jerga.
10. **Low-fi primero:** validar el flujo completo antes de detallar pantallas y estilos.

---

## 9. Implicaciones para los artefactos del repositorio

| Artefacto | Implicación | Acción propuesta |
|-----------|-------------|------------------|
| `INSIGHT-004` | La brecha no es solo de brief y requisito; también falta el roadmap entre ambos | Añadir la brecha del roadmap y citar `FUENTE-005` |
| `NECESIDAD-004` | El usuario necesita un roadmap con dependencias y una vista de overview | Añadir sub-necesidad y criterio de validación |
| `OPORTUNIDAD-002` | La solución S11 debe cubrir el roadmap de specs | Añadir S11 y su prioridad |
| `PLAN-INVESTIGACION-002` | La fase documental debe registrar `FUENTE-005` y las preguntas que abre | Actualizar fuentes y sección de investigación documental |
| `ITERACION-005` | La iteración debe reflejar la nueva fuente y la actividad completada | Actualizar plan de trabajo y trazabilidad |
| `CAMBIO-DISENO-004` | El cambio de diseño aún no está aprobado; el roadmap y el overview deben incorporarse como propuesta | Mantener en borrador; no enviar a Figma Make |
| `PANTALLAS-001` / `MAPA-NAVEGACION-001` | No se modifican hasta que el PO valide el flujo | Revisar después de la validación |
| `INSTRUCCION-PROTO-003` / `PROTOTIPO-002` | El prototipo low-fi es el siguiente entregable de diseño | Crear solo después de la aprobación del cambio |
| `PLAN-PRUEBA-002` | La evaluación debe medir comprensión del flujo, no solo usabilidad visual | Planificar después del prototipo low-fi |

---

## 10. Preguntas para el PO e hipótesis

### 10.1 Preguntas

- **Q-SDD-01:** ¿El roadmap debe ser una pantalla propia, una sección de P-03 o un paso del wizard?
- **Q-SDD-02:** ¿Qué dependencia debe verse: entre specs, entre historias o entre tareas?
- **Q-SDD-03:** ¿El overview es una vista del spec o un artefacto separado?
- **Q-SDD-04:** ¿Qué campos EARS debe ver el citizen developer y cuáles deben quedar internos?
- **Q-SDD-05:** ¿La spec se aprueba por funcionalidad o por historia?
- **Q-SDD-06:** ¿El despliegue entra en el MVP/iteración 3 o queda para después?
- **Q-SDD-07:** ¿Qué evidencia documental le resulta suficiente para aceptar el flujo?
- **Q-SDD-08:** ¿Prefiere una matriz única de justificación o una tabla por etapa?

> **Respuestas del PO (2026-11-05):** registradas en `FUENTE-006`. Q-SDD-01, 02, 03, 05, 06 y 07 quedan respondidas; Q-SDD-04 es ambigua (todos los campos EARS vs. patrones/estados); Q-SDD-08 sigue pendiente.

### 10.2 Hipótesis documentales

| ID | Hipótesis | Estado |
|----|-----------|--------|
| H13 | Un roadmap de specs con dependencias explícitas reduce la ambigüedad entre brief y requisitos. | Alineada con el PO; pendiente de validación con citizen developer |
| H14 | Un overview por spec, separado de la historia y del EARS, reduce la carga cognitiva. | Alineada con el PO; pendiente de validación con citizen developer |
| H15 | Mostrar solo los campos EARS esenciales y plegar los técnicos mejora la comprensión sin perder trazabilidad. | Parcial/contradicha: el PO pide ver todos los campos; falta aclarar el alcance de “campos EARS” |
| H16 | Un prototipo low-fi del flujo completo permite validar la secuencia antes de detallar pantallas. | No validada |
| H17 | Un roadmap en pantalla propia, con módulos y dependencias, mejora la trazabilidad del brief a las specs. | Alineada con el PO; pendiente de validación con citizen developer |
| H18 | Una vista previa de tareas de solo lectura evita que el citizen developer tenga que definir tareas técnicas. | Alineada con el PO; pendiente de validación con citizen developer |

> Las hipótesis no son hallazgos. Solo se validan con el PO y, cuando corresponda, con un citizen developer real.

---

## 11. Límites

- Es investigación secundaria; no es evidencia de usuario ni prueba de usabilidad.
- No se auditaron las herramientas ni se midió la calidad del software que generan.
- La documentación de los frameworks cambia; las conclusiones están fechadas al 2026-11-05.
- Tessl se incluye como caso límite, no como modelo vigente.
- BMAD es adyacente a SDD; se usa como referencia de brief y trazabilidad, no como framework principal.
- La matriz es una interpretación analítica; los valores "Sí / Parcial / No" no son certificaciones.
- No se accedió al texto completo de ISO 29148; se usó el resumen oficial y guías secundarias.
- No se afirma que el flujo de KOSMO sea único en cada elemento; su aporte es la combinación, el roadmap y la interfaz para citizen developers.
- No se afirma que la investigación documental cierre la iteración 2 ni sustituya la validación con el PO.

---

## 12. Fuentes consultadas

### 12.1 Fuentes nuevas

| ID | Fuente | Uso en este documento | URL |
|----|--------|----------------------|-----|
| S29 | GitHub — *Spec Kit* (README, 2026) | Flujo, artefactos y compuertas | https://github.com/github/spec-kit |
| S30 | GitHub — *Agentic SDD reference* | Detalle de comandos y análisis de consistencia | https://github.com/github/spec-kit/blob/main/docs/reference/agentic-sdd.md |
| S31 | Kiro — *Specs* | Estructura requirements/design/tasks y fases | https://kiro.dev/docs/specs/ |
| S32 | Kiro — *Requirements-First* | EARS, historias y criterios de aceptación | https://kiro.dev/docs/specs/feature-specs/requirements-first/ |
| S33 | OpenSpec — *spec-driven schema* | Propuesta, specs delta, diseño, tareas y archive | https://openspec.dev/docs/schemas/spec-driven |
| S34 | OpenSpec — *Documentation* | Estructura del proyecto y flujo de cambio | https://openspec.dev/docs/ |
| S35 | Tessl — *CLI Changelog* | Estado actual del producto y retiro del Framework | https://docs.tessl.io/changelog-cli |
| S36 | Spec-Driven landscape — *Tessl profile* (revisión 2026-08-07) | Lectura independiente del cambio de Tessl | https://specdriven.com/landscape/tessl |
| S37 | BMAD Method — *Define Requirements and a Specification* | Brief/PRD, requisitos y stories | https://docs.bmad-method.org/plan/define-requirements-and-a-specification/ |
| S38 | BMAD Method — *The Method* | Fases, spec de cinco campos, memlog y verificación | https://www.bmadcode.com/method |

### 12.2 Fuentes reutilizadas de `FUENTE-004`

| ID | Fuente | Uso en este documento | URL |
|----|--------|----------------------|-----|
| S16 | Roman Pichler — *The Product Vision Board* | Visión, público, necesidades y metas | https://www.romanpichler.com/tools/product-vision-board/ |
| S17 | Ash Maurya / Lean Stack — *Lean Canvas* | Problema, propuesta de valor y métricas | https://leanstack.com/lean-canvas |
| S19 | IIBA — *BABOK Guide* | Análisis de negocio, stakeholders y requisitos | https://www.iiba.org/career-resources/a-business-analysis-professionals-foundation-for-success/babok/ |
| S20 | ISO/IEC/IEEE 29148 — *Requirements engineering* | Procesos, ítems y calidad de requisitos | https://www.iso.org/standard/72089.html |
| S22 | Alistair Mavin — *EARS* | Patrones de requisitos | https://alistairmavin.com/ears/ |
| S23 | Agile Alliance — *Given-When-Then* | Criterios de aceptación | https://www.agilealliance.org/glossary/given-when-then/ |
| S25 | Birgitta Böckeler / Martin Fowler — *Understanding Spec-Driven Development* (2025) | Niveles y riesgos de SDD | https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html |

> Fecha de consulta de las fuentes: **2026-11-05**. Las URLs y el estado de los productos pueden cambiar.

---

## 13. Relaciones

- Antecedente documental: `FUENTE-004`
- Sesión que define el flujo: `ENTREVISTA-002`
- Análisis de la sesión: `ENTREVISTA-002-analisis`
- Hallazgos que respalda: `HALLAZGO-010`, `HALLAZGO-011`, `HALLAZGO-012`, `HALLAZGO-013`, `HALLAZGO-014`, `HALLAZGO-015`, `HALLAZGO-016`
- Insight: `INSIGHT-004`
- Necesidad: `NECESIDAD-004`
- Oportunidad: `OPORTUNIDAD-002`
- Plan: `PLAN-INVESTIGACION-002`
- Iteración: `ITERACION-005`
- Cambio de diseño: `CAMBIO-DISENO-004`
- Pantallas: `PANTALLAS-001`
- Alcance: `MVP`, `STORY-MAP-001`
- Respuestas del PO: `FUENTE-006`
- Cambio de diseño derivado: `CAMBIO-DISENO-005`
- Instrucción derivada: `INSTRUCCION-PROTO-003`
- No sustituye la validación con el PO ni la evidencia de citizen developers.
