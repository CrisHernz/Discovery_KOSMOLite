# Anexo XIV — Catálogo de artefactos

| Campo | Valor |
|---|---|
| Tipo | Catálogo |
| Artefactos con `artifact_id` | **115** (113 activos + 2 archivados) |
| Vínculos de trazabilidad | **294** |
| Artefactos aprobados | **0** |
| Catálogo completo | [`catalogo.md`](catalogo.md) |
| Versión CSV | [`catalogo.csv`](catalogo.csv) |

## Para qué sirve

Este anexo es el índice completo de los artefactos producidos en el ciclo DCU. Permite localizar cada artefacto por ID, título, tipo, versión, estado y ruta, sin duplicar los archivos: los artefactos activos siguen viviendo en las carpetas `01-planificacion/` a `06-iteracion/`, y el catálogo enlaza a ellos.

## Distribución por etapa

| Etapa | Artefactos activos |
|---|---:|
| 01 · Planificación | 2 |
| 02 · Investigación | 61 |
| 03 · Análisis | 14 |
| 04 · Diseño | 12 |
| 05 · Evaluación | 22 |
| 06 · Iteración | 2 |
| **Subtotal activos** | **113** |
| Archivados (`VDIR-001`, `MOOD-001`) | 2 |
| **Total** | **115** |

## Distribución por estado

| Estado | Activos | Archivados | Total |
|---|---:|---:|---:|
| `draft` | 75 | 2 | 77 |
| `documented` | 28 | 0 | 28 |
| `completed` | 6 | 0 | 6 |
| `pending_approval` | 3 | 0 | 3 |
| `ready_for_analysis` | 1 | 0 | 1 |
| **Total** | **113** | **2** | **115** |

> Ningún artefacto está en estado `approved`. La aprobación humana es una compuerta del flujo, no un resultado automático de la IA.

## Por qué hay 115 y no 113

El repositorio publica **113 artefactos activos** en las etapas 01–06. La tesis reporta **115 artefactos** porque incluye dos artefactos archivados en la fecha de corte:

- `VDIR-001` — Dirección Visual.
- `MOOD-001` — Moodboard.

Ambos se conservan en [`archivados/`](archivados/) para que el total coincida con la Tabla 7 y con la referencia de `FUNDAMENTOS-001`. No forman parte de la cadena activa ni de `vinculos.json`; son antecedentes de diseño.

## Cómo usarlo en el documento

Opciones de cita:

- **Anexo XIV. Catálogo de artefactos.** Disponible en `anexos/ANEXO-XIV-catalogo-artefactos/catalogo.md`.
- **Anexo XIV. Catálogo de artefactos (CSV).** Disponible en `anexos/ANEXO-XIV-catalogo-artefactos/catalogo.csv`.

Si el documento final exige una tabla impresa, se puede incluir `catalogo.md` como anexo digital o imprimir el CSV. No se recomienda pegar las 115 filas en el cuerpo del documento.

## Notas

- `06-iteracion/requisitos-edicion-hibrida.md` es un documento de trabajo sin `artifact_id`; no se cuenta en el catálogo.
- Los archivos `_manifest.md`, `README.md`, `LEEME.md` y los del snapshot del prototipo no son artefactos de usuario y no se listan.
- El catálogo se genera con `node anexos/_scripts/generar-catalogo.mjs`. Si cambia un artefacto, vuelve a ejecutar el script.

## Integridad

Los hashes de los dos artefactos archivados están en `anexos/manifiesto.json` y en `anexos/SHA256SUMS`. Los artefactos activos se conservan en sus rutas originales y no se copian en este anexo.
