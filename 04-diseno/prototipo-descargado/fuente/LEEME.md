# Fuente descargada — KOSMO

Coloca aquí el prototipo descargado o exportado de Figma Make/Magic Patterns. La vía recomendada es ejecutar:

```text
/descargar-prototipo <ruta-al-zip-o-carpeta>
```

La función crea un snapshot `SNAPSHOT-PROTO-NNN` con `source_hash` (origen), `content_hash`, árbol de archivos e inventario de candidatos de pantallas, navegación, componentes y layouts.

## Reglas

- La fuente se usa en modo de solo lectura.
- No se modifica el código del prototipo.
- No se instalan dependencias ni se cambian configuraciones.
- No se ejecuta la aplicación.
- No se copian `.env`, tokens, credenciales ni secretos.
- Si la fuente está fuera del repositorio, ejecuta la recepción o registra su ruta o URL en `../analisis/ANALISIS-PROTO-001.md`.
- Si el prototipo cambia, conserva el snapshot anterior y genera un nuevo `PSRC` y un nuevo `PCTX`.

## Estructura esperada de la fuente

La instrucción `../instrucciones/analisis-estructural.md` inspecciona el proyecto desde su raíz. La fuente puede ser:

- Un ZIP exportado con HTML/CSS/JS o un proyecto React/Vue/Svelte.
- Una carpeta exportada o un repositorio descargado.
- Una URL de archivo ZIP o HTML accesible sin autenticación.

## Estructura generada por la recepción

```text
fuente/
└── SNAPSHOT-PROTO-AAAAMMDD-HHMMSS/
    ├── _snapshot.md
    ├── contenido/
    └── inventario/
        ├── estructura.json
        ├── intake.json
        ├── manifiesto-sha256.txt
        ├── archivos.txt
        ├── arbol.txt
        ├── pantallas-candidatas.md
        ├── navegacion-candidata.md
        ├── componentes-candidatos.md
        └── layouts-candidatos.md
```

Los informes de `inventario/` son candidatos. `PCTX` confirma qué pantallas, rutas, componentes y transiciones existen realmente.
