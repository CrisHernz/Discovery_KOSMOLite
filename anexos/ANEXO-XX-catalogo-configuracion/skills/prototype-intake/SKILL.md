---
name: prototype-intake
metadata:
  framework_stage: design
  human_centered_activity: design_solution
description: (LEGADO Figma Make/Magic Patterns) Descarga o importa el prototipo exportado, crea un snapshot inmutable e inventaría candidatos de pantallas, navegación, componentes, layouts y rutas antes del análisis ANALISIS-PROTO. Úsalo solo en el flujo legado o cuando no exista un diseño en Figma Design con DICTADO-DISENO.
---

# Recepción del prototipo descargado (legado)

> **Legado:** esta skill pertenece al flujo de Figma Make/Magic Patterns. En el flujo vigente, el diseño se realiza en Figma Design y se documenta con `DICTADO-DISENO` mediante la skill `design-walkthrough`. Usa `prototype-intake` solo para prototipos exportados existentes o cuando el usuario pida explícitamente el flujo legado.

Convierte el archivo que entrega Figma Make, Magic Patterns u otra herramienta de prototipado en una fuente estable, íntegra y legible para el análisis estructural. No interpreta la interfaz: prepara el terreno y produce un inventario de candidatos.

## Propósito

1. Descargar o importar el prototipo sin ejecutarlo ni instalar dependencias.
2. Conservar un snapshot inmutable con hash, fecha y origen.
3. Inventariar archivos, puntos de entrada y candidatos a pantallas, navegación, componentes, layouts y rutas.
4. Entregar a `prototype-analysis` una fuente verificable para producir `ANALISIS-PROTO`.
5. Permitir que el mapa navegacional se construya desde el prototipo cuando no exista un `MAPA-NAVEGACION` previo.

## Cuándo utilizar

- Después de aprobar una instrucción `INSTRUCCION-PROTO-NNN` y generar el prototipo en Figma Make o Magic Patterns.
- Después de un `update` que produzca un nuevo snapshot.
- Cuando exista un ZIP exportado, una carpeta descargada o una URL de archivo y todavía no esté en `04-diseno/prototipo-descargado/fuente/`.
- Antes de `/analizar-prototipo`, `/actualizar-navegacion`, `PLAN-PRUEBA`, `TAREA-PRUEBA` o `EVAL-HEURISTICA`.

No usar para:

- Diseñar pantallas, rutas o componentes.
- Evaluar usabilidad o fidelidad visual.
- Modificar el código del prototipo.
- Ejecutar la aplicación o instalar dependencias.
- Sustituir `ANALISIS-PROTO`.

## Entradas

- ZIP exportado, carpeta exportada o URL de archivo ZIP/HTML.
- `PROTOTIPO-NNN` si ya existe.
- `INSTRUCCION-PROTO-NNN` que originó el prototipo, si existe.
- `ANALISIS-PROTO-NNN` que consumirá el snapshot, si ya está definido.

Si la URL exige autenticación, descarga el ZIP manualmente desde la herramienta y pasa la ruta local. La recepción no inicia sesión ni extrae credenciales.

## Estructura de salida

```text
04-diseno/prototipo-descargado/
├── fuente/
│   └── SNAPSHOT-PROTO-AAAAMMDD-HHMMSS/
│       ├── _snapshot.md
│       ├── contenido/
│       │   └── (archivos exportados)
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
    └── ANALISIS-PROTO-NNN.md
```

`SNAPSHOT-PROTO-NNN` es un identificador de snapshot de prototipo (`Prototype Source`), no un artefacto de diseño. No sustituye `PROTOTIPO`, `ANALISIS-PROTO`, `PANTALLAS` ni `MAPA-NAVEGACION`. No confundirlo con `FUENTE-NNN`, que identifica fuentes de investigación en `02-investigacion/`.

## Procedimiento

### 1. Identificar la fuente

| Fuente | `source_mode` | Acción |
|--------|---------------|--------|
| ZIP exportado | `zip` | Descomprimir en el snapshot |
| Carpeta exportada | `folder` | Copiar sin modificar el original |
| URL de ZIP | `url_archive` | Descargar y descomprimir |
| URL HTML | `url_html` | Guardar HTML y declarar limitación |

No aceptes la raíz del repositorio como fuente. Exporta solo el prototipo.

### 2. Ejecutar la recepción

```text
node .opencode/scripts/prototype-intake.mjs --source "<ruta-o-url>" --project-root .
```

Opciones útiles:

```text
--snapshot-id SNAPSHOT-PROTO-001
--prototype PROTOTIPO-001
--context ANALISIS-PROTO-001
--source-type export|repository|url|mixed|auto
--overwrite
--json
```

`--source-type` describe el origen semántico del snapshot. Por defecto se infiere: ZIP/HTML sueltos son `export`, una carpeta es `repository` y una URL es `url`. Usa `--source-type export` cuando la carpeta sea un export descargado de la herramienta.

La función:

1. Crea un directorio temporal dentro de `04-diseno/prototipo-descargado/.tmp/`.
2. Descarga o copia la fuente.
3. Excluye `node_modules`, `.git`, cachés, logs y archivos `.env`.
4. Calcula hashes SHA-256 y un hash combinado del snapshot.
5. Genera el árbol y los informes de candidatos.
6. Mueve el resultado a `fuente/SNAPSHOT-PROTO-AAAAMMDD-HHMMSS/` solo si todo termina bien.
7. No ejecuta el prototipo ni modifica el original.

### 3. Verificar el snapshot

Leer `_snapshot.md` y comprobar:

