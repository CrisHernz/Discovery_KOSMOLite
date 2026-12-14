// Genera el manifiesto de anexos y el archivo SHA256SUMS.
// Uso: SOURCE_COMMIT=$(git -C "../Empatiaq KOSMO Lite" rev-parse HEAD) node anexos/_scripts/generar-manifiesto.mjs
// Requiere ejecutarse desde la raíz del repositorio de artefactos.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = process.cwd();
const ANNEX = path.join(ROOT, "anexos");

function sha256(file) {
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}

function lines(file) {
  return fs.readFileSync(file, "utf8").split(/\r?\n/).length;
}

function add(entries, entry) {
  const abs = path.join(ROOT, entry.dest);
  if (!fs.existsSync(abs)) {
    console.warn(`Falta: ${entry.dest}`);
    return;
  }
  entries.push({
    ...entry,
    sha256: sha256(abs),
    bytes: fs.statSync(abs).size,
    lines: lines(abs),
  });
}

const entries = [];

// Anexos I–XIX: copias individuales de los 6 agentes y las 11 skills descritas en el documento.
const cited = [
  ["ANEXO-I", "anexos/ANEXO-I-agente-elicitador/AGENTE.md", ".opencode/agents/elicitador.md"],
  ["ANEXO-II", "anexos/ANEXO-II-context-elicitation/SKILL.md", ".opencode/skills/context-elicitation/SKILL.md"],
  ["ANEXO-III", "anexos/ANEXO-III-agente-investigador/AGENTE.md", ".opencode/agents/investigador.md"],
  ["ANEXO-IV", "anexos/ANEXO-IV-transcript-processor/SKILL.md", ".opencode/skills/transcript-processor/SKILL.md"],
  ["ANEXO-V", "anexos/ANEXO-V-agente-analista/AGENTE.md", ".opencode/agents/analista.md"],
  ["ANEXO-VI", "anexos/ANEXO-VI-affinity-diagram/SKILL.md", ".opencode/skills/affinity-diagram/SKILL.md"],
  ["ANEXO-VII", "anexos/ANEXO-VII-persona-profile/SKILL.md", ".opencode/skills/persona-profile/SKILL.md"],
  ["ANEXO-VIII", "anexos/ANEXO-VIII-journey-map/SKILL.md", ".opencode/skills/journey-map/SKILL.md"],
  ["ANEXO-IX", "anexos/ANEXO-IX-story-map/SKILL.md", ".opencode/skills/story-map/SKILL.md"],
  ["ANEXO-X", "anexos/ANEXO-X-agente-diseniador/AGENTE.md", ".opencode/agents/diseniador.md"],
  ["ANEXO-XI", "anexos/ANEXO-XI-figma-context/SKILL.md", ".opencode/skills/figma-context/SKILL.md"],
  ["ANEXO-XIV", "anexos/ANEXO-XIV-design-walkthrough/SKILL.md", ".opencode/skills/design-walkthrough/SKILL.md"],
  ["ANEXO-XV", "anexos/ANEXO-XV-navigation-map/SKILL.md", ".opencode/skills/navigation-map/SKILL.md"],
  ["ANEXO-XVI", "anexos/ANEXO-XVI-agente-evaluador/AGENTE.md", ".opencode/agents/evaluador.md"],
  ["ANEXO-XVII", "anexos/ANEXO-XVII-usability-testing/SKILL.md", ".opencode/skills/usability-testing/SKILL.md"],
  ["ANEXO-XVIII", "anexos/ANEXO-XVIII-test-transcript-analyzer/SKILL.md", ".opencode/skills/test-transcript-analyzer/SKILL.md"],
  ["ANEXO-XIX", "anexos/ANEXO-XIX-orquestador-dcu/AGENTE.md", ".opencode/agents/orquestador-dcu.md"],
];
for (const [annex, dest, source] of cited) add(entries, { annex, dest, source, kind: "config" });

