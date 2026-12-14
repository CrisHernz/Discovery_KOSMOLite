// Genera los LEEME.md de los anexos de contenido I–XIX.
// Uso: node anexos/_scripts/generar-leemes.mjs

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const REPO_URL = "https://github.com/CrisHernz/Discovery_KOSMOLite/blob/main";

const items = [
  {
    numeral: "I",
    slug: "ANEXO-I-agente-elicitador",
    title: "Agente `@elicitador`",
    description:
      "Configuración del agente encargado de convertir un brief vago en un contexto estructurado, garantizando que no se asuman datos no validados.",
    type: "Agente",
    stage: "01 · Planificación",
    source: ".opencode/agents/elicitador.md",
    copy: "AGENTE.md",
    use:
      "Se cita en la Actividad 1, al presentar el rol que estructura el problema y protege la validez del DCU frente a los supuestos.",
  },
  {
    numeral: "II",
    slug: "ANEXO-II-context-elicitation",
    title: "Skill `context-elicitation`",
    description:
      "Procedimiento que guía la entrevista inicial en cinco dimensiones para estructurar el contexto del proyecto.",
    type: "Skill",
    stage: "01 · Planificación",
    source: ".opencode/skills/context-elicitation/SKILL.md",
    copy: "SKILL.md",
    use:
      "Se cita en la Actividad 1 para explicar cómo el @elicitador convierte un brief vago en contexto estructurado y cómo marca los datos no validados como SUPUESTOS.",
  },
  {
    numeral: "III",
    slug: "ANEXO-III-agente-investigador",
    title: "Agente `@investigador`",
    description:
      "Configuración del agente encargado de gestionar fuentes y extraer evidencias literales de las transcripciones, con estricto rigor ético.",
    type: "Agente",
    stage: "02 · Investigación",
    source: ".opencode/agents/investigador.md",
    copy: "AGENTE.md",
    use:
      "Se cita en la Actividad 1, cuando el orquestador delega la investigación y el agente procesa la transcripción para producir evidencia pura.",
  },
  {
    numeral: "IV",
    slug: "ANEXO-IV-transcript-processor",
    title: "Skill `transcript-processor`",
    description:
      "Procedimiento de tres pasos (verificación ética, extracción literal y agrupación) para transformar transcripciones en hallazgos trazables.",
    type: "Skill",
    stage: "02 · Investigación",
    source: ".opencode/skills/transcript-processor/SKILL.md",
    copy: "SKILL.md",
    use:
      "Se cita en la Actividad 1, al describir cómo el @investigador convierte la transcripción en EVIDENCIA y HALLAZGO sin alterar el lenguaje del participante.",
  },
  {
    numeral: "V",
    slug: "ANEXO-V-agente-analista",
    title: "Agente `@analista`",
    description:
      "Configuración del agente que sintetiza la evidencia en insights y arquetipos, con prohibición de inventar información.",
    type: "Agente",
    stage: "03 · Análisis",
    source: ".opencode/agents/analista.md",
    copy: "AGENTE.md",
    use:
      "Se cita en la Actividad 2, al explicar la síntesis y la construcción de requisitos a partir de los hallazgos aprobados.",
  },
  {
    numeral: "VI",
    slug: "ANEXO-VI-affinity-diagram",
    title: "Skill `affinity-diagram`",
    description:
      "Procedimiento para agrupar hallazgos dispersos en temas, exigiendo que cada hallazgo pertenezca a un único grupo.",
    type: "Skill",
    stage: "03 · Análisis",
    source: ".opencode/skills/affinity-diagram/SKILL.md",
    copy: "SKILL.md",
    use:
      "Se cita en la Actividad 2 para explicar la agrupación temática previa a los insights y la separación entre evidencia e interpretación.",
  },
  {
    numeral: "VII",
    slug: "ANEXO-VII-persona-profile",
    title: "Skill `persona-profile`",
    description:
      "Procedimiento para construir arquetipos de usuario, evitando copiar participantes reales o inventar datos.",
    type: "Skill",
    stage: "03 · Análisis",
    source: ".opencode/skills/persona-profile/SKILL.md",
    copy: "SKILL.md",
    use:
      "Se cita en la Actividad 2 para justificar que las Personas son arquetipos y no personas reales, y que su validez depende de la evidencia aprobada.",
  },
  {
    numeral: "VIII",
    slug: "ANEXO-VIII-journey-map",
    title: "Skill `journey-map`",
    description:
      "Procedimiento para mapear el recorrido del usuario y detectar puntos de dolor a partir del arquetipo aprobado.",
    type: "Skill",
    stage: "03 · Análisis",
    source: ".opencode/skills/journey-map/SKILL.md",
    copy: "SKILL.md",
    use:
      "Se cita en la Actividad 2, después de aprobar la Persona, para construir el Journey Map y detectar oportunidades.",
  },
  {
    numeral: "IX",
    slug: "ANEXO-IX-story-map",
    title: "Skill `story-map`",
    description:
      "Procedimiento para desglosar el recorrido en historias de usuario y definir la línea de corte del MVP.",
    type: "Skill",
    stage: "03 · Análisis",
    source: ".opencode/skills/story-map/SKILL.md",
    copy: "SKILL.md",
    use:
      "Se cita en la Actividad 2 para explicar la priorización, la trazabilidad de las historias y el corte del MVP.",
  },
  {
    numeral: "X",
    slug: "ANEXO-X-agente-diseniador",
    title: "Agente `@diseniador`",
    description:
      "Configuración del agente que genera la arquitectura de información y el prompt maestro, sin generar interfaces visuales.",
    type: "Agente",
    stage: "04 · Diseño",
    source: ".opencode/agents/diseniador.md",
    copy: "AGENTE.md",
    use:
      "Se cita en la Actividad 3, al habilitar el traspaso del análisis al diseño y al cargar la skill figma-context.",
  },
  {
    numeral: "XI",
    slug: "ANEXO-XI-figma-context",
    title: "Skill `figma-context`",
    description:
      "Procedimiento para crear el prompt maestro de diseño, abstrayendo los requisitos sin usar vocabulario técnico de Atomic Design.",
    type: "Skill",
    stage: "04 · Diseño",
    source: ".opencode/skills/figma-context/SKILL.md",
    copy: "SKILL.md",
    use:
      "Se cita en la Actividad 3 para explicar el plano de diseño generado por la IA y el límite: la IA no dibuja ni genera interfaces.",
  },
  {
    numeral: "XII",
    slug: "ANEXO-XII-mockups-excalidraw",
    title: "Mockups de baja fidelidad (Excalidraw)",
    description:
      "Evidencia gráfica de los flujos y arquitectura del sistema validados en la herramienta Excalidraw.",
    type: "Anexo gráfico",
    stage: "04 · Diseño",
    kind: "graphic",
    status: "**Pendiente de imágenes**",
    use: "Se cita en la Actividad 3 y corresponde a la Figura 10 del documento.",
  },
  {
    numeral: "XIII",
    slug: "ANEXO-XIII-prototipo-figma",
    title: "Prototipo de alta fidelidad (Figma Design)",
    description:
      "Entregable principal del proyecto: el diseño visual construido en Figma Design aplicando la metodología de Atomic Design.",
    type: "Anexo gráfico",
    stage: "04 · Diseño",
    kind: "graphic",
    status: "**Pendiente de enlace y/o imágenes**",
    use:
      "Se cita en la Actividad 3, en Resultados y en la Figura 14 (sesión de usabilidad).",
  },
  {
    numeral: "XIV",
    slug: "ANEXO-XIV-design-walkthrough",
    title: "Skill `design-walkthrough`",
    description:
      "Procedimiento para procesar la narración humana del prototipo y estructurar el dictado de diseño clasificando su origen.",
    type: "Skill",
    stage: "04 · Diseño",
    source: ".opencode/skills/design-walkthrough/SKILL.md",
    copy: "SKILL.md",
    use:
      "Se cita en la Actividad 3 para explicar el puente entre el diseño real y el sistema, y la prohibición de inventar rutas o pantallas.",
  },
  {
    numeral: "XV",
    slug: "ANEXO-XV-navigation-map",
    title: "Skill `navigation-map`",
    description:
      "Procedimiento para reconciliar el dictado de diseño con las pantallas y generar el Mapa Navegacional validado.",
    type: "Skill",
    stage: "04 · Diseño",
    source: ".opencode/skills/navigation-map/SKILL.md",
    copy: "SKILL.md",
    use:
      "Se cita en la Actividad 3 para explicar cómo se cruza el dictado con las pantallas y por qué el mapa es la fuente de verdad para la evaluación.",
  },
  {
    numeral: "XVI",
    slug: "ANEXO-XVI-agente-evaluador",
    title: "Agente `@evaluador`",
    description:
      "Configuración del agente que estructura las pruebas de usabilidad, con prohibición de simular participantes.",
    type: "Agente",
    stage: "05 · Evaluación",
    source: ".opencode/agents/evaluador.md",
    copy: "AGENTE.md",
    use:
      "Se cita en la Actividad 4, al configurar el protocolo de prueba y al ejecutar el análisis de la sesión.",
  },
  {
    numeral: "XVII",
    slug: "ANEXO-XVII-usability-testing",
    title: "Skill `usability-testing`",
    description:
      "Procedimiento para redactar las tareas de prueba en lenguaje natural y definir el protocolo de moderación.",
    type: "Skill",
    stage: "05 · Evaluación",
    source: ".opencode/skills/usability-testing/SKILL.md",
    copy: "SKILL.md",
    use:
      "Se cita en la Actividad 4 para explicar la preparación del escenario y las reglas que evitan sesgar la prueba.",
  },
  {
    numeral: "XVIII",
    slug: "ANEXO-XVIII-test-transcript-analyzer",
    title: "Skill `test-transcript-analyzer`",
    description:
      "Procedimiento para procesar las sesiones de usuario, exigiendo la separación entre cita literal, observación e inferencia.",
    type: "Skill",
    stage: "05 · Evaluación",
    source: ".opencode/skills/test-transcript-analyzer/SKILL.md",
    copy: "SKILL.md",
    use:
      "Se cita en la Actividad 4 para explicar el análisis de la sesión y la trazabilidad de las recomendaciones.",
  },
  {
    numeral: "XIX",
    slug: "ANEXO-XIX-orquestador-dcu",
    title: "Agente `@orquestador-dcu`",
    description:
      "Configuración del controlador central que gestiona los estados del flujo, las compuertas de aprobación y el ciclo de iteración.",
    type: "Agente",
    stage: "Coordinación",
    source: ".opencode/agents/orquestador-dcu.md",
    copy: "AGENTE.md",
    use:
      "Se cita en la sección de iteración para explicar cómo el orquestador consolida la evaluación y habilita el retorno del ciclo.",
  },
];

