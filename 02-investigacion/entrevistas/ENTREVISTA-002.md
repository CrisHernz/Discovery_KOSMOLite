---
artifact_id: "ENTREVISTA-002"
artifact_type: "interview"
title: "Sesión de contextualización y validación del flujo — Iteración 2 (brief, roadmap, specs y requisitos)"
version: "0.1.0"
status: draft
created_at: "2026-11-01T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-01T00:00:00Z"
evidence_origin: real
sources: ["ENTREVISTA-002-transcripcion"]
related_artifacts: ["PARTICIPANTE-001", "PLAN-INVESTIGACION-002", "GUIA-ENTREVISTA-002", "ITERACION-005", "ENTREVISTA-002-transcripcion", "ENTREVISTA-002-analisis", "EVIDENCIA-017", "EVIDENCIA-018", "EVIDENCIA-019", "EVIDENCIA-020", "EVIDENCIA-021", "EVIDENCIA-022", "EVIDENCIA-023", "EVIDENCIA-024", "EVIDENCIA-025", "EVIDENCIA-026", "EVIDENCIA-027", "EVIDENCIA-028", "EVIDENCIA-029", "HALLAZGO-010", "HALLAZGO-011", "HALLAZGO-012", "HALLAZGO-013", "HALLAZGO-014", "HALLAZGO-015", "HALLAZGO-016"]
tags: ["KOSMO", "iteracion-2", "validacion", "entrevista", "brief", "roadmap", "specs", "requisitos", "PO"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Sesión registrada a partir del VTT. No ejecutó GUIA-ENTREVISTA-002; fue una sesión de contextualización y validación de la propuesta con el PO. Requiere revisión humana antes de usarse como base aprobada."
  requested_changes: []

change_history: []

interview_type: "validation"
interview_guide_id: null
guide_used: false
guide_reference: "GUIA-ENTREVISTA-002 (pendiente de aprobación; no se usó en esta sesión)"
participant_id: "PARTICIPANTE-001"
date: "2026-11-01"
date_status: "inferred_from_file_metadata"
duration: "00:25:34"
location: "Remoto (Microsoft Teams)"
moderator: "Cristian Andrés Hernández Silva"
recording_consent: true
recording_reference: "02-investigacion/transcripciones/ENTREVISTA-002-transcripcion.vtt"
consent_reference: "PARTICIPANTE-001 — consent_status: consent_granted (2026-09-08); el consentimiento no se reitera en la grabación."
---

# Sesión de contextualización y validación — Iteración 2

> **Naturaleza de la sesión:** validación de la propuesta de flujo con el PO, no una prueba de usabilidad ni la ejecución de `GUIA-ENTREVISTA-002`. El PO revisa la presentación, corrige el alcance y recomienda cómo continuar. No se simulan tareas ni se evalúa desempeño.

## Metadata

| Campo | Valor |
|-------|-------|
| Tipo | Validación / contextualización de la propuesta |
| Participante | `PARTICIPANTE-001` (PO / docente investigador, usuario proxy) |
| Moderador | Cristian Andrés Hernández Silva |
| Fecha | 2026-11-01 (inferida del archivo; confirmar) |
| Duración | 00:25:34 |
| Modalidad | Remota, Microsoft Teams |
| Guía | `GUIA-ENTREVISTA-002` no ejecutada |
| Grabación | VTT automático; consentimiento previo en el registro del participante |
| Iteración | `ITERACION-005` — Iteración 2 (Requisitos) |

## 1. Contexto

La sesión se produce dentro de la iteración 2 (Requisitos), después de la observación del PO registrada en `FUENTE-003` y de la investigación documental `FUENTE-004`. El investigador presenta una propuesta de flujo que va de la comprensión del negocio al requisito de software, con:

- un brief ampliado (visión, problema, público, propuesta de valor, metas, reglas de negocio, alcance, restricciones, glosario);
- una jerarquía actor → funcionalidad → requisitos;
- un formato de requisito basado en historia de usuario, criterios de aceptación y campos estructurados de trazabilidad;
- una transición posterior hacia la generación y el despliegue.

El PO escucha la presentación y devuelve comentarios de alcance, justificación y organización del flujo.

## 2. Desarrollo

### 2.1 Presentación de la propuesta (00:00–03:44)

El investigador explica el paso de la comprensión del negocio al requisito de software antes de la construcción o el despliegue. Presenta los bloques del brief, la jerarquía de actores/funcionalidades/requisitos y la propuesta de formato de requisito con historia de usuario, criterios de aceptación y campos de trazabilidad (funcionalidad, actor, prioridad y estado). Menciona también la relación con el MVP.

### 2.2 Justificación y brief mínimo (03:44–08:54)

El PO considera la idea interesante y pide sustento: pregunta qué método, marco o buena práctica respalda los elementos del brief y si la propuesta nace de una intuición o de una investigación. El investigador responde que revisó marcos públicos como Vision Board e ISO/IEC/IEEE 29148 e ISO/IEC 25010.

El PO pide una tabla de criterios y fuentes para justificar cada bloque. Acepta visión, problema, público objetivo, propuesta de valor, reglas de negocio y alcance. No considera necesario, por ahora, incluir restricciones, glosario o el brief ampliado; basta explicar por qué se descartan. Sugiere ordenar la primera pantalla como visión → problema → público → alcance → propuesta de valor → reglas de negocio, sin dar mayor importancia al orden.

### 2.3 Paso faltante: roadmap y specs (09:05–15:36)

El PO advierte que, entre el brief y los requisitos/specs, posiblemente falta un **product roadmap o hoja de ruta**. En ese paso se puede reutilizar el alcance del brief y generar una tabla de dependencias. Después se generan los specs o módulos, y para cada spec un overview y las historias de usuario o requisitos funcionales.

El PO distingue la historia de usuario (nivel de usuario/dominio) del requisito funcional en formato EARS (nivel software). Señala que la generación es relativamente simple —“uno o dos clics”— y que el despliegue es una conexión a un servicio; el esfuerzo principal está en el refinamiento de la idea.

### 2.4 Niveles de abstracción y carga cognitiva (16:06–19:53)

El PO insiste en no confundir “cómo describo la interacción para que el usuario entienda” con “cómo describo el requisito para que la IA construya”. Una historia de usuario puede generar varias tareas; un spec o módulo puede contener varias historias.

Recomienda evaluar qué información merece mostrarse al citizen developer y cuándo vale la pena que la modifique. Campos como ID, actor, resultado, comportamiento, prioridad y estado pueden ser innecesarios en la interfaz. El prototipo debe ayudar a refinar la idea y no añadir carga cognitiva técnica.

### 2.5 Estrategia de prototipo y descubrimiento (20:14–24:44)

El PO propone un prototipo general de bajo nivel que muestre el flujo —brief, roadmap, specs— para conversar con el cliente y obtener retroalimentación antes de detallar cada iteración. Sin ese panorama general, el alcance no está claro y las iteraciones pueden multiplicarse (de cuatro a doce). Aclara que es una recomendación de organización, no una imposición del DCU.

### 2.6 Cierre (24:44–25:34)

El investigador agradece y confirma que la sesión cambia la organización de las interacciones: el refinamiento se concentra en la semana siguiente y la generación/despliegue queda para interacciones posteriores. El PO se ofrece a revisar avances.

## 3. Expectativas y correcciones registradas

> **No son requisitos aprobados.** Son declaraciones del PO que deben contrastarse y priorizarse antes de modificar el diseño o el prototipo.

| Tema | Declaración del PO | Estado |
|------|--------------------|--------|
| Justificación | La propuesta debe sustentarse con criterios y fuentes, no con intuición | Registrada |
| Brief mínimo | Visión, problema, público, propuesta de valor, reglas y alcance; restricciones/glosario no son necesarios por ahora | Registrada |
| Orden del brief | Visión → problema → público → alcance → propuesta → reglas; el orden no es crítico | Registrada |
| Roadmap | Falta un paso de roadmap con dependencias entre brief y specs | Registrada |
| Niveles | Historia de usuario ≠ requisito funcional EARS; un spec contiene varias historias | Registrada |
| Carga cognitiva | No mostrar todos los campos técnicos al citizen developer | Registrada |
| Foco | El refinamiento es el fuerte; generación y despliegue son secundarios en esfuerzo | Registrada |
| Prototipo | Prototipo general de bajo nivel para validar el flujo antes de detallar iteraciones | Registrada |

## 4. Qué no se ejecutó

- No se ejecutó `GUIA-ENTREVISTA-002` ni se usaron las tarjetas A/B/C de la preinvestigación comparativa.
- No se completaron los bloques A–E ni la matriz de decisiones de la guía.
- No se probaron tareas ni se evaluó el prototipo.
- No se validaron requisitos funcionales/no funcionales con un citizen developer real.
- No se registró un consentimiento verbal nuevo al inicio de la grabación; se usa el consentimiento previo de `PARTICIPANTE-001`.

## 5. Limitaciones

- Una sola sesión y un solo participante (PO con alto conocimiento técnico y rol dual PO/usuario proxy).
- La transcripción es automática y contiene errores de reconocimiento (“spec”/“speck”, “ears”/“earts”, “OpenCode”/“open coach”, entre otros). Las citas se conservan literales.
- La fecha se infiere del archivo y no está confirmada.
- La sesión es una validación de propuesta, no una entrevista de descubrimiento ni una prueba de usabilidad.
- Las recomendaciones del PO no equivalen a decisiones aprobadas ni a cambios de diseño aplicados.

## 6. Relaciones

- Participante: `PARTICIPANTE-001`
- Plan: `PLAN-INVESTIGACION-002`
- Guía no ejecutada: `GUIA-ENTREVISTA-002`
- Iteración: `ITERACION-005`
- Transcripción: `ENTREVISTA-002-transcripcion`
- Análisis: `ENTREVISTA-002-analisis`
- Evidencias: `EVIDENCIA-017`–`EVIDENCIA-029`
- Hallazgos: `HALLAZGO-010`–`HALLAZGO-016`
