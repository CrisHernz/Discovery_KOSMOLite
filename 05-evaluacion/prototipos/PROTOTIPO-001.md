---
artifact_id: "PROTOTIPO-001"
artifact_type: "prototype_record"
title: "Registro de prototipo — KOSMO v0.1"
version: "1.1.1"
status: draft
supersedes: null
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
source_foundations: "FUNDAMENTOS-001"
source_screens: ["PANTALLAS-001"]
source_instruction_id: "INSTRUCCION-PROTO-002"
source_instruction_version: "1.0.0"
source_change_id: null
source_snapshot_id: "SNAPSHOT-PROTO-20261026-024855"
source_snapshot_hash: "85baf246839533a9251a67f8153fe206e27d05f54b432591e38720c249f8619f"
prototype_context_id: "ANALISIS-PROTO-001"
prototype_context_status: pending_approval
route_verification_status: pending
external_reference: "[Pendiente — agregar enlace de Figma Make/Magic Patterns]"
external_tool: "Figma Make"
external_created_at: null
confirmed_by: null
confirmed_at: null
sources: ["FUNDAMENTOS-001", "PANTALLAS-001", "INSTRUCCION-PROTO-002", "STORY-MAP-001", "MVP", "MAPA-NAVEGACION-001", "SNAPSHOT-PROTO-20261026-024855"]
related_artifacts: ["FUNDAMENTOS-001", "PANTALLAS-001", "INSTRUCCION-PROTO-002", "STORY-MAP-001", "MVP", "PLAN-PRUEBA-001", "MAPA-NAVEGACION-001", "ANALISIS-PROTO-001", "SNAPSHOT-PROTO-20261026-024855"]
tags: ["evaluacion", "prototipo", "KOSMO", "MVP"]

modified_elements: []
preserved_elements: []

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history:
  - version: "1.1.0"
    changed_at: "2026-10-26T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se registra el snapshot SNAPSHOT-PROTO-20261026-024855 y las observaciones estructurales de ANALISIS-PROTO-001; la verificación visual y la aprobación siguen pendientes."
    previous_status: "draft"
---

# Registro de prototipo — KOSMO v0.1

## 1. Identificación

- **ID:** `PROTOTIPO-001`
- **Nombre:** KOSMO MVP v0.1
- **Versión del prototipo:** 0.1.0
- **Fecha de registro:** 2026-09-08
- **Supersedes:** N/A (primer registro)

## Nota de vigencia y siguiente actualización

> **Nota (2026-11-07):** este registro describe `PROTOTIPO-001` v0.1.0, base de `SESION-PRUEBA-001`. No incluye roadmap de módulos, detalle de requisitos EARS ni vista previa. El cambio propuesto `CAMBIO-DISENO-005` y la instrucción `INSTRUCCION-PROTO-003` apuntan a `PROTOTIPO-002` v0.2.0, que todavía no se ha generado. No usar este prototipo como evidencia del flujo nuevo; se requiere una nueva exportación, snapshot y `ANALISIS-PROTO-002`.

## 2. Origen

- **Fundamentos de origen:** `FUNDAMENTOS-001` v0.1.1
- **Pantallas de origen:** `PANTALLAS-001` v1.0.0
- **Instrucción utilizada:** `INSTRUCCION-PROTO-002` v1.0.0
- **Operación de instrucción:** `create`
- **Cambio relacionado:** N/A (creación inicial)
- **Herramienta:** Figma Make
- **Snapshot de fuente:** `SNAPSHOT-PROTO-20261026-024855` (`85baf246839533a9251a67f8153fe206e27d05f54b432591e38720c249f8619f`), export ZIP de 25 archivos y 290311 bytes

## 3. Referencia externa

- **Enlace o ID:** [Pendiente — el export ZIP está disponible, pero no se confirmó la URL de Figma Make]
- **Dispositivo de acceso:** Desktop (declarado)
- **Navegador o app:** [Pendiente verificación visual]

## 4. Contexto de generación

- **Fecha de generación:** [Pendiente — fecha real de ejecución de INSTRUCCION-PROTO-002 en Figma Make]
- **Generado por:** [Pendiente — nombre o rol quien ejecutó]
- **Confirmado por:** [Pendiente — nombre o rol quien verificó. La confirmación no equivale a validación de usabilidad]
- **Snapshot capturado:** 2026-10-26T02:48:55.598Z
- **Análisis estructural:** `ANALISIS-PROTO-001` v0.2.0, pendiente de aprobación

## 5. Elementos modificados (solo para `update`)