function citation(item) {
  return `**Título del anexo:** Anexo ${item.numeral}. ${item.title}.\n\n**Cita:** Anexo ${item.numeral}. ${item.title}. Repositorio Discovery KOSMOLite. Disponible en: ${REPO_URL}/anexos/${item.slug}/${item.copy ?? "LEEME.md"}`;
}

function graphicBody(item) {
  const isMockups = item.numeral === "XII";
  const otherNumeral = isMockups ? "XIII" : "XII";
  const prefix = item.numeral;
  const files = isMockups
    ? [
        `${prefix}-01-captura-idea.png`,
        `${prefix}-02-brief-negocio.png`,
        `${prefix}-03-roadmap-modulos.png`,
        `${prefix}-04-especificacion.png`,
        `${prefix}-05-implementacion.png`,
        `${prefix}-06-vista-previa.png`,
      ]
    : [
        `${prefix}-00-captura-idea.png`,
        `${prefix}-01-proyectos.png`,
        `${prefix}-02-brief-negocio.png`,
        `${prefix}-03-roadmap-modulos.png`,
        `${prefix}-04-especificacion-acordeon.png`,
        `${prefix}-05-implementacion.png`,
        `${prefix}-06-vista-previa.png`,
      ];
  const heading = isMockups
    ? "## Qué debe contener\n\nLas capturas o exportaciones de los mockups de baja fidelidad que la persona investigadora dibujó en Excalidraw para validar la arquitectura del flujo. El repositorio no genera ni inventa estas imágenes: se incorporan cuando el autor las exporta."
    : "## Qué debe contener\n\nEl prototipo de alta fidelidad construido en Figma Design, con las pantallas del flujo consolidado P-00 a P-06. El repositorio conserva el prototipo web exportado y su snapshot, pero **no conserva el archivo Figma original**.";
  const add = isMockups
    ? "## Qué agregar\n\n1. Exportaciones **PNG** (preferible) o **SVG** de cada mockup.\n2. Opcionalmente, el archivo fuente `.excalidraw` para conservar la editabilidad.\n3. Una tabla en `inventario.md` con: archivo, pantalla o flujo, fecha, autor, descripción y estado."
    : "## Qué agregar\n\n1. **Enlace de Figma Design** con permiso de lectura para el jurado, si la universidad lo permite.\n2. **Exportaciones PNG** de cada pantalla, con nombre estable.\n3. Opcionalmente, un PDF con el recorrido completo y las transiciones.\n4. La fotografía o captura de la sesión de usabilidad, anonimizada, si se decide incluirla en este anexo.";
  const warning = isMockups
    ? `## Nota de alcance\n\nEste anexo corresponde a los mockups de **baja fidelidad**. No confundir con el Anexo ${otherNumeral}, que corresponde al prototipo de **alta fidelidad** en Figma Design.`
    : `## Advertencia de alcance\n\n\`PROTOTIPO-001\`, \`INSTRUCCION-PROTO-004\`, \`MAPA-NAVEGACION-001\` y \`ANALISIS-PROTO-001\` corresponden al flujo anterior de **Figma Make**. El Anexo ${otherNumeral} debe mostrar el diseño real en **Figma Design**; no se debe presentar el prototipo legacy como si fuera el prototipo vigente.`;
  return `${heading}\n\n${add}\n\n## Convención de nombres\n\n\`\`\`text\nimagenes/\n${files.map((f) => `├── ${f}`).join("\n")}\n└── ${prefix}-07-flujo-completo.png\n\`\`\`\n\n## Criterios de captura\n\n- Resolución legible: al menos 1600 px de ancho.\n- Sin datos personales ni credenciales.\n- Si se captura la interfaz de la herramienta, incluir el nombre del archivo y evitar paneles con información privada.\n- Conservar una versión sin recortes y otra recortada al área del mockup.\n- Anonimizar rostros y datos personales en la evidencia de la sesión.\n\n${warning}`;
}

