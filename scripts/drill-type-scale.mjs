#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { auditTypeScale, auditTypeUsage, auditMeasure } from "./type-scale-contract.mjs";

const stylesDir = resolve("src/styles");
const coreCss = readFileSync(resolve("src/styles/core.css"), "utf8");
const styleFiles = readdirSync(stylesDir)
  .filter((name) => name.endsWith(".css"))
  .map((name) => ({ path: `src/styles/${name}`, content: readFileSync(resolve("src/styles", name), "utf8") }));
const baseMarkup = readFileSync(resolve("src/templates/base.njk"), "utf8");

assert.deepEqual(auditTypeScale(coreCss), [], "поточна шкала має пройти контракт");
assert.deepEqual(auditMeasure(coreCss), [], "поточне читальне поле має пройти контракт");
assert.deepEqual(auditTypeUsage(styleFiles, baseMarkup), [], "поточні вживання мають пройти контракт");

const badScale = [
  ["--type-display: 72px;", "px"],
  ["--type-lead: 1.25rem;", "clamp"],
];
for (const [declaration, needle] of badScale) {
  const errors = auditTypeScale(`:root { ${declaration} }`);
  assert(errors.some((error) => error.includes(needle)), `має відхилити «${declaration}» (очікувалося «${needle}»)`);
}
assert(
  auditTypeUsage([{ path: "probe.css", content: ".x { font-size: 16px; }" }], baseMarkup).length > 0,
  "має відхилити px у тексті",
);
assert(
  auditTypeUsage([{ path: "probe.css", content: ".x { font-size: 0.72rem; }" }], baseMarkup).length > 0,
  "має відхилити текст менший за 14px",
);
assert(
  auditTypeUsage(styleFiles, '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">').length > 0,
  "має відхилити блокування масштабування у viewport",
);
assert(auditMeasure(":root { --measure: 56rem; }").length > 0, "має відхилити занадто широке поле");
assert(auditMeasure(":root { --measure: 36rem; }").length > 0, "має відхилити занадто вузьке поле");
assert(auditMeasure(':root { --measure: 44rem; }').length > 0, "має вимагати коригування для en");

console.log("✅ type-scale drill: 8 ролевих токенів, читальне поле 44/42rem, адаптивні clamp-и, мінімум 14px і вільний zoom перевірені.");
