# Anexos — KOSMO Lite

> Este directorio contiene los anexos citados en el documento y el paquete de reproducibilidad del flujo. Cada anexo de contenido es una **copia literal** de un archivo del repositorio o del framework, con su ruta de origen y su hash. No se inventan imágenes ni se editan las copias.

## Índice

Los anexos **I–XIX** siguen el orden progresivo de aparición en `escrito.md`: agentes, skills y gráficos se intercalan según los encuentra el lector. Los anexos **XX–XXIII** son el paquete de reproducibilidad y se colocan al final.

| Anexo | Título | Tipo | Descripción | Entrada | Estado |
|---|---|---|---|---|---|
| [I](ANEXO-I-agente-elicitador/LEEME.md) | Agente `@elicitador` | Agente | Configuración del agente encargado de convertir un brief vago en un contexto estructurado, garantizando que no se asuman datos no validados. | `LEEME.md` · `AGENTE.md` | Copia literal |
| [II](ANEXO-II-context-elicitation/LEEME.md) | Skill `context-elicitation` | Skill | Procedimiento que guía la entrevista inicial en cinco dimensiones para estructurar el contexto del proyecto. | `LEEME.md` · `SKILL.md` | Copia literal |
| [III](ANEXO-III-agente-investigador/LEEME.md) | Agente `@investigador` | Agente | Configuración del agente encargado de gestionar fuentes y extraer evidencias literales de las transcripciones, con estricto rigor ético. | `LEEME.md` · `AGENTE.md` | Copia literal |
| [IV](ANEXO-IV-transcript-processor/LEEME.md) | Skill `transcript-processor` | Skill | Procedimiento de tres pasos (verificación ética, extracción literal y agrupación) para transformar transcripciones en hallazgos trazables. | `LEEME.md` · `SKILL.md` | Copia literal |
| [V](ANEXO-V-agente-analista/LEEME.md) | Agente `@analista` | Agente | Configuración del agente que sintetiza la evidencia en insights y arquetipos, con prohibición de inventar información. | `LEEME.md` · `AGENTE.md` | Copia literal |
| [VI](ANEXO-VI-affinity-diagram/LEEME.md) | Skill `affinity-diagram` | Skill | Procedimiento para agrupar hallazgos dispersos en temas, exigiendo que cada hallazgo pertenezca a un único grupo. | `LEEME.md` · `SKILL.md` | Copia literal |
| [VII](ANEXO-VII-persona-profile/LEEME.md) | Skill `persona-profile` | Skill | Procedimiento para construir arquetipos de usuario, evitando copiar participantes reales o inventar datos. | `LEEME.md` · `SKILL.md` | Copia literal |
| [VIII](ANEXO-VIII-journey-map/LEEME.md) | Skill `journey-map` | Skill | Procedimiento para mapear el recorrido del usuario y detectar puntos de dolor a partir del arquetipo aprobado. | `LEEME.md` · `SKILL.md` | Copia literal |
| [IX](ANEXO-IX-story-map/LEEME.md) | Skill `story-map` | Skill | Procedimiento para desglosar el recorrido en historias de usuario y definir la línea de corte del MVP. | `LEEME.md` · `SKILL.md` | Copia literal |
| [X](ANEXO-X-agente-diseniador/LEEME.md) | Agente `@diseniador` | Agente | Configuración del agente que genera la arquitectura de información y el prompt maestro, sin generar interfaces visuales. | `LEEME.md` · `AGENTE.md` | Copia literal |
| [XI](ANEXO-XI-figma-context/LEEME.md) | Skill `figma-context` | Skill | Procedimiento para crear el prompt maestro de diseño, abstrayendo los requisitos sin usar vocabulario técnico de Atomic Design. | `LEEME.md` · `SKILL.md` | Copia literal |
| [XII](ANEXO-XII-mockups-excalidraw/LEEME.md) | Mockups de baja fidelidad | Gráfico | Evidencia gráfica de los flujos y arquitectura del sistema validados en la herramienta Excalidraw. | `LEEME.md` | **Pendiente de imágenes** |
| [XIII](ANEXO-XIII-prototipo-figma/LEEME.md) | Prototipo de alta fidelidad | Gráfico | Entregable principal del proyecto: el diseño visual construido en Figma Design aplicando la metodología de Atomic Design. | `LEEME.md` | **Pendiente de enlace/imágenes** |
| [XIV](ANEXO-XIV-design-walkthrough/LEEME.md) | Skill `design-walkthrough` | Skill | Procedimiento para procesar la narración humana del prototipo y estructurar el dictado de diseño clasificando su origen. | `LEEME.md` · `SKILL.md` | Copia literal |
| [XV](ANEXO-XV-navigation-map/LEEME.md) | Skill `navigation-map` | Skill | Procedimiento para reconciliar el dictado de diseño con las pantallas y generar el Mapa Navegacional validado. | `LEEME.md` · `SKILL.md` | Copia literal |
| [XVI](ANEXO-XVI-agente-evaluador/LEEME.md) | Agente `@evaluador` | Agente | Configuración del agente que estructura las pruebas de usabilidad, con prohibición de simular participantes. | `LEEME.md` · `AGENTE.md` | Copia literal |
| [XVII](ANEXO-XVII-usability-testing/LEEME.md) | Skill `usability-testing` | Skill | Procedimiento para redactar las tareas de prueba en lenguaje natural y definir el protocolo de moderación. | `LEEME.md` · `SKILL.md` | Copia literal |
| [XVIII](ANEXO-XVIII-test-transcript-analyzer/LEEME.md) | Skill `test-transcript-analyzer` | Skill | Procedimiento para procesar las sesiones de usuario, exigiendo la separación entre cita literal, observación e inferencia. | `LEEME.md` · `SKILL.md` | Copia literal |
| [XIX](ANEXO-XIX-orquestador-dcu/LEEME.md) | Agente `@orquestador-dcu` | Agente | Configuración del controlador central que gestiona los estados del flujo, las compuertas de aprobación y el ciclo de iteración. | `LEEME.md` · `AGENTE.md` | Copia literal |
| [XX](ANEXO-XX-catalogo-configuracion/README.md) | Catálogo de configuración completa | Catálogo | Copia literal del framework: 7 agentes, 21 skills, 15 comandos y `opencode.json`. | `README.md` | 44 archivos |
| [XXI](ANEXO-XXI-catalogo-artefactos/README.md) | Catálogo de artefactos | Catálogo | Índice completo de los 115 artefactos del ciclo DCU (113 activos + 2 archivados), con versión CSV. | `README.md` · `catalogo.md` · `catalogo.csv` | 115 artefactos |
| [XXII](ANEXO-XXII-muestras-artefactos/README.md) | Muestras de artefactos | Selección | Selección de 17 artefactos representativos, copiados literalmente para impresión y cita. | `README.md` | 17 muestras |
| [XXIII](ANEXO-XXIII-guia-figuras/README.md) | Guía de figuras y capturas | Guía | Guía de producción de las figuras 4–14: archivo, líneas y fragmento que debe capturarse. | `README.md` · `FIGURAS.md` | 10 listas + 2 pendientes |

