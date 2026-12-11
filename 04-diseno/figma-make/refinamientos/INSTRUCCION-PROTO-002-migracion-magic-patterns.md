---
artifact_id: "INSTRUCCION-PROTO-002"
artifact_type: "figma_make_instruction"
title: "Migración y continuación del prototipo en Magic Patterns"
version: "1.0.0"
status: draft
operation_mode: update
target_tool: "magic_patterns"
source_foundations: "FUNDAMENTOS-001"
source_screens: "PANTALLAS-001"
source_navigation_map: "MAPA-NAVEGACION-001"
related_change: "CAMBIO-DISENO-003"
supersedes: null
source_prototype_id: "PROTOTIPO-001"
source_prototype_version: "0.1.0"
source_prototype_reference: ""
target_prototype_version: "0.1.0"
created_at: "2026-10-20T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-21T00:00:00Z"
copied_at: null
copied_by: null
external_result_reference: null

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history:
  - version: "1.0.0"
    changed_at: "2026-10-20T00:00:00Z"
    changed_by: "opencode"
    change_description: "Migración de la instrucción vigente a Magic Patterns sin cambios de diseño."
    previous_status: "draft"
  - version: "1.0.0"
    changed_at: "2026-10-21T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se añade la referencia a MAPA-NAVEGACION-001 y la verificación posterior mediante ANALISIS-PROTO."
    previous_status: "draft"
---

# Migración y continuación del prototipo en Magic Patterns

## Cómo usar este artefacto

1. La sección **Bloque copiable** está lista para pegar en Magic Patterns.
2. Copia solo lo que está entre `--- COPIAR DESDE AQUÍ ---` y `--- FIN ---`.
3. No copies la sección `NO COPIAR`: es el registro interno del cambio.
4. Antes de aprobar, verifica que el bloque no contenga IDs internos ni rutas del repositorio.
5. El cambio se aplica sobre el prototipo existente; no se reconstruye.

---

# Bloque copiable para Magic Patterns

--- COPIAR DESDE AQUÍ ---

# Actualización del prototipo en Magic Patterns — Migración y continuación

Trabaja sobre el prototipo existente de KOSMO en Magic Patterns. No lo reconstruyas ni crees una versión nueva.

## 1. Estado actual que debes conservar

- **Página principal de proyectos:** listado de proyectos, acceso a crear uno nuevo y continuar uno existente.
- **Workspace — Comprender el negocio:** etapa 1 del wizard, captura de la idea, popups de definición y confirmación.
- **Workspace — Lo que hará la aplicación:** etapa 2, actores, funcionalidades, alcance y requisitos.
- **Workspace — Validar el comportamiento:** etapa 3, escenarios, reglas y especificaciones.
- **Revisión final:** confirmación de preparación para implementación.
- **Navegación:** sidebar persistente, wizard de tres etapas, retornos y estados intermedios.
- **Panel de IA inferior:** chat simulado, propuestas, estados de carga y confirmación.
- **Sistema visual:** colores, tipografía, espaciado, radios, sombras y accesibilidad ya definidos.

## 2. Cambios solicitados

1. **Todo el prototipo:** migra la continuación del prototipo a Magic Patterns. Mantén el diseño, los contenidos y los flujos existentes; no rediseñes.
2. **Todo el prototipo:** deja la estructura preparada para recibir actualizaciones incrementales por texto, sin reconstruir pantallas ni duplicar componentes.
3. **Panel de IA y popups:** conserva los estados de propuesta, confirmación, error y pendiente tal como están definidos.

## 3. Dónde aplicarlo

- En todas las pantallas y overlays existentes.
- En la navegación y el wizard de tres etapas.
- En los popups de definición y en el panel de IA inferior.

## 4. Comportamiento esperado

- El prototipo debe seguir funcionando igual que la versión aprobada.
- Las cinco pantallas y los veinte overlays deben seguir siendo accesibles.
- Los estados de carga, guardado, validación y error deben conservarse.
- La navegación debe mantener los retornos y la conservación de datos.
- El panel de IA debe mantener sus estados y la confirmación humana antes de aplicar propuestas.

