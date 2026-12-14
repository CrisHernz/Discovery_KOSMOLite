# Anexo XX — Catálogo de configuración completa

> Copia literal del framework en la fecha de corte (2026-12-10). Reúne los **7 agentes**, las **21 skills**, los **15 comandos** y el archivo `opencode.json`. Los anexos I–XIX incluyen las copias individuales de 6 agentes y de las 11 skills descritas en el documento, además de los 2 anexos gráficos; este anexo reúne todos los agentes y todas las skills, incluidas las 10 restantes, para que la configuración sea reproducible.

## Resumen

| Componente | Cantidad | Nota |
|---|---:|---|
| Agentes | 7 | 6 con anexo individual + 1 solo en este catálogo (`@planificador`) |
| Skills | 21 | 11 con anexo individual + 10 solo en este catálogo (incluye `forms-exporter`, opcional) |
| Comandos | 15 | Puntos de entrada `/...` |
| Configuración | 1 | `opencode.json` con permisos y modo de los agentes |

## Agentes

| Agente | Etapa | Propósito | Archivo | Anexo individual |
|---|---|---|---|---|
| `@elicitador` | 01 · Planificación | Obtener objetivo, contexto y documentación inicial; marcar supuestos. | [`agentes/elicitador.md`](agentes/elicitador.md) | Anexo I |
| `@planificador` | 01 · Planificación | Convertir el objetivo en preguntas y plan de investigación. | [`agentes/planificador.md`](agentes/planificador.md) | — (solo catálogo) |
| `@investigador` | 02 · Investigación | Gestionar fuentes, participantes, entrevistas, transcripciones, evidencias y hallazgos. | [`agentes/investigador.md`](agentes/investigador.md) | Anexo III |
| `@analista` | 03 · Análisis | Producir insights, necesidades, personas, journeys, oportunidades, story maps y MVP. | [`agentes/analista.md`](agentes/analista.md) | Anexo V |
| `@diseniador` | 04 · Diseño | Producir fundamentos, pantallas, mapa navegacional, prompt maestro, DICTADO-DISENO y, en legado, snapshot y análisis. | [`agentes/diseniador.md`](agentes/diseniador.md) | Anexo X |
| `@evaluador` | 05 · Evaluación | Diseñar y registrar pruebas, evaluar heurísticamente y emitir recomendaciones. | [`agentes/evaluador.md`](agentes/evaluador.md) | Anexo XVI |
| `@orquestador-dcu` | Coordinación | Coordinar estados, dependencias, compuertas, trazabilidad e iteraciones. | [`agentes/orquestador-dcu.md`](agentes/orquestador-dcu.md) | Anexo XIX |

## Skills

