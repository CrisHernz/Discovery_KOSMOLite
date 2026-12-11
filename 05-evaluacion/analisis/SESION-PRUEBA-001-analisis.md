---
artifact_id: "SESION-PRUEBA-001-analisis"
artifact_type: "usability_analysis"
title: "Análisis — SESION-PRUEBA-001"
version: "1.0.0"
status: draft
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
related_session: "SESION-PRUEBA-001"
related_plan: "PLAN-PRUEBA-001"
related_prototype: "PROTOTIPO-001"
related_structure: "ANALISIS-PROTO-001"
related_navigation: "MAPA-NAVEGACION-001"
related_transcript: "05-evaluacion/transcripciones/SESION-PRUEBA-001-transcripcion.vtt"
related_tasks: ["TAREA-PRUEBA-007", "TAREA-PRUEBA-008", "TAREA-PRUEBA-009", "TAREA-PRUEBA-010", "TAREA-PRUEBA-011", "TAREA-PRUEBA-012"]
related_findings: ["HALLAZGO-006", "HALLAZGO-007", "HALLAZGO-008", "HALLAZGO-009"]
related_evidence: ["EVIDENCIA-011", "EVIDENCIA-012", "EVIDENCIA-013", "EVIDENCIA-014", "EVIDENCIA-015", "EVIDENCIA-016"]
related_recommendations: ["RECOMENDACION-001", "RECOMENDACION-002", "RECOMENDACION-003", "RECOMENDACION-004"]
tags: ["evaluacion", "usabilidad", "analisis", "KOSMO", "formativa"]
---

# Análisis — SESION-PRUEBA-001

## 1. Resumen ejecutivo

La sesión formativa con `PARTICIPANTE-001` permite afirmar que el flujo de KOSMO Lite se comprende y se completa hasta la definición del alcance. Las seis tareas ejecutadas finalizaron con éxito, pero tres de ellas requirieron aclaración del moderador. Los problemas se concentran en la calidad del contexto capturado y en la claridad de las acciones de la interfaz, no en la comprensión global del producto.

Los hallazgos accionables son:

- `HALLAZGO-006`: el documento mezcla público, problema y reglas de negocio.
- `HALLAZGO-007`: las etiquetas e iconos de acción no comunican su función.
- `HALLAZGO-008`: el estado de aprobación no es evidente y guardar se confunde con aprobar.
- `HALLAZGO-009`: se puede confirmar funcionalidades antes de terminar los actores.

## 2. Alcance y método

| Campo | Valor |
|-------|-------|
| Tipo de evaluación | Formativa, moderada, pensamiento en voz alta |
| Modalidad | Remota por Microsoft Teams |
| Fecha | 2026-10-25 (inferida del archivo; confirmar) |
| Duración | 00:22:27 |
| Prototipo | `PROTOTIPO-001` — KOSMO Lite en Figma Make / navegador |
| Participante | `PARTICIPANTE-001` (PO, docente investigador, usuario proxy) |
| Moderador | Cristian Andrés Hernández Silva |
| Tareas ejecutadas | 6 |
| Tareas planificadas originalmente | 3 en `PLAN-PRUEBA-001` |
| Pantallas cubiertas | P-01, P-02, P-03 |
| Pantallas no cubiertas | P-04, P-05 |

### 2.1 Brecha de compuerta

La sesión se ejecutó antes de que `ANALISIS-PROTO-001` y `MAPA-NAVEGACION-001` estuvieran aprobados y reconciliados. `ANALISIS-PROTO-001` está completo pero pendiente de aprobación; `MAPA-NAVEGACION-001` sigue propuesto. Por tanto:

- No se afirma cobertura de rutas.
- Las rutas mencionadas en las tareas son candidatas estructurales, no verificadas.
- Los resultados son evidencia de usabilidad, no validación de la estructura del prototipo.

## 3. Participante y limitaciones

- **Rol dual:** Product Owner y usuario proxy. No es un citizen developer.
- **Nivel técnico:** alto; conoce el producto y el dominio.
- **Sesgo:** auto-revisión y familiaridad con el diseño.
- **Muestra:** 1 participante, no representativa.
- **Uso de resultados:** orientar la siguiente iteración, no generalizar.

## 4. Resultados por tarea

| Tarea | Pantalla | Tiempo | Resultado | Errores | Asistencia | Evidencia |
|-------|----------|--------|-----------|---------|------------|-----------|
| T1 `TAREA-PRUEBA-007` | P-01 | 00:01:08 | Éxito | 0 | Ninguna | `EVIDENCIA-016` |
| T2 `TAREA-PRUEBA-008` | P-01/P-02 | 00:02:48 | Éxito | 0 | Ninguna | `EVIDENCIA-016` |
| T3 `TAREA-PRUEBA-009` | P-02 | 00:02:24 | Éxito | 1 | Aclaración | `EVIDENCIA-011`, `EVIDENCIA-014` |
| T4 `TAREA-PRUEBA-010` | P-03 | 00:02:10 | Éxito | 1 | Aclaración | `EVIDENCIA-013`, `EVIDENCIA-015` |
| T5 `TAREA-PRUEBA-011` | P-03 | 00:01:56 | Éxito | 1 | Aclaración | `EVIDENCIA-013`, `EVIDENCIA-015` |
| T6 `TAREA-PRUEBA-012` | P-03 | 00:00:56 | Éxito | 0 | Ninguna | `EVIDENCIA-016` |