N/A — creación inicial.

## 6. Elementos preservados (solo para `update`)

N/A — creación inicial.

## 7. Pantallas esperadas vs. observadas

| Pantalla | Esperada | Observada | Estado |
|----------|----------|-----------|--------|
| Página principal de proyectos | P-01 | `PANTALLA-PROTO-001` (`Home`) | observed_by_code |
| Workspace — Comprender el negocio | P-02 | `PANTALLA-PROTO-002`; edición inline, sin popups O-05/O-09 | observed_with_differences |
| Workspace — Lo que hará la aplicación | P-03 | `PANTALLA-PROTO-003`; actores, funcionalidades, requisitos y alcance | observed_by_code |
| Workspace — Validar el comportamiento | P-04 | `PANTALLA-PROTO-004`; secciones estáticas, sin formularios específicos | observed_with_differences |
| Revisión final | P-05 | `OVL-016`; modal, no pantalla independiente | implemented_as_overlay |

**Total esperado:** 5 pantallas principales y 20 overlays/paneles — `PANTALLAS-001` y `INSTRUCCION-PROTO-002` cubren las historias del MVP.
**Total observado por código:** 4 pantallas, 18 overlays/paneles y 0 rutas URL. La verificación visual sigue pendiente.

## 7.1 Contexto estructural del prototipo

- **Análisis estructural:** `ANALISIS-PROTO-001` v0.2.0
- **Estado:** completed, pendiente de aprobación
- **Snapshot analizado:** `SNAPSHOT-PROTO-20261026-024855` + `85baf246839533a9251a67f8153fe206e27d05f54b432591e38720c249f8619f`
- **Mapa navegacional:** `MAPA-NAVEGACION-001` (propuesto; reconciliación documentada, actualización pendiente)
- **Rutas URL verificadas:** 0
- **Rutas URL inferidas:** 0
- **Transiciones por estado:** 21 principales

| Pantalla esperada | `PANTALLAS` | `PANTALLA-PROTO` observada | Estado |
|-------------------|--------|------------------|--------|
| P-01 Página principal de proyectos | `PANTALLAS-001` | `PANTALLA-PROTO-001` | observed |
| P-02 Workspace — Comprender el negocio | `PANTALLAS-001` | `PANTALLA-PROTO-002` | observed_with_differences |
| P-03 Workspace — Lo que hará la aplicación | `PANTALLAS-001` | `PANTALLA-PROTO-003` | observed |
| P-04 Workspace — Validar el comportamiento | `PANTALLAS-001` | `PANTALLA-PROTO-004` | observed_with_differences |
| P-05 Revisión final | `PANTALLAS-001` | `OVL-016` | observed_as_overlay |

**Limitación:** no se ejecutó el prototipo ni se verificó visualmente. Las observaciones son estructurales (`observed_by_code`), no `verified`. `ANALISIS-PROTO` no valida usabilidad ni fidelidad visual. `MAPA-NAVEGACION` sigue propuesto.

## 8. Stories cubiertas

| Story | Esperada | Cobertura aparente | Estado |
|-------|----------|-------------------|--------|
| HISTORIA-001 | Describir idea en lenguaje natural | [Pendiente verificación] | pending_verification |
| HISTORIA-002 | Confirmación de idea entendida | [Pendiente verificación] | pending_verification |
| HISTORIA-003 | Preguntas solo cuando es ambiguo | [Pendiente verificación] | pending_verification |
| HISTORIA-004 | Definir público objetivo | [Pendiente verificación] | pending_verification |
| HISTORIA-005 | Definir problema que resuelve | [Pendiente verificación] | pending_verification |
| HISTORIA-006 | Resumen de lo entendido | [Pendiente verificación] | pending_verification |
| HISTORIA-007 | Definir qué hará el usuario | [Pendiente verificación] | pending_verification |
| HISTORIA-008 | Visualización de requisitos | [Pendiente verificación] | pending_verification |
| HISTORIA-009 | Corrección de requisitos | [Pendiente verificación] | pending_verification |
| HISTORIA-010 | Generar especificaciones técnicas | [Pendiente verificación] | pending_verification |
| HISTORIA-012 | Generar código funcional | [Pendiente verificación] | pending_verification |
| HISTORIA-013 | Vista previa del producto funcional | [Pendiente verificación] | pending_verification |

**Nota:** `ANALISIS-PROTO` no evalúa cobertura de historias. El código sugiere presencia de flujos para HISTORIA-001–HISTORIA-010, pero no se verificó su comportamiento ni su correspondencia con `STORY-MAP-001`; todas las stories siguen en `pending_verification`.

