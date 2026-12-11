---
artifact_id: "CAMBIO-DISENO-004"
artifact_type: "design_change"
title: "Claridad y profundidad del contexto, acciones, estados y requisitos"
version: "0.6.0"
status: draft
change_status: proposed
target_tool: "figma_make"

source_request: "Preparar una preinvestigación comparativa para aclarar la información de SESION-PRUEBA-001 y, después, solicitar cambios al prototipo con base en las observaciones, el benchmarking y las soluciones propuestas. El PO añadió que la Etapa 1 necesita un brief más amplio y que la Etapa 2 necesita un formato de requisitos funcionales/no funcionales comprensible para un citizen developer. La consolidación de diseño del 2026-11-11 fija el brief en 6 bloques WYSIWYG y la spec en acordeón."
source_artifacts: ["INSIGHT-002", "INSIGHT-003", "INSIGHT-004", "NECESIDAD-003", "NECESIDAD-004", "OPORTUNIDAD-001", "OPORTUNIDAD-002", "FUENTE-002", "FUENTE-003", "FUENTE-004", "RECOMENDACION-001", "RECOMENDACION-002", "RECOMENDACION-003", "RECOMENDACION-004", "PANTALLAS-001", "FUNDAMENTOS-001", "MVP", "STORY-MAP-001", "CAMBIO-DISENO-006"]
source_evidence: ["EVIDENCIA-011", "EVIDENCIA-012", "EVIDENCIA-013", "EVIDENCIA-014", "EVIDENCIA-015", "EVIDENCIA-016", "HALLAZGO-006", "HALLAZGO-007", "HALLAZGO-008", "HALLAZGO-009"]
source_screens: ["PANTALLAS-001"]

target_prototype:
  prototype_id: "PROTOTIPO-001"
  prototype_version: "0.1.0"
  external_reference: "[Pendiente — Figma Make]"

change_scope:
  type: specific
  affected_artifacts: ["PANTALLAS-001", "INSTRUCCION-PROTO-004", "PROTOTIPO-002", "ANALISIS-PROTO-002", "MVP", "STORY-MAP-001", "PERSONA-001", "JOURNEY-001", "MAPA-NAVEGACION-001"]
  affected_screens: ["P-00", "P-02", "P-03", "P-04", "P-05", "P-06"]

preserve:
  artifacts: ["FUNDAMENTOS-001"]
  screens: ["P-01"]
  behaviors: ["Navegación del workspace", "Panel de IA lateral", "Estados de validación existentes"]
  superseded_by: "CAMBIO-DISENO-006"

requested_changes:
  - "P-02: definir el modelo de análisis del negocio (bloques guiados, narrativa + resumen o híbrido progresivo) con Público, Problema y Reglas, ejemplos breves y señal de completitud"
  - "P-02: ampliar el brief a visión, contexto, actores, propuesta de valor, metas, reglas de negocio, alcance, restricciones y supuestos, con mínimo suficiente y divulgación progresiva"
  - "P-02: distinguir información confirmada, supuesto propuesto por KOSMO y pendiente; mostrar una señal de que el brief está listo para avanzar"
  - "P-02: mostrar un estado persistente del documento (borrador, en revisión, aprobado) y separar Guardar borrador de Aprobar y continuar"
  - "P-03: mantener actor → funcionalidad → requisitos; distinguir requisitos funcionales y no funcionales"
  - "P-03: adoptar un formato de requisito con condición, comportamiento esperado, resultado observable, criterio de aceptación, prioridad y estado"
  - "P-03: mostrar la spec por funcionalidad y su trazabilidad hacia el MVP y la generación"
  - "P-03: reemplazar etiquetas genéricas por verbos específicos y acompañar iconos ambiguos con texto o tooltip"
  - "P-03: habilitar Confirmar funcionalidades solo con el paso completo, o advertir con la lista de pendientes antes de confirmar"
  - "P-02/P-03: permitir volver al paso anterior sin perder el trabajo escrito"
  - "P-03/P-04: hacer visible qué funcionalidades están incluidas en el MVP y qué se generará en la iteración 3"
