---
artifact_id: "JOURNEY-001"
artifact_type: "journey_map"
title: "Journey Map — Ciudadano desarrollador usando KOSMO"
version: "0.3.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-11T00:00:00Z"
evidence_origin: mixed
sources: ["PERSONA-001", "HALLAZGO-001", "HALLAZGO-002", "HALLAZGO-003", "HALLAZGO-004", "HALLAZGO-005", "EVIDENCIA-004", "EVIDENCIA-005", "EVIDENCIA-007", "NECESIDAD-002", "ENTREVISTA-002"]
related_artifacts: ["PERSONA-001", "INSIGHT-001", "NECESIDAD-001", "NECESIDAD-002", "MAPA-NAVEGACION-001", "PANTALLAS-001", "STORY-MAP-001", "MVP", "CAMBIO-DISENO-006"]
tags: ["journey-map", "citizen-developer", "KOSMO", "experience", "dominio-ejemplo", "barberia"]

persona_id: "PERSONA-001"
escenario: "Andrés quiere crear una aplicación para gestionar las inscripciones de su negocio usando KOSMO"

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history:
  - version: "0.3.0"
    changed_at: "2026-11-11T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se añade el journey del flujo consolidado P-00–P-06 y un journey de ejemplo de barbería desde la llegada hasta la salida. El journey de barbería es hipótesis, no evidencia."
    previous_status: "draft"
  - version: "0.2.0"
    changed_at: "2026-09-14T00:00:00Z"
    changed_by: "opencode"
    change_description: "Ciclos de revisión en fases 2–5, caminos manual/asistido y nuevo momento de verdad. Fases y emociones originales intactas."
    previous_status: "draft"
---

# JOURNEY-001 — Journey Map del ciudadano desarrollador

## Metadata

| Campo | Valor |
|-------|-------|
| ID | JOURNEY-001 |
| Persona | PERSONA-001 ("Andrés") |
| Escenario | Crear una aplicación de gestión de inscripciones |
| Fuente | ENTREVISTA-001 (PO), hallazgos HALLAZGO-001 a HALLAZGO-005 |

## Fases del Journey

### Fase 1: Ideación

| Campo | Valor |
|-------|-------|
| **Acción** | Andrés tiene una idea vaga para una aplicación |
| **Pensamiento** | "Necesito una app para gestionar inscripciones, pero no sé cómo hacerla" |
| **Emoción** | Motivación + frustración (sabe qué quiere pero no cómo lograrlo) |
| **Dolor** | No sabe qué información necesita proporcionar |
| **Oportunidad** | KOSMO puede capturar la idea desde el primer momento |

### Fase 2: Primer contacto con KOSMO

| Campo | Valor |
|-------|-------|
| **Acción** | Andrés abre KOSMO y describe su idea |
| **Pensamiento** | "¿Entenderá mi idea? ¿Me preguntará cosas que no sé responder?" |
| **Emoción** | Expectativa + incertidumbre |
| **Dolor** | No sabe qué tan detallada debe ser su descripción |
| **Oportunidad** | KOSMO debe dar la bienvenida y confirmar que entendió |

### Fase 3: Definición de negocio (Nivel 1)

| Campo | Valor |
|-------|-------|
| **Acción** | KOSMO le hace preguntas sobre su negocio y idea |
| **Pensamiento** | "Esto es más claro de lo que pensaba. Sí sé la respuesta a esto" |
| **Emoción** | Confianza creciente |
| **Dolor** | Si las preguntas son muchas o confusas, se frustra |
| **Oportunidad** | Validar que la idea está bien entendida antes de avanzar |

### Fase 4: Definición de usuario (Nivel 2)

| Campo | Valor |
|-------|-------|
| **Acción** | KOSMO genera requisitos de usuario basados en la definición de negocio |
| **Pensamiento** | "No había pensado en todos esos detalles. Tiene sentido" |
| **Emoción** | Sorpresa + satisfacción |
| **Dolor** | Si los requisitos no coinciden con su idea, necesita corregir |
| **Oportunidad** | KOSMO puede mostrar qué entió y pedir confirmación |

### Fase 5: Especificación de software (Nivel 3)

| Campo | Valor |
|-------|-------|
| **Acción** | KOSMO genera especificaciones técnicas |
| **Pensamiento** | "Esto ya se ve como algo que se puede construir" |
| **Emoción** | Empoderamiento |
| **Dolor** | Si las especificaciones son demasiado técnicas, se pierde |
| **Oportunidad** | KOSMO debe explicar las especificaciones en lenguaje comprensible |

