# 06 — Referencia consolidada de contexto

## Identidad del contexto

| Campo | Valor |
|-------|-------|
| Proyecto | KOSMO |
| Prototipo | `PROTOTIPO-001` |
| Snapshot | `SNAPSHOT-PROTO-20261026-024855` |
| Tipo | Export ZIP de Figma Make |
| Fecha de captura | 2026-10-26T02:48:55.598Z |
| Análisis | Estructural, solo lectura |
| Modo | `design_baseline` |
| Alcance | `full` sobre el código; sin inspección visual |

## Tecnologías

- React 19.
- React DOM 19.
- Vite 8.
- TypeScript 5.7.
- Tailwind CSS 4.
- oxfmt.
- Plugins de Figma Make.
- Sin router.

## Pantallas

| ID | Nombre | Componente | Ruta | `PANTALLAS` esperada |
|----|--------|------------|------|-----------------|
| `PANTALLA-PROTO-001` | Página principal de proyectos | `Home` | `null` | P-01 |
| `PANTALLA-PROTO-002` | Comprender el negocio | `Workspace` + `StageOneDocument` | `null` | P-02 |
| `PANTALLA-PROTO-003` | Lo que hará la aplicación | `Workspace` + `StageTwoDocument` | `null` | P-03 |
| `PANTALLA-PROTO-004` | Validar el comportamiento | `Workspace` + secciones estáticas | `null` | P-04 |

## Overlays principales

| ID | Nombre | Tipo | Base |
|----|--------|------|------|
| `OVL-001` | Nombre del proyecto | Modal | `PANTALLA-PROTO-001` |
| `OVL-002` | Idea | Modal | `PANTALLA-PROTO-001` |
| `OVL-003` | Aclaración | Modal | `PANTALLA-PROTO-001` |
| `OVL-004` | Confirmación de idea | Modal | `PANTALLA-PROTO-001` |
| `OVL-005` | Cuenta | Modal | `PANTALLA-PROTO-001` |
| `OVL-006` | Editar nombre de proyecto | Modal | `PANTALLA-PROTO-001` |
| `OVL-007` | Eliminar proyecto | Modal | `PANTALLA-PROTO-001` |
| `OVL-008` | Asistente KOSMO | Drawer | `PANTALLA-PROTO-002`–`PANTALLA-PROTO-004` |
| `OVL-009` | Historial | Modal | `PANTALLA-PROTO-002`–`PANTALLA-PROTO-004` |
| `OVL-010` | Resumen de salud | Modal | `PANTALLA-PROTO-003` |
| `OVL-011` | Requisitos | Drawer | `PANTALLA-PROTO-003` |
| `OVL-012` | Alcance del MVP | Modal | `PANTALLA-PROTO-003` |
| `OVL-013` | Actor / funcionalidad / requisito | Modal | `PANTALLA-PROTO-003` |
| `OVL-014` | Eliminar funcionalidad | Modal | `PANTALLA-PROTO-003` |
| `OVL-015` | Editar sección | Modal | `PANTALLA-PROTO-004` |
| `OVL-016` | Revisión final | Modal | `PANTALLA-PROTO-003`–`PANTALLA-PROTO-004` |
| `OVL-017` | Aviso de impacto | Toast | `PANTALLA-PROTO-002`–`PANTALLA-PROTO-004` |
| `OVL-018` | Progreso por actor | Popover | `PANTALLA-PROTO-003` |

## Componentes compartidos

`Icon`, `Button`, `Field`, `MarkdownEditor`, `Status`, `DocumentStatusSelect`, `Modal`, `Logo`, `Sidebar`, `AiDrawer`, `RenderedMarkdown`, `InlineMarkdown`.

## Transiciones clave

- `Home` → proyecto nuevo → `PANTALLA-PROTO-002`.
- `Home` → “Abrir” → `PANTALLA-PROTO-003`.
- `PANTALLA-PROTO-002` → “Continuar” (documento aprobado) → `PANTALLA-PROTO-003`.
- `PANTALLA-PROTO-003` → “Continuar” → `OVL-010` → `PANTALLA-PROTO-004`.
- `PANTALLA-PROTO-004` → “Revisar preparación” → `OVL-016`.
- Cualquier vista del workspace → `OVL-008` / `OVL-009`.
- `PANTALLA-PROTO-003` → `OVL-011` / `OVL-012` / `OVL-013`.

## Estado de datos

- Datos simulados en memoria.
- Sin API, autenticación, base de datos ni persistencia entre recargas.
- Proyecto inicial: “Ferretería” con descripción de barbería.
- Sidebar y header del workspace usan el nombre fijo “Barbería”.
- El flujo de proyecto nuevo no agrega un proyecto a la lista.

## Reconciliación resumida

- `P-01`: implementada como `PANTALLA-PROTO-001`.
- `P-02`: implementada, pero con edición inline en lugar de popups O-05/O-09.
- `P-03`: implementada con actores, funcionalidades, alcance y requisitos.
- `P-04`: implementada con secciones estáticas; faltan altas/edición específicas de escenarios, reglas y especificaciones.
- `P-05`: implementada como modal `OVL-016`, no como pantalla independiente.
- `O-01`–`O-04`, `O-06`, `O-08`, `O-10`, `O-11`, `O-14`, `O-16`–`O-18`: presentes con variantes.
- `O-05`, `O-07`, `O-09`, `O-12`, `O-13`, `O-19`, `O-20`: ausentes o parcialmente representados.

## Referencias

- `00-overview.md`
- `01-project-structure.md`
- `02-screen-inventory.md`
- `03-component-hierarchy.md`
- `04-navigation-structure.md`
- `05-navigation-diagrams.md`
- `07-uncertainties.md`
- `data/prototype-context.json`
- `_snapshot.md` del snapshot `SNAPSHOT-PROTO-20261026-024855`