## 9. Stories ausentes

| Story | Razón aparente |
|-------|---------------|
| HISTORIA-011 | Fuera de MVP (excluida en MVP) |
| HISTORIA-014 | Fuera de MVP (excluida en MVP) |
| HISTORIA-015 | Fuera de MVP (excluida en MVP) |

## 10. Estados observados

| Estado | Esperado | Observado | Notas |
|--------|----------|-----------|-------|
| Sidebar persistente | Sí | observed_by_code | Proyectos, proyecto activo y usuario; el ítem de proyecto no navega |
| Wizard de tres etapas | Sí | observed_by_code | Etapa actual visible; no es interactivo |
| Botón "Continuar" funcional | Sí | observed_by_code | Avanza con guardas; en Etapa 2 abre `OVL-010`; en Etapa 3 abre `OVL-016` |
| Botón "IA" funcional | Sí | observed_by_code | Abre `OVL-008` |
| Formularios en popups | Sí | partial | Etapa 1 usa edición inline; Etapa 2 usa modales/drawer |
| Documento por etapa | Sí | observed_by_code | Secciones con estado; Etapa 3 es estática |
| Panel de IA con índice | Sí | observed_with_differences | `AiDrawer` no incluye índice; tiene modos preguntar/tarea |

## 11. Componentes observados

| Componente | Esperado | Observado |
|------------|----------|-----------|
| Sidebar persistente | Sí | observed_by_code |
| Wizard de etapas | Sí | observed_by_code |
| Documento de etapa | Sí | observed_by_code |
| Popup de formulario | Sí | partial: Etapa 2 usa modales; Etapa 1 usa edición inline |
| Panel de IA inferior | Sí | observed_by_code: `AiDrawer` lateral |
| Tarjeta de propuesta | Sí | observed_by_code: `task-proposal` |
| Aviso de impacto | Sí | observed_by_code: `OVL-017` toast; salto sin guardas |

## 12. Tokens aparentemente utilizados

- [ ] Colores de `FUNDAMENTOS-001` — [Pendiente verificación]
- [ ] Tipografía Inter — [Pendiente verificación]
- [ ] Espaciados de `FUNDAMENTOS-001` — [Pendiente verificación]
- [ ] Radios (0.5rem inputs/botones, 0.75rem tarjetas/popups/drawer) — [Pendiente verificación]

## 13. Accesibilidad

- [ ] Alternativa de texto en imágenes — [Pendiente verificación]
- [ ] Contraste verificado — [Pendiente verificación]
- [ ] Navegación por teclado — [Pendiente verificación]
- [ ] Lectores de pantalla — [Pendiente verificación]
- **Nota:** La accesibilidad está todavía sin verificar formalmente.

## 14. Diferencias observadas por código

| Elemento | Esperado | Observado | Impacto |
|----------|----------|-----------|---------|
| Edición de Etapa 1 | Popups O-05/O-09 | Edición inline del documento | Diferencia de interacción |
| Etapa 3 | Formularios de escenario/regla/especificación | Secciones estáticas con edición genérica | Funciones específicas ausentes |
| P-05 Revisión final | Pantalla o popup final | `OVL-016` modal, abierto también desde Etapa 2 | Diferencia de navegación |
| Proyecto nuevo | Proyecto persistido en Home | No se agrega a la lista; se abre “Barbería” | Flujo incompleto |
| Datos del proyecto | Nombre y contenido coherentes | “Ferretería” con contenido de barbería | Inconsistencia de contenido |
| Panel de IA | Índice y documento | Sin índice; modos preguntar/tarea | Diferencia de estructura |
| Historial | Desde el panel IA | Desde el header del workspace | Diferencia de acceso |
| Aviso de impacto | Confirmación antes de cambiar de etapa | “Revisar ahora” salta a Etapa 3 sin guardas | Riesgo de pérdida de contexto |
| Confirmación de descarte | O-19 | No implementada | Vacío de diseño |

## 15. Limitaciones conocidas

- El prototipo no ha sido verificado visualmente ni ejecutado — las observaciones son `observed_by_code`, no `verified`
- INSTRUCCION-PROTO-002 es la instrucción; no se ha confirmado que Figma Make la haya aplicado correctamente
- `ANALISIS-PROTO-001` está completo pero pendiente de aprobación; `MAPA-NAVEGACION-001` sigue propuesto y sin actualizar
- La accesibilidad no ha sido evaluada
- El prototipo no incluye backend, autenticación real, pagos ni notificaciones
- El prototipo no genera código de producto real — representa el flujo visual
- Las referencias visuales del moodboard archivado no se incluyen en el prototipo

