# Manifiesto de anexos

| Campo | Valor |
|---|---|
| Fecha de corte | 2026-12-10 |
| Workspace de origen | `Empatiaq KOSMO Lite` |
| Commit de origen | `f1f7b696c615420d803426cb5e4629624dc41d89` |
| Repositorio de publicación | `CrisHernz/Discovery_KOSMOLite` |
| Archivos con hash | **73** |

## Qué contiene

| Anexo | Archivos | Contenido |
|---|---:|---|
| I | 1 | Skill `context-elicitation` |
| II | 1 | Skill `affinity-diagram` |
| III | 1 | Skill `persona-profile` |
| IV | 1 | Skill `story-map` |
| V | 1 | Skill `figma-context` |
| VIII | 1 | Skill `design-walkthrough` |
| IX | 1 | Skill `navigation-map` |
| X | 1 | Skill `usability-testing` |
| XI | 1 | Skill `test-transcript-analyzer` |
| XII | 1 | Agente `orquestador-dcu` |
| XIII | 44 | 7 agentes + 21 skills + 15 comandos + `opencode.json` |
| XIV | 2 | Artefactos archivados `VDIR-001` y `MOOD-001` |
| XV | 17 | Muestras de artefactos |
| **Total** | **73** | |

## Verificación

Los hashes SHA-256 están en [`manifiesto.json`](manifiesto.json) y en [`SHA256SUMS`](SHA256SUMS). Para verificar desde la raíz del repositorio:

```bash
sha256sum -c anexos/SHA256SUMS
```

## Regeneración

```bash
SOURCE_COMMIT=$(git -C "../Empatiaq KOSMO Lite" rev-parse HEAD) node anexos/_scripts/generar-manifiesto.mjs
```

> Los hashes corresponden a la copia publicada en este repositorio, no al archivo fuente. Si se actualiza un agente, una skill o un artefacto, vuelve a copiar y regenera el manifiesto.

## Nota sobre los anexos VI y VII

Los anexos VI (mockups de Excalidraw) y VII (prototipo de Figma Design) son gráficos y no tienen archivos con hash en esta versión. Sus `LEEME.md` describen qué imágenes o enlaces deben agregarse. Cuando se incorporen, se deben añadir al manifiesto.
