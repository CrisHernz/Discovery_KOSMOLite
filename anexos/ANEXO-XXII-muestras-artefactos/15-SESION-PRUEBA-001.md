---
artifact_id: "SESION-PRUEBA-001"
artifact_type: "usability_session"
title: "Sesión de prueba — KOSMO Lite (formativa, 1 participante)"
version: "2.0.0"
status: documented
execution_status: completed
created_at: "2026-10-25T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
related_plan: "PLAN-PRUEBA-001"
related_protocol: "PROTOCOLO-001"
related_prototype: "PROTOTIPO-001"
related_participant: "PARTICIPANTE-001"
related_transcript: "05-evaluacion/transcripciones/SESION-PRUEBA-001-transcripcion.vtt"
related_analysis: "05-evaluacion/analisis/SESION-PRUEBA-001-analisis.md"
sources: ["SESION-PRUEBA-001-transcripcion"]
related_artifacts: ["PLAN-PRUEBA-001", "PROTOCOLO-001", "PROTOTIPO-001", "PARTICIPANTE-001", "SESION-PRUEBA-001-transcripcion", "SESION-PRUEBA-001-analisis", "TAREA-PRUEBA-007", "TAREA-PRUEBA-008", "TAREA-PRUEBA-009", "TAREA-PRUEBA-010", "TAREA-PRUEBA-011", "TAREA-PRUEBA-012", "EVIDENCIA-011", "EVIDENCIA-012", "EVIDENCIA-013", "EVIDENCIA-014", "EVIDENCIA-015", "EVIDENCIA-016"]
tags: ["evaluacion", "sesion", "usabilidad", "KOSMO", "formativa", "PO"]

approval:
  required: false
  status: not_required
  reviewed_by: null
  reviewed_at: null
  comments: "Sesión ejecutada; el registro queda pendiente de revisión humana."
  requested_changes: []

change_history:
  - version: "2.0.0"
    changed_at: "2026-10-28T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se reemplaza el placeholder por el registro real de la sesión a partir del VTT: 6 tareas, 1 participante, modalidad remota y resultados observados."
    previous_status: "draft"
---

# Sesión de prueba — SESION-PRUEBA-001

## 1. Identificación

- **ID:** `SESION-PRUEBA-001`
- **Fecha:** 2026-10-25 (inferida del timestamp del VTT; confirmar con el equipo)
- **Plan:** `PLAN-PRUEBA-001`
- **Protocolo:** `PROTOCOLO-001`
- **Prototipo:** `PROTOTIPO-001` v0.1.0
- **Transcripción:** `05-evaluacion/transcripciones/SESION-PRUEBA-001-transcripcion.vtt`
- **Análisis:** `05-evaluacion/analisis/SESION-PRUEBA-001-analisis.md`

## 2. Participantes

- **Participante:** `PARTICIPANTE-001` (PO / docente investigador, usuario proxy)
- **Moderador:** Cristian Andrés Hernández Silva
- **Observador:** no registrado

## 3. Configuración

- **Modalidad:** remota
- **Plataforma:** Microsoft Teams
- **Dispositivo:** desktop
- **Navegador/app:** KOSMO Lite en Figma Make, abierto en navegador; navegador exacto no registrado
- **Lugar:** sesión remota
- **Duración real:** 00:22:27

## 4. Consentimiento y grabación

- [x] Consentimiento verbal registrado al inicio de la sesión
- [ ] Formulario escrito de consentimiento: no registrado
- [x] Grabación de pantalla / transcripción: sí (VTT)
- [x] Grabación de audio: sí (VTT)
- [ ] Grabación de video: no registrada
- [x] Permiso para usar la grabación en el análisis: sí (según el registro de la sesión)

## 5. Cronología

| Hora | Evento |
|------|--------|
| 00:00:04 | Inicio de la grabación; ingreso y saludo |
| 00:00:55 | Intento de compartir pantalla; problemas de configuración |
| 00:02:58 | Reapertura de la aplicación |
| 00:03:54 | Consentimiento y encuadre de la sesión |
| 00:04:35 | Pantalla compartida; instrucciones |
| 00:04:47 | Inicio de la tarea 1 |
| 00:05:56 | Inicio de la tarea 2 |
| 00:08:44 | Inicio de la tarea 3 |
| 00:11:10 | Inicio de la tarea 4 |
| 00:13:20 | Inicio de la tarea 5 |
| 00:15:16 | Inicio de la tarea 6 |
| 00:16:15 | Fin de tareas; inicio de entrevista post-test |
| 00:22:27 | Fin de la sesión |

## 6. Incidentes

| Hora | Incidente | Impacto en tareas |
|------|-----------|-------------------|
| 00:00:04–00:04:35 | Problemas de login, pantalla compartida y reapertura de la app | Ninguno; las tareas iniciaron después de resolverlo |
| 00:04:35 | El moderador anuncia 8 tareas; se ejecutan 6 | Cobertura incompleta; no se inventan las tareas 7 y 8 |

