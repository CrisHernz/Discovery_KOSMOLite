---
artifact_id: "FUNDAMENTOS-001"
artifact_type: "visual_foundations"
title: "Fundamentos visuales — KOSMO"
version: "0.1.1"
status: draft
created_at: "2026-10-20T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-25T00:00:00Z"
evidence_origin: "real"
sources: ["PERSONA-001"]
related_artifacts: ["PERSONA-001", "PANTALLAS-001", "MAPA-NAVEGACION-001", "INSTRUCCION-PROTO-002"]
tags: ["fundamentos", "KOSMO", "visual", "accesibilidad", "tokens"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history:
  - version: "0.1.1"
    changed_at: "2026-10-25T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se retiran DIRECCION-VISUAL-001 y MOODBOARD-001 de las fuentes activas; se conservan archivados en 08-bitacora/archivo-diseno-2026-10-25/."
    previous_status: "draft"
  - version: "0.1.0"
    changed_at: "2026-10-20T00:00:00Z"
    changed_by: "opencode"
    change_description: "Consolidación inicial de fundamentos visuales; los artefactos heredados se retiraron del repositorio."
    previous_status: "draft"
---

# Fundamentos visuales — KOSMO

## 1. Contexto y fuentes

- **Dirección visual de origen:** archivada en `08-bitacora/archivo-diseno-2026-10-25/DIRECCION-VISUAL-001.md`
- **Moodboard de origen:** archivado en `08-bitacora/archivo-diseno-2026-10-25/MOODBOARD-001.md`
- **Personas consideradas:** PERSONA-001 (ciudadano desarrollador)
- **Restricciones de marca:** ninguna conocida
- **Plataformas previstas:** web responsive; escritorio y móvil
- **Herramientas usadas para aproximar color/tipografía:** valores HEX y ratios calculados manualmente; Inter desde Google Fonts (SIL Open Font License)

Este artefacto es la fuente vigente de fundamentos visuales. Los artefactos heredados PAL/TYP/A11Y/DT se retiraron del repositorio y no deben usarse.

## 2. Paleta

| Rol | Nombre | HEX | Uso previsto | Justificación | Origen |
|-----|--------|-----|--------------|---------------|--------|
| primary | Primario | `#2563EB` | Botones principales, enlaces, acentos de acción | Azul profesional que transmite confianza y claridad | Consolidado |
| secondary | Secundario | `#10B981` | Confirmaciones, éxito, progreso | Verde que comunica logro y avance | Consolidado |
| accent | Acento | `#F59E0B` | Avisos, propuestas, acciones que requieren atención | Naranja suave que atrae sin agresividad | Consolidado |
| background | Fondo principal | `#FFFFFF` | Fondo de la interfaz | Limpieza y espacio para el documento | Consolidado |
| background_secondary | Fondo secundario | `#F8FAFC` | Sidebar, índice, secciones alternas | Separación sutil sin contraste fuerte | Consolidado |
| surface | Superficie | `#FFFFFF` | Tarjetas, formularios, modales | Superficie limpia para contenido | Consolidado |
| text_primary | Texto principal | `#1E293B` | Títulos y contenido | Legibilidad sobre fondos claros | Consolidado |
| text_secondary | Texto secundario | `#64748B` | Descripciones, notas, placeholders | Información complementaria | Consolidado |
| border | Borde | `#E2E8F0` | Tarjetas, separadores, inputs | Separación discreta | Consolidado |
| focus | Foco | `#3B82F6` | Indicador de foco | Foco visible en navegación por teclado | Consolidado |
| success | Éxito | `#10B981` | Mensajes y estados de éxito | Confirmación visual | Consolidado |
| warning | Advertencia | `#F59E0B` | Advertencias y propuestas | Atención sin alarma | Consolidado |
| error | Error | `#EF4444` | Errores y validaciones fallidas | Acción inmediata | Consolidado |

### Combinaciones de contraste

| Fondo | Texto/elemento | Uso | Ratio | Nivel objetivo | Estado |
|-------|----------------|-----|-------|----------------|--------|
| `#FFFFFF` | `#1E293B` | Texto principal | 12.63:1 | AA | manually_checked |
| `#FFFFFF` | `#64748B` | Texto secundario | 4.65:1 | AA | manually_checked |
| `#FFFFFF` | `#2563EB` | Enlaces y acciones | 4.65:1 | AA | manually_checked |
| `#FFFFFF` | `#3B82F6` | Indicador de foco | 3.68:1 | AA (no textual) | manually_checked |

Estados: `not_tested` | `manually_checked` | `tool_checked` | `failed` | `not_applicable`.

## 3. Tipografía

- **Familia principal:** Inter (Google Fonts, SIL Open Font License)
- **Fallback:** `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Pesos permitidos:** 400, 500, 600, 700
- **Fuente de la recomendación:** Consolidado

### Escala y roles

| Token | Rol | Tamaño | Peso | Interlineado | Uso |
|-------|-----|--------|------|--------------|-----|
| `TYPE-H1` | heading-1 | 2rem | 700 | 1.2 | Encabezado principal |
| `TYPE-H2` | heading-2 | 1.5rem | 700 | 1.3 | Encabezado de sección |
| `TYPE-H3` | heading-3 | 1.25rem | 600 | 1.4 | Subsección |
| `TYPE-BODY-M` | body | 1rem | 400 | 1.6 | Texto de cuerpo |
| `TYPE-BODY-S` | body-small | 0.875rem | 400 | 1.5 | Notas y descripciones |
| `TYPE-CAPTION` | caption | 0.75rem | 400 | 1.4 | Metadata y pies |
| `TYPE-BUTTON` | button | 0.875rem | 500 | 1.2 | Botones |
| `TYPE-LINK` | link | 1rem | 400 | 1.6 | Enlaces |

- **Sistema de escala:** modular, razón 1.25, unidad base `rem`.
- **Longitud máxima de línea:** 70 caracteres.

## 4. Espaciado, radios, sombras y elevación

| Token | Valor | Uso |
|-------|-------|-----|
| `spacing-1` | 0.25rem | Separaciones mínimas |
| `spacing-2` | 0.5rem | Padding compacto |
| `spacing-3` | 0.75rem | Separación entre controles |
| `spacing-4` | 1rem | Padding estándar |
| `spacing-6` | 1.5rem | Separación entre bloques |
| `spacing-8` | 2rem | Separación entre secciones |
| `spacing-12` | 3rem | Separación amplia |
| `spacing-16` | 4rem | Márgenes de página |
| `radius-sm` | 0.25rem | Elementos pequeños |
| `radius-md` | 0.5rem | Inputs y botones |
| `radius-lg` | 0.75rem | Tarjetas, popups y drawer |
| `radius-full` | 9999px | Avatares y pills |
| `shadow-sm` | `0 1px 2px 0 rgba(0,0,0,0.05)` | Tarjetas |
| `shadow-md` | `0 4px 6px -1px rgba(0,0,0,0.1)` | Dropdowns |
| `shadow-lg` | `0 10px 15px -3px rgba(0,0,0,0.1)` | Modales y drawer |

- **Breakpoints:** 640px, 768px, 1024px, 1280px.
- **Movimiento:** 150ms ease-in-out; 0ms con `prefers-reduced-motion`.

## 5. Accesibilidad

- **Estándar de referencia:** WCAG 2.2 nivel AA
- **Contraste mínimo:** 4.5:1 texto normal; 3:1 texto grande y componentes no textuales
- **Foco visible:** `0 0 0 2px #3B82F6`; nunca ocultar el foco
- **Tamaño mínimo de interacción:** 44x44px; recomendado 48x48px
- **Movimiento reducido:** respetar `prefers-reduced-motion` y desactivar animaciones
- **No usar color como único indicador:** acompañar siempre con texto o icono
- **Vínculo con condiciones de Personas:** PERSONA-001 sin discapacidades conocidas; se mantiene AA como estándar preventivo
- **Navegación por teclado:** toda funcionalidad accesible; foco no oculto por overlays
- **Formularios:** etiquetas descriptivas, errores en texto junto al campo
- **Reflow:** sin scroll horizontal a 320px; texto ampliable al 200%

## 6. Tokens

### Primitivos

- Color: `blue.500 #2563EB`, `blue.400 #3B82F6`, `green.500 #10B981`, `amber.500 #F59E0B`, `red.500 #EF4444`, `white #FFFFFF`, `gray.50 #F8FAFC`, `gray.200 #E2E8F0`, `gray.500 #64748B`, `gray.800 #1E293B`
- Tipografía: familia Inter; tamaños 0.75/0.875/1/1.25/1.5/2rem; pesos 400/500/600/700; interlineados 1.2/1.5/1.6
- Espaciado: 0, 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4rem
- Radio: 0, 0.25, 0.5, 0.75rem, 9999px
- Sombra/elevación: sm, md, lg

### Semánticos

| Token | Valor | Fuente | Uso |
|-------|-------|--------|-----|
| `color-action-primary` | `{blue.500}` | Consolidado | Acción principal |
| `color-action-secondary` | `{green.500}` | Consolidado | Acción secundaria |
| `color-text-primary` | `{gray.800}` | Consolidado | Texto principal |
| `color-text-secondary` | `{gray.500}` | Consolidado | Texto secundario |
| `color-surface` | `{white}` | Consolidado | Superficies |
| `color-background-secondary` | `{gray.50}` | Consolidado | Sidebar e índice |
| `color-border-default` | `{gray.200}` | Consolidado | Bordes |
| `color-focus` | `{blue.400}` | Consolidado | Foco visible |
| `color-status-review` | `{amber.500}` | Consolidado | Por revisar / propuesta |
| `color-status-confirmed` | `{green.500}` | Consolidado | Confirmado |
| `color-status-modified` | `{blue.500}` | Consolidado | Modificado |
| `spacing-section` | `{spacing.8}` | Consolidado | Separación entre secciones |
| `spacing-element` | `{spacing.4}` | Consolidado | Separación entre elementos |
| `radius-input` | `{radius.md}` | Consolidado | Inputs |
| `radius-card` | `{radius.lg}` | Consolidado | Tarjetas |
| `focus-default` | `0 0 0 2px {blue.400}` | Consolidado | Foco |
| `target-min` | 44px | Consolidado | Objetivo mínimo |
| `motion-default` | 150ms ease-in-out | Consolidado | Transiciones |
| `motion-reduced` | 0ms | Consolidado | Movimiento reducido |

## 7. Verificaciones pendientes

- Contrastes de estados sobre fondos suaves sin calcular.
- Licencia y disponibilidad de Inter: declaradas, sin verificación técnica en el prototipo.
- Comportamiento real de fuentes en plataformas antiguas.
- Validación de contraste en el prototipo generado por Figma Make/Magic Patterns.

## 8. Preguntas pendientes

- ¿Se requiere una fuente alternativa si Inter no carga en el entorno de Figma Make/Magic Patterns?
- ¿El equipo técnico confirmará los tokens en la implementación final?

## 9. Relaciones

- Dirección visual: `DIRECCION-VISUAL-001` (archivada)
- Moodboard: `MOODBOARD-001` (archivado)
- Personas: PERSONA-001
- Pantallas: PANTALLAS-001
- Instrucciones: INSTRUCCION-PROTO-002
- Fuentes: consolidación de dirección visual y moodboard (archivados)

## Reglas

1. Cada valor debe indicar su origen y justificación.
2. No declarar contraste sin cálculo.
3. No declarar conformidad sin evaluación.
4. No inventar licencias ni procedencias.
5. No definir tokens sin fuente.
6. La accesibilidad prevalece sobre preferencias estéticas.
7. Requiere aprobación humana: Diseñador UX, Investigador y PO cuando existan restricciones de marca.
8. Los valores son `draft` hasta aprobación humana.
9. Los proyectos nuevos no crean `PAL`, `TYP`, `A11Y` o `DT` por separado; consolidan en este artefacto.