## 16. Incidentes de generación

| Incidente | Descripción | Impacto |
|-----------|-------------|---------|
| No verificado | No se identificaron incidentes de generación en el snapshot | Sin impacto conocido |
| Ingesta | El ZIP estaba dentro de `04-diseno/prototipo-descargado/fuente/`, ruta rechazada por `prototype-intake` | Resuelto copiando el ZIP a temp; snapshot creado |

## 17. Elementos faltantes

- Verificación humana del enlace de Figma Make/Magic Patterns
- Confirmación visual de las 4 pantallas y los 18 overlays observados
- Formularios específicos de escenario, regla y especificación en Etapa 3
- Persistencia del proyecto nuevo y coherencia de sus datos
- Confirmación de descarte O-19 y aviso de impacto O-20
- Verificación visual de colores, tipografía y tokens de `FUNDAMENTOS-001`
- Verificación de accesibilidad básica (contraste, foco, teclado)

## 18. Preguntas abiertas

1. ¿La edición inline de la Etapa 1 sustituye intencionalmente a los popups O-05/O-09?
2. ¿La Etapa 3 se completará con formularios específicos o se mantendrá como documento estático?
3. ¿El proyecto nuevo debe persistirse en Home con su nombre y contexto?
4. ¿La revisión final debe ser una pantalla independiente o un modal?
5. ¿Los colores y la tipografía de `FUNDAMENTOS-001` se aplicaron correctamente?
6. ¿El panel de IA debe incluir un índice del documento?
7. ¿El aviso de impacto debe confirmar antes de saltar a otra etapa?

## 19. Confirmación

- [ ] Referencia externa verificada
- [x] Análisis estructural (`ANALISIS-PROTO-001`) registrado (pendiente de aprobación)
- [x] Pantallas observadas mapeadas a `PANTALLAS-001`
- [x] Rutas de `ANALISIS-PROTO` reconciliadas con `MAPA-NAVEGACION-001` (actualización pendiente)
- [x] Pantallas observadas coinciden con las esperadas o las diferencias están documentadas
- [ ] Stories aparentemente cubiertas identificadas
- [x] Limitaciones documentadas
- [ ] Aprobado por: [Nombre o rol]

**Nota:** Esta confirmación registra que el prototipo fue registrado correctamente. No equivale a validación de usabilidad ni a verificación de que el prototipo es funcional.

## Reglas

1. No afirmar cobertura validada mediante inspección superficial.
2. Usar expresiones como `declared`, `observed` o `pending_verification`.
3. No marcar automáticamente una story como cubierta.
4. No asumir componentes nativos de Figma Make o Magic Patterns.
5. No confundir referencia externa con archivo disponible.
6. No almacenar credenciales.
7. No marcar como aprobado sin revisión humana.
8. Registrar no equivale a validar.
9. `PROTOTIPO-001` no se sobrescribe; una actualización genera una nueva versión o registro `PROTOTIPO-002`.
10. La nueva versión referencia el prototipo base, el CAMBIO-DISENO y la nueva INSTRUCCION-PROTO.
11. Registra qué elementos fueron modificados y cuáles preservados.
12. Mantiene el estado `pending_verification` hasta que una persona revise el resultado.
13. No considerar el cambio validado solamente porque la herramienta lo aplicó.
14. `applied` no equivale a `verified`.
15. `ANALISIS-PROTO` es de solo lectura y no valida usabilidad.
16. No afirmar que una ruta existe sin `ANALISIS-PROTO` o verificación visual.
17. Cada snapshot analizado genera un `ANALISIS-PROTO` nuevo; no se reutiliza el anterior.

## Relaciones

- Fundamentos: `FUNDAMENTOS-001`
- Pantallas: `PANTALLAS-001`
- Instrucción: `INSTRUCCION-PROTO-002`
- Mapa navegacional: `MAPA-NAVEGACION-001`
- Contexto estructural: `ANALISIS-PROTO-001`
- Snapshot de fuente: pendiente (`SNAPSHOT-PROTO-NNN`)
- Cambio: `CAMBIO-DISENO-003` (migración a Figma Make/Magic Patterns)
- Supersedes: N/A
- Pantallas: P-01 a P-05 y overlays O-01 a O-20
- Stories: HISTORIA-001 a HISTORIA-013 (12 stories MVP)
- Plan de evaluación: `PLAN-PRUEBA-001`
