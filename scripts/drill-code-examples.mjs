#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { auditCodeExamples } from "./code-example-contract.mjs";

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
const errors = auditCodeExamples(base);
assert.deepEqual(errors, [], `поточні кодові приклади мають пройти контракт: ${errors.join(" | ")}`);

const noTab = { ...base, config: base.config.replace("'<pre tabindex=\"0\"'", "'<pre'") };
assert(auditCodeExamples(noTab).some((e) => e.includes("tabindex")), "має відхилити втрату tabindex");
const wrapped = base.componentsCss.replace("overflow-x: auto;", "overflow-x: auto; white-space: pre-wrap;");
assert(auditCodeExamples({ ...base, componentsCss: wrapped }).some((e) => e.includes("pre-wrap")),
  "має відхилити pre-wrap, що ламає копійований текст");
const badHtml = { ...base, htmlPages: [{ path: "en/funding/index.html", content: '<pre tabindex="0" role="region" aria-label="Код (горизонтальна прокрутка)"></pre>' }] };
assert(auditCodeExamples(badHtml).some((e) => e.includes("нелокалізованим")), "має відхилити нелокалізований aria-label");

console.log(`✅ code-examples drill: ${base.htmlPages.length} HTML, копійований текст, прокрутка, tabindex/role/aria-label, 0 JS-підсвічування.`);
