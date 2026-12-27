#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { auditLimitations } from "./limitations-contract.mjs";

const read = (p) => readFileSync(resolve(p), "utf8");
const templatesDir = resolve("src/templates");
const templates = Object.fromEntries(
  readdirSync(templatesDir).filter((n) => n.endsWith(".njk")).map((n) => [n, read(`src/templates/${n}`)]),
);
function htmlUnder(dir, prefix = "") {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const rel = prefix + entry.name;
    if (entry.isDirectory()) return htmlUnder(resolve(dir, entry.name), `${rel}/`);
    return entry.name.endsWith(".html") ? [{ path: rel, content: read(`dist/${rel}`) }] : [];
  });
}
const base = {
  partial: templates["limitations.njk"],
  templates,
  stringsUk: JSON.parse(read("src/_data/strings/uk.json")),
  stringsEn: JSON.parse(read("src/_data/strings/en.json")),
  htmlPages: htmlUnder(resolve("dist")),
};
const errors = auditLimitations(base);
assert.deepEqual(errors, [], `поточний блок обмежень має пройти контракт: ${errors.join(" | ")}`);

const inline = { ...base, templates: { ...templates, "post.njk": templates["post.njk"] + '\n<aside class="content-warning" role="note"><p>дубль</p></aside>\n' } };
assert(auditLimitations(inline).some((e) => e.includes("inline-блок")), "має відхилити inline-дублювання");
const noLabel = JSON.parse(JSON.stringify(base.stringsEn));
delete noLabel.limitations.experimental;
assert(auditLimitations({ ...base, stringsEn: noLabel }).some((e) => e.includes("experimental")),
  "має відхилити відсутній підпис категорії");

console.log("✅ limitations drill: 4 категорії, 6 споживачів через один паршал, inline-дублі відхилені.");
