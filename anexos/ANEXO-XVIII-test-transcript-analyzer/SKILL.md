---
name: test-transcript-analyzer
metadata:
  framework_stage: evaluation
  human_centered_activity: evaluate_against_requirements
description: Procesa transcripciones de pruebas de usabilidad y emite hallazgos estructurados y recomendaciones UX trazables. ISO Fase 4. Úsalo cuando existan transcripciones de sesiones en 05-evaluacion/sesiones/ o 05-evaluacion/transcripciones/.
---

# Test Transcript Analyzer

Analiza transcripciones de pruebas de usabilidad y convierte lo observado en hallazgos, recomendaciones y decisiones trazables.

## Propósito

Extraer evidencia estructurada de las sesiones con usuarios y transformarla en recomendaciones UX con severidad y prioridad.

## Cuándo usar

- Existen transcripciones o registros de sesiones (`SESION-PRUEBA-NNN`)
- Se necesita analizar los resultados de una prueba de usabilidad
- Se necesitan recomendaciones con evidencia para iterar

## Entradas obligatorias

- Transcripción o registro de la sesión (`SESION-PRUEBA-NNN`)
- Pantallas evaluadas (`PANTALLAS-NNN`)
- Tareas ejecutadas (`TAREA-PRUEBA-NNN`)
- Plan de evaluación (`PLAN-PRUEBA-NNN`)

## Precondiciones

1. La sesión fue ejecutada por una persona; la IA no la simula.
2. La transcripción existe y está asociada a una sesión.
3. Las tareas y pantallas están identificadas.
4. Si falta una entrada: registrar la ausencia y no inventar datos.

## Fuentes permitidas

- Transcripción de sesión (documented)
- Registro de sesión (`SESION-PRUEBA-NNN`) (documented)
- Pantallas (`PANTALLAS-NNN`) (inferred)
- Tareas (`TAREA-PRUEBA-NNN`) (inferred)
- Plan de evaluación (`PLAN-PRUEBA-NNN`) (inferred)
- Heurísticas de Nielsen y WCAG 2.2 (documented, cuando aplique)
- NO se permiten inferencias del modelo como fuente primaria

## Procedimiento paso a paso

### 1. Verificar entradas

- Localizar la sesión (`SESION-PRUEBA-NNN`) y la transcripción en `05-evaluacion/sesiones/` o `05-evaluacion/transcripciones/`.
- Verificar que la sesión tenga datos reales: fecha, participante, moderador, consentimiento y resultados por tarea.
- Localizar `PANTALLAS-NNN`, `TAREA-PRUEBA-NNN`, `PLAN-PRUEBA-NNN`, `PROTOCOLO-NNN` y `EVAL-HEURISTICA-NNN` cuando exista.
- Si la transcripción no está asociada a una sesión completa, detenerse y registrar la limitación.

### 2. Recorrer la transcripción por tarea

Para cada tarea:
- Identificar inicio y fin.
- Extraer citas literales relevantes.
- Registrar observaciones (qué se vio).
- Separar la inferencia (qué podría significar).
- Registrar tiempo, errores y asistencia cuando existan.

### 3. Registrar hallazgos estructurados

Cada hallazgo debe incluir:

| Campo | Contenido |
|-------|-----------|
| Cita | Palabras textuales del participante |
| Observación | Qué ocurrió, sin interpretación |
| Inferencia | Interpretación experta |
| Pantalla | Pantalla de `PANTALLAS-NNN` |
| Tarea | `TAREA-PRUEBA-NNN` |
| Heurística | Nielsen o WCAG aplicable |
| Severidad | 0-4 |
| Recomendación | Acción propuesta |

Regla: no mezclar cita, observación e inferencia.

### 4. Clasificar y priorizar

- Severidad 4 (catastrófico) o 3 (mayor): convertir en `RECOMENDACION-NNN` crítica o alta.
- Severidad 2 (menor): `RECOMENDACION` media.
- Severidad 1 (cosmético): `RECOMENDACION` baja.
- Registrar la prioridad con justificación.

### 5. Generar recomendaciones

