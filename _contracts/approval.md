---
title: Flujo de aprobación humana
version: "0.2.0"
created_at: ""
created_by: ""
---

# Flujo de aprobación humana

## Principio

La IA genera borradores; la humana aprueba. Ningún artefacto queda aprobado sin revisión humana explícita.

## Flujo general

```text
1. IA genera borrador → estado: draft
2. Revisión humana → estado: pending_approval
3. Revisor decide:
   a. Aprueba → estado: approved (requiere reviewed_by y reviewed_at)
   b. Rechaza → estado: rejected (requiere comments)
   c. Solicita cambios → estado: review_required
4. Artefacto aprobado habilita formalmente el siguiente paso
```

## Política de revisores por categoría

### Registros de investigación

| Artefacto | Revisor | Criterio |
|-----------|---------|----------|
| Participante | Investigador | Anonimización, consentimiento |
| Fuente | Investigador | Procedencia, completitud |
| Entrevista | Investigador | Calidad, cobertura del guion |
| Guía de entrevista | Investigador + Profesional UX | Calidad, cobertura de vacíos, aprobación del instrumento |
| Transcripción | Investigador | Precisión, marcas de tiempo |

Comportamiento:
- Requieren verificación de integridad y procedencia.
- No necesitan aprobación del PO.
- Pueden utilizar `approval.required: false` si la política documenta quién verifica el registro.

### Entrevista

| Artefacto | Revisor | Criterio |
|-----------|---------|----------|
| Entrevista | Investigador | Calidad, cobertura del guion |
| Guía de entrevista | Profesional UX + Investigador | Calidad, cobertura de vacíos, instrumento aprobado |
| Transcripción | Investigador | Precisión, marcas de tiempo |

Comportamiento:
- Requieren verificación de integridad y procedencia.
- No necesitan aprobación del PO.
- Pueden utilizar `approval.required: false` si la política documenta quién verifica el registro.
- La aprobación de la guía no significa que la entrevista ya fue realizada.
- La aprobación de una entrevista no significa que sus hallazgos sean automáticamente válidos.

### Resultados de investigación y análisis

| Artefacto | Revisor | Criterio |
|-----------|---------|----------|
| Evidencia | Investigador | Tipo, procedencia, contexto |
| Hallazgo | Investigador | Evidencias que lo respaldan |
| Insight | Investigador | Interpretación, confianza |
| Necesidad | Investigador | Formulación, importancia |
| Persona | Investigador | Representatividad, coherencia |
| Journey Map | Investigador | Experiencia, coherencia con persona |
| Oportunidad | Investigador | Separación problema/solución |

Comportamiento:
- El investigador valida evidencia e interpretación.
- El PO puede participar en revisión de interpretación o alcance, pero no es obligatorio para verificar evidencias.
- Se recomienda `approval.required: true` para insights, personas y journey maps.

### Definición del producto

| Artefacto | Revisor | Criterio |
|-----------|---------|----------|
| Story Map | Investigador + PO | Coherencia, línea de corte MVP |
| MVP/Release | Investigador + PO | Trazabilidad, priorización, alcance |

Comportamiento:
- **Investigador**: valida origen y trazabilidad completa.
- **PO**: valida prioridad y alcance.
- Requiere aprobación conjunta.

### Elementos internos del Story Map

| Artefacto | Revisor | Criterio |
|-----------|---------|----------|
| Actividad | Hereda del Story Map | — |
| Paso | Hereda del Story Map | — |
| Card | Hereda del Story Map | — |

Comportamiento:
- No necesitan aprobación independiente.
- Heredan la aprobación y versión del Story Map que los contiene.

## Tabla resumen de aprobación

| Artefacto | `approval.required` | Revisor principal | Revisor secundario |
|-----------|---------------------|-------------------|--------------------|
| Participante | false | Investigador | — |
| Fuente | false | Investigador | — |
| Guía de entrevista | true | Profesional UX | Investigador |
| Entrevista | true | Investigador | — |
| Transcripción | true | Investigador | — |
| Evidencia | false | Investigador | — |
| Hallazgo | false | Investigador | — |
| Insight | true | Investigador | PO (opcional) |
| Necesidad | false | Investigador | PO (opcional) |
| Persona | true | Investigador | PO |
| Journey Map | true | Investigador | PO |
| Oportunidad | false | Investigador | — |
| Story Map | true | Investigador | PO |
| Actividad | hereda | hereda | hereda |
| Paso | hereda | hereda | hereda |
| Card | hereda | hereda | hereda |
| MVP/Release | true | Investigador | PO |

### Diseño visual

