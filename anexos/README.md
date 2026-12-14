# Anexos — KOSMO Lite

> Este directorio reúne los anexos del documento de tesis y el paquete de reproducibilidad del flujo DCU. Los anexos **I–XIX** son copias literales de agentes, skills y evidencia gráfica; los anexos **XX–XXIII** contienen los catálogos, las muestras de artefactos y la guía de figuras.

## Índice de contenido

Los anexos **I–XIX** siguen el orden progresivo de aparición en el documento: agentes, skills y gráficos se intercalan según los encuentra el lector. Los anexos **XX–XXIII** forman el paquete de reproducibilidad y se ubican al final.

| Anexo | Título | Tipo | Descripción | Contenido | Estado |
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
| [XII](ANEXO-XII-mockups-excalidraw/LEEME.md) | Mockups de baja fidelidad | Gráfico | Evidencia gráfica de los flujos y arquitectura del sistema validados en la herramienta Excalidraw. | `LEEME.md` · `imagenes/` | Pendiente de imágenes |
| [XIII](ANEXO-XIII-prototipo-figma/LEEME.md) | Prototipo de alta fidelidad | Gráfico | Entregable principal del proyecto: el diseño visual construido en Figma Design aplicando la metodología de Atomic Design. | `LEEME.md` · `imagenes/` | Pendiente de enlace e imágenes |
| [XIV](ANEXO-XIV-design-walkthrough/LEEME.md) | Skill `design-walkthrough` | Skill | Procedimiento para procesar la narración humana del prototipo y estructurar el dictado de diseño clasificando su origen. | `LEEME.md` · `SKILL.md` | Copia literal |
| [XV](ANEXO-XV-navigation-map/LEEME.md) | Skill `navigation-map` | Skill | Procedimiento para reconciliar el dictado de diseño con las pantallas y generar el Mapa Navegacional validado. | `LEEME.md` · `SKILL.md` | Copia literal |
| [XVI](ANEXO-XVI-agente-evaluador/LEEME.md) | Agente `@evaluador` | Agente | Configuración del agente que estructura las pruebas de usabilidad, con prohibición de simular participantes. | `LEEME.md` · `AGENTE.md` | Copia literal |
| [XVII](ANEXO-XVII-usability-testing/LEEME.md) | Skill `usability-testing` | Skill | Procedimiento para redactar las tareas de prueba en lenguaje natural y definir el protocolo de moderación. | `LEEME.md` · `SKILL.md` | Copia literal |
| [XVIII](ANEXO-XVIII-test-transcript-analyzer/LEEME.md) | Skill `test-transcript-analyzer` | Skill | Procedimiento para procesar las sesiones de usuario, exigiendo la separación entre cita literal, observación e inferencia. | `LEEME.md` · `SKILL.md` | Copia literal |
| [XIX](ANEXO-XIX-orquestador-dcu/LEEME.md) | Agente `@orquestador-dcu` | Agente | Configuración del controlador central que gestiona los estados del flujo, las compuertas de aprobación y el ciclo de iteración. | `LEEME.md` · `AGENTE.md` | Copia literal |
| [XX](ANEXO-XX-catalogo-configuracion/README.md) | Catálogo de configuración completa | Catálogo | Copia literal del framework: 7 agentes, 21 skills, 15 comandos y `opencode.json`. | `README.md` · `agentes/` · `skills/` · `comandos/` · `opencode.json` | 44 archivos |
| [XXI](ANEXO-XXI-catalogo-artefactos/README.md) | Catálogo de artefactos | Catálogo | Índice completo de los 115 artefactos del ciclo DCU (113 activos + 2 archivados), con versión CSV. | `README.md` · `catalogo.md` · `catalogo.csv` · `archivados/` | 115 artefactos |
| [XXII](ANEXO-XXII-muestras-artefactos/README.md) | Muestras de artefactos | Selección | Selección de 17 artefactos representativos, copiados literalmente para impresión y cita. | `README.md` · 17 archivos `.md` | 17 muestras |
| [XXIII](ANEXO-XXIII-guia-figuras/README.md) | Guía de figuras y capturas | Guía | Guía de producción de las figuras 4–14: archivo, líneas y fragmento que debe capturarse. | `README.md` · `FIGURAS.md` | 10 listas + 2 pendientes |

