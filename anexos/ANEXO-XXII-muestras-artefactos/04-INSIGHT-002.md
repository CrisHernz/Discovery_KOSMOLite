---
artifact_id: "INSIGHT-002"
artifact_type: "insight"
title: "El flujo necesita un contrato visible de contexto, acción, estado y avance"
version: "0.1.0"
status: draft
created_at: "2026-10-28T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
evidence_origin: mixed
sources: ["HALLAZGO-006", "HALLAZGO-007", "HALLAZGO-008", "HALLAZGO-009", "EVIDENCIA-011", "EVIDENCIA-012", "EVIDENCIA-013", "EVIDENCIA-014", "EVIDENCIA-015", "EVIDENCIA-016", "FUENTE-001"]
related_artifacts: ["SESION-PRUEBA-001", "HALLAZGO-006", "HALLAZGO-007", "HALLAZGO-008", "HALLAZGO-009", "RECOMENDACION-001", "RECOMENDACION-002", "RECOMENDACION-003", "RECOMENDACION-004", "NECESIDAD-003", "OPORTUNIDAD-001", "ITERACION-005"]
tags: ["insight", "contrato-de-interaccion", "contexto", "acciones", "estado", "KOSMO"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Síntesis de evidencia existente; debe revisarse con la entrevista de seguimiento antes de tratarse como validada."
  requested_changes: []

change_history: []
---

# INSIGHT-002 — El flujo necesita un contrato visible de contexto, acción, estado y avance

## 1. Resumen

Los cuatro hallazgos de `SESION-PRUEBA-001` no son defectos aislados. Todos apuntan a una misma ausencia: el usuario no tiene un **contrato visible** con KOSMO sobre cuatro cosas:

1. **Qué información es suficiente** para que el sistema entienda el negocio.
2. **Qué hace cada acción** antes de ejecutarla.
3. **En qué estado está** el documento y qué está aprobado.
4. **Cuándo puede avanzar** y qué falta para completar el paso actual.

El flujo se comprende y se completa, pero la confianza depende de que el usuario adivine o pregunte. KOSMO necesita explicitar ese contrato en la interfaz, no solo en la documentación.

## 2. Evidencia de origen

| Hallazgo | Evidencia | Señal observada |
|----------|-----------|-----------------|
| `HALLAZGO-006` | `EVIDENCIA-011`, `EVIDENCIA-012` | El documento mezcla público, problema y reglas; la entrada escasa aumenta el riesgo de requisitos poco fiables. |
| `HALLAZGO-007` | `EVIDENCIA-013` | “Continuar” no describe la acción; el icono del acordeón no anticipa “editar actor”. |
| `HALLAZGO-008` | `EVIDENCIA-014` | Guardar se confunde con aprobar; el estado aprobado no se encuentra de inmediato. |
| `HALLAZGO-009` | `EVIDENCIA-015` | La confirmación de funcionalidades se habilita antes de terminar los actores. |
| Contexto positivo | `EVIDENCIA-016` | El flujo general se comprende y deja una valoración positiva; los problemas son de interacción y claridad. |

**Fuente de alcance:** `FUENTE-001` confirma que KOSMO Lite debe centrarse en convertir una idea en lenguaje natural en un producto funcional, con tres iteraciones y sin coordinación de horarios/reuniones. No es evidencia de usabilidad.

## 3. Interpretación

### 3.1 Contrato de contexto

El usuario necesita saber qué información es suficiente y cómo se separa público, problema y reglas. No basta con un campo abierto: se necesita una estructura visible, ejemplos y una señal de completitud.

### 3.2 Contrato de acción

El usuario necesita reconocer una acción antes de ejecutarla. Las etiquetas genéricas (“Continuar”) y los iconos sin texto trasladan al usuario la carga de descubrir la función.

### 3.3 Contrato de estado

El usuario necesita distinguir borrador, guardado y aprobado, y ver el estado de forma persistente. Guardar no es aprobar; aprobar debe tener una consecuencia visible.

### 3.4 Contrato de avance

El usuario necesita saber qué falta para confirmar un paso y qué consecuencias tiene confirmar. La compuerta debe impedir o advertir la confirmación prematura, no solo registrarla.

## 4. Por qué importa

- **Confianza:** el usuario puede atribuir a la IA información que él no dio.
- **Calidad de requisitos:** una entrada ambigua produce requisitos ambiguos.
- **Eficiencia:** el usuario invierte tiempo en descubrir controles y estados.
- **Control:** el usuario necesita saber cuándo avanzó y cómo volver.

## 5. Nivel de confianza

**Media.** La evidencia es directa y consistente, pero proviene de una sola sesión formativa con un participante PO de alto nivel técnico. La hipótesis debe validarse en `GUIA-ENTREVISTA-002` y no generalizarse al citizen developer promedio.

## 6. Limitaciones

- Un participante, rol dual PO/usuario proxy.
- La sesión no cubrió P-04 ni P-05.
- No se probaron tareas 7–8 anunciadas por el moderador.
- La transcripción es automática y contiene errores.
- `FUENTE-001` es feedback de alcance, no evidencia de usabilidad.

## 7. Implicaciones

- Formular `NECESIDAD-003` como necesidad de contrato visible.
- Derivar `OPORTUNIDAD-001` con soluciones para contexto, acciones, estado y avance.
- Validar con el PO antes de convertir las soluciones en `CAMBIO-DISENO-004`.
- No afirmar que las soluciones están validadas hasta completar la entrevista.

## 8. Relaciones

- Hallazgos: `HALLAZGO-006`–`HALLAZGO-009`
- Evidencias: `EVIDENCIA-011`–`EVIDENCIA-016`
- Sesión: `SESION-PRUEBA-001`
- Recomendaciones: `RECOMENDACION-001`–`RECOMENDACION-004`
- Necesidad: `NECESIDAD-003`
- Oportunidad: `OPORTUNIDAD-001`
- Iteración: `ITERACION-005`
- Fuente de alcance: `FUENTE-001`
