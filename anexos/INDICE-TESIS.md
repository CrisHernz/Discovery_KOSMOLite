# Índice de anexos de la tesis

| Campo | Valor |
|---|---|
| Documento fuente | `escrito.md` (copia en la raíz del repo y en el workspace `Empatiaq KOSMO Lite`, 2026-12-10) |
| Repositorio | `CrisHernz/Discovery_KOSMOLite` |
| Criterio | Orden progresivo de aparición en el documento; agentes, skills y gráficos se intercalan sin agrupar por tipo |
| Corte | 2026-12-11 · fuente `f1f7b69` · esquema local de 23 anexos |
| Estado | Borrador para revisión; pendiente de commit y push |

> Este índice aplica el **esquema de 23 anexos**. Los anexos **I–XIX** siguen el orden en que el lector encuentra a los 6 agentes, las 11 skills y los 2 gráficos en `escrito.md`. Los anexos **XX–XXIII** son el paquete de reproducibilidad y no se citan en el cuerpo. Cada `LEEME.md` incluye el título asignado y la URL de GitHub; la URL se fijará al commit definitivo cuando se cierre la tesis.
>
> El agente `@planificador` no forma parte de la secuencia I–XIX porque el documento no lo cita como anexo individual. Su copia se conserva en `_archivo/ANEXO-planificador/` y dentro del Anexo XX.

---

## 1. Criterio de numeración

| Orden | Anexo | Título | Tipo | Línea de `escrito.md` |
|---:|---|---|---|---:|
| 1 | I | Agente `@elicitador` | Agente | 6 |
| 2 | II | Skill `context-elicitation` | Skill | 6 |
| 3 | III | Agente `@investigador` | Agente | 11 |
| 4 | IV | Skill `transcript-processor` | Skill | 12 |
| 5 | V | Agente `@analista` | Agente | 22 |
| 6 | VI | Skill `affinity-diagram` | Skill | 27 |
| 7 | VII | Skill `persona-profile` | Skill | 31 |
| 8 | VIII | Skill `journey-map` | Skill | 31 |
| 9 | IX | Skill `story-map` | Skill | 36 |
| 10 | X | Agente `@diseniador` | Agente | 42 |
| 11 | XI | Skill `figma-context` | Skill | 46 |
| 12 | XII | Mockups de baja fidelidad (Excalidraw) | Gráfico | 50 |
| 13 | XIII | Prototipo de alta fidelidad (Figma Design) | Gráfico | 50 y 89 |
| 14 | XIV | Skill `design-walkthrough` | Skill | 55 |
| 15 | XV | Skill `navigation-map` | Skill | 60 |
| 16 | XVI | Agente `@evaluador` | Agente | 63 |
| 17 | XVII | Skill `usability-testing` | Skill | 68 |
| 18 | XVIII | Skill `test-transcript-analyzer` | Skill | 78 |
| 19 | XIX | Agente `@orquestador-dcu` | Agente | 84 |
| 20 | XX | Catálogo de configuración completa | Catálogo | No citado |
| 21 | XXI | Catálogo de artefactos | Catálogo | No citado |
| 22 | XXII | Muestras de artefactos | Selección | No citado |
| 23 | XXIII | Guía de figuras y capturas | Guía | No citado |

Reglas:

1. **I–XIX se conservan en orden de aparición.** No se agrupa por tipo: un agente puede ir antes que una skill y un gráfico puede intercalarse.
2. **6 agentes tienen anexo individual.** Son I, III, V, X, XVI y XIX. `@planificador` queda solo en el catálogo XX.
3. **Las 11 skills descritas tienen anexo.** Son II, IV, VI, VII, VIII, IX, XI, XIV, XV, XVII y XVIII. Las otras 10 skills del framework quedan solo en el catálogo XX.
4. **XII y XIII son gráficos.** No tienen copia literal con hash; su `LEEME.md` describe qué imágenes o enlaces faltan.
5. **XX–XXIII van después de XIX.** Son reproducibilidad; si la norma exige que todo anexo esté citado, agrega una frase en el cierre que remita a ellos.
6. **La clasificación va en el tipo, no en el número.** El índice declara si un anexo es agente, skill, gráfico, catálogo, selección o guía.

> **Estilo:** en el cuerpo usa “Anexo I” (capitalización normal); reserva “ANEXO I” para el título de la página del anexo.