**Tasa de éxito:** 6/6 (100 %), con 3/6 tareas que requirieron aclaración.
**Tiempo total de tareas:** 00:11:22.
**Incidente técnico:** 00:04:31 (login, pantalla compartida y reapertura); no invalida las tareas.

## 5. Hallazgos

### 5.1 Contexto insuficiente y mezcla público/problema — `HALLAZGO-006`

**Qué se observó:** el documento generado agrupa idea, público y problema; no explicita reglas de negocio como cancelaciones. El participante lo detecta durante la tarea 3 y lo amplía en el post-test.

**Evidencia:** `EVIDENCIA-011`, `EVIDENCIA-012`.

> "Posiblemente lo que te falta es una visión de a dónde quieres llegar, separar el problema del público objetivo, posiblemente definir algunas reglas de negocio."

**Lectura:** la calidad de la entrada condiciona la calidad de los requisitos. No es un fallo de generación aislado; es un problema de captura y estructura del contexto.

### 5.2 Acciones poco explícitas — `HALLAZGO-007`

**Qué se observó:** el participante necesita explorar los controles para saber qué hacen. “Continuar” no describe la acción. La flecha del acordeón no anticipa “editar actor”. El propio participante propone “Editar actor”.

**Evidencia:** `EVIDENCIA-013`.

> "Pero en cambio esta flecha o este icono para abrir este como acordeón no me da, no me dice qué es lo que tengo que hacer."

**Lectura:** problema de *affordance* y etiquetado, concentrado en P-03.

### 5.3 Aprobación poco visible — `HALLAZGO-008`

**Qué se observó:** el participante guardó y dio la tarea por terminada; después tuvo que buscar la aprobación. En el post-test confirmó que tardó en encontrar el estado aprobado.

**Evidencia:** `EVIDENCIA-014`.

> "Ya, por ejemplo, aquí me tardé un poco en tratar de ver el aprobado, ¿no es cierto?"

**Lectura:** falta visibilidad del estado y separación entre “Guardar” y “Aprobar y continuar”.

### 5.4 Confirmación adelantada — `HALLAZGO-009`

**Qué se observó:** el participante confirmó funcionalidades antes de terminar los ajustes de actores. El moderador tuvo que indicarle que faltaba ajustar descripciones.

**Evidencia:** `EVIDENCIA-015`.

> "Bueno, ahí creo que ya me adelanté Cris."

**Lectura:** el flujo no marca con suficiente claridad el cierre de actores ni bloquea la confirmación con pasos pendientes.

## 6. Aspectos positivos

- El flujo se comprende y se completa sin abandono.
- El participante describe la experiencia como “buena”, “relativamente fácil” y con “potencial”.
- La propuesta de valor se entiende: convertir una idea de negocio en una aplicación funcional.
- Los problemas detectados son puntuales y accionables.

**Evidencia:** `EVIDENCIA-016`.

## 7. Recomendaciones

| ID | Recomendación | Prioridad | Pantalla |
|----|---------------|-----------|----------|
| `RECOMENDACION-001` | Guiar la captura de contexto y separar público, problema y reglas | Alta | P-02, P-03 |
| `RECOMENDACION-002` | Hacer explícitas las acciones con etiquetas e iconos | Media | P-03 |
| `RECOMENDACION-003` | Hacer visible el estado de aprobación y separar guardar de aprobar | Media | P-02 |
| `RECOMENDACION-004` | Separar el cierre de actores de la confirmación de funcionalidades | Media | P-03 |

## 8. Observaciones que no son de usabilidad

`01-planificacion/fuentes/FUENTE-001-feedback-profesor-2026-10-28.md` contiene retroalimentación del profesor sobre el alcance de KOSMO Lite y las tres iteraciones. **No es evidencia de esta sesión** y no se usa para afirmar resultados de usabilidad. Se vincula a `ITERACION-004` como insumo de alcance.

## 9. Limitaciones del análisis

- Una sola sesión y un solo participante.
- Participante PO con alto conocimiento técnico; no representa al citizen developer.
- Fecha inferida; confirmar con el equipo.
- Transcripción automática con errores; las citas se conservan literales.
- No se probaron P-04 ni P-05.
- No se ejecutaron las tareas 7 y 8 anunciadas por el moderador.
- `ANALISIS-PROTO-001` y `MAPA-NAVEGACION-001` no estaban aprobados; no se afirma cobertura de rutas.
- No hay evaluación heurística ni pruebas con usuarios finales.

## 10. Próximos pasos

1. Revisar y aprobar este análisis y las recomendaciones.
2. Decidir qué recomendaciones entran en `ITERACION-004`.
3. Actualizar `PLAN-PRUEBA-001` y `SESION-PRUEBA-001` con las tareas reales.
4. Completar la aprobación de `ANALISIS-PROTO-001` y reconciliar `MAPA-NAVEGACION-001`.
5. Planificar una segunda sesión con un citizen developer real y tareas para P-04/P-05.

## 11. Trazabilidad

- Sesión: `SESION-PRUEBA-001`
- Plan: `PLAN-PRUEBA-001`
- Prototipo: `PROTOTIPO-001`
- Estructura: `ANALISIS-PROTO-001`
- Navegación: `MAPA-NAVEGACION-001`
- Tareas: `TAREA-PRUEBA-007`–`TAREA-PRUEBA-012`
- Evidencias: `EVIDENCIA-011`–`EVIDENCIA-016`
- Hallazgos: `HALLAZGO-006`–`HALLAZGO-009`
- Recomendaciones: `RECOMENDACION-001`–`RECOMENDACION-004`
- Iteración: `ITERACION-004`
- Feedback de alcance: `FUENTE-001`