| Skill | Etapa | Propósito | Archivo | Anexo individual |
|---|---|---|---|---|
| `context-elicitation` | 01 · Planificación | Extraer contexto en cinco dimensiones y generar preguntas para el PO. | [`skills/context-elicitation/SKILL.md`](skills/context-elicitation/SKILL.md) | Anexo II |
| `transcript-processor` | 02 · Investigación | Procesar transcripciones y extraer evidencias y hallazgos. | [`skills/transcript-processor/SKILL.md`](skills/transcript-processor/SKILL.md) | Anexo IV |
| `affinity-diagram` | 03 · Análisis | Agrupar hallazgos en temas y generar insights. | [`skills/affinity-diagram/SKILL.md`](skills/affinity-diagram/SKILL.md) | Anexo VI |
| `persona-profile` | 03 · Análisis | Construir arquetipos de usuario desde patrones de evidencia. | [`skills/persona-profile/SKILL.md`](skills/persona-profile/SKILL.md) | Anexo VII |
| `journey-map` | 03 · Análisis | Mapear el recorrido del usuario y detectar oportunidades. | [`skills/journey-map/SKILL.md`](skills/journey-map/SKILL.md) | Anexo VIII |
| `story-map` | 03 · Análisis | Descomponer historias y definir la línea de corte del MVP. | [`skills/story-map/SKILL.md`](skills/story-map/SKILL.md) | Anexo IX |
| `figma-context` | 04 · Diseño | Generar el prompt maestro para Figma Design. | [`skills/figma-context/SKILL.md`](skills/figma-context/SKILL.md) | Anexo XI |
| `design-walkthrough` | 04 · Diseño | Procesar el dictado del diseño y producir DICTADO-DISENO. | [`skills/design-walkthrough/SKILL.md`](skills/design-walkthrough/SKILL.md) | Anexo XIV |
| `navigation-map` | 04 · Diseño | Documentar y verificar rutas, pantallas y transiciones. | [`skills/navigation-map/SKILL.md`](skills/navigation-map/SKILL.md) | Anexo XV |
| `usability-testing` | 05 · Evaluación | Diseñar el plan, las tareas y el protocolo de prueba. | [`skills/usability-testing/SKILL.md`](skills/usability-testing/SKILL.md) | Anexo XVII |
| `test-transcript-analyzer` | 05 · Evaluación | Analizar transcripciones de usabilidad y emitir recomendaciones. | [`skills/test-transcript-analyzer/SKILL.md`](skills/test-transcript-analyzer/SKILL.md) | Anexo XVIII |
| `design-foundations` | 04 · Diseño | Consolidar paleta, tipografía, accesibilidad y tokens. | [`skills/design-foundations/SKILL.md`](skills/design-foundations/SKILL.md) | — (solo catálogo) |
| `discovery-interview` | 02 · Investigación | Generar una guía de entrevista de descubrimiento. | [`skills/discovery-interview/SKILL.md`](skills/discovery-interview/SKILL.md) | — (solo catálogo) |
| `forms-exporter` | 02 · Investigación | Exportar encuestas a formato Google Forms (opcional). | [`skills/forms-exporter/SKILL.md`](skills/forms-exporter/SKILL.md) | — (solo catálogo) |
| `heuristic-evaluation` | 05 · Evaluación | Evaluar contra heurísticas de Nielsen y WCAG 2.2 AA. | [`skills/heuristic-evaluation/SKILL.md`](skills/heuristic-evaluation/SKILL.md) | — (solo catálogo) |
| `moodboard-designer` | 04 · Diseño | Crear moodboards justificados y trazables. | [`skills/moodboard-designer/SKILL.md`](skills/moodboard-designer/SKILL.md) | — (solo catálogo) |
| `prototype-analysis` | 04 · Diseño | (Legado) Analizar estructuralmente el prototipo exportado. | [`skills/prototype-analysis/SKILL.md`](skills/prototype-analysis/SKILL.md) | — (solo catálogo) |
| `prototype-intake` | 04 · Diseño | (Legado) Descargar el prototipo y crear un snapshot inmutable. | [`skills/prototype-intake/SKILL.md`](skills/prototype-intake/SKILL.md) | — (solo catálogo) |
| `prototype-refinement` | 04 · Diseño | Convertir una solicitud en brief incremental y CAMBIO-DISENO. | [`skills/prototype-refinement/SKILL.md`](skills/prototype-refinement/SKILL.md) | — (solo catálogo) |
| `screen-design` | 04 · Diseño | Distribuir pantallas, layout y componentes. | [`skills/screen-design/SKILL.md`](skills/screen-design/SKILL.md) | — (solo catálogo) |
| `visual-direction` | 04 · Diseño | Definir la dirección visual del producto. | [`skills/visual-direction/SKILL.md`](skills/visual-direction/SKILL.md) | — (solo catálogo) |

## Comandos