Usar `templates/project/05-evaluacion/recomendaciones/recomendacion-ux.md`:
- Vincular cada `RECOMENDACION` con la evidencia.
- Indicar pantallas afectadas y cambio propuesto.
- Definir criterio de verificación.
- Si se acepta, generar `CAMBIO-DISENO` o registrar en `ITERACION`.

### 6. Derivar requisitos para la siguiente iteración

- Si aparece una necesidad no documentada, proponer `NECESIDAD-NNN` con evidencia de la transcripción.
- Si el hallazgo cambia una interpretación existente, proponer `INSIGHT-NNN` con la evidencia que lo respalda.
- Si la recomendación implica alcance nuevo o modificado, proponer `HISTORIA-NNN` para el `STORY-MAP` y registrar el impacto en `MVP`.
- No crear requisitos automáticamente como aprobados; todos quedan en `draft` o `pending_approval`.
- Registrar la propuesta de `ITERACION-NNN` con `origin_stage: evaluation`, evidencia y artefactos afectados.

### 7. Actualizar trazabilidad

- Registrar vínculos `reports` entre `SESION-PRUEBA`/`EVAL-HEURISTICA` y `RECOMENDACION`.
- Registrar `evaluates` entre `PLAN-PRUEBA`/`EVAL-HEURISTICA` y `PROTOTIPO`/`PANTALLAS`.

### 8. Solicitar revisión

- Evaluador/Investigador UX: valida hallazgos y recomendaciones.
- Diseñador UX: valida viabilidad de los cambios propuestos.

## Salidas

- Análisis en `05-evaluacion/analisis/{nombre}-analisis.md`
- Recomendaciones en `05-evaluacion/recomendaciones/{RECOMENDACION-NNN}.md`
- Requisitos propuestos en `03-analisis/` (`NECESIDAD-NNN`, `INSIGHT-NNN` o `HISTORIA-NNN`) con evidencia
- Actualizar `_traceability/vinculos.json` y `matriz-trazabilidad.md`
- Registrar `ITERACION-NNN` con `origin_stage: evaluation` y los artefactos a reevaluar

## Plantillas utilizadas

- `templates/project/05-evaluacion/recomendaciones/recomendacion-ux.md`
- `templates/project/05-evaluacion/sesiones/sesion-prueba.md`

## Criterios de aceptación

1. Cada hallazgo separa cita, observación e inferencia.
2. Cada hallazgo identifica pantalla, tarea, heurística y severidad.
3. Cada severidad 3-4 genera una recomendación priorizada.
4. Las recomendaciones tienen evidencia y criterio de verificación.
5. No se declaran resultados globales sin base suficiente.
6. No se inventan valores, citas ni pantallas.
7. La aprobación humana está registrada o pendiente.

## Trazabilidad

- **Origen:** Sesiones (`SESION-PRUEBA-NNN`), Evaluación heurística (`EVAL-HEURISTICA-NNN`), Pantallas (`PANTALLAS-NNN`), Tareas (`TAREA-PRUEBA-NNN`)
- **Destino:** Recomendaciones (`RECOMENDACION-NNN`), Cambios de diseño (`CAMBIO-DISENO-NNN`), Iteración (`ITERACION-NNN`)

## Restricciones

1. NO simular participantes ni sesiones.
2. NO inventar citas, tiempos, errores o resultados.
3. NO mezclar cita, observación e inferencia.
4. NO calcular métricas globales con datos insuficientes.
5. NO proponer componentes atómicos ni implementación.
6. NO declarar verificación sin evidencia posterior.
7. NO sobrescribir sesiones o análisis aprobados.
8. Requiere aprobación humana.

## Errores posibles

| Error | Causa | Solución |
|-------|-------|----------|
| Cita inventada | No se encontró en la transcripción | Eliminar o marcar como `not_available` |
| Inferencia como hecho | Se presentó interpretación como dato | Separar en columna de inferencia |
| Pantalla genérica | No se vinculó a `PANTALLAS-NNN` | Identificar la pantalla real |
| Severidad sin criterio | Se asignó por intuición | Aplicar la escala y justificar |
| Recomendación sin evidencia | No se rastreó a la sesión | Vincular con cita u observación |