## 7. Resultados por tarea

### Tarea 1: `TAREA-PRUEBA-007` — Explorar la pantalla principal

| Campo | Valor |
|-------|-------|
| **Resultado** | `success` |
| **Tiempo observado** | 00:01:08 |
| **Errores** | 0 |
| **Nivel de asistencia** | `none` |
| **Ayuda proporcionada** | Ninguna |
| **Comentarios del participante** | Reconoce la pantalla principal y las opciones de creación/estado |
| **Observaciones del moderador** | Exploración fluida; no requiere aclaración |
| **Marcas de tiempo** | 00:04:47–00:05:55 |
| **Evidencia** | `EVIDENCIA-016` |

### Tarea 2: `TAREA-PRUEBA-008` — Crear un proyecto nuevo

| Campo | Valor |
|-------|-------|
| **Resultado** | `success` |
| **Tiempo observado** | 00:02:48 |
| **Errores** | 0 |
| **Nivel de asistencia** | `none` |
| **Ayuda proporcionada** | Ninguna |
| **Comentarios del participante** | Crea “Barbería”, describe la idea y responde la aclaración de KOSMO |
| **Observaciones del moderador** | Completa el flujo de creación y llega a la Etapa 1 |
| **Marcas de tiempo** | 00:05:56–00:08:44 |
| **Evidencia** | `EVIDENCIA-016` |

### Tarea 3: `TAREA-PRUEBA-009` — Revisar, corregir y aprobar el documento

| Campo | Valor |
|-------|-------|
| **Resultado** | `success` |
| **Tiempo observado** | 00:02:24 |
| **Errores** | 1 — guarda los cambios y no encuentra de inmediato la aprobación |
| **Nivel de asistencia** | `clarification` |
| **Ayuda proporcionada** | El moderador recuerda que la tarea incluye aprobar para continuar |
| **Comentarios del participante** | “Entonces mando a guardar los cambios y con eso sería la tarea”; “vamos a buscar la aprobación” |
| **Observaciones del moderador** | Detecta mezcla de público/problema y falta de reglas de negocio; edita el documento |
| **Marcas de tiempo** | 00:08:44–00:11:08 |
| **Evidencias** | `EVIDENCIA-011`, `EVIDENCIA-014` |

### Tarea 4: `TAREA-PRUEBA-010` — Revisar y ajustar actores

| Campo | Valor |
|-------|-------|
| **Resultado** | `success` |
| **Tiempo observado** | 00:02:10 |
| **Errores** | 1 — confirma funcionalidades antes de terminar los actores |
| **Nivel de asistencia** | `clarification` |
| **Ayuda proporcionada** | El moderador indica que faltaba ajustar las descripciones de los actores |
| **Comentarios del participante** | “Bueno, ahí creo que ya me adelanté Cris” |
| **Observaciones del moderador** | Revisa actores, edita descripciones y se autocorrige |
| **Marcas de tiempo** | 00:11:10–00:13:20 |
| **Evidencias** | `EVIDENCIA-013`, `EVIDENCIA-015` |

### Tarea 5: `TAREA-PRUEBA-011` — Revisar y confirmar funcionalidades

| Campo | Valor |
|-------|-------|
| **Resultado** | `success` |
| **Tiempo observado** | 00:01:56 |
| **Errores** | 1 — necesita varios intentos y una aclaración para editar una funcionalidad |
| **Nivel de asistencia** | `clarification` |
| **Ayuda proporcionada** | Aclaración sobre el control de edición |
| **Comentarios del participante** | “¿Puedo guardar los cambios?”; “¿Cómo se llama esto y dice para aprobar?” |
| **Observaciones del moderador** | Revisa funcionalidades y confirma; los iconos no son autoexplicativos |
| **Marcas de tiempo** | 00:13:20–00:15:16 |
| **Evidencias** | `EVIDENCIA-013`, `EVIDENCIA-015` |

### Tarea 6: `TAREA-PRUEBA-012` — Revisar requisitos y confirmar alcance

| Campo | Valor |
|-------|-------|
| **Resultado** | `success` |
| **Tiempo observado** | 00:00:56 |
| **Errores** | 0 |
| **Nivel de asistencia** | `none` |
| **Ayuda proporcionada** | Ninguna |
| **Comentarios del participante** | Revisa requisitos y confirma el alcance |
| **Observaciones del moderador** | La tarea cierra sin bloqueos; no se prueba P-04 ni P-05 |
| **Marcas de tiempo** | 00:15:16–00:16:12 |
| **Evidencia** | `EVIDENCIA-016` |

## 8. Resumen de la sesión