> **Aviso de secciones:** los encabezados de `escrito.md` tienen números corruptos (`1.3.111.1.11`, `1.3.11.11.1.11.1`, `1.41.7`, `1.51.8`, `1.61.9`). Por eso este índice cita **líneas**, no secciones. Corrige la jerarquía antes de citar por número de sección.

---

## 2. Correspondencia anexo ↔ documento ↔ repositorio

### 2.1. Anexos de contenido (I–XIX)

Todas las rutas cuelgan de `anexos/`.

| N.º | Título | Tipo | Línea | Archivo publicado | Estado |
|---|---|---|---|---|---|
| I | Agente `@elicitador` | Agente | 6 | `ANEXO-I-agente-elicitador/AGENTE.md` | Listo |
| II | Skill `context-elicitation` | Skill | 6 | `ANEXO-II-context-elicitation/SKILL.md` | Listo |
| III | Agente `@investigador` | Agente | 11 | `ANEXO-III-agente-investigador/AGENTE.md` | Listo |
| IV | Skill `transcript-processor` | Skill | 12 | `ANEXO-IV-transcript-processor/SKILL.md` | Listo |
| V | Agente `@analista` | Agente | 22 | `ANEXO-V-agente-analista/AGENTE.md` | Listo |
| VI | Skill `affinity-diagram` | Skill | 27 | `ANEXO-VI-affinity-diagram/SKILL.md` | Listo |
| VII | Skill `persona-profile` | Skill | 31 | `ANEXO-VII-persona-profile/SKILL.md` | Listo |
| VIII | Skill `journey-map` | Skill | 31 | `ANEXO-VIII-journey-map/SKILL.md` | Listo |
| IX | Skill `story-map` | Skill | 36 | `ANEXO-IX-story-map/SKILL.md` | Listo |
| X | Agente `@diseniador` | Agente | 42 | `ANEXO-X-agente-diseniador/AGENTE.md` | Listo |
| XI | Skill `figma-context` | Skill | 46 | `ANEXO-XI-figma-context/SKILL.md` | Listo |
| XII | Mockups de baja fidelidad (Excalidraw) | Gráfico | 50 | `ANEXO-XII-mockups-excalidraw/LEEME.md` | **Pendiente de imágenes** |
| XIII | Prototipo de alta fidelidad (Figma Design) | Gráfico | 50 y 89 | `ANEXO-XIII-prototipo-figma/LEEME.md` | **Pendiente de enlace e imágenes** |
| XIV | Skill `design-walkthrough` | Skill | 55 | `ANEXO-XIV-design-walkthrough/SKILL.md` | Listo |
| XV | Skill `navigation-map` | Skill | 60 | `ANEXO-XV-navigation-map/SKILL.md` | Listo |
| XVI | Agente `@evaluador` | Agente | 63 | `ANEXO-XVI-agente-evaluador/AGENTE.md` | Listo |
| XVII | Skill `usability-testing` | Skill | 68 | `ANEXO-XVII-usability-testing/SKILL.md` | Listo |
| XVIII | Skill `test-transcript-analyzer` | Skill | 78 | `ANEXO-XVIII-test-transcript-analyzer/SKILL.md` | Listo |
| XIX | Agente `@orquestador-dcu` | Agente | 84 | `ANEXO-XIX-orquestador-dcu/AGENTE.md` | Listo |

### 2.2. Anexos de reproducibilidad (XX–XXIII)

| N.º | Título | Tipo | Se cita en | Archivo publicado | Estado |
|---|---|---|---|---|---|
| XX | Catálogo de configuración completa | Catálogo | No citado | `ANEXO-XX-catalogo-configuracion/README.md` | Listo |
| XXI | Catálogo de artefactos | Catálogo | No citado | `ANEXO-XXI-catalogo-artefactos/catalogo.md` | Listo |
| XXII | Muestras de artefactos | Selección | No citado | `ANEXO-XXII-muestras-artefactos/README.md` | Listo |
| XXIII | Guía de figuras y capturas | Guía | No citado | `ANEXO-XXIII-guia-figuras/FIGURAS.md` | Guía de producción |

### 2.3. Conteos que deben coincidir con el texto