for (const item of items) {
  const dir = path.join(ROOT, "anexos", item.slug);
  fs.mkdirSync(dir, { recursive: true });

  const copyPath = item.copy ? path.join(dir, item.copy) : null;
  if (copyPath && !fs.existsSync(copyPath)) {
    console.warn(`Falta la copia: ${path.relative(ROOT, copyPath)}`);
    continue;
  }

  const metadata = [
    `| Tipo | ${item.type} |`,
    `| Etapa | ${item.stage} |`,
    item.source ? `| Archivo fuente | \`${item.source}\` |` : "| Herramienta | " + (item.numeral === "XII" ? "Excalidraw" : "Figma Design") + " |",
    item.copy ? `| Copia en este anexo | \`${item.copy}\` |` : null,
    item.status ? `| Estado | ${item.status} |` : "| Estado | Copia literal, sin ediciones |",
    `| Anexo del documento | ANEXO ${item.numeral} |`,
  ].filter(Boolean);

  const body = item.kind === "graphic"
    ? `## Descripción\n\n${item.description}\n\n## Uso en el documento\n\n${item.use}\n\n${graphicBody(item)}`
    : `## Descripción\n\n${item.description}\n\n## Uso en el documento\n\n${item.use}`;

  const content = `# Anexo ${item.numeral} — ${item.title}

| Campo | Valor |
|---|---|
${metadata.join("\n")}

${body}

## Título asignado y cita

${citation(item)}

## Integridad

${item.kind === "graphic"
  ? "Este anexo es gráfico y no tiene archivos con hash en esta versión. Cuando se incorporen las imágenes o el enlace, se agregan al manifiesto y a `SHA256SUMS`."
  : "El hash SHA-256 de esta copia está en `anexos/manifiesto.json` y en `anexos/SHA256SUMS`. Para verificar desde la raíz del repositorio:\n\n```bash\nsha256sum -c anexos/SHA256SUMS\n```"}

> No editar esta copia. Si el framework cambia, vuelve a copiar el archivo y regenera el manifiesto con \`node anexos/_scripts/generar-manifiesto.mjs\`.
`;

  fs.writeFileSync(path.join(dir, "LEEME.md"), content, "utf8");
}

console.log(`LEEME generados: ${items.length}`);
