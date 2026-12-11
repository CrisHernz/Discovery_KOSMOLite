---
title: "prototipo-descargado"
framework_stage: design
human_centered_activity: design_solution
---

# Prototipo descargado — KOSMO

## Propósito

Registrar y analizar la estructura real del prototipo de KOSMO descargado o exportado de Figma Make/Magic Patterns, y reconciliarla con `MAPA-NAVEGACION-001` y `PANTALLAS-001` antes de la evaluación.

## Estructura

```text
prototipo-descargado/
├── instrucciones/
│   └── analisis-estructural.md
├── fuente/
│   └── SNAPSHOT-PROTO-AAAAMMDD-HHMMSS/
│       ├── _snapshot.md
│       ├── contenido/
│       └── inventario/
│           ├── estructura.json
│           ├── intake.json
│           ├── manifiesto-sha256.txt
│           ├── archivos.txt
│           ├── arbol.txt
│           ├── pantallas-candidatas.md
│           ├── navegacion-candidata.md
│           ├── componentes-candidatos.md
│           └── layouts-candidatos.md
└── analisis/
    ├── ANALISIS-PROTO-001.md
    └── ANALISIS-PROTO-001/
        ├── 00-overview.md
        ├── 01-project-structure.md
        ├── 02-screen-inventory.md
        ├── 03-component-hierarchy.md
        ├── 04-navigation-structure.md
        ├── 05-navigation-diagrams.md
        ├── 06-context-reference.md
        ├── 07-uncertainties.md
        └── data/
            └── prototype-context.json
```

## Estado actual

| Elemento | Estado |
|----------|--------|
| Fuente descargada | completada |
| Snapshot `SNAPSHOT-PROTO-20261026-024855` | completado |
| Inventario de candidatos | completado |
| Análisis estructural | `ANALISIS-PROTO-001` completed, pendiente de aprobación |
| Reconciliación con `MAPA-NAVEGACION-001` | documentada, pendiente de aprobación |
| Reconciliación con `PANTALLAS-001` | documentada, pendiente de aprobación |

## Flujo

```text
INSTRUCCION-PROTO-002 aprobado
→ copia manual y generación en Figma Make/Magic Patterns
→ descarga o exportación del prototipo
→ /descargar-prototipo: snapshot SNAPSHOT-PROTO + inventario de candidatos
→ registro PROTOTIPO-001
→ análisis estructural con instrucciones/analisis-estructural.md
→ ANALISIS-PROTO-001 en analisis/ANALISIS-PROTO-001/
→ reconciliación con MAPA-NAVEGACION-001 y PANTALLAS-001 o creación de MAPA-NAVEGACION en modo prototipo-primero
→ [si hay diferencias] CAMBIO-DISENO + INSTRUCCION-PROTO update
→ PLAN-PRUEBA-001 / TAREA-PRUEBA-007–012 / EVAL-HEURISTICA
```

## Reglas

1. La fuente se analiza en modo de solo lectura.
2. No se modifica el código del prototipo.
3. No se instalan dependencias ni se cambian configuraciones.
4. No se inventan pantallas, rutas, componentes ni comportamientos.
5. El análisis describe estructura; no evalúa usabilidad.
6. Un nuevo snapshot genera un nuevo `ANALISIS-PROTO`; no se sobrescribe `ANALISIS-PROTO-001`.
7. La salida se conserva con los nombres originales.
8. La reconciliación con `MAPA-NAVEGACION-001` y `PANTALLAS-001` es obligatoria antes de la evaluación; si no existe diseño previo, se permite crear `MAPA-NAVEGACION` desde `ANALISIS-PROTO` con mapeo `pending`.
9. Si no se puede verificar algo, se registra como incertidumbre.
10. La aprobación humana es obligatoria.
11. La recepción se ejecuta con `/descargar-prototipo`; el snapshot `SNAPSHOT-PROTO` conserva `source_hash` (origen), `content_hash`, fecha e inventario.
12. El inventario de candidatos no sustituye `ANALISIS-PROTO`.
13. En modo prototipo-primero, `MAPA-NAVEGACION` se crea desde `ANALISIS-PROTO` y el mapeo a `PANTALLAS` queda `pending`.

## Trazabilidad

- **Origen:** `SNAPSHOT-PROTO-NNN`, `PROTOTIPO-001`, `INSTRUCCION-PROTO-002`, `PANTALLAS-001`, `MAPA-NAVEGACION-001`, fuente descargada.
- **Destino:** `MAPA-NAVEGACION-001` verificado o creado, `PANTALLAS-001`, `PROTOTIPO-001`, `CAMBIO-DISENO-NNN`, `INSTRUCCION-PROTO-NNN`, `ITERACION-004`, `PLAN-PRUEBA-001`, `TAREA-PRUEBA-007–012`, `EVAL-HEURISTICA-NNN`.