| Dato | Texto actual | Repositorio | Acción |
|---|---|---|---|
| Agentes | 7 (línea 113) | 7 (6 con anexo individual + `@planificador` solo en XX) | Coincide |
| Skills | “20 skills” (línea 113) | 21 (11 con anexo + 10 en el catálogo XX) | Escribir “21 skills (20 del flujo + 1 exportador opcional)” o justificar 20 |
| Artefactos | 115 (línea 90) | 115 (113 activos + 2 archivados) | Coincide |
| Vínculos | 294 (línea 90) | 294 | Coincide |
| Anexos | — | 23 (19 de contenido + 4 de reproducibilidad) | Esquema vigente |
| Archivos con hash | — | 80 | Manifiesto 2.0.0 |

---

## 3. Formato normalizado de cada anexo

### 3.1. Anexos de contenido I–XIX: portada + copia literal

Cada anexo tiene dos piezas:

1. **Portada** (`LEEME.md` en el repo): título, tipo, etapa, fuente, copia, hash, título asignado y cita con URL.
2. **Copia literal** (`SKILL.md` o `AGENTE.md`): el documento completo, sin editar.

En la tesis, la portada abre el anexo y la copia se inserta como **“Documento I.1”**.

```markdown
# ANEXO I
## Agente @elicitador

| Campo | Valor |
|---|---|
| Tipo | Agente |
| Etapa | 01 · Planificación |
| Fuente | `.opencode/agents/elicitador.md` |
| Corte | 2026-12-10 · fuente `f1f7b69` |
| Copia | `anexos/ANEXO-I-agente-elicitador/AGENTE.md` |
| SHA-256 | `...` |
| Cita | Anexo I. Agente @elicitador. Discovery KOSMO Lite. https://... |

### I.1. Propósito
...

### I.2. Uso en el documento
...

### I.3. Copia íntegra
**Documento I.1.** Agente `@elicitador` (copia íntegra).

[contenido literal de `AGENTE.md`]

### I.4. Verificación
...
```

### 3.2. Anexos gráficos XII y XIII: portada + imágenes

```markdown
# ANEXO XII
## Mockups de baja fidelidad (Excalidraw)

| Campo | Valor |
|---|---|
| Tipo | Anexo gráfico |
| Herramienta | Excalidraw |
| Estado | Pendiente de imágenes |
| Cita | Anexo XII. Mockups de baja fidelidad. https://... |

### XII.1. Inventario de mockups
### XII.2. Figuras
**Figura XII.1.** ...
### XII.3. Verificación
```

Para XIII, el título es “Prototipo de alta fidelidad (Figma Design)” y debe incluir el enlace de Figma Design y las exportaciones P-00 a P-06.

### 3.3. Anexos de reproducibilidad XX–XXIII: portada + catálogo

```markdown
# ANEXO XX
## Catálogo de configuración completa

| Campo | Valor |
|---|---|
| Tipo | Catálogo |
| Contenido | 7 agentes, 21 skills, 15 comandos, `opencode.json` |
| Fuente | `.opencode/` y `opencode.json` |
| Corte | 2026-12-10 · fuente `f1f7b69` |
| Copia | `anexos/ANEXO-XX-catalogo-configuracion/` |

### XX.1. Resumen
### XX.2. Agentes
### XX.3. Skills
### XX.4. Comandos
### XX.5. Configuración
### XX.6. Verificación
```

### 3.4. Reglas de numeración interna

| Elemento | Formato | Ejemplo |
|---|---|---|
| Anexo | Romano, orden de aparición | Anexo I |
| Sección de anexo | Romano + arábigo | Anexo I.3 |
| Documento embebido | Romano + arábigo | Documento I.1 |
| Figura de anexo | Romano + arábigo | Figura I.1 |
| Tabla de anexo | Romano + arábigo | Tabla I.1 |
| Figura del cuerpo | Capítulo + arábigo, o continuo | Figura 4.1 / Figura 4 |
| Tabla del cuerpo | Capítulo + arábigo | Tabla 4.1 |
| Listado de código | Arábigo | Listado 1 |

**Regla de oro:** los números del cuerpo y los del anexo no se mezclan. `Figura I.1` es del Anexo I; `Figura 4.1` es del capítulo 4.

### 3.5. Formato tipográfico

- Cada anexo empieza en página nueva.
- Título `ANEXO I` en mayúsculas y centrado; subtítulo en minúsculas.
- La tabla de metadatos va en cuerpo menor (9–10 pt).
- La copia literal va en cuerpo menor (10 pt) y con el caption `Documento I.1`.
- Las notas del autor van antes de la copia (`I.1` y `I.2`), nunca dentro del texto literal.
- Figuras y tablas internas: `Figura I.1`, `Tabla I.1`.
- Numeración de páginas: continuar la del documento; si la universidad lo exige, usar `I-1`, `I-2`.