- `status: ready_for_analysis`.
- `source_type` y `source_reference` correctos.
- `source_hash` (origen) y `content_hash` (contenido) presentes.
- `files_count` y `size_bytes` coherentes.
- Limitaciones registradas.
- `inventario/estructura.json` es JSON válido.

### 4. Leer el inventario de candidatos

Revisar, en este orden:

1. `inventario/estructura.json`: puntos de entrada, tecnologías y conteos.
2. `inventario/pantallas-candidatas.md`.
3. `inventario/navegacion-candidata.md`.
4. `inventario/componentes-candidatos.md`.
5. `inventario/layouts-candidatos.md`.
6. `inventario/arbol.txt`.

Los informes son **candidatos**. No afirmes que una pantalla existe, que una ruta funciona o que un componente se usa hasta que `ANALISIS-PROTO` lo confirme.

### 5. Registrar el prototipo

- Si no existe `PROTOTIPO-NNN`, crear el registro desde `templates/project/05-evaluacion/prototipos/prototipo.md`.
- Registrar `external_reference` con la URL o el identificador de la herramienta.
- Registrar `source_snapshot` con el ID y el `content_hash` del snapshot.
- Distinguir `declared` (lo pedido en `INSTRUCCION-PROTO`), `observed` (lo que confirma `ANALISIS-PROTO`) y `verified` (lo confirmado visualmente por una persona).
- No marcar `verified` sin confirmación humana.

### 6. Encadenar el análisis

```text
/descargar-prototipo <ruta-o-url>
→ /analizar-prototipo <ruta-al-snapshot>
→ /actualizar-navegacion
```

Si no existe `MAPA-NAVEGACION-NNN`, `PANTALLAS-NNN` o `INSTRUCCION-PROTO-NNN`, continuar en modo prototipo-primero y registrar la ausencia. No inventar los artefactos faltantes.

## Reglas

1. La fuente se trata en modo de solo lectura después de capturada.
2. No se modifica el ZIP, la carpeta original ni el código del prototipo.
3. No se ejecuta la aplicación ni se instalan dependencias.
4. No se copian `.env`, tokens, credenciales ni secretos.
5. No se inventan pantallas, rutas, componentes ni transiciones.
6. Los informes de candidatos no son evidencia verificada.
7. Un nuevo snapshot genera un nuevo `SNAPSHOT-PROTO` y un nuevo `ANALISIS-PROTO`; no se sobrescribe el anterior.
8. `--overwrite` solo se usa con autorización explícita y nunca para reemplazar un snapshot aprobado.
9. Si la fuente es una URL autenticada, se descarga manualmente y se registra la limitación.
10. Si el ZIP está dañado, usa ZIP64 o contiene cifrado, se detiene y se solicita un export compatible.
11. La aprobación humana es obligatoria antes de usar el snapshot para actualizar `MAPA-NAVEGACION` o `PANTALLAS`.
12. `ANALISIS-PROTO` describe estructura; la recepción solo prepara y clasifica candidatos.
13. El `--snapshot-id` debe comenzar con `SNAPSHOT-PROTO-` y no puede contener rutas.

## Criterios de aceptación

1. Existe un snapshot con ID válido (`SNAPSHOT-PROTO-`), origen, fecha, `source_hash` y `content_hash`.
2. `_snapshot.md` declara `status: ready_for_analysis`.
3. `inventario/estructura.json` es JSON válido.
4. Existe `manifiesto-sha256.txt` con todos los archivos.
5. Los informes de pantallas, navegación, componentes y layouts existen.
6. Los candidatos están marcados como `candidate` y no como verificados.
7. Las limitaciones están registradas.
8. El siguiente paso apunta a `/analizar-prototipo`.
9. No se copiaron secretos ni dependencias.
10. No se modificó la fuente original.

## Errores posibles

| Error | Causa | Solución |
|-------|-------|----------|
| Fuente inexistente | Ruta mal escrita o descarga incompleta | Verificar la ruta y volver a exportar |
| ZIP inválido | Descarga truncada o formato ZIP64 | Exportar de nuevo en ZIP estándar |
| URL rechazada | La fuente requiere autenticación | Descargar manualmente y usar ruta local |
| Snapshot vacío | El ZIP solo contenía `node_modules` o metadatos | Exportar el proyecto completo |
| Candidato tratado como pantalla | Se confundió el inventario con `ANALISIS-PROTO` | Mantener `candidate` hasta el análisis |
| Snapshot sobrescrito | Se reutilizó el ID | Crear un nuevo `SNAPSHOT-PROTO` |
| ID de snapshot inválido | No comienza con `SNAPSHOT-PROTO-` o contiene rutas | Usar `SNAPSHOT-PROTO-NNN` o `SNAPSHOT-PROTO-AAAAMMDD-HHMMSS` |
| Secretos copiados | Se incluyó un `.env` | Eliminar el snapshot y volver a importar con la exclusión activa |

## Trazabilidad

- **Origen:** `INSTRUCCION-PROTO-NNN`, `PROTOTIPO-NNN`, exportación de Figma Make o Magic Patterns.
- **Destino:** `ANALISIS-PROTO-NNN`, `MAPA-NAVEGACION-NNN`, `PANTALLAS-NNN`, `PROTOTIPO-NNN`, `PLAN-PRUEBA-NNN`, `TAREA-PRUEBA-NNN`, `EVAL-HEURISTICA-NNN`.
- **Evidencia:** `_snapshot.md`, `inventario/estructura.json`, `manifiesto-sha256.txt`.