prohibited_changes:
  - "No crear funcionalidades nuevas fuera de KOSMO Lite"
  - "No incluir coordinación de horarios ni reuniones"
  - "No incluir diagramas en la fase de requisitos"
  - "No rediseñar P-01; P-05 pasa a Implementación por CAMBIO-DISENO-006"
  - "No cambiar el sistema visual de FUNDAMENTOS-001"
  - "No reconstruir el prototipo desde cero"
  - "No incluir despliegue sin decisión de alcance de INSIGHT-003"
  - "No inventar métricas, precios, plazos ni políticas que el PO no haya proporcionado"
  - "No generar software a partir de requisitos no aprobados"
  - "No permitir que la IA modifique información confirmada sin aprobación"
  - "No enviar el cambio a Figma Make antes de la aprobación"
verification_criteria:
  - "El usuario distingue Público, Problema y Reglas de negocio sin explicación del moderador"
  - "El usuario identifica el mínimo suficiente del brief y sabe qué información puede completar después"
  - "El usuario distingue información confirmada de supuestos y pendientes"
  - "El usuario anticipa la función de cada control antes de hacer clic"
  - "El usuario distingue guardar de aprobar y encuentra el estado aprobado"
  - "La confirmación de funcionalidades no se habilita con pendientes sin advertencia"
  - "El usuario puede volver atrás sin perder el trabajo"
  - "El usuario escribe o revisa un requisito con condición, comportamiento, resultado y criterio de aceptación"
  - "El usuario distingue un requisito funcional de uno no funcional"
  - "El usuario entiende qué funcionalidades están en el MVP y qué se generará"
  - "P-01 y el sistema visual se conservan; P-05 cambia a Implementación por CAMBIO-DISENO-006"

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Borrador v0.6 alineado con la consolidación del 2026-11-11: brief WYSIWYG de 6 bloques, spec en acordeón y P-05 como Implementación. P-02 sigue pendiente de aprobación humana. No enviar a Figma Make todavía."
  requested_changes: []

change_history:
  - version: "0.6.0"
    changed_at: "2026-11-11T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se alinea con CAMBIO-DISENO-006: el brief pasa de 9 bloques a 6 bloques WYSIWYG; la spec se integra como acordeón en P-03; P-05 pasa a Implementación. La sección 19 se conserva como historial y queda subordinada a la sección 20."
    previous_status: "draft"
  - version: "0.5.0"
    changed_at: "2026-11-07T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se concreta la estructura del documento de comprensión del negocio: 6 bloques mínimos, 2 recomendados y 1 opcional, con mínimo suficiente, estados Confirmado/Supuesto/Pendiente y compuerta 6/6. Se alinea con PANTALLAS-001 §9 y se referencia desde INSTRUCCION-PROTO-003."
    previous_status: "draft"
  - version: "0.4.0"
    changed_at: "2026-10-30T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorpora FUENTE-003 y FUENTE-004: el cambio se amplía al brief de negocio con mínimo suficiente y al formato de requisitos funcionales/no funcionales con trazabilidad hacia el MVP y la generación. Sigue sin enviarse a Figma Make."
    previous_status: "draft"
  - version: "0.3.0"
    changed_at: "2026-10-29T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorpora FUENTE-002 como fundamento documental; el modelo de análisis del negocio se decide antes de aplicar el cambio."
    previous_status: "draft"
  - version: "0.2.0"
    changed_at: "2026-10-28T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se alinea con la preinvestigación comparativa: el modelo de análisis del negocio se elige antes de aplicar el cambio."
    previous_status: "draft"
---

# Cambio de diseño — Claridad de contexto, acciones, estados y compuertas

> **Aviso:** las secciones 1–19 describen la propuesta del 2026-11-07. La sección 20 (2026-11-11) la reemplaza: brief WYSIWYG de 6 bloques, compuerta 2+1 y spec en acordeón.

## 1. Origen del cambio

- **Fuente:** solicitud del PO en la iteración `ITERACION-005` y observación `FUENTE-003`.
- **Referencia:** conversación del 2026-10-28 y mensaje del 2026-10-30.
- **Motivo:** la sesión formativa `SESION-PRUEBA-001` mostró que el flujo se completa, pero el usuario debe adivinar qué contexto es suficiente, qué hacen los controles, cuándo el documento está aprobado y cuándo puede confirmar. La observación posterior añade que la Etapa 1 necesita un brief más amplio y que la Etapa 2 necesita un formato de requisitos funcionales/no funcionales comprensible para un citizen developer, conectado con el MVP y la generación.

