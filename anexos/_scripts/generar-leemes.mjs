// Genera los LEEME.md de los anexos I–V y VIII–XII.
// Uso: node anexos/_scripts/generar-leemes.mjs

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

const items = [
  {
    annex: "ANEXO-I",
    numeral: "I",
    title: "Skill context-elicitation",
    type: "Skill",
    source: ".opencode/skills/context-elicitation/SKILL.md",
    copy: "SKILL.md",
    dest: "anexos/ANEXO-I-context-elicitation/LEEME.md",
    purpose: "Guía de preguntas estructuradas para extraer el contexto del proyecto en cinco dimensiones. Si el UX/UI no sabe una respuesta, la skill diseña la pregunta que debe hacerse al PO.",
    use: "Se cita en la Actividad 1 para explicar cómo el @elicitador convierte un brief vago en contexto estructurado y cómo marca los datos no validados como SUPUESTOS.",
  },
  {
    annex: "ANEXO-II",
    numeral: "II",
    title: "Skill affinity-diagram",
    type: "Skill",
    source: ".opencode/skills/affinity-diagram/SKILL.md",
    copy: "SKILL.md",
    dest: "anexos/ANEXO-II-affinity-diagram/LEEME.md",
    purpose: "Agrupa hallazgos en temas mutuamente excluyentes para generar insights. Exige que cada hallazgo pertenezca a exactamente un grupo y que los grupos tengan base en hallazgos concretos.",
    use: "Se cita en la Actividad 2 para explicar la agrupación temática previa a los insights y la separación entre evidencia e interpretación.",
  },
  {
    annex: "ANEXO-III",
    numeral: "III",
    title: "Skill persona-profile",
    type: "Skill",
    source: ".opencode/skills/persona-profile/SKILL.md",
    copy: "SKILL.md",
    dest: "anexos/ANEXO-III-persona-profile/LEEME.md",
    purpose: "Construye arquetipos de usuario a partir de patrones de evidencia. Prohíbe copiar participantes individuales y prohíbe inventar datos no respaldados.",
    use: "Se cita en la Actividad 2 para justificar que las Personas son arquetipos y no personas reales, y que su validez depende de la evidencia aprobada.",
  },
  {
    annex: "ANEXO-IV",
    numeral: "IV",
    title: "Skill story-map",
    type: "Skill",
    source: ".opencode/skills/story-map/SKILL.md",
    copy: "SKILL.md",
    dest: "anexos/ANEXO-IV-story-map/LEEME.md",
    purpose: "Descompone el recorrido en actividades, pasos e historias de usuario, exige un origen trazable para cada card y define la línea de corte del MVP.",
    use: "Se cita en la Actividad 2 para explicar la priorización, la trazabilidad de las historias y el corte del MVP.",
  },
  {
    annex: "ANEXO-V",
    numeral: "V",
    title: "Skill figma-context",
    type: "Skill",
    source: ".opencode/skills/figma-context/SKILL.md",
    copy: "SKILL.md",
    dest: "anexos/ANEXO-V-figma-context/LEEME.md",
    purpose: "Genera el prompt maestro (INSTRUCCION-PROTO) que orienta el diseño humano en Figma Design. El prompt es una idea o brief, no el diseño final.",
    use: "Se cita en la Actividad 3 para explicar el plano de diseño generado por la IA y el límite: la IA no dibuja ni genera interfaces.",
  },
  {
    annex: "ANEXO-VIII",
    numeral: "VIII",
    title: "Skill design-walkthrough",
    type: "Skill",
    source: ".opencode/skills/design-walkthrough/SKILL.md",
    copy: "SKILL.md",
    dest: "anexos/ANEXO-VIII-design-walkthrough/LEEME.md",
    purpose: "Procesa el recorrido y dictado del diseño en Figma Design y produce DICTADO-DISENO. Clasifica la evidencia como observed_in_figma, narrated, inferred o unverifiable.",
    use: "Se cita en la Actividad 3 para explicar el puente entre el diseño real y el sistema, y la prohibición de inventar rutas o pantallas.",
  },
  {
    annex: "ANEXO-IX",
    numeral: "IX",
    title: "Skill navigation-map",
    type: "Skill",
    source: ".opencode/skills/navigation-map/SKILL.md",
    copy: "SKILL.md",
    dest: "anexos/ANEXO-IX-navigation-map/LEEME.md",
    purpose: "Documenta rutas, pantallas y transiciones. Distingue el mapa propuesto del mapa verificado contra DICTADO-DISENO (flujo vigente) o ANALISIS-PROTO (legado).",
    use: "Se cita en la Actividad 3 para explicar cómo se cruza el dictado con las pantallas y por qué el mapa es la fuente de verdad para la evaluación.",
  },
  {
    annex: "ANEXO-X",
    numeral: "X",
    title: "Skill usability-testing",
    type: "Skill",
    source: ".opencode/skills/usability-testing/SKILL.md",
    copy: "SKILL.md",
    dest: "anexos/ANEXO-X-usability-testing/LEEME.md",
    purpose: "Diseña el plan de prueba, las tareas y el protocolo de moderación. Exige lenguaje natural, prohíbe revelar etiquetas de la interfaz y prohíbe afirmar rutas no verificadas.",
    use: "Se cita en la Actividad 4 para explicar la preparación del escenario y las reglas que evitan sesgar la prueba.",
  },
  {
    annex: "ANEXO-XI",
    numeral: "XI",
    title: "Skill test-transcript-analyzer",
    type: "Skill",
    source: ".opencode/skills/test-transcript-analyzer/SKILL.md",
    copy: "SKILL.md",
    dest: "anexos/ANEXO-XI-test-transcript-analyzer/LEEME.md",
    purpose: "Analiza la transcripción de una sesión de usabilidad separando cita literal, observación del moderador e inferencia del diseñador. Prohíbe inventar citas y calcular métricas con datos insuficientes.",
    use: "Se cita en la Actividad 4 para explicar el análisis de la sesión y la trazabilidad de las recomendaciones.",
  },
  {
    annex: "ANEXO-XII",
    numeral: "XII",
    title: "Agente orquestador-dcu",
    type: "Agente",
    source: ".opencode/agents/orquestador-dcu.md",
    copy: "AGENTE.md",
    dest: "anexos/ANEXO-XII-orquestador-dcu/LEEME.md",
    purpose: "Coordina el ciclo completo: lee checkpoint.json, verifica compuertas, delega en los subagentes, registra handoffs y solicita aprobaciones humanas. No sustituye la decisión de la persona investigadora.",
    use: "Se cita en la sección de iteración para explicar cómo el orquestador consolida la evaluación y habilita el retorno del ciclo.",
  },
];

for (const item of items) {
  const content = `# Anexo ${item.numeral} — ${item.title}

| Campo | Valor |
|---|---|
| Tipo | ${item.type} |
| Archivo fuente | \`${item.source}\` |
| Copia en este anexo | \`${item.copy}\` |
| Anexo del documento | ${item.annex} |
| Estado | Copia literal, sin ediciones |

## Para qué sirve

${item.purpose}

## Uso en el documento

${item.use}

## Integridad

El hash SHA-256 de esta copia está en \`anexos/manifiesto.json\` y en \`anexos/SHA256SUMS\`. Para verificar desde la raíz del repositorio:

\`\`\`bash
sha256sum -c anexos/SHA256SUMS
\`\`\`

> No editar esta copia. Si el framework cambia, vuelve a copiar el archivo y regenera el manifiesto con \`node anexos/_scripts/generar-manifiesto.mjs\`.
`;
  fs.writeFileSync(path.join(ROOT, item.dest), content, "utf8");
}

console.log(`LEEME generados: ${items.length}`);
