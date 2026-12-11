// Verifica enlaces relativos en README.md y anexos/*.md.
// Uso: node anexos/_scripts/check-links.mjs

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const files = [path.join(ROOT, "README.md")];
const stack = [path.join(ROOT, "anexos")];
while (stack.length) {
  const dir = stack.pop();
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) stack.push(abs);
    else if (entry.isFile() && entry.name.endsWith(".md")) files.push(abs);
  }
}

let checked = 0;
let missing = 0;
for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  const re = /\]\(([^)]+)\)/g;
  let m;
  while ((m = re.exec(text))) {
    let target = m[1].trim();
    if (!target || target.startsWith("http") || target.startsWith("#") || target.startsWith("mailto:")) continue;
    target = target.split("#")[0];
    if (!target || target.includes("…") || target.includes("...")) continue;
    const abs = path.resolve(path.dirname(file), decodeURIComponent(target));
    checked++;
    if (!fs.existsSync(abs)) {
      console.log(`MISSING ${path.relative(ROOT, file)} -> ${target}`);
      missing++;
    }
  }
}
console.log(`Enlaces relativos comprobados: ${checked}; faltantes: ${missing}.`);