## 5. Qué no debes cambiar

- No rediseñes pantallas, colores, tipografía ni espaciado.
- No cambies textos, contenidos ni reglas de negocio.
- No agregues pantallas, funcionalidades ni flujos nuevos.
- No elimines estados, popups ni comportamientos existentes.
- No reconstruyas el prototipo desde cero.

## 6. Criterios de aceptación

- [ ] Las cinco pantallas principales siguen existiendo y son navegables.
- [ ] Los veinte overlays y paneles siguen disponibles.
- [ ] La navegación y el wizard de tres etapas funcionan igual.
- [ ] El panel de IA conserva sus estados y la confirmación humana.
- [ ] No se agregaron pantallas ni funcionalidades no solicitadas.
- [ ] El diseño visual coincide con la versión aprobada.

## 7. Entrega

- Actualiza solo la base necesaria para continuar en Magic Patterns.
- Conserva la navegación, los datos y los estados existentes.
- Al terminar, resume qué conservaste y confirma que no rediseñaste.

--- FIN ---

---

# NO COPIAR — Registro interno del cambio

## 1. Solicitud original

```text
Al final voy a ocupar el Magic Patterns, no el Figma Make porque tiene una mejor comprensión y está más centrado en el desarrollo de prototipos. Quiero seguir trabajando sobre el prototipo y tener constancia de los cambios.
```

## 2. Interpretación

La solicitud no pide un rediseño. Pide cambiar la herramienta de continuación y conservar el prototipo aprobado. El prompt debe permitir que Magic Patterns retome el estado actual y quede listo para refinamientos incrementales.

## 3. Supuestos y preguntas abiertas

- **Supuesto:** el diseño de las cinco pantallas y los veinte overlays es el vigente.
- **Pregunta abierta:** confirmar si el prototipo ya existe en Magic Patterns o si esta será su primera carga.
- **Pregunta abierta:** registrar la referencia externa del prototipo cuando esté disponible.

## 4. Alcance

| Elemento | Tipo | Acción |
|----------|------|--------|
| Página principal de proyectos | preserved | Conservar |
| Workspace — Comprender el negocio | preserved | Conservar |
| Workspace — Lo que hará la aplicación | preserved | Conservar |
| Workspace — Validar el comportamiento | preserved | Conservar |
| Revisión final | preserved | Conservar |
| Navegación y wizard | preserved | Conservar |
| Popups y panel de IA | preserved | Conservar |
| Instrucción de prototipado | affected | Nueva versión para Magic Patterns |

## 5. Registro de cambios

| Campo | Valor |
|-------|-------|
| **Cambio de diseño** | `CAMBIO-DISENO-003` |
| **Instrucción anterior** | No aplica (artefacto retirado) |
| **Instrucción nueva** | `INSTRUCCION-PROTO-002` v1.0.0 |
| **Prototipo objetivo** | `PROTOTIPO-001` v0.1.0 |
| **Herramienta** | Magic Patterns |
| **Estado** | draft |
| **Aprobación** | Pendiente |
| **Verificación** | Pendiente |

## 6. Verificación antes de aprobar

- [ ] El bloque copiable no contiene IDs internos.
- [ ] El bloque copiable no contiene rutas del repositorio.
- [ ] Se conservan las cinco pantallas y los veinte overlays.
- [ ] No se solicita reconstrucción ni rediseño.
- [ ] El `CAMBIO-DISENO-003` está registrado.
- [ ] La instrucción deja constancia de que no reemplaza una versión anterior disponible.

## Reglas

1. No reconstruir el prototipo.
2. No rediseñar pantallas.
3. No modificar elementos fuera del alcance.
4. No incluir IDs internos en el bloque copiable.
5. No inventar datos, pantallas ni comportamientos.
6. No marcar el cambio como aplicado sin ejecución humana.
7. No marcar el cambio como verificado sin confirmación humana.
8. Toda solicitud posterior debe registrarse en un nuevo `CAMBIO-DISENO`.
9. Tras aplicar y descargar el prototipo, ejecutar `/analizar-prototipo` y `/actualizar-navegacion`; `applied` no equivale a `verified`.
