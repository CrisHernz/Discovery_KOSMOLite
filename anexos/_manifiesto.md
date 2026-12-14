# Manifiesto de anexos

| Campo | Valor |
|---|---|
| Fecha de corte | 2026-12-10 |
| Workspace de origen | `Empatiaq KOSMO Lite` |
| Commit de origen | `f1f7b696c615420d803426cb5e4629624dc41d89` |
| Repositorio de publicación | `CrisHernz/Discovery_KOSMOLite` |
| Archivos con hash | **80** |
| Versión del manifiesto | 2.0.0 |

## Qué contiene

| Anexo | Archivos | Contenido |
|---|---:|---|
| I | 1 | Agente `@elicitador` |
| II | 1 | Skill `context-elicitation` |
| III | 1 | Agente `@investigador` |
| IV | 1 | Skill `transcript-processor` |
| V | 1 | Agente `@analista` |
| VI | 1 | Skill `affinity-diagram` |
| VII | 1 | Skill `persona-profile` |
| VIII | 1 | Skill `journey-map` |
| IX | 1 | Skill `story-map` |
| X | 1 | Agente `@diseniador` |
| XI | 1 | Skill `figma-context` |
| XII | 0 | Mockups de Excalidraw (anexo gráfico, pendiente de imágenes) |
| XIII | 0 | Prototipo de Figma Design (anexo gráfico, pendiente de enlace e imágenes) |
| XIV | 1 | Skill `design-walkthrough` |
| XV | 1 | Skill `navigation-map` |
| XVI | 1 | Agente `@evaluador` |
| XVII | 1 | Skill `usability-testing` |
| XVIII | 1 | Skill `test-transcript-analyzer` |
| XIX | 1 | Agente `@orquestador-dcu` |
| XX | 44 | 7 agentes + 21 skills + 15 comandos + `opencode.json` |
| XXI | 2 | Artefactos archivados `VDIR-001` y `MOOD-001` |
| XXII | 17 | Muestras de artefactos |
| XXIII | 0 | Guía de figuras y capturas (solo `README.md` y `FIGURAS.md`) |
| **Total** | **80** | |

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

## Notas de alcance

1. **`@planificador` fuera de la secuencia.** No tiene anexo individual I–XIX porque el documento no lo cita como anexo. Se conserva en `_archivo/ANEXO-planificador/` y su copia completa sigue dentro del Anexo XX (`agentes/planificador.md`).
2. **Anexos gráficos XII y XIII.** Son anexos gráficos y no tienen archivos con hash en esta versión. Sus `LEEME.md` describen qué imágenes o enlaces deben agregarse.
3. **Anexo XXIII.** Es la guía de figuras y capturas: conserva dos documentos de apoyo, pero no copia imágenes. Cuando se incorporen las imágenes o el enlace, se deben añadir al manifiesto.
