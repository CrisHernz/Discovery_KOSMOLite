---
description: (LEGADO Figma Make/Magic Patterns) Descarga o importa el prototipo exportado y genera snapshot e inventario de pantallas, navegación y componentes
agent: diseniador
---

> **Legado:** este comando pertenece al flujo de Figma Make/Magic Patterns. En el flujo vigente, el diseño se realiza en Figma Design y se documenta con `/procesar-dictado-diseno`; no se exporta ni se descarga un ZIP.

Prepara la fuente del prototipo exportado para el análisis estructural y el mapa navegacional.

## Procedimiento

1. Carga la skill `prototype-intake`.
2. Identifica la fuente indicada en `$ARGUMENTS`:
   - Ruta a un ZIP exportado.
   - Ruta a una carpeta exportada.
   - URL de un ZIP o HTML accesible sin autenticación.
3. Si no hay fuente, solicita la ruta o la URL. Si la fuente requiere autenticación, pide una descarga manual y la ruta local.
4. Ejecuta:

```text
node .opencode/scripts/prototype-intake.mjs --source "$ARGUMENTS" --project-root .
```

Para una carpeta exportada, añade `--source-type export` si el origen no debe clasificarse como `repository`.

5. Si el comando falla, no inventes el snapshot: registra la causa y solicita una fuente válida.
6. Lee `04-diseno/prototipo-descargado/fuente/SNAPSHOT-PROTO-*/_snapshot.md` y verifica `status: ready_for_analysis`.
7. Verifica `source_hash`, `content_hash`, `files_count` e `inventario/estructura.json`; lee los informes de candidatos.
8. Registra o actualiza `PROTOTIPO-NNN` con `source_snapshot` (ID y `content_hash`) y la referencia externa. No marques `verified` sin confirmación humana.
9. Indica el siguiente paso con la ruta del snapshot:

```text
/analizar-prototipo 04-diseno/prototipo-descargado/fuente/SNAPSHOT-PROTO-.../contenido/
```

## Entrada

$ARGUMENTS

## Reglas

- No modificar el ZIP, la carpeta original ni el código del prototipo.
- No ejecutar la aplicación ni instalar dependencias.
- No copiar `.env`, secretos, tokens ni `node_modules`.
- No tratar los candidatos del inventario como pantallas, rutas o componentes verificados.
- No sobrescribir snapshots aprobados; un nuevo export genera un nuevo `SNAPSHOT-PROTO`.
- No afirmar que el prototipo fue descargado si el comando no terminó correctamente.
- No crear `ANALISIS-PROTO`, `MAPA-NAVEGACION` ni `PANTALLAS` en este paso.
- La aprobación humana es obligatoria antes de usar el snapshot para actualizar otros artefactos.