---

## 4. Figuras del documento y su fuente real

| Figura | Leyenda en `escrito.md` | Fuente real en el repo | Anexo | Estado |
|---|---|---|---|---|
| 4 | Fragmento de reglas del agente `@elicitador` | `ANEXO-I-agente-elicitador/AGENTE.md`, líneas 29–33 | I | Listo |
| 5 | Fragmento de reglas del agente `@investigador` | `ANEXO-III-agente-investigador/AGENTE.md`, líneas 38–44 | III | Listo |
| 6 | Fragmento de la skill `affinity-diagram` | `ANEXO-VI-affinity-diagram/SKILL.md`, líneas 77–79 | VI | Listo |
| 7 | Fragmento de la skill `persona-profile` | `ANEXO-VII-persona-profile/SKILL.md`, líneas 144–146 | VII | Listo |
| 8 | Fragmento de la skill `story-map` | `ANEXO-IX-story-map/SKILL.md`, líneas 118–119 y 151–153 | IX | Listo |
| 9 | Fragmento de la skill `figma-context` | `ANEXO-XI-figma-context/SKILL.md`, líneas 292–294 | XI | Listo |
| 10 | Ejemplo de mockup en Excalidraw | `ANEXO-XII-mockups-excalidraw/imagenes/` | XII | **Pendiente de imagen** |
| 11 | Fragmento de la skill `design-walkthrough` | `ANEXO-XIV-design-walkthrough/SKILL.md`, líneas 129, 174 y 277 | XIV | Listo |
| 12 | Fragmento de la skill `navigation-map` | `ANEXO-XV-navigation-map/SKILL.md`, líneas 82–88 y 147 | XV | Listo |
| 13 | Fragmento de la skill `usability-testing` | `ANEXO-XVII-usability-testing/SKILL.md`, líneas 95–102 | XVII | Listo |
| 14 | Prueba de usabilidad realizada al usuario | `ANEXO-XIII-prototipo-figma/imagenes/` o carpeta de evidencias | XIII | **Pendiente de imagen** |
| 13 (duplicada) | Fragmento de la skill `test-transcript-analyzer` | `ANEXO-XVIII-test-transcript-analyzer/SKILL.md`, líneas 146–148 | XVIII | **Renumerar como 15** |

> Las líneas corresponden a las copias publicadas en este repositorio el 2026-12-10. Si un archivo cambia, actualiza la línea y el hash en `anexos/manifiesto.json`.

### 4.1. Incidencias de figuras

1. **Las Figuras 4 y 5 ya tienen la fuente correcta.** Salen del Anexo I (`@elicitador`) y del Anexo III (`@investigador`), no del Anexo II. La leyenda debe decir: “Fuente: Anexo I, `AGENTE.md`, líneas 29–33” y “Fuente: Anexo III, `AGENTE.md`, líneas 38–44”.
2. **Dos “Figura 13”.** La segunda (transcript-analyzer) debe ser **Figura 15**, porque la Figura 14 ya es la sesión de usabilidad. Si se mueve la sesión, ajustar en consecuencia.
3. **Figuras 10 y 14 pendientes.** No hay imágenes en el workspace. No se deben inventar ni sustituir por capturas del prototipo legacy de Figma Make.
4. **Figura 14 y Anexo XIII.** La foto de la sesión no es el prototipo. Decidir si va en el Anexo XIII (como evidencia de uso) o en la carpeta de evidencias de la sesión; si va en XIII, el título del anexo debe ampliarse a “Prototipo y evidencia de la sesión”.

---

## 5. Enlaces al repositorio

Los enlaces usan `main`. **Mientras el nuevo esquema no se haya commiteado y publicado, estas URLs seguirán mostrando la versión anterior del repositorio.** Cuando cierres los anexos finales, sustituye `main` por el commit definitivo para que el PDF no dependa de cambios futuros.