## 2. Problema o solicitud

**Solicitud original del usuario:**

```text
podriamos ejecutar la iteracion donde se realiza investigacion y analisis para poder tner una nueva entrevista con el suusario y aclarar informacion y posterior pedir cambios a el prototipo, de esta manera podriamos seguir trabajando, la investigacion se puede realizar desde aqui mismo acorde a las observaciones del usuario y poder proponer soluciones
```

**Interpretación normalizada:**

Se abre una ronda de investigación y análisis para aclarar los hallazgos de la sesión y la observación sobre el brief y los requisitos. Después de la entrevista se solicitarán cambios selectivos al prototipo, sin reconstruirlo ni ampliar KOSMO Lite más allá de las tres iteraciones.

La observación `FUENTE-003` precisa dos frentes:

1. **Etapa 1:** ampliar el brief con visión, contexto, actores, propuesta de valor, metas, reglas, alcance, restricciones y supuestos, con un mínimo suficiente.
2. **Etapa 2:** mantener actor → funcionalidad → requisitos, pero distinguir funcionales y no funcionales y usar un formato comprensible y verificable que conecte la spec con el MVP y la generación.

## 3. Evidencia

| Tipo | Fuente | Descripción |
|------|--------|-------------|
| Sesión | `SESION-PRUEBA-001` | 6/6 tareas completadas; 3 con aclaración |
| Hallazgo | `HALLAZGO-006` | Contexto insuficiente y mezcla público/problema |
| Hallazgo | `HALLAZGO-007` | Acciones poco explícitas |
| Hallazgo | `HALLAZGO-008` | Aprobación y guardado poco visibles |
| Hallazgo | `HALLAZGO-009` | Confirmación adelantada |
| Evidencia | `EVIDENCIA-011`–`EVIDENCIA-016` | Citas y observaciones de la sesión |
| Observación | `FUENTE-003` | El PO pide un brief más amplio y un formato de requisitos funcionales/no funcionales comprensible y verificable |
| Investigación | `FUENTE-004` | Marcos de brief, formatos de requisitos, calidad y SDD; no es evidencia de usuario |
| Síntesis | `INSIGHT-002` | Contrato visible de contexto, acción, estado y avance |
| Síntesis | `INSIGHT-004` | Brecha entre el brief actual y el contexto necesario |
| Necesidad | `NECESIDAD-003` | Necesidad de claridad del flujo |
| Necesidad | `NECESIDAD-004` | Necesidad de brief ampliado y requisitos verificables |
| Propuesta | `OPORTUNIDAD-001` | Soluciones S1–S5 priorizadas |
| Propuesta | `OPORTUNIDAD-002` | Soluciones S6–S10 para brief y especificación por funcionalidad |
| Benchmarking | `FUENTE-002` | Patrones y teoría que fundamentan las opciones; no es evidencia de usuario |

## 4. Justificación

Los cambios propuestos atacan la causa común de los cuatro hallazgos: la falta de un contrato visible entre el usuario y KOSMO. La observación `FUENTE-003` añade que el contrato no se limita a la interfaz: el brief debe contener la información que el usuario necesita para sentirse comprendido y los requisitos deben estar en un formato que pueda revisar y que sirva para generar software.

`FUENTE-002` aporta patrones documentados de estructura, estado, guardado, revisión y accesibilidad. `FUENTE-004` aporta marcos de brief, formatos de requisitos y SDD. Ninguna decide por el PO. No se propone un rediseño general ni nuevas funcionalidades; se propone hacer explícito y verificable lo que el flujo ya requiere.

## 5. Artefactos fuente

