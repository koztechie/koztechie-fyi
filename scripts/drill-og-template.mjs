#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { auditOgTemplates } from "./og-template-contract.mjs";

const dir = resolve("static/og");
const files = readdirSync(dir)
  .filter((name) => name.endsWith(".svg"))
  .map((name) => ({ path: `static/og/${name}`, content: readFileSync(resolve(dir, name), "utf8") }));

const errors = auditOgTemplates(files);
assert.deepEqual(errors, [], `поточні OG-шаблони мають пройти контракт: ${errors.join(" | ")}`);

const sample = files.find((file) => file.path.endsWith("/home.svg"));
const violations = [
  [sample.content.replace('stroke-width="5"', 'stroke-width="2"'), "мінімальний акцент"],
  [sample.content.replace(">koztechie</text>", ">other</text>"), "автор"],
  [sample.content.replace("</svg>", '<linearGradient id="g"/></svg>'), "банерну графіку"],
  [sample.content.replace("{{THEME_INK}}", "#101010"), "{{THEME_*}}"],
];
for (const [content, needle] of violations) {
  const result = auditOgTemplates([{ path: sample.path, content }]);
  assert(result.some((error) => error.includes(needle)), `має відхилити «${needle}»: ${result.join(" | ")}`);
}

console.log(`✅ og-template drill: ${files.length} SVG, канон назви/автора/типу/акценту, заборона банерів; P01 виключено.`);