| Tarea | Resultado | Tiempo | Errores | Asistencia |
|-------|-----------|--------|---------|------------|
| `TAREA-PRUEBA-007` | `success` | 00:01:08 | 0 | `none` |
| `TAREA-PRUEBA-008` | `success` | 00:02:48 | 0 | `none` |
| `TAREA-PRUEBA-009` | `success` | 00:02:24 | 1 | `clarification` |
| `TAREA-PRUEBA-010` | `success` | 00:02:10 | 1 | `clarification` |
| `TAREA-PRUEBA-011` | `success` | 00:01:56 | 1 | `clarification` |
| `TAREA-PRUEBA-012` | `success` | 00:00:56 | 0 | `none` |

- **Tasa de éxito:** 6/6 (100 %).
- **Tareas con aclaración:** 3/6.
- **Tiempo total de tareas:** 00:11:22.
- **Pantallas cubiertas:** P-01, P-02, P-03.
- **Pantallas no cubiertas:** P-04, P-05.

## 9. Comentarios textuales

### Sobre la experiencia general

- “La experiencia es buena. El producto tiene potencial, hay que afinar algunas interacciones, pero deja una buena sensación.”
- “A ver, no fue, no fue difícil, fue relativamente fácil, pero hay ciertas interacciones que no son tan intuitivas.”
- “Tiene bastante potencial.”

### Sobre tareas específicas

- “Bueno, aquí lo pondría así yo, pero sí sería bueno separar entre el público y el problema.”
- “Falta confirmar cómo se gestionan las cancelaciones.”
- “Bueno, ahí creo que ya me adelanté Cris.”
- “Ya, por ejemplo, aquí me tardé un poco en tratar de ver el aprobado, ¿no es cierto?”

### Sobre el diseño

- “Ahora, cuando yo digo continuar en el siguiente paso, no es muy intuitivo hacer esto.”
- “Pero en cambio esta flecha o este icono para abrir este como acordeón no me da, no me dice qué es lo que tengo que hacer.”
- “Pero podría poner editar actor y eso ya me da una idea.”

## 10. Observaciones del moderador

### Comportamiento observado

- El participante explora la interfaz antes de actuar y verbaliza sus expectativas.
- Revisa y edita el documento generado; se autocorrige cuando se adelanta.
- Usa el pensamiento en voz alta de forma constante.

### Dificultades no verbalizadas

- Pausa y exploración visual antes de encontrar la aprobación.
- Varios intentos para editar una funcionalidad.
- Confusión sobre el límite entre actores y funcionalidades.

### Momentos destacados

- Detecta la mezcla de público/problema y la ausencia de reglas de negocio.
- Propone etiquetas más explícitas (“Editar actor”).
- Valora positivamente el flujo y el potencial del producto.

## 11. Emoción

### Emoción declarada por el participante

- “La experiencia es buena”; “deja una buena sensación”; “tiene bastante potencial”.

### Comportamiento emocional observado

- Tono tranquilo y colaborativo; pausas de reflexión; autocorrección con humor (“ya me adelanté”).

### Inferencia del investigador

- Confianza en la propuesta de valor, con cautela ante la calidad del contexto y la claridad de las interacciones.

**Nota:** la inferencia se basa en el comportamiento y las declaraciones; no sustituye la evidencia literal.

## 12. Respuestas posteriores (preguntas post-tarea)

### Post-tarea

- **¿Qué esperaba encontrar?** Un flujo guiado para convertir la idea en una aplicación; lo encontró, con fricciones puntuales.
- **¿Fue fácil?** “Relativamente fácil”; las interacciones no siempre son intuitivas.

## 13. Preguntas posteriores a la sesión (entrevista post-test)

| Pregunta | Respuesta del participante | Cita literal | Observación del moderador | Inferencia del investigador | Tarea relacionada |
|----------|---------------------------|--------------|--------------------------|----------------------------|-------------------|
| ¿Cómo describiría su experiencia? | Positiva, con potencial y aspectos por afinar | “La experiencia es buena. El producto tiene potencial...” | Valora el flujo y señala interacciones por mejorar | La propuesta de valor se entiende | — |
| ¿Qué tan fácil fue completar las tareas? | Relativamente fácil | “A ver, no fue, no fue difícil, fue relativamente fácil, pero hay ciertas interacciones que no son tan intuitivas.” | Reconoce fricciones puntuales | La dificultad es de interacción, no de comprensión global | — |
| ¿Dónde no supo cómo continuar? | En la aprobación y en los controles de edición | “Ya, por ejemplo, aquí me tardé un poco en tratar de ver el aprobado, ¿no es cierto?” | Identifica P-02 y P-03 | Falta visibilidad de estado y affordance | T3–T5 |
| ¿Qué mejoraría? | Separar público/problema, reglas de negocio y etiquetas | “Separar el problema del público objetivo...” | Coincide con los hallazgos | La calidad del contexto es prioritaria | T3–T6 |
| ¿Qué tan útil sería KOSMO? | Alto potencial | “Tiene bastante potencial” | Advierte sobre contexto insuficiente | Valoración positiva condicionada | — |