| Artefacto | ID | Relación |
|-----------|-----|----------|
| Insight | `INSIGHT-002` | Síntesis de los hallazgos |
| Insight | `INSIGHT-004` | Brecha de brief y requisitos |
| Necesidad | `NECESIDAD-003` | Formulación de la necesidad de claridad |
| Necesidad | `NECESIDAD-004` | Formulación de la necesidad de brief y requisitos |
| Oportunidad | `OPORTUNIDAD-001` | Soluciones priorizadas S1–S5 |
| Oportunidad | `OPORTUNIDAD-002` | Soluciones S6–S10 |
| Observación | `FUENTE-003` | Brief ampliado y formato de requisitos |
| Benchmarking | `FUENTE-002` | Fundamento documental de las opciones de interacción |
| Investigación | `FUENTE-004` | Fundamento documental de brief, requisitos y SDD |
| Recomendaciones | `RECOMENDACION-001`–`004` | Propuestas UX existentes |
| Pantallas | `PANTALLAS-001` | P-02, P-03 y P-04 afectadas |
| Fundamentos | `FUNDAMENTOS-001` | Sistema visual preservado |

## 6. Artefacto prototipo objetivo

| Campo | Valor |
|-------|-------|
| **Prototipo** | `PROTOTIPO-001` |
| **Versión** | 0.1.0 |
| **Referencia externa** | Pendiente — Figma Make |
| **Prototipo objetivo** | `PROTOTIPO-002` (nueva versión, no reconstrucción) |

## 7. Alcance del cambio

- **Tipo:** específico.
- **Pantallas afectadas:** P-02 Workspace — Comprender el negocio; P-03 Workspace — Lo que hará la aplicación; P-04 Workspace — Validar el comportamiento (solo trazabilidad y revisión).
- **Artefactos afectados:** `PANTALLAS-001`, `INSTRUCCION-PROTO-003`, `PROTOTIPO-002`, `ANALISIS-PROTO-002`, `MVP`, `STORY-MAP-001`.
- **Comportamientos afectados:** captura de contexto, brief ampliado, mínimo suficiente, separación confirmado/supuesto/pendiente, etiquetado de acciones, estado de aprobación, compuerta de confirmación, formato de requisito, funcionales/no funcionales, trazabilidad de la spec, compuerta de MVP/generación, retorno seguro.
- **Navegación:** sin cambios por este brief; el flujo nuevo de roadmap/módulos se registra en `CAMBIO-DISENO-005` y en `MAPA-NAVEGACION-001` v1.2.0.

## 8. Elementos que deben preservarse

| Elemento | Razón |
|----------|-------|
| P-01 y P-05 | No son objeto de esta iteración |
| Wizard de tres etapas | Define el flujo de KOSMO Lite |
| Panel de IA inferior | Forma parte de la experiencia existente |
| Popups de definición y validación | Ya cubren funciones relacionadas |
| Fundamentos visuales y accesibilidad | No cambia el sistema visual |
| Navegación y mapa navegacional | No se proponen rutas nuevas |
| Alcance de tres iteraciones | `FUENTE-001` lo confirma |
| Actor → funcionalidad → requisitos | `FUENTE-003` valida la jerarquía |

## 9. Cambios solicitados

| # | Cambio | Pantalla | Prioridad | Evidencia |
|---|--------|----------|-----------|-----------|
| 1 | Modelo de análisis del negocio con Público, Problema y Reglas, ejemplos y completitud | P-02 | P0 | `HALLAZGO-006` |
| 2 | Brief ampliado con visión, contexto, actores, propuesta, metas, reglas, alcance, restricciones y supuestos | P-02 | P0 | `FUENTE-003`, `FUENTE-004` |
| 3 | Mínimo suficiente, divulgación progresiva y distinción confirmado/supuesto/pendiente | P-02 | P0 | `FUENTE-003`, `FUENTE-004` |
| 4 | Estado persistente y separación Guardar borrador / Aprobar y continuar | P-02 | P0 | `HALLAZGO-008` |
| 5 | Requisitos funcionales y no funcionales con condición, comportamiento, resultado y criterio de aceptación | P-03 | P0 | `FUENTE-003`, `FUENTE-004` |
| 6 | Spec por funcionalidad con trazabilidad hacia el MVP y la generación | P-03/P-04 | P1 | `FUENTE-003`, `FUENTE-004` |
| 7 | Verbos específicos y iconos con texto o tooltip | P-03 | P1 | `HALLAZGO-007` |
| 8 | Compuerta de confirmación con resumen y pendientes | P-03 | P1 | `HALLAZGO-009` |
| 9 | Retorno seguro sin pérdida de trabajo | P-02/P-03 | P2 | `NECESIDAD-003-5` |