## Correspondencia con el documento

| Referencia del documento | Anexo | Qué contiene |
|---|---|---|
| ANEXO I | [I](ANEXO-I-agente-elicitador/AGENTE.md) | Agente `@elicitador` completo |
| ANEXO II | [II](ANEXO-II-context-elicitation/SKILL.md) | Skill `context-elicitation` completa |
| ANEXO III | [III](ANEXO-III-agente-investigador/AGENTE.md) | Agente `@investigador` completo |
| ANEXO IV | [IV](ANEXO-IV-transcript-processor/SKILL.md) | Skill `transcript-processor` completa |
| ANEXO V | [V](ANEXO-V-agente-analista/AGENTE.md) | Agente `@analista` completo |
| ANEXO VI | [VI](ANEXO-VI-affinity-diagram/SKILL.md) | Skill `affinity-diagram` completa |
| ANEXO VII | [VII](ANEXO-VII-persona-profile/SKILL.md) | Skill `persona-profile` completa |
| ANEXO VIII | [VIII](ANEXO-VIII-journey-map/SKILL.md) | Skill `journey-map` completa |
| ANEXO IX | [IX](ANEXO-IX-story-map/SKILL.md) | Skill `story-map` completa |
| ANEXO X | [X](ANEXO-X-agente-diseniador/AGENTE.md) | Agente `@diseniador` completo |
| ANEXO XI | [XI](ANEXO-XI-figma-context/SKILL.md) | Skill `figma-context` completa |
| ANEXO XII | [XII](ANEXO-XII-mockups-excalidraw/LEEME.md) | Mockups de baja fidelidad |
| ANEXO XIII | [XIII](ANEXO-XIII-prototipo-figma/LEEME.md) | Prototipo de alta fidelidad |
| ANEXO XIV | [XIV](ANEXO-XIV-design-walkthrough/SKILL.md) | Skill `design-walkthrough` completa |
| ANEXO XV | [XV](ANEXO-XV-navigation-map/SKILL.md) | Skill `navigation-map` completa |
| ANEXO XVI | [XVI](ANEXO-XVI-agente-evaluador/AGENTE.md) | Agente `@evaluador` completo |
| ANEXO XVII | [XVII](ANEXO-XVII-usability-testing/SKILL.md) | Skill `usability-testing` completa |
| ANEXO XVIII | [XVIII](ANEXO-XVIII-test-transcript-analyzer/SKILL.md) | Skill `test-transcript-analyzer` completa |
| ANEXO XIX | [XIX](ANEXO-XIX-orquestador-dcu/AGENTE.md) | Agente `@orquestador-dcu` completo |
| Anexo de configuración | [XX](ANEXO-XX-catalogo-configuracion/README.md) | 7 agentes, 21 skills, 15 comandos y `opencode.json` |
| Anexo de artefactos | [XXI](ANEXO-XXI-catalogo-artefactos/catalogo.md) | Catálogo de los 115 artefactos |
| Anexo de muestras | [XXII](ANEXO-XXII-muestras-artefactos/README.md) | 17 artefactos representativos |
| Anexo de figuras | [XXIII](ANEXO-XXIII-guia-figuras/FIGURAS.md) | Fragmentos y guía de captura |

