#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { auditAdaptiveTables } from "./adaptive-tables-contract.mjs";

const read = (p) => readFileSync(resolve(p), "utf8");
function htmlUnder(dir, prefix = "") {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const rel = prefix + entry.name;
    if (entry.isDirectory()) return htmlUnder(resolve(dir, entry.name), `${rel}/`);
    return entry.name.endsWith(".html") ? [{ path: rel, content: read(`dist/${rel}`) }] : [];
  });
}
const base = {
  config: read("eleventy.config.js"),
  componentsCss: read("src/styles/components.css"),
  stringsUk: JSON.parse(read("src/_data/strings/uk.json")),
  stringsEn: JSON.parse(read("src/_data/strings/en.json")),
  htmlPages: htmlUnder(resolve("dist")),
};
const errors = auditAdaptiveTables(base);
assert.deepEqual(errors, [], `поточні адаптивні таблиці мають пройти контракт: ${errors.join(" | ")}`);

const noScope = { ...base, htmlPages: [{ path: "colophon/index.html", content: '<div class="table-scroll" tabindex="0" role="region" aria-label="Таблиця (горизонтальна прокрутка)"><table><tr><th>Х</th></tr></table></div>' }] };
assert(auditAdaptiveTables(noScope).some((e) => e.includes('scope="col"')), "має відхилити <th> без scope");
const wrongLang = { ...base, htmlPages: [{ path: "en/colophon/index.html", content: '<div class="table-scroll" tabindex="0" role="region" aria-label="Таблиця (горизонтальна прокрутка)"><table><tr><th scope="col">X</th></tr></table></div>' }] };
assert(auditAdaptiveTables(wrongLang).some((e) => e.includes("нелокалізованим")), "має відхилити нелокалізований label");
const hidden = base.componentsCss.replace(".table-scroll {\n  max-width: 100%;\n  overflow-x: auto;", ".table-scroll {\n  max-width: 100%;\n  overflow-x: hidden;");
assert(auditAdaptiveTables({ ...base, componentsCss: hidden }).some((e) => e.includes("overflow-x: auto")),
  "має відхилити приховування прокрутки");

console.log(`✅ adaptive-tables drill: ${base.htmlPages.length} HTML, <th scope="col">, локалізовані області прокрутки й фокус.`);