## Correspondencia con el documento

| Referencia del documento | Anexo | Contenido |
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

## Composición del directorio

| Bloque | Anexos | Contenido |
|---|---|---|
| Agentes | I, III, V, X, XVI, XIX | Copias literales de 6 agentes del framework. |
| Skills | II, IV, VI, VII, VIII, IX, XI, XIV, XV, XVII, XVIII | Copias literales de 11 skills del flujo metodológico. |
| Gráficos | XII, XIII | Mockups de Excalidraw y prototipo de Figma Design; pendientes de imágenes o enlace. |
| Reproducibilidad | XX, XXI, XXII, XXIII | Catálogo de configuración, catálogo de artefactos, muestras y guía de figuras. |

## Conteos

| Métrica | Valor | Detalle |
|---|---:|---|
| Anexos de contenido | 19 | I–XIX: 6 agentes + 11 skills + 2 gráficos |
| Anexos de reproducibilidad | 4 | XX–XXIII |
| Agentes | 7 | 6 con anexo individual + `@planificador` solo en el Anexo XX |
| Skills | 21 | 11 con anexo individual + 10 solo en el Anexo XX |
| Comandos | 15 | Puntos de entrada del framework |
| Artefactos con `artifact_id` | 115 | 113 activos + 2 archivados (`VDIR-001`, `MOOD-001`) |
| Vínculos de trazabilidad | 294 | Registro completo del proyecto |
| Archivos con hash | 80 | 17 copias de agentes/skills + 44 de configuración + 2 archivados + 17 muestras |
| Artefactos aprobados | 0 | Ningún artefacto con estado `approved` |

## Notas de contenido

- **`@planificador` fuera de la secuencia.** No tiene anexo individual I–XIX porque el documento no lo cita como anexo. Su copia se conserva en `_archivo/ANEXO-planificador/` y su versión completa está dentro del Anexo XX (`agentes/planificador.md`).
- **Anexos gráficos XII y XIII.** No contienen archivos con hash en esta versión. Sus `LEEME.md` describen qué imágenes o enlaces faltan; no se incluyeron imágenes inventadas ni capturas del prototipo legacy.
- **Anexo XXIII.** Reúne la guía de figuras y capturas. Conserva dos documentos de apoyo (`README.md` y `FIGURAS.md`) y no copia imágenes.
- **Sobre las “20 skills”.** El texto de conclusiones menciona 20 skills; la configuración real contiene 21. La diferencia es `forms-exporter`, una skill opcional que no forma parte del flujo mínimo.
- **Sobre los “115 artefactos”.** El repositorio publica 113 artefactos activos; la tesis reporta 115 porque incluye `VDIR-001` y `MOOD-001`, archivados en la fecha de corte y conservados en `ANEXO-XXI-catalogo-artefactos/archivados/`.
- **Sobre las figuras.** El texto contiene dos “Figura 13”: una para `usability-testing` (Anexo XVII) y otra para `test-transcript-analyzer` (Anexo XVIII). La guía del Anexo XXIII propone renumerar la segunda como Figura 15 y mantener la fotografía de la sesión como Figura 14.

## Integridad

Cada copia publicada tiene su hash SHA-256 registrado en [`manifiesto.json`](manifiesto.json) y en [`SHA256SUMS`](SHA256SUMS). El manifiesto resume el origen, la fecha de corte y el commit de cada archivo. Los scripts de generación que produjeron estos anexos se encuentran en [`_scripts/`](_scripts/) y no forman parte del cuerpo de la tesis.