## 10. Acciones prohibidas

| # | Acción prohibida | Razón |
|---|------------------|-------|
| 1 | Crear funcionalidades nuevas | Amplía el alcance |
| 2 | Incluir agendas o reuniones | Excluido por `FUENTE-001` |
| 3 | Incluir diagramas en requisitos | Excluido por `FUENTE-001` |
| 4 | Rediseñar P-01, P-04 o P-05 | Fuera del alcance |
| 5 | Cambiar el sistema visual | No es necesario para la claridad |
| 6 | Reconstruir el prototipo | Se actualiza de forma selectiva |
| 7 | Incluir despliegue sin decidir su alcance | `INSIGHT-003` deja la decisión al PO |
| 8 | Inventar métricas, precios, plazos o políticas | El brief debe distinguir hechos de supuestos |
| 9 | Generar software a partir de requisitos no aprobados | La spec aprobada es la fuente de la generación |
| 10 | Permitir que la IA modifique información confirmada sin aprobación | Viola el control del usuario |
| 11 | Enviar a Figma Make sin aprobación | Viola la compuerta de diseño |

## 11. Criterios de verificación

| # | Criterio | Verificado |
|---|----------|------------|
| 1 | Público, Problema y Reglas se distinguen sin ayuda | [ ] |
| 2 | El mínimo suficiente del brief se identifica sin ayuda | [ ] |
| 3 | La información confirmada se distingue de supuestos y pendientes | [ ] |
| 4 | Cada control se entiende antes de hacer clic | [ ] |
| 5 | Guardar y aprobar se distinguen; el estado se encuentra | [ ] |
| 6 | La confirmación no se habilita con pendientes sin advertencia | [ ] |
| 7 | Se puede volver atrás sin perder trabajo | [ ] |
| 8 | Un requisito se completa con condición, comportamiento, resultado y criterio de aceptación | [ ] |
| 9 | Un requisito funcional se distingue de uno no funcional | [ ] |
| 10 | La spec por funcionalidad se entiende y se conecta con el MVP y la generación | [ ] |
| 11 | P-01, P-05 y el sistema visual se conservan | [ ] |

## 12. Análisis de impacto

| Artefacto | Impacto |
|-----------|---------|
| `PANTALLAS-001` | Afectado; requiere nueva versión si se aprueba |
| `FUNDAMENTOS-001` | Preservado |
| `MAPA-NAVEGACION-001` | Preservado; no hay rutas nuevas |
| `INSTRUCCION-PROTO-003` | Pendiente; se crea solo con aprobación |
| `PROTOTIPO-002` | Pendiente; nueva versión selectiva |
| `ANALISIS-PROTO-002` | Pendiente; se ejecuta sobre el nuevo snapshot |
| `MVP` | Afectado por la regla de inclusión y generación; decisión pendiente |
| `STORY-MAP-001` | Afectado si cambia el alcance de las historias de generación |
| `PLAN-PRUEBA-002` | Pendiente; evaluación posterior |
| `ITERACION-005` | Relacionada; no se cierra con este borrador |
| `RECOMENDACION-001`–`004` | Relacionadas; no se marcan aprobadas |

## 13. Versionado

| Campo | Valor |
|-------|-------|
| **Instrucción anterior** | `INSTRUCCION-PROTO-002` v1.0.0 |
| **Instrucción nueva** | `INSTRUCCION-PROTO-003` (pendiente) |
| **Prototipo anterior** | `PROTOTIPO-001` v0.1.0 |
| **Prototipo objetivo** | `PROTOTIPO-002` (pendiente) |

## 14. Instrucción generada

| Campo | Valor |
|-------|-------|
| **ID de instrucción** | Pendiente — `INSTRUCCION-PROTO-003` |
| **Operación** | `update` |
| **Herramienta** | Figma Make |
| **Supersedes** | `INSTRUCCION-PROTO-002` |
| **Requisito** | `CAMBIO-DISENO-004` aprobado |

