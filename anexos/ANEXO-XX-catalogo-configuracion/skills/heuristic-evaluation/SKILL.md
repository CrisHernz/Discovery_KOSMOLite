---
name: heuristic-evaluation
metadata:
  framework_stage: evaluation
  human_centered_activity: evaluate_against_requirements
  method: heuristica
description: Evalúa pantallas o prototipos contra las heurísticas de Nielsen y WCAG 2.2 AA, con hallazgos trazables y severidad. ISO Fase 4. Úsalo cuando estén disponibles PANTALLAS y/o PROTOTIPO y se necesite una revisión experta previa o complementaria a las pruebas con usuarios.
---

# Heuristic Evaluation

Realiza una evaluación experta estructurada contra principios de usabilidad y accesibilidad, produciendo hallazgos con evidencia, severidad y recomendaciones.

## Propósito

Detectar problemas de usabilidad y accesibilidad de forma temprana y trazable, sin sustituir las pruebas con usuarios.

## Cuándo usar

- Después de tener pantallas aprobadas (`PANTALLAS-NNN`)
- Después de registrar un prototipo (`PROTOTIPO-NNN`)
- Antes o durante una prueba de usabilidad
- Cuando no sea viable una prueba con usuarios y se necesite una revisión experta

## Entradas obligatorias

- Pantallas aprobadas (`PANTALLAS-NNN`)
- Prototipo registrado (`PROTOTIPO-NNN`) si la evaluación es sobre el prototipo
- Contexto estructural (`ANALISIS-PROTO-NNN`) cuando exista
- Mapa navegacional (`MAPA-NAVEGACION-NNN`) cuando exista
- Plan de evaluación (`PLAN-PRUEBA-NNN`) o alcance explícito

## Precondiciones

1. `PANTALLAS-NNN` disponible y aprobado.
2. `evaluation_target` declarado (`screen_description`, `prototype` o `mixed`).
3. Alcance y estados a evaluar definidos.
4. Si se evalúa el prototipo, `ANALISIS-PROTO-NNN` y `MAPA-NAVEGACION-NNN` deben estar en estado `approved`.
5. Si falta una entrada: registrar la ausencia, mantener `draft` y no declarar cumplimiento.

## Fuentes permitidas

- Pantallas aprobadas (inferred)
- Prototipo registrado (inferred)
- Fundamentos visuales (inferred)
- Personas y Journey Maps (inferred)
- Heurísticas de Nielsen (documented)
- WCAG 2.2 (regulated)
- Sesiones y transcripciones existentes (documented)
- NO se permiten inferencias del modelo como fuente primaria

## Procedimiento paso a paso

### 1. Verificar entradas

- `PANTALLAS-NNN` aprobado
- `PROTOTIPO-NNN` si aplica
- `ANALISIS-PROTO-NNN` y `MAPA-NAVEGACION-NNN` si la evaluación es sobre el prototipo
- Definir alcance: pantallas, flujos y estados
- Declarar si la cobertura de rutas está verificada o limitada

### 2. Preparar la plantilla

Copiar `templates/project/05-evaluacion/heuristicas/evaluacion-heuristica.md` en `05-evaluacion/heuristicas/{EVAL-HEURISTICA-NNN}.md`.

### 3. Recorrer cada pantalla o flujo

Para cada pantalla:
- Revisar estados: default, loading, empty, error, success, disabled.
- Revisar jerarquía, navegación, formularios, feedback y microcopy.
- Probar teclado, foco y contraste cuando el prototipo esté disponible.

### 4. Evaluar contra las heurísticas

Aplicar las 10 heurísticas de Nielsen:
1. Visibilidad del estado del sistema
2. Correspondencia entre sistema y mundo real
3. Control y libertad del usuario
4. Consistencia y estándares
5. Prevención de errores
6. Reconocimiento antes que recuerdo
7. Flexibilidad y eficiencia de uso
8. Estética y diseño minimalista
9. Ayuda a reconocer, diagnosticar y recuperarse de errores
10. Ayuda y documentación

Aplicar además WCAG 2.2 AA:
- Contraste
- Foco visible
- Navegación por teclado
- Tamaño de objetivos
- Etiquetas y roles

### 5. Registrar cada hallazgo