### Fase 6: Implementación y vista previa

| Campo | Valor |
|-------|-------|
| **Acción** | KOSMO muestra tareas de implementación y una vista previa interactiva |
| **Pensamiento** | "Mi idea se hizo realidad. Puedo probarla" |
| **Emoción** | Logro + satisfacción |
| **Dolor** | Si la vista previa no refleja la spec |
| **Oportunidad** | El comportamiento observable es el momento de mayor valor; el código y el despliegue quedan para después |

## Mapa de emociones

```
Fase 1: Ideación          ━━━━━━━━●━━━━  (Motivación + frustración)
Fase 2: Primer contacto   ━━━━━━━━━●━━━  (Expectativa + incertidumbre)
Fase 3: Negocio (Nivel 1) ━━━━━━━━━━●━━  (Confianza creciente)
Fase 4: Usuario (Nivel 2) ━━━━━━━━━━━●━  (Sorpresa + satisfacción)
Fase 5: Software (Nivel 3)━━━━━━━━━━━●━━ (Empoderamiento)
Fase 6: Producto final    ━━━━━━━━━━━●━  (Logro + satisfacción)
```

## Puntos de dolor principales

1. **Fase 1-2:** No sabe qué información proporcionar
2. **Fase 3:** Posible sobrecarga de preguntas
3. **Fase 5:** Especificaciones demasiado técnicas
4. **Fase 6:** Producto no funciona como se esperaba

## Momentos de verdad

1. **Fase 2:** ¿KOSMO entendió mi idea? (confianza inicial)
2. **Fase 4:** ¿Los requisitos reflejan lo que quiero? (validación)
3. **Fase 6:** ¿El producto funciona? (resultado tangible)
4. **Transversal (nuevo — no elimina los anteriores):** ¿KOSMO permite corregir lo entendido sin perder el control del proceso?

## Ciclos de revisión (las fases lineales se conservan; se agregan retornos)

Puntos de revisión: confirmar idea (F2), revisar negocio (F3), definir alcance (F3–F4), revisar requisitos (F4), validar escenarios (F5), revisar especificaciones (F5).

| Punto | Observa | Puede corregir | Cómo | Espera | Teme | Oportunidad KOSMO |
|-------|---------|----------------|------|--------|------|-------------------|
| Confirmar idea | Resumen de lo entendido | Texto de la idea | Edición directa o chat | Que se actualice sin perderse | Perder lo ya avanzado | Mostrar impacto + retorno al punto |
| Revisar negocio | Resumen por rol | Problema, actores, reglas | Edición directa o chat | Ver cambios marcados | Que se regenere todo | Vista previa antes/después |
| Definir alcance | Alcance v1 / fuera de alcance | Inclusión por versión | Edición directa | Control de versión | Comprometer de más | Confirmación explícita |
| Revisar requisitos | Lista con origen | Valores y prioridades | Ir al origen, corregir, volver | Derivados actualizados | Efectos colaterales | Impacto potencial vs confirmado |
| Validar escenarios | Escenarios y excepciones | Casos y bordes | Edición directa o chat | Cobertura visible | Olvidar un caso | Checklist de cobertura |
| Revisar specs | Specs con trazabilidad | Detalle técnico | Corregir en origen | Trazabilidad intacta | Romper dependencias | Historial + aprobación |

## Camino manual

Revisar → editar directamente → guardar → conocer impacto → revisar derivados → confirmar.

## Camino asistido (chat simulado en prototipo)

Revisar → solicitar cambio al chat → recibir propuesta → revisar diferencias → aprobar → conocer impacto → revisar derivados.

## Oportunidades de diseño

1. **Fase 2:** Pantalla de confirmación de idea entendida
2. **Fase 3:** Formulario guiado con preguntas condicionales
3. **Fase 4:** Visualización de requisitos para validación
4. **Fase 5:** Explicación en lenguaje simple de especificaciones
5. **Fase 6:** Vista previa interactiva, sin código ni despliegue

## Actualización 2026-11-11 — Journey del flujo consolidado