## 15. Resultado esperado

El flujo de KOSMO Lite se mantiene, pero el usuario puede:

- ver qué información del negocio es suficiente y cuál puede completar después;
- distinguir hechos confirmados de supuestos y pendientes;
- entender qué hace cada acción y en qué estado está el documento;
- escribir o revisar requisitos funcionales y no funcionales con criterios verificables;
- ver qué funcionalidades están en el MVP y qué se generará en la iteración 3.

El modelo de análisis del negocio, el contenido del brief y el formato de requisitos se eligen en la preinvestigación; los cambios son selectivos y preservan el diseño existente.

## 16. Resultado observado

No ejecutado. El cambio está en estado `proposed` y no se ha enviado a Figma Make.

## 17. Verificación pendiente

- [x] Entrevista `ENTREVISTA-002` ejecutada y procesada; `FUENTE-006` registra las respuestas del PO.
- [ ] Contenido y mínimo suficiente del brief aprobados por el PO.
- [ ] Formato de requisito y requisitos funcionales/no funcionales aprobados.
- [ ] Unidad de spec y regla de MVP/generación aprobadas.
- [ ] Soluciones aceptadas, rechazadas o ajustadas por el PO.
- [ ] `CAMBIO-DISENO-004` aprobado.
- [ ] `PANTALLAS-001` actualizado y aprobado.
- [ ] `INSTRUCCION-PROTO-003` generada y aprobada.
- [ ] `PROTOTIPO-002` generado y verificado.
- [ ] `ANALISIS-PROTO-002` ejecutado sobre el nuevo snapshot.
- [ ] `PLAN-PRUEBA-002` preparado para evaluar el cambio.

## 18. Compuerta de decisión

Este cambio **no se envía** hasta que se cumplan estas condiciones:

1. La entrevista de seguimiento se haya ejecutado y sus evidencias estén procesadas.
2. El PO haya decidido el contenido del brief, el formato de requisitos y la regla de MVP/generación.
3. El PO haya decidido qué soluciones acepta.
4. `CAMBIO-DISENO-004` esté aprobado por revisión humana.

## 19. Ajuste 2026-11-07 — estructura concreta del brief

La estructura se documenta en detalle en `PANTALLAS-001` §9.2. Este cambio concreta el documento de P-02 en **9 bloques**:

| # | Bloque | Nivel | Contenido mínimo |
|---|--------|-------|------------------|
| 1 | Visión y propósito | Mínimo | Idea, objetivo y cambio esperado |
| 2 | Problema y necesidad | Mínimo | Problema, afectado, necesidad y alternativa actual |
| 3 | Público y actores | Mínimo | Actor principal, rol y necesidad |
| 4 | Propuesta de valor | Mínimo | Beneficio y diferencia |
| 5 | Reglas de negocio | Mínimo | Regla/condición/excepción o “no hay reglas adicionales” |
| 6 | Alcance de la primera versión | Mínimo | Incluido, excluido y criterio de corte |
| 7 | Metas y señales de éxito | Recomendado | Meta y señal observable |
| 8 | Restricciones y supuestos | Recomendado | Restricción/supuesto e impacto |
| 9 | Contexto y glosario | Opcional | Término y definición breve |

**Mínimo suficiente:** los 6 bloques mínimos deben estar completos para “Aprobar y continuar”. Un bloque con solo ítems `Pendiente` está incompleto. Los supuestos cuentan como contenido, se marcan y se revisan en O-15. Los bloques recomendados y el opcional pueden quedar pendientes sin bloquear.

**Estados:** `Confirmado`, `Supuesto`, `Pendiente`; el documento tiene `Borrador`, `En revisión` y `Aprobado`. Editar después de aprobar devuelve a `En revisión` y obliga a marcar los módulos afectados en P-03 como `Requiere revisión`.

**Correspondencia:** las 13 secciones actuales se conservan en los 9 bloques o en el panel de preguntas abiertas; no se elimina contenido. La tabla completa está en `PANTALLAS-001` §9.2.3.

**Límite:** esta estructura es una propuesta; no se ha probado con un citizen developer y requiere aprobación del PO. Q-SDD-04 y Q-SDD-08 siguen abiertas.