```text
I     https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-I-agente-elicitador/AGENTE.md
II    https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-II-context-elicitation/SKILL.md
III   https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-III-agente-investigador/AGENTE.md
IV    https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-IV-transcript-processor/SKILL.md
V     https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-V-agente-analista/AGENTE.md
VI    https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-VI-affinity-diagram/SKILL.md
VII   https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-VII-persona-profile/SKILL.md
VIII  https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-VIII-journey-map/SKILL.md
IX    https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-IX-story-map/SKILL.md
X     https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-X-agente-diseniador/AGENTE.md
XI    https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-XI-figma-context/SKILL.md
XII   https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-XII-mockups-excalidraw/LEEME.md
XIII  https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-XIII-prototipo-figma/LEEME.md
XIV   https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-XIV-design-walkthrough/SKILL.md
XV    https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-XV-navigation-map/SKILL.md
XVI   https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-XVI-agente-evaluador/AGENTE.md
XVII  https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-XVII-usability-testing/SKILL.md
XVIII https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-XVIII-test-transcript-analyzer/SKILL.md
XIX   https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-XIX-orquestador-dcu/AGENTE.md
XX    https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-XX-catalogo-configuracion/README.md
XXI   https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-XXI-catalogo-artefactos/catalogo.md
XXII  https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-XXII-muestras-artefactos/README.md
XXIII https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-XXIII-guia-figuras/FIGURAS.md
```

Versión fijada de ejemplo (commit actual `52c06d5`):

```text
https://github.com/CrisHernz/Discovery_KOSMOLite/blob/52c06d5e251faf4bacbbbf28948ed415d34a9772/anexos/ANEXO-I-agente-elicitador/AGENTE.md
```

---

## 6. Citas sugeridas

En el cuerpo:

```text
(véase el Anexo I)
```

En la lista de referencias:

```text
CrisHernz. (2026). Anexo I. Agente @elicitador [Copia íntegra].
Discovery KOSMO Lite. https://github.com/CrisHernz/Discovery_KOSMOLite/blob/52c06d5.../anexos/ANEXO-I-agente-elicitador/AGENTE.md
```

Si la portada de la tesis usa tu nombre completo, sustituye `CrisHernz` por el nombre que corresponda. Para los anexos XX–XXIII, usa el mismo formato con el título y la URL del catálogo o la guía.

Cada `LEEME.md` ya incluye, al final, el **título asignado** y la **URL de GitHub** del anexo. Esa es la pieza que se copia a la portada de la tesis.

---

## 7. Pendientes antes de cerrar

- [ ] **Anexo XII:** agregar PNG/SVG de los mockups de Excalidraw en `anexos/ANEXO-XII-mockups-excalidraw/imagenes/`.
- [ ] **Anexo XIII:** agregar el enlace de Figma Design y las exportaciones PNG de `P-00` a `P-06`.
- [ ] **Figura 14:** decidir si la foto de la sesión va en el Anexo XIII o en la carpeta de evidencias; agregarla y anonimizarla.
- [ ] **Figura 13 duplicada:** renumerar la segunda como Figura 15 (o usar 13a/13b) y actualizar la referencia de la línea 80.
- [ ] **20 vs 21 skills:** corregir la línea 113 o justificar la diferencia.
- [ ] **XX–XXIII:** decidir si se citan en el cierre o se declaran como anexos digitales.
- [ ] **XXIII:** decidir si queda como anexo de la tesis o como guía de producción del repo.
- [ ] **Enlaces:** fijar el commit final y actualizar las URLs del apartado 5 y de cada `LEEME.md`.
- [ ] **Manifiesto:** regenerar `manifiesto.json` y `SHA256SUMS` si cambian las copias.
- [ ] **Secciones:** corregir la jerarquía corrupta de `escrito.md` (`1.3.111.1.11`, `1.41.7`, `1.51.8`, `1.61.9`).
- [ ] **Commit:** publicar el nuevo esquema y verificar que los 23 enlaces resuelvan.

---

## 8. Mantenimiento

Verificar los enlaces relativos y los hashes después de cualquier cambio:

```bash
node anexos/_scripts/check-links.mjs
sha256sum -c anexos/SHA256SUMS
```

Regenerar el catálogo, las portadas y el manifiesto:

```bash
node anexos/_scripts/generar-leemes.mjs
node anexos/_scripts/generar-catalogo.mjs
node anexos/_scripts/generar-catalogo-configuracion.mjs
SOURCE_COMMIT=$(git -C "../Empatiaq KOSMO Lite" rev-parse HEAD) node anexos/_scripts/generar-manifiesto.mjs
```

Obtener el commit final para fijar los enlaces:

```bash
git rev-parse HEAD
```

> Este índice se generó a partir de `escrito.md` el 2026-12-10. Si el documento cambia de numeración, actualiza primero la tabla del apartado 1 y después el resto.