| Fase | Acción | Pensamiento | Emoción | Dolor | Oportunidad | Evidencia/hipótesis |
|------|--------|-------------|---------|-------|-------------|---------------------|
| P-00 Captura de la Idea | Escribe su idea en una caja de texto | “Puedo contarlo como se lo contaría a alguien” | Alivio, motivación | No sabe si escribió lo suficiente | La IA pre-puebla el brief y pide confirmación | Hipótesis de diseño |
| P-02 Brief WYSIWYG | Revisa y corrige 6 bloques | “Esto se siente como escribir, no como llenar un formulario” | Control, confianza | Que la IA sobrescriba o invente | Propuestas con aceptar/deshacer; estados Confirmado/Supuesto/Pendiente | Hipótesis de diseño |
| P-02 Alcance | Convierte funcionalidades en viñetas | “Cada viñeta será una tarjeta” | Claridad | No saber qué excluir | Incluido/Excluido/Futuro visible; compuerta 2+1 | Hipótesis de diseño |
| P-03 Roadmap | Revisa capas, candados y dependencias | “Entiendo qué va primero y por qué” | Orientación | No saber qué se desbloquea | Capas Cimientos/Operación/Resultados; texto de desbloqueo | Hipótesis de diseño |
| P-03 → P-04 Spec | Expande una tarjeta sin salir del roadmap | “No perdí el hilo” | Concentración | Que el acordeón oculte el contexto | Acordeón con resto atenuado; Job Story + criterios | Hipótesis de diseño |
| P-04 EARS | Abre “Ver sintaxis técnica” solo si lo necesita | “Puedo ignorar la parte técnica” | Seguridad | Que EARS sea obligatorio | EARS plegado; capa visible en lenguaje natural | Decisión de diseño |
| P-04 Aprobación | Guarda y aprueba la spec | “Mi aprobación tiene una consecuencia visible” | Logro | No saber qué desbloquea | Check + desbloqueo de la siguiente capa | Hipótesis de diseño |
| P-05 Implementación | Observa tareas y progreso | “Puedo ver que avanza sin gestionar tareas” | Tranquilidad | Que le pidan definir tareas técnicas | Tareas de solo lectura; progreso por módulo | Hipótesis de diseño |
| P-06 Vista previa | Prueba el comportamiento y una validación | “Esto se parece a lo que imaginé” | Logro, confianza | Que la vista previa no refleje la spec | Simulación interactiva; errores definidos por el usuario | Hipótesis de diseño |

### Nuevos momentos de verdad

1. **P-00:** ¿La IA entendió mi idea sin obligarme a estructurarla?
2. **P-02:** ¿Puedo corregir sin perder el control?
3. **P-03:** ¿Entiendo qué se desbloquea y por qué?
4. **P-04:** ¿Puedo trabajar sin aprender EARS?
5. **P-06:** ¿La vista previa se comporta como especifiqué?

### Retornos del flujo consolidado

- P-00 → P-02: la idea se convierte en brief; volver conserva el texto.
- P-02 → P-03: si el brief cambia, las specs afectadas pasan a “Requiere revisión”.
- P-03 ⇄ P-04: la spec se expande y se contrae sin perder el roadmap.
- P-05 → P-06 → P-05: la vista previa no modifica la spec.

## Dominio de ejemplo: journey de barbería

> **Estado:** hipótesis de dominio, no validada con clientes, barberos ni administradores. Ilustra el producto que Andrés quiere crear.

| Momento | Administrador | Barbero | Cliente | Dolor | Oportunidad |
|---------|---------------|---------|---------|-------|-------------|
| Llegada | Abre la agenda del día | Consulta su horario | Llega o reserva | No saber disponibilidad | Vista de agenda clara |
| Registro | Registra o busca al cliente | Identifica al cliente | Da sus datos | Datos duplicados | Búsqueda y validación de teléfono |
| Selección de servicio | Elige servicio y barbero | Ve el servicio asignado | Elige servicio | Cruces de horario | Disponibilidad por barbero |
| Espera | Revisa el orden de atención | Prepara su estación | Espera su turno | Incertidumbre | Estado de la cita visible |
| Atención | Registra la atención | Atiende al cliente | Recibe el servicio | Cambios de última hora | Reprogramación controlada |
| Pago | Genera la factura | Confirma el servicio | Paga | Errores de cobro | Factura con datos verificados |
| Salida | Cierra la cita | Marca la cita como completada | Se retira | No saber si quedó registrado | Confirmación y cierre visible |

### Límites

- No hay evidencia de estos momentos; son un guion de ejemplo.
- No se añaden emociones ni citas de actores de barbería.
- El journey de barbería no reemplaza el journey del ciudadano desarrollador.