## 20. Ajuste 2026-11-11 — brief WYSIWYG de 6 bloques

> **Prevalece sobre la sección 19.** La estructura de 9 bloques se conserva como historial, pero ya no es la propuesta vigente.

### 20.1 Estructura del brief

| # | Bloque | Contenido | Obligatorio |
|---|--------|-----------|-------------|
| 1 | Visión | Idea, objetivo y cambio esperado; metas y señales de éxito como campo opcional | Sí |
| 2 | Problema a resolver | Problema, afectado, necesidad y alternativa actual | Sí |
| 3 | Actores | Actor principal, otros actores, rol y necesidad | Sí |
| 4 | Propuesta de valor | Beneficio y diferencia | Sí |
| 5 | Reglas de negocio | Regla/condición/excepción o “no hay reglas adicionales” | Sí |
| 6 | Alcance | Incluido / Excluido / Futuro potencial | Sí |

**Campos opcionales dentro de los bloques:** metas y señales de éxito en Visión; restricciones y supuestos en Visión o Reglas; glosario en un panel “Contexto opcional”. No se añaden bloques laterales.

### 20.2 Compuerta

“Continuar” se habilita cuando:

1. los 6 bloques tienen contenido;
2. “Incluido” tiene al menos 2 ítems;
3. “Excluido” tiene al menos 1 ítem.

Cada ítem de “Incluido” debe ser una viñeta independiente y se convierte en una tarjeta del roadmap. Un bloque con solo ítems `Pendiente` no cuenta como completo.

### 20.3 WYSIWYG y copiloto

- El brief se edita como documento, no como formulario.
- La barra lateral muestra los 6 bloques y el estado de completitud.
- “Mejorar con IA” propone; muestra diff; exige “Aceptar sugerencia”, “Editar” o “Deshacer”.
- La IA nunca sobrescribe información confirmada sin aprobación.
- Editar después de aprobar devuelve el documento a `En revisión`.

### 20.4 Impacto en P-04

La especificación deja de ser una pantalla separada: se expande como acordeón dentro de P-03. La capa visible son Job Stories y criterios; EARS queda plegado en “Ver sintaxis técnica”. Aprobar la spec contrae la tarjeta y desbloquea la siguiente capa.

### 20.5 Límites

- Q-SDD-04 se resuelve por decisión de diseño (EARS plegado), no por validación con el PO.
- Q-SDD-08 se resuelve como trazabilidad contextual por etapa, no como matriz global.
- La estructura de 6 bloques y la compuerta 2+1 no se han probado con citizen developers.
- El dominio de barbería es un ejemplo; no cambia el alcance de KOSMO.

## Reglas

1. No se modifica el prototipo sin aprobación.
2. No se reconstruye el prototipo.
3. No se amplía el alcance de KOSMO Lite.
4. No se cambia P-01; P-05 se rige por `CAMBIO-DISENO-006`.
5. Todo cambio se registra en `CAMBIO-DISENO-004` y `ITERACION-005`.
6. `applied` no equivale a `verified`.
7. No se inventan datos del negocio ni métricas; se marcan como supuesto.
8. No se genera software a partir de requisitos no aprobados.

## Relaciones

- Insight: `INSIGHT-002`
- Insight de alcance: `INSIGHT-003`
- Insight de brief y requisitos: `INSIGHT-004`
- Necesidad: `NECESIDAD-003`
- Necesidad de brief y requisitos: `NECESIDAD-004`
- Oportunidad: `OPORTUNIDAD-001`
- Oportunidad de brief y requisitos: `OPORTUNIDAD-002`
- Observación del PO: `FUENTE-003`
- Investigación documental: `FUENTE-004`
- Recomendaciones: `RECOMENDACION-001`–`004`
- Pantallas: `PANTALLAS-001`
- Fundamentos: `FUNDAMENTOS-001`
- Mapa navegacional: `MAPA-NAVEGACION-001`
- Prototipo: `PROTOTIPO-001`
- Iteración: `ITERACION-005`
- Guía de entrevista: `GUIA-ENTREVISTA-002`
- Consolidación de diseño: `CAMBIO-DISENO-006`
