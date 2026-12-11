# Análisis estructural — cómo pegar el resultado

Pega aquí la salida generada por `../instrucciones/analisis-estructural.md`.

## Estructura esperada

Copia el contenido de `docs/prototype-context/` dentro de `ANALISIS-PROTO-001/` conservando los nombres:

```text
ANALISIS-PROTO-001/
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

## Después de pegar

1. Verifica que el análisis provenga del snapshot `SNAPSHOT-PROTO-NNN` creado por `/descargar-prototipo`.
2. Completa `ANALISIS-PROTO-001.md` con la fuente, el snapshot, el hash y el estado.
3. Verifica que `data/prototype-context.json` sea JSON válido.
4. Revisa que las pantallas no se hayan inferido solo por nombres de archivos.
5. Revisa que las rutas no se presenten como pantallas verificadas.
6. Ejecuta la reconciliación con `MAPA-NAVEGACION-001` y `PANTALLAS-001` o crea `MAPA-NAVEGACION` en modo prototipo-primero.
7. No sobrescribas este análisis. Si el prototipo cambia, crea `ANALISIS-PROTO-002/`.

## Reglas

- No modifiques el código del prototipo.
- No inventes pantallas, rutas ni componentes.
- No incluyas casos de uso, tareas, pruebas ni recomendaciones.
- `ANALISIS-PROTO` describe estructura; no evalúa usabilidad.
- La aprobación humana es obligatoria.
