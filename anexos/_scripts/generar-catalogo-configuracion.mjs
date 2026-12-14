// Genera el README del Anexo XX con el catálogo de agentes, skills y comandos.
// Uso: node anexos/_scripts/generar-catalogo-configuracion.mjs

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BASE = path.join(ROOT, "anexos", "ANEXO-XX-catalogo-configuracion");

const stageLabel = {
  planning: "01 · Planificación",
  research: "02 · Investigación",
  analysis: "03 · Análisis",
  design: "04 · Diseño",
  evaluation: "05 · Evaluación",
  coordination: "Coordinación",
};

// Los 7 agentes se documentan aquí; 6 tienen además anexo individual I–XIX.
const agents = [
  ["elicitador", "01 · Planificación", "Obtener objetivo, contexto y documentación inicial; marcar supuestos.", "I"],
  ["planificador", "01 · Planificación", "Convertir el objetivo en preguntas y plan de investigación.", null],
  ["investigador", "02 · Investigación", "Gestionar fuentes, participantes, entrevistas, transcripciones, evidencias y hallazgos.", "III"],
  ["analista", "03 · Análisis", "Producir insights, necesidades, personas, journeys, oportunidades, story maps y MVP.", "V"],
  ["diseniador", "04 · Diseño", "Producir fundamentos, pantallas, mapa navegacional, prompt maestro, DICTADO-DISENO y, en legado, snapshot y análisis.", "X"],
  ["evaluador", "05 · Evaluación", "Diseñar y registrar pruebas, evaluar heurísticamente y emitir recomendaciones.", "XVI"],
  ["orquestador-dcu", "Coordinación", "Coordinar estados, dependencias, compuertas, trazabilidad e iteraciones.", "XIX"],
];

// Las 11 skills citadas o descritas en el documento tienen anexo individual.
const skillAnnex = {
  "context-elicitation": "II",
  "transcript-processor": "IV",
  "affinity-diagram": "VI",
  "persona-profile": "VII",
  "journey-map": "VIII",
  "story-map": "IX",
  "figma-context": "XI",
  "design-walkthrough": "XIV",
  "navigation-map": "XV",
  "usability-testing": "XVII",
  "test-transcript-analyzer": "XVIII",
};

const skillPurpose = {
  "context-elicitation": "Extraer contexto en cinco dimensiones y generar preguntas para el PO.",
  "discovery-interview": "Generar una guía de entrevista de descubrimiento.",
  "transcript-processor": "Procesar transcripciones y extraer evidencias y hallazgos.",
  "forms-exporter": "Exportar encuestas a formato Google Forms (opcional).",
  "affinity-diagram": "Agrupar hallazgos en temas y generar insights.",
  "persona-profile": "Construir arquetipos de usuario desde patrones de evidencia.",
  "journey-map": "Mapear el recorrido del usuario y detectar oportunidades.",
  "story-map": "Descomponer historias y definir la línea de corte del MVP.",
  "visual-direction": "Definir la dirección visual del producto.",
  "moodboard-designer": "Crear moodboards justificados y trazables.",
  "design-foundations": "Consolidar paleta, tipografía, accesibilidad y tokens.",
  "screen-design": "Distribuir pantallas, layout y componentes.",
  "figma-context": "Generar el prompt maestro para Figma Design.",
  "design-walkthrough": "Procesar el dictado del diseño y producir DICTADO-DISENO.",
  "navigation-map": "Documentar y verificar rutas, pantallas y transiciones.",
  "prototype-intake": "(Legado) Descargar el prototipo y crear un snapshot inmutable.",
  "prototype-analysis": "(Legado) Analizar estructuralmente el prototipo exportado.",
  "prototype-refinement": "Convertir una solicitud en brief incremental y CAMBIO-DISENO.",
  "usability-testing": "Diseñar el plan, las tareas y el protocolo de prueba.",
  "test-transcript-analyzer": "Analizar transcripciones de usabilidad y emitir recomendaciones.",
  "heuristic-evaluation": "Evaluar contra heurísticas de Nielsen y WCAG 2.2 AA.",
};

function readSkill(dir) {
  const text = fs.readFileSync(path.join(BASE, "skills", dir, "SKILL.md"), "utf8");
  const stage = (text.match(/framework_stage:\s*([A-Za-z_]+)/) ?? [])[1] ?? "";
  return {
    name: dir,
    stage: stageLabel[stage] ?? stage,
    purpose: skillPurpose[dir] ?? "—",
    file: `skills/${dir}/SKILL.md`,
    annex: skillAnnex[dir] ?? null,
  };
}

function readCommand(file) {
  const text = fs.readFileSync(path.join(BASE, "comandos", file), "utf8");
  const description = (text.match(/^description:\s*(.*)$/m) ?? [])[1]?.replace(/^"|"$/g, "") ?? "—";
  const agent = (text.match(/^agent:\s*(.*)$/m) ?? [])[1]?.trim() ?? "—";
  return { name: file.replace(/\.md$/, ""), description, agent, file: `comandos/${file}` };
}

