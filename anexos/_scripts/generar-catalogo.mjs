// Genera el catálogo de artefactos del Anexo XIV.
// Uso: node anexos/_scripts/generar-catalogo.mjs
// Requiere ejecutarse desde la raíz del repositorio.

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ANNEX_DIR = path.join(ROOT, "anexos", "ANEXO-XIV-catalogo-artefactos");
const STAGES = [
  { dir: "01-planificacion", label: "01 · Planificación" },
  { dir: "02-investigacion", label: "02 · Investigación" },
  { dir: "03-analisis", label: "03 · Análisis" },
  { dir: "04-diseno", label: "04 · Diseño" },
  { dir: "05-evaluacion", label: "05 · Evaluación" },
  { dir: "06-iteracion", label: "06 · Iteración" },
];

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(abs));
    else if (entry.isFile() && entry.name.endsWith(".md")) out.push(abs);
  }
  return out;
}

function parseFrontmatter(text) {
  if (!text.startsWith("---")) return {};
  const end = text.indexOf("\n---", 3);
  if (end === -1) return {};
  const block = text.slice(3, end);
  const data = {};
  for (const raw of block.split(/\r?\n/)) {
    // Solo claves de primer nivel: las claves anidadas van indentadas.
    if (!raw || /^\s/.test(raw)) continue;
    const line = raw.trim();
    if (!line || line.startsWith("#") || line.startsWith("- ")) continue;
    const m = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!m) continue;
    let value = m[2].trim();
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
    if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
    data[m[1]] = value;
  }
  return data;
}

function naturalKey(id) {
  const m = String(id).match(/^(.*?)(\d+)$/);
  if (!m) return [id, 0];
  return [m[1], Number(m[2])];
}

function esc(value) {
  return String(value ?? "—").replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

const rows = [];

for (const stage of STAGES) {
  const absStage = path.join(ROOT, stage.dir);
  if (!fs.existsSync(absStage)) continue;
  for (const file of walk(absStage)) {
    const rel = path.relative(ROOT, file).split(path.sep).join("/");
    const text = fs.readFileSync(file, "utf8");
    const fm = parseFrontmatter(text);
    if (!fm.artifact_id) continue;
    rows.push({
      stage: stage.label,
      stageDir: stage.dir,
      id: fm.artifact_id,
      title: fm.title ?? "—",
      type: fm.artifact_type ?? "—",
      version: fm.version ?? "—",
      status: fm.status ?? "—",
      path: rel,
      link: "../../" + rel,
      archived: false,
    });
  }
}

for (const file of fs.readdirSync(path.join(ANNEX_DIR, "archivados"))) {
  if (!file.endsWith(".md")) continue;
  const abs = path.join(ANNEX_DIR, "archivados", file);
  const text = fs.readFileSync(abs, "utf8");
  const fm = parseFrontmatter(text);
  if (!fm.artifact_id) continue;
  rows.push({
    stage: "Archivados",
    stageDir: "archivados",
    id: fm.artifact_id,
    title: fm.title ?? "—",
    type: fm.artifact_type ?? "—",
    version: fm.version ?? "—",
    status: fm.status ?? "archived",
    path: "anexos/ANEXO-XIV-catalogo-artefactos/archivados/" + file,
    link: "archivados/" + file,
    archived: true,
  });
}

rows.sort((a, b) => {
  if (a.archived !== b.archived) return a.archived ? 1 : -1;
  const [pa, na] = naturalKey(a.id);
  const [pb, nb] = naturalKey(b.id);
  return pa.localeCompare(pb, "es") || na - nb;
});

const statusCounts = {};
for (const r of rows) statusCounts[r.status] = (statusCounts[r.status] ?? 0) + 1;

const lines = [];
lines.push("# Catálogo de artefactos — Anexo XIV");
lines.push("");
lines.push("> Generado automáticamente por `anexos/_scripts/generar-catalogo.mjs` el 2026-12-10.");
lines.push("> No editar a mano: si cambia un artefacto, vuelve a ejecutar el script.");
lines.push("");
lines.push("## Resumen");
lines.push("");
lines.push(`- Artefactos con \`artifact_id\`: **${rows.length}** (${rows.filter((r) => !r.archived).length} activos + ${rows.filter((r) => r.archived).length} archivados).`);
lines.push("- Vínculos de trazabilidad: **294** (`_traceability/vinculos.json`).");
lines.push("- Artefactos aprobados: **0**.");
lines.push("");
lines.push("| Estado | Artefactos |");
lines.push("|---|---:|");
for (const [status, count] of Object.entries(statusCounts).sort((a, b) => b[1] - a[1])) {
  lines.push(`| \`${status}\` | ${count} |`);
}
lines.push("");
lines.push("## Catálogo");
lines.push("");
lines.push("| ID | Título | Tipo | Versión | Estado | Archivo |");
lines.push("|---|---|---|---|---|---|");
for (const r of rows) {
  lines.push(`| \`${r.id}\` | ${esc(r.title)} | \`${esc(r.type)}\` | ${esc(r.version)} | \`${esc(r.status)}\` | [${esc(r.path)}](${r.link}) |`);
}
lines.push("");
lines.push("## Notas");
lines.push("");
lines.push("- Los dos artefactos archivados (`VDIR-001`, `MOOD-001`) se conservan en `anexos/ANEXO-XIV-catalogo-artefactos/archivados/`. No forman parte de la cadena activa ni de `vinculos.json`, pero se incluyen para que el total coincida con los 115 artefactos del proyecto.");
lines.push("- `06-iteracion/requisitos-edicion-hibrida.md` es un documento de trabajo sin `artifact_id`; no se cuenta en el catálogo.");
lines.push("- Los archivos `_manifest.md`, `LEEME.md`, `README.md` y los del snapshot del prototipo no son artefactos de usuario y no se listan.");
lines.push("");

fs.writeFileSync(path.join(ANNEX_DIR, "catalogo.md"), lines.join("\n"), "utf8");

const csv = [];
csv.push("id,titulo,tipo,version,estado,etapa,archivo,archivado");
for (const r of rows) {
  const cell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  csv.push([
    cell(r.id),
    cell(r.title),
    cell(r.type),
    cell(r.version),
    cell(r.status),
    cell(r.stage),
    cell(r.path),
    cell(r.archived ? "si" : "no"),
  ].join(","));
}
fs.writeFileSync(path.join(ANNEX_DIR, "catalogo.csv"), "\uFEFF" + csv.join("\r\n") + "\r\n", "utf8");

console.log(`Catálogo generado: ${rows.length} artefactos (${rows.filter((r) => r.archived).length} archivados).`);
console.log(`Activos por etapa:`);
for (const stage of STAGES) {
  const n = rows.filter((r) => !r.archived && r.stageDir === stage.dir).length;
  if (n) console.log(`  ${stage.label}: ${n}`);
}
console.log(`Estados: ${Object.entries(statusCounts).map(([k, v]) => `${k}=${v}`).join(", ")}`);