Cada hallazgo debe incluir:
- Pantalla afectada
- Heurística o criterio
- Evidencia (cita, captura o descripción verificable)
- Descripción del problema
- Severidad (0-4)
- Recomendación
- Estado (`open`, `accepted`, `fixed`, `verified`, `not_applicable`)

### 6. Resumir

- Cantidad de hallazgos por severidad.
- Temas recurrentes.
- Limitaciones de la evaluación.

### 7. Generar recomendaciones

- Los hallazgos de severidad 3 y 4 deben convertirse en `RECOMENDACION-NNN`.
- Registrar prioridad y pantallas afectadas.
- Si implican cambio de diseño, enlazar con `CAMBIO-DISENO` e `ITERACION`.

### 8. Solicitar aprobación

- Evaluador/Investigador UX: valida evidencia, severidad y recomendaciones.

## Salidas

- Evaluación heurística en `05-evaluacion/heuristicas/{EVAL-HEURISTICA-NNN}.md`
- Recomendaciones en `05-evaluacion/recomendaciones/{RECOMENDACION-NNN}.md`
- Actualizar `_traceability/vinculos.json` y `matriz-trazabilidad.md`
- Si corresponde, registrar `ITERACION-NNN` en `06-iteracion/`

## Plantillas utilizadas

- `templates/project/05-evaluacion/heuristicas/evaluacion-heuristica.md`
- `templates/project/05-evaluacion/recomendaciones/recomendacion-ux.md`

## Escala de severidad

| Valor | Significado | Acción sugerida |
|-------|-------------|-----------------|
| 0 | No es un problema | Ninguna |
| 1 | Cosmético | Corregir si hay tiempo |
| 2 | Menor | Corregir en iteración |
| 3 | Mayor | Convertir en `RECOMENDACION` prioritaria |
| 4 | Catastrófico | Convertir en `RECOMENDACION` crítica y bloquear avance |

## Criterios de aceptación

1. El alcance y el `evaluation_target` están declarados.
2. Cada hallazgo incluye pantalla, heurística, evidencia y severidad.
3. Las severidades respetan la escala.
4. Los hallazgos 3-4 generan `RECOMENDACION`.
5. Las limitaciones están documentadas.
6. No se declara cumplimiento sin evidencia.
7. No se confunde evaluación experta con prueba con usuarios.
8. Si se evalúa el prototipo, `ANALISIS-PROTO` y `MAPA-NAVEGACION` están en estado `approved`; si no, la evaluación no se habilita.
9. No se afirma cobertura de rutas sin evidencia estructural.
10. La aprobación humana está registrada o pendiente.

## Trazabilidad

- **Origen:** Pantallas (`PANTALLAS-NNN`), Prototipo (`PROTOTIPO-NNN`), Contexto estructural (`ANALISIS-PROTO-NNN`), Mapa navegacional (`MAPA-NAVEGACION-NNN`), Fundamentos (`FUNDAMENTOS-NNN`)
- **Destino:** Recomendaciones (`RECOMENDACION-NNN`), Iteración (`ITERACION-NNN`), Cambios de diseño (`CAMBIO-DISENO-NNN`)

## Restricciones

1. NO sustituir pruebas con usuarios.
2. NO declarar cumplimiento sin evidencia.
3. NO inventar hallazgos ni severidades.
4. NO proponer componentes atómicos ni implementación.
5. NO usar IDs internos como evidencia sin cita o descripción.
6. NO sobrescribir evaluaciones aprobadas.
7. La accesibilidad prevalece sobre preferencias estéticas.
8. `ANALISIS-PROTO` describe estructura; no es evidencia de usabilidad.
9. NO afirmar cobertura de rutas sin `ANALISIS-PROTO`/`MAPA-NAVEGACION` en estado `approved`.
10. Requiere aprobación humana.

## Errores posibles

| Error | Causa | Solución |
|-------|-------|----------|
| Hallazgo sin evidencia | Se describió sin observar | Añadir cita o descripción verificable |
| Severidad inflada | Se exageró el impacto | Reevaluar con la escala |
| Accesibilidad omitida | No se revisó WCAG | Añadir criterios AA |
| Heurística ausente | No se aplicaron las 10 | Completar la lista |
| Cumplimiento declarado | Se afirmó sin prueba | Cambiar a `not_tested` |