| Comando | Agente | Propósito | Archivo |
|---|---|---|---|
| `/actualizar-navegacion` | `@diseniador` | Reconcilia DICTADO-DISENO (flujo vigente) o ANALISIS-PROTO (legado) con MAPA-NAVEGACION/PANTALLAS y actualiza el mapa navegacional | [`comandos/actualizar-navegacion.md`](comandos/actualizar-navegacion.md) |
| `/agregar-insight` | `@analista` | Crea insights y necesidades desde hallazgos revisados | [`comandos/agregar-insight.md`](comandos/agregar-insight.md) |
| `/analizar-prototipo` | `@diseniador` | (LEGADO Figma Make/Magic Patterns) Analiza estructuralmente el prototipo descargado y registra ANALISIS-PROTO | [`comandos/analizar-prototipo.md`](comandos/analizar-prototipo.md) |
| `/dcu-bitacora` | `@orquestador-dcu` | Registra un cambio en la bitácora del proyecto | [`comandos/dcu-bitacora.md`](comandos/dcu-bitacora.md) |
| `/dcu-init` | `@orquestador-dcu` | Inicializa la estructura de proyecto DCU desde templates/project/ | [`comandos/dcu-init.md`](comandos/dcu-init.md) |
| `/dcu-iteration-close` | `@orquestador-dcu` | Cierra la iteración actual y prepara la siguiente | [`comandos/dcu-iteration-close.md`](comandos/dcu-iteration-close.md) |
| `/dcu-plan` | `@orquestador-dcu` | Inicia una nueva iteración del ciclo DCU | [`comandos/dcu-plan.md`](comandos/dcu-plan.md) |
| `/dcu-reporte` | `@orquestador-dcu` | Genera reporte de estado actual del proyecto DCU | [`comandos/dcu-reporte.md`](comandos/dcu-reporte.md) |
| `/dcu-status` | `@orquestador-dcu` | Actualiza PROJECT_STATUS.md y checkpoint.json con el estado actual | [`comandos/dcu-status.md`](comandos/dcu-status.md) |
| `/dcu-validate` | `@orquestador-dcu` | Valida IDs, rutas, frontmatter y compuertas del proyecto | [`comandos/dcu-validate.md`](comandos/dcu-validate.md) |
| `/descargar-prototipo` | `@diseniador` | (LEGADO Figma Make/Magic Patterns) Descarga o importa el prototipo exportado y genera snapshot e inventario de pantallas, navegación y componentes | [`comandos/descargar-prototipo.md`](comandos/descargar-prototipo.md) |
| `/migrar-identificadores` | `@orquestador-dcu` | Simula o aplica la migración de IDs legados a la convención canónica | [`comandos/migrar-identificadores.md`](comandos/migrar-identificadores.md) |
| `/procesar-dictado-diseno` | `@diseniador` | Procesa el recorrido y dictado del diseño en Figma Design, produce DICTADO-DISENO y prepara el ajuste de MAPA-NAVEGACION y PLAN-PRUEBA | [`comandos/procesar-dictado-diseno.md`](comandos/procesar-dictado-diseno.md) |
| `/procesar-transcripcion` | `@investigador` | Procesa una transcripción de entrevista y produce evidencias y hallazgos | [`comandos/procesar-transcripcion.md`](comandos/procesar-transcripcion.md) |
| `/refinar-prototipo` | `@diseniador` | Convierte una orden de texto en un brief de refinamiento para Figma Design (o, en legado, en un prompt para Figma Make/Magic Patterns) | [`comandos/refinar-prototipo.md`](comandos/refinar-prototipo.md) |

## Configuración

- [`opencode.json`](opencode.json) define el modo `subagent`, las descripciones y los permisos de los 7 agentes. El orquestador es el único que declara permisos `task` para invocar a los otros seis.
- Los agentes y skills se copiaron desde `.opencode/agents/` y `.opencode/skills/`. Los comandos se copiaron desde `.opencode/commands/`.
- Los scripts de apoyo (`.opencode/scripts/dcu-validate.mjs`, `prototype-intake.mjs`, etc.) no se copian en este anexo; se referencian en el repositorio del framework.

## Nota de conteo

El texto de conclusiones dice “20 skills”; la configuración real tiene **21**. La diferencia es `forms-exporter`, una skill opcional de investigación que no forma parte del flujo mínimo. Para que el documento y el repositorio coincidan, se recomienda una de estas dos opciones:

1. Escribir **“21 skills (20 del flujo metodológico + 1 exportador opcional)”**.
2. Escribir **“20 skills del flujo metodológico”** y aclarar que `forms-exporter` no se contó.

## Integridad

Los hashes SHA-256 de los 44 archivos de configuración están en `anexos/manifiesto.json` y en `anexos/SHA256SUMS`. Las copias individuales de los anexos I–XIX también tienen su propio hash. Para verificar:

```bash
sha256sum -c anexos/SHA256SUMS
```

> No editar las copias. Si el framework cambia, vuelve a copiar los archivos y regenera el manifiesto.