| Artefacto | Revisor principal | Revisor secundario | `approval.required` |
|-----------|-------------------|--------------------|---------------------|
| Dirección visual | Diseñador/Investigador UX | PO | true |
| Moodboard | Diseñador UX | Investigador + PO | true |
| Fundamentos visuales (`FUNDAMENTOS`) | Diseñador UX | Investigador + PO (solo si hay marca) + revisión técnica | true |
| Descripción de pantallas (`PANTALLAS`) | Diseñador/Investigador UX | PO + Investigador | true |
| Mapa navegacional (`MAPA-NAVEGACION`) | Diseñador/Investigador UX | Evaluador/Investigador UX + PO (si cambia alcance) | true |
| Recorrido y dictado del diseño (`DICTADO-DISENO`) | Diseñador/Investigador UX | Evaluador/Investigador UX | true |
| Contexto estructural del prototipo (`ANALISIS-PROTO`, legado Figma Make) | Diseñador/Investigador UX | Evaluador/Investigador UX | true |
| Decisión de diseño | Hereda del artefacto padre | hereda | false |
| Prompt maestro (`INSTRUCCION-PROTO`) | Diseñador/Investigador UX | PO (solo si cambia alcance) | true |
| Cambio de diseño | Según impacto | Ver `approval.md` | true |

Comportamiento:
- **Diseñador UX:** responsable principal de elaboración.
- **Investigador UX:** valida coherencia con contexto del usuario.
- **PO:** participa solamente cuando existan restricciones de marca.
- **Equipo técnico:** revisión de viabilidad cuando corresponda.
- **Una ausencia de PO o equipo técnico no debe completarse con nombres inventados.** Registra la revisión como pendiente o no aplicable.
- **Las decisiones de accesibilidad prevalecen sobre preferencias puramente estéticas.**

### Recorrido del diseño y navegación

| Artefacto | Revisor principal | Revisor secundario | Criterio |
|-----------|-------------------|--------------------|----------|
| Recorrido y dictado (`DICTADO-DISENO`) | Diseñador/Investigador UX | Evaluador/Investigador UX | Fidelidad al diseño de Figma Design, pantallas, rutas, estados, diferencias y escenarios de prueba |
| Contexto estructural (`ANALISIS-PROTO`, legado Figma Make) | Diseñador/Investigador UX | Evaluador/Investigador UX | Fidelidad estructural, snapshot, JSON válido, reconciliación |
| Mapa navegacional (`MAPA-NAVEGACION`) | Diseñador/Investigador UX | Evaluador/Investigador UX + PO (si cambia alcance) | Rutas, transiciones, cobertura, distinción confirmado/inferido |

Comportamiento:
- `DICTADO-DISENO` describe el diseño **realizado** en Figma Design; no evalúa usabilidad.
- `ANALISIS-PROTO` describe la estructura de un export de Figma Make; es legado/opcional.
- `MAPA-NAVEGACION` propuesto se aprueba antes del prompt maestro; `MAPA-NAVEGACION` verificado se aprueba después de `DICTADO-DISENO` (flujo vigente) o de `ANALISIS-PROTO` (legado).
- Un `DICTADO-DISENO`, `ANALISIS-PROTO` o `MAPA-NAVEGACION` aprobado no se sobrescribe; se crea una nueva versión.
- Si `DICTADO-DISENO` revela diferencias con `MAPA-NAVEGACION`/`PANTALLAS`, se registra la decisión antes de actualizar.
- La evaluación no debe iniciar sin `DICTADO-DISENO` y `MAPA-NAVEGACION` en estado `approved` en el flujo vigente; en el flujo legado, sin `ANALISIS-PROTO` y `MAPA-NAVEGACION`.

### Prompt maestro de diseño (INSTRUCCION-PROTO)

| Artefacto | Revisor principal | Revisor secundario | Criterio |
|-----------|-------------------|--------------------|----------|
| Prompt maestro create | Diseñador/Investigador UX | PO (solo si cambia alcance) | Autocontención, exactitud, valores aprobados, distinción entre idea y diseño |
| Prompt maestro update | Diseñador/Investigador UX | PO (solo si cambia alcance) | Autocontención, preservación de no afectados |
| Cambio de diseño | Según impacto | Ver abajo | Origen, evidencia, justificación |