## 14. Decisiones del PO

No se registraron decisiones formales del PO durante esta sesión. Las siguientes filas quedan como `not_recorded` para no inventar acuerdos:

| ID | Tema | Decisión del PO | Motivo | Estado |
|----|------|-----------------|--------|--------|
| DEC-001 | Aprobación del alcance MVP | No registrada | La sesión evaluó el flujo, no aprobó el MVP | `not_recorded` |
| DEC-002 | Validación de dirección visual | No registrada | Fuera del alcance de la sesión | `not_recorded` |
| DEC-003 | Autorización para pruebas con usuarios | No registrada | La sesión ya estaba autorizada | `not_recorded` |
| DEC-004 | Prioridades para el siguiente Sprint | No registrada | Se difiere a `ITERACION-004` | `not_recorded` |
| DEC-005 | Aprobación de criterios de aceptación | No registrada | No se discutieron criterios formales | `not_recorded` |

## 15. Limitaciones de la sesión

- **1 participante:** no hay representatividad estadística.
- **PO, no citizen developer:** nivel técnico alto y conocimiento previo del producto.
- **Sesgo de auto-revisión:** el PO valida su propio diseño.
- **Duración real:** 22:27, no los 30 minutos planificados.
- **Cobertura incompleta:** solo P-01, P-02 y P-03; no P-04 ni P-05.
- **Tareas 7 y 8:** anunciadas por el moderador, no ejecutadas ni documentadas.
- **Compuerta:** `ANALISIS-PROTO-001` y `MAPA-NAVEGACION-001` no estaban aprobados; no se afirma cobertura de rutas.
- **Transcripción automática:** contiene errores; las citas se conservan literales.
- **Fecha:** inferida del archivo; confirmar.

## 16. Estado de revisión

- [x] Datos verificados contra el VTT
- [x] Citas verificadas contra el VTT
- [x] Tiempos verificados contra el VTT
- [x] Incidentes documentados
- [ ] Decisiones del PO documentadas (no hubo decisiones formales)
- [ ] Revisado por: [Nombre o rol]

## Resultados permitidos

| Resultado | Descripción |
|-----------|-------------|
| `success` | El participante completó la tarea sin asistencia |
| `partial_success` | El participante completó la tarea con asistencia menor |
| `failure` | El participante no completó la tarea |
| `not_attempted` | La tarea no fue intentada |
| `abandoned` | El participante abandonó la tarea |
| `invalidated` | La tarea fue invalidada por incidente técnico |

## Niveles de asistencia

| Nivel | Descripción |
|-------|-------------|
| `none` | Sin asistencia |
| `clarification` | Aclaración de instrucción |
| `general_hint` | Pista general |
| `specific_hint` | Pista específica |
| `direct_instruction` | Instrucción directa |
| `moderator_completion` | Finalización por moderador |

## Reglas

1. Separar cita, observación e inferencia.
2. No convertir una observación aislada en patrón.
3. No calcular resultados globales dentro de una sesión.
4. Registrar tiempo solo cuando se mida.
5. `not_measured` es válido.
6. No inventar valores faltantes.
7. Incidente técnico puede invalidar una tarea sin convertirla en fallo de usabilidad.
8. Reutilizar `EVIDENCIA-NNN` para evidencias derivadas posteriormente de la sesión.
9. Las respuestas posteriores a la sesión no se convierten automáticamente en hallazgos.
10. La entrevista post-test es distinta de la prueba de usabilidad y de la entrevista generativa de descubrimiento.

## Relaciones

- Plan: `PLAN-PRUEBA-001`
- Protocolo: `PROTOCOLO-001`
- Prototipo: `PROTOTIPO-001`
- Participante: `PARTICIPANTE-001`
- Tareas: `TAREA-PRUEBA-007`, `TAREA-PRUEBA-008`, `TAREA-PRUEBA-009`, `TAREA-PRUEBA-010`, `TAREA-PRUEBA-011`, `TAREA-PRUEBA-012`
- Evidencias derivadas: `EVIDENCIA-011`, `EVIDENCIA-012`, `EVIDENCIA-013`, `EVIDENCIA-014`, `EVIDENCIA-015`, `EVIDENCIA-016`
- Hallazgos: `HALLAZGO-006`, `HALLAZGO-007`, `HALLAZGO-008`, `HALLAZGO-009`
- Recomendaciones: `RECOMENDACION-001`, `RECOMENDACION-002`, `RECOMENDACION-003`, `RECOMENDACION-004`
- Análisis: `05-evaluacion/analisis/SESION-PRUEBA-001-analisis.md`