// Anexo XX: configuración completa.
for (const file of fs.readdirSync(path.join(ANNEX, "ANEXO-XX-catalogo-configuracion", "agentes"))) {
  if (!file.endsWith(".md")) continue;
  add(entries, {
    annex: "ANEXO-XX",
    dest: `anexos/ANEXO-XX-catalogo-configuracion/agentes/${file}`,
    source: `.opencode/agents/${file}`,
    kind: "config",
  });
}
for (const dir of fs.readdirSync(path.join(ANNEX, "ANEXO-XX-catalogo-configuracion", "skills"), { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  add(entries, {
    annex: "ANEXO-XX",
    dest: `anexos/ANEXO-XX-catalogo-configuracion/skills/${dir.name}/SKILL.md`,
    source: `.opencode/skills/${dir.name}/SKILL.md`,
    kind: "config",
  });
}
for (const file of fs.readdirSync(path.join(ANNEX, "ANEXO-XX-catalogo-configuracion", "comandos"))) {
  if (!file.endsWith(".md")) continue;
  add(entries, {
    annex: "ANEXO-XX",
    dest: `anexos/ANEXO-XX-catalogo-configuracion/comandos/${file}`,
    source: `.opencode/commands/${file}`,
    kind: "config",
  });
}
add(entries, {
  annex: "ANEXO-XX",
  dest: "anexos/ANEXO-XX-catalogo-configuracion/opencode.json",
  source: "opencode.json",
  kind: "config",
});

// Anexo XXI: artefactos archivados.
for (const file of fs.readdirSync(path.join(ANNEX, "ANEXO-XXI-catalogo-artefactos", "archivados"))) {
  if (!file.endsWith(".md")) continue;
  add(entries, {
    annex: "ANEXO-XXI",
    dest: `anexos/ANEXO-XXI-catalogo-artefactos/archivados/${file}`,
    source: `08-bitacora/archivo-diseno-2026-10-25/${file}`,
    kind: "archived_artifact",
  });
}

// Anexo XXII: muestras.
const samples = [
  ["01-OBJETIVO-001-brief-inicial.md", "01-planificacion/brief-inicial.md"],
  ["02-EVIDENCIA-017.md", "02-investigacion/analisis/evidencias/EVIDENCIA-017.md"],
  ["03-HALLAZGO-010.md", "02-investigacion/analisis/hallazgos/HALLAZGO-010.md"],
  ["04-INSIGHT-002.md", "03-analisis/INSIGHT-002.md"],
  ["05-NECESIDAD-003.md", "03-analisis/NECESIDAD-003.md"],
  ["06-PERSONA-001.md", "03-analisis/personas/PERSONA-001.md"],
  ["07-JOURNEY-001.md", "03-analisis/journeys/JOURNEY-001.md"],
  ["08-STORY-MAP-001.md", "03-analisis/story-maps/STORY-MAP-001.md"],
  ["09-MVP.md", "03-analisis/RELEASE-MVP.md"],
  ["10-FUNDAMENTOS-001.md", "04-diseno/fundamentos/FUNDAMENTOS-001.md"],
  ["12-MAPA-NAVEGACION-001.md", "04-diseno/mapa-navegacional/MAPA-NAVEGACION-001.md"],
  ["13-TAREA-PRUEBA-007.md", "05-evaluacion/tareas/TAREA-PRUEBA-007.md"],
  ["14-PLAN-PRUEBA-001.md", "05-evaluacion/planes/PLAN-PRUEBA-001.md"],
  ["15-SESION-PRUEBA-001.md", "05-evaluacion/sesiones/SESION-PRUEBA-001.md"],
  ["16-RECOMENDACION-001.md", "05-evaluacion/recomendaciones/RECOMENDACION-001.md"],
  ["17-ITERACION-005.md", "06-iteracion/ITERACION-005-investigacion-aclaracion.md"],
];
for (const [destFile, source] of samples) {
  add(entries, {
    annex: "ANEXO-XXII",
    dest: `anexos/ANEXO-XXII-muestras-artefactos/${destFile}`,
    source,
    kind: "sample",
  });
}
add(entries, {
  annex: "ANEXO-XXII",
  dest: "anexos/ANEXO-XXII-muestras-artefactos/11-PANTALLAS-001-extracto.md",
  source: "04-diseno/pantallas/PANTALLAS-001.md",
  source_range: "1137-1318",
  kind: "extract",
});

const counts = {};
for (const e of entries) counts[e.annex] = (counts[e.annex] ?? 0) + 1;

const manifest = {
  version: "2.0.0",
  generated_at: "2026-12-10",
  source_workspace: "Empatiaq KOSMO Lite",
  source_commit: process.env.SOURCE_COMMIT ?? null,
  export_commit: null,
  note: "Los hashes corresponden a la copia publicada en este repositorio, no al archivo fuente. Para verificar: sha256sum -c anexos/SHA256SUMS",
  counts,
  total_files: entries.length,
  entries,
};

fs.writeFileSync(path.join(ANNEX, "manifiesto.json"), JSON.stringify(manifest, null, 2) + "\n", "utf8");

const sums = entries
  .map((e) => `${e.sha256}  ${e.dest}`)
  .sort((a, b) => a.localeCompare(b))
  .join("\n");
fs.writeFileSync(path.join(ANNEX, "SHA256SUMS"), sums + "\n", "utf8");

console.log(`Manifiesto generado: ${entries.length} archivos.`);
console.log(`Por anexo: ${Object.entries(counts).map(([k, v]) => `${k}=${v}`).join(", ")}`);
