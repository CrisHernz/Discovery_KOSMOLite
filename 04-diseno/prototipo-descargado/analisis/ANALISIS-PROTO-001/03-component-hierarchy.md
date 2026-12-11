# 03 — Jerarquía y reutilización de componentes

## 3.1 Componentes compartidos

| Componente | Archivo | Uso | Evidencia |
|------------|---------|-----|-----------|
| `Icon` | `src/App.tsx:5-121` | Iconografía SVG en línea; conjunto cerrado de nombres | Confirmado por código |
| `Button` | `src/App.tsx:123-151` | Botones primario, secundario, ghost y soft | Confirmado por código |
| `Field` | `src/App.tsx:153-188` | Campo de texto y textarea con etiqueta y ayuda | Confirmado por código |
| `MarkdownEditor` | `src/App.tsx:190-277` | Editor Markdown con barra de formato y pantalla completa | Confirmado por código |
| `Status` | `src/App.tsx:279-293` | Insignia de estado confirmado/pending/error | Confirmado por código |
| `DocumentStatusSelect` | `src/App.tsx:294-331` | Selector “En revisión” / “Aprobado” | Confirmado por código |
| `Modal` | `src/App.tsx:465-502` | Diálogo base con cabecera, cuerpo y pie | Confirmado por código |
| `Logo` | `src/App.tsx:444-463` | Marca KOSMO | Confirmado por código |
| `Sidebar` | `src/App.tsx:850-892` | Navegación lateral del workspace y colapso | Confirmado por código |
| `AiDrawer` | `src/App.tsx:895-1102` | Asistente KOSMO con modos preguntar/tarea y propuesta | Confirmado por código |
| `RenderedMarkdown` | `src/App.tsx:1122-1167` | Render de encabezados, listas y formato inline | Confirmado por código |
| `InlineMarkdown` | `src/App.tsx:1103-1120` | Render de negrilla, cursiva y subrayado | Confirmado por código |

## 3.2 Jerarquía de `PANTALLA-PROTO-001` — Home

```text
App
└── Home
    ├── header.home-header
    │   ├── Logo
    │   └── avatar (botón de cuenta)
    ├── main.home-main
    │   ├── welcome-row
    │   │   └── Button “Nuevo proyecto”
    │   ├── continue-card
    │   │   └── Button “Abrir”
    │   ├── home-tools
    │   │   ├── búsqueda de proyectos
    │   │   └── filtro por estado
    │   ├── project-grid
    │   │   ├── new-card
    │   │   └── project-card
    │   │       ├── menú de proyecto
    │   │       └── progreso segmentado
    │   └── how-it-works
    ├── Modal editar nombre
    ├── Modal eliminar proyecto
    └── project-toast
```

## 3.3 Jerarquía de `PANTALLA-PROTO-002` a `PANTALLA-PROTO-004` — Workspace

```text
App
└── Workspace
    ├── Sidebar
    │   ├── Logo
    │   └── navegación de proyectos
    ├── workspace-main
    │   ├── header.workspace-header
    │   │   ├── título “Barbería”
    │   │   ├── “Historial”
    │   │   ├── “Abrir asistente”
    │   │   └── avatar
    │   ├── wizard-wrap
    │   │   └── 3 wizard-step
    │   ├── main.document-shell
    │   │   ├── stage-navigation
    │   │   ├── document-head
    │   │   │   └── stage-progress / progress-popover
    │   │   ├── notice (solo etapa 2)
    │   │   └── document-layout
    │   │       ├── stage-index
    │   │       └── document-column
    │   │           ├── StageOneDocument (stage 0)
    │   │           ├── StageTwoDocument (stage 1)
    │   │           └── document-sections (stage 2)
    ├── AiDrawer
    ├── RequirementsDrawer
    ├── Modal de salud de etapa
    ├── Modal de historial
    ├── Modal de edición de sección
    ├── ScopeReviewModal
    ├── Modal de entidad
    ├── Modal de revisión final
    └── impact-toast
```

## 3.4 Componentes de documentos

### `StageOneDocument`

- Encabezado con “Documento del negocio”, estado y botón editar.
- Modo lectura: `RenderedMarkdown`.
- Modo edición: `MarkdownEditor` y guardado.
- No usa popup para editar; la edición es inline en el documento.

### `StageTwoDocument`

- Lista de actores plegables.
- Estados de actor: sugerido o confirmado.
- Flujo interno: pregunta de capacidades → segmentación → confirmación.
- Tarjetas de funcionalidad con salud de requisitos.
- `RequirementsDocument` dentro del drawer de requisitos.
- `ScopeReviewModal` para el alcance del MVP.

### `PANTALLA-PROTO-004` — secciones estáticas

- `stageContent[2]` contiene “Escenarios principales”, “Reglas y excepciones”, “Especificaciones” y “Preparación para implementar”.
- Cada sección se edita con el modal genérico `editing`. El modal conserva una rama `stage === 0` con `MarkdownEditor`, pero en el flujo actual solo se abre desde la etapa 2, por lo que usa `Field` multilínea.
- No hay componentes específicos para escenarios, reglas o especificaciones.

## 3.5 Reutilización

- `Button`, `Field`, `Modal` y `Status` se reutilizan en todas las vistas.
- `MarkdownEditor` se reutiliza en el documento del negocio, el documento de requisitos y la edición genérica.
- `Sidebar` y el shell del workspace son compartidos por las tres etapas.
- `StageTwoDocument` es el componente más grande y concentra actores, funcionalidades, requisitos y alcance.