**Reglas para el flujo vigente (Figma Design) y el flujo legado (Figma Make/Magic Patterns):**
- `create` no requiere `CAMBIO-DISENO`; los fundamentos aprobados y las pantallas aprobadas son suficientes.
- `update` requiere `CAMBIO-DISENO` aprobado.
- El prompt maestro es una idea o brief de diseño; no es el diseño final ni una previsualización generada.
- El diseño se realiza en Figma Design por una persona; el prompt maestro no sustituye ese trabajo.
- Cada instrucción es inmutable una vez aprobada.
- La instrucción debe ser autocontenida; no existe contexto maestro separado.
- El bloque copiable va antes de la marca “NO COPIAR”; no debe incluir IDs internos.
- No se marcan envíos como realizados sin confirmación.
- La integración con Figma Design es manual: una persona diseña y luego realiza el recorrido/dictado.
- En el flujo legado, una persona copia el prompt en Figma Make/Magic Patterns y exporta el prototipo.
- No se puede confirmar que la herramienta aplicó cambios sin evidencia.
- `applied` no equivale a `verified`.

**Aprobadores para cambio de diseño según impacto:**

| Artefacto afectado | Revisor requerido |
|-------------------|-------------------|
| Persona (`PERSONA-NNN`) | Investigador |
| Journey Map (`JOURNEY-NNN`) | Investigador |
| MVP (`MVP`) | Investigador + PO |
| Dirección visual (`DIRECCION-VISUAL-NNN`) | Diseñador UX |
| Moodboard (`MOODBOARD-NNN`) | Diseñador UX |
| Fundamentos visuales (`FUNDAMENTOS-NNN`) | Diseñador UX + revisión técnica |
| Descripción de pantallas (`PANTALLAS-NNN`) | Diseñador UX + Investigador |
| Mapa navegacional (`MAPA-NAVEGACION-NNN`) | Diseñador UX + Evaluador/Investigador UX |
| Recorrido y dictado (`DICTADO-DISENO-NNN`) | Diseñador UX + Evaluador/Investigador UX |
| Contexto estructural (`ANALISIS-PROTO-NNN`, legado) | Diseñador UX + Evaluador/Investigador UX |

### Evaluación

**Aprobadores para artefactos de evaluación:**

| Artefacto | Revisor requerido |
|-----------|-------------------|
| Prototipo registrado (`PROTOTIPO-NNN`) | Evaluador/Investigador UX |
| Plan de prueba de usabilidad (`PLAN-PRUEBA-NNN`) | Evaluador/Investigador UX |
| Tarea de usabilidad (`TAREA-PRUEBA-NNN`) | Evaluador/Investigador UX |
| Protocolo de moderación (`PROTOCOLO-NNN`) | Evaluador/Investigador UX |
| Sesión de prueba de usabilidad (`SESION-PRUEBA-NNN`) | Evaluador/Investigador UX (opcional) |
| Evaluación heurística (`EVAL-HEURISTICA-NNN`) | Evaluador/Investigador UX |
| Recomendación UX (`RECOMENDACION-NNN`) | Evaluador/Investigador UX + Diseñador UX |

En el flujo vigente, `PLAN-PRUEBA` y `TAREA-PRUEBA` requieren `DICTADO-DISENO` y `MAPA-NAVEGACION` aprobados. En el flujo legado de Figma Make, requieren `ANALISIS-PROTO` y `MAPA-NAVEGACION` aprobados.

## Reglas

### Artefacto aprobado
1. Debe tener `reviewed_by` (nombre del revisor).
2. Debe tener `reviewed_at` (fecha ISO 8601).
3. No puede sobrescribirse silenciosamente.
4. Todo cambio debe producir una nueva versión o propuesta de cambio.
5. Los dependientes afectados se marcan `review_required`.

### Artefacto rechazado
1. Debe tener `comments` con la razón del rechazo.
2. Puede volver a `draft` para corrección.
3. Puede marcarse `superseded` si se descarta.

### Protección de aprobados
Antes de escribir sobre un artefacto existente:
```text
Si status = approved:
1. No sobrescribir.
2. Proponer una nueva versión.
3. Registrar el motivo del cambio.
4. Marcar dependencias afectadas como review_required.
5. Solicitar aprobación humana.
6. Aplicar solamente la versión aprobada.
```

## Aprobación del MVP

El MVP (MVP) requiere aprobación conjunta:
1. **Investigador**: valida trazabilidad completa (evidencia → hallazgo → insight → necesidad → persona → journey → oportunidad → card).
2. **PO**: valida alcance, priorización y línea de corte.
3. Ambas aprobaciones quedan registradas en el artefacto MVP.

## Registro de decisiones

Toda decisión de aprobación se registra en:
1. El campo `approval` del artefacto.
2. La bitácora del proyecto (`08-bitacora/{fecha}/sesion.md`).
3. La trazabilidad del artefacto (`_traceability/vinculos.json`).