const romanOrder = ["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX"];
const skillFiles = fs.readdirSync(path.join(BASE, "skills"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
const skills = skillFiles.map(readSkill).sort((a, b) => {
  if (a.annex && b.annex) return romanOrder.indexOf(a.annex) - romanOrder.indexOf(b.annex);
  if (a.annex) return -1;
  if (b.annex) return 1;
  return a.name.localeCompare(b.name);
});
const commandFiles = fs.readdirSync(path.join(BASE, "comandos")).filter((f) => f.endsWith(".md")).sort();
const commands = commandFiles.map(readCommand);

const lines = [];
lines.push("# Anexo XX — Catálogo de configuración completa");
lines.push("");
lines.push("> Copia literal del framework en la fecha de corte (2026-12-10). Reúne los **7 agentes**, las **21 skills**, los **15 comandos** y el archivo `opencode.json`. Los anexos I–XIX incluyen las copias individuales de 6 agentes y de las 11 skills descritas en el documento, además de los 2 anexos gráficos; este anexo reúne todos los agentes y todas las skills, incluidas las 10 restantes, para que la configuración sea reproducible.");
lines.push("");
lines.push("## Resumen");
lines.push("");
lines.push("| Componente | Cantidad | Nota |");
lines.push("|---|---:|---|");
lines.push("| Agentes | 7 | 6 con anexo individual + 1 solo en este catálogo (`@planificador`) |");
lines.push("| Skills | 21 | 11 con anexo individual + 10 solo en este catálogo (incluye `forms-exporter`, opcional) |");
lines.push("| Comandos | 15 | Puntos de entrada `/...` |");
lines.push("| Configuración | 1 | `opencode.json` con permisos y modo de los agentes |");
lines.push("");
lines.push("## Agentes");
lines.push("");
lines.push("| Agente | Etapa | Propósito | Archivo | Anexo individual |");
lines.push("|---|---|---|---|---|");
for (const [name, stage, purpose, annex] of agents) {
  lines.push(`| \`@${name}\` | ${stage} | ${purpose} | [\`agentes/${name}.md\`](agentes/${name}.md) | ${annex ? `Anexo ${annex}` : "— (solo catálogo)"} |`);
}
lines.push("");
lines.push("## Skills");
lines.push("");
lines.push("| Skill | Etapa | Propósito | Archivo | Anexo individual |");
lines.push("|---|---|---|---|---|");
for (const s of skills) {
  lines.push(`| \`${s.name}\` | ${s.stage} | ${s.purpose} | [\`${s.file}\`](${s.file}) | ${s.annex ? `Anexo ${s.annex}` : "— (solo catálogo)"} |`);
}
lines.push("");
lines.push("## Comandos");
lines.push("");
lines.push("| Comando | Agente | Propósito | Archivo |");
lines.push("|---|---|---|---|");
for (const c of commands) {
  lines.push(`| \`/${c.name}\` | \`@${c.agent}\` | ${c.description} | [\`${c.file}\`](${c.file}) |`);
}
lines.push("");
lines.push("## Configuración");
lines.push("");
lines.push("- [`opencode.json`](opencode.json) define el modo `subagent`, las descripciones y los permisos de los 7 agentes. El orquestador es el único que declara permisos `task` para invocar a los otros seis.");
lines.push("- Los agentes y skills se copiaron desde `.opencode/agents/` y `.opencode/skills/`. Los comandos se copiaron desde `.opencode/commands/`.");
lines.push("- Los scripts de apoyo (`.opencode/scripts/dcu-validate.mjs`, `prototype-intake.mjs`, etc.) no se copian en este anexo; se referencian en el repositorio del framework.");
lines.push("");
lines.push("## Nota de conteo");
lines.push("");
lines.push("El texto de conclusiones dice “20 skills”; la configuración real tiene **21**. La diferencia es `forms-exporter`, una skill opcional de investigación que no forma parte del flujo mínimo. Para que el documento y el repositorio coincidan, se recomienda una de estas dos opciones:");
lines.push("");
lines.push("1. Escribir **“21 skills (20 del flujo metodológico + 1 exportador opcional)”**.");
lines.push("2. Escribir **“20 skills del flujo metodológico”** y aclarar que `forms-exporter` no se contó.");
lines.push("");
lines.push("## Integridad");
lines.push("");
lines.push("Los hashes SHA-256 de los 44 archivos de configuración están en `anexos/manifiesto.json` y en `anexos/SHA256SUMS`. Las copias individuales de los anexos I–XIX también tienen su propio hash. Para verificar:");
lines.push("");
lines.push("```bash");
lines.push("sha256sum -c anexos/SHA256SUMS");
lines.push("```");
lines.push("");
lines.push("> No editar las copias. Si el framework cambia, vuelve a copiar los archivos y regenera el manifiesto.");
lines.push("");

fs.writeFileSync(path.join(BASE, "README.md"), lines.join("\n"), "utf8");
console.log(`Anexo XX: ${agents.length} agentes, ${skills.length} skills, ${commands.length} comandos.`);