## Cómo enlazar desde el documento

Enlace absoluto a GitHub (recomendado para el documento final):

```text
https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-I-agente-elicitador/AGENTE.md
```

Enlace relativo (útil si el documento y el repositorio se distribuyen juntos):

```markdown
[Anexo I — Agente @elicitador](ANEXO-I-agente-elicitador/AGENTE.md)
```

Formato de cita sugerido:

```text
Anexo I. Agente @elicitador. Repositorio Discovery KOSMOLite.
Disponible en: https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main/anexos/ANEXO-I-agente-elicitador/AGENTE.md
```

Para una cita con contexto, enlaza al `LEEME.md` del anexo; para el contenido completo, enlaza al `SKILL.md` o `AGENTE.md`.

## Convenciones

1. **Copias literales.** Los archivos `AGENTE.md` y `SKILL.md` de los anexos I–XIX no se editan. Si el framework cambia, se vuelven a copiar.
2. **Trazabilidad.** Cada copia declara su archivo fuente y su hash en `manifiesto.json`.
3. **Una sola fuente de verdad.** Los artefactos activos viven en las etapas 01–06. El Anexo XXI los cataloga; el Anexo XXII solo selecciona muestras.
4. **Imágenes pendientes.** Los anexos XII y XIII no se completan con imágenes inventadas. Se agregan cuando el autor las exporta.
5. **Numeración por aparición.** I–XIX siguen el orden en que el lector encuentra agentes, skills y gráficos en `escrito.md`; no se agrupan por tipo.
6. **Planificador fuera de la secuencia.** El agente `@planificador` no se cita como anexo individual en el documento. Se conserva en `_archivo/ANEXO-planificador/` y sigue documentado dentro del Anexo XX.

## Conteos y notas de coherencia

| Métrica | Valor | Nota |
|---|---:|---|
| Anexos de contenido | 19 | I–XIX: 6 agentes + 11 skills + 2 gráficos |
| Anexos de reproducibilidad | 4 | XX–XXIII |
| Agentes | 7 | 6 con anexo individual + `@planificador` solo en el Anexo XX |
| Skills | 21 | 11 con anexo individual + 10 solo en el Anexo XX |
| Comandos | 15 | Puntos de entrada `/...` |
| Artefactos con `artifact_id` | 115 | 113 activos + 2 archivados (`VDIR-001`, `MOOD-001`) |
| Vínculos | 294 | `_traceability/vinculos.json` |
| Archivos con hash | 80 | 17 copias de agentes/skills + 44 de configuración + 2 archivados + 17 muestras |
| Artefactos aprobados | 0 | Ningún `approved` |

### Sobre las “20 skills”

El texto de conclusiones dice **20 skills**; la configuración real tiene **21**. La diferencia es `forms-exporter`, una skill opcional que no forma parte del flujo mínimo. Para que el documento y el repositorio coincidan:

- Escribe **“21 skills (20 del flujo metodológico + 1 exportador opcional)”**, o
- Escribe **“20 skills del flujo metodológico”** y aclara que `forms-exporter` no se contó.

### Sobre los “115 artefactos”

El repositorio publica **113 artefactos activos**. La tesis reporta **115** porque incluye `VDIR-001` y `MOOD-001`, archivados en la fecha de corte. Ambos se conservan en `ANEXO-XXI-catalogo-artefactos/archivados/` para que el total coincida con la Tabla 7 y con la referencia de `FUNDAMENTOS-001`. El resto de `08-bitacora/` no se publica.

### Sobre las figuras

El texto tiene **dos “Figura 13”**: una para `usability-testing` (Anexo XVII) y otra para `test-transcript-analyzer` (Anexo XVIII). Se recomienda renumerar la segunda como **Figura 15** y mantener la fotografía de la sesión como **Figura 14**. La guía completa está en [`ANEXO-XXIII-guia-figuras/`](ANEXO-XXIII-guia-figuras/README.md).

## Integridad y regeneración

Verificar los hashes:

```bash
sha256sum -c anexos/SHA256SUMS
```

Regenerar después de un cambio:

```bash
# Catálogo de artefactos (Anexo XXI)
node anexos/_scripts/generar-catalogo.mjs

# Catálogo de configuración (Anexo XX)
node anexos/_scripts/generar-catalogo-configuracion.mjs

# Portadas de los anexos I–XIX
node anexos/_scripts/generar-leemes.mjs

# Manifiesto y hashes (Anexos I–XXII)
SOURCE_COMMIT=$(git -C "../Empatiaq KOSMO Lite" rev-parse HEAD) node anexos/_scripts/generar-manifiesto.mjs
```

Los scripts están en [`_scripts/`](_scripts/) y no forman parte del cuerpo de la tesis. El manifiesto completo está en [`manifiesto.json`](manifiesto.json).
