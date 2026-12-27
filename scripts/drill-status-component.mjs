#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { auditStatusComponent } from "./status-component-contract.mjs";

const read = (p) => readFileSync(resolve(p), "utf8");
const base = {
  stringsUk: JSON.parse(read("src/_data/strings/uk.json")),
  stringsEn: JSON.parse(read("src/_data/strings/en.json")),
  products: JSON.parse(read("src/_data/products.json")),
  cemeteryTemplate: read("src/templates/cemetery-entry.njk"),
  componentsCss: read("src/styles/components.css"),
  layoutCss: read("src/styles/layout.css"),
};
const errors = auditStatusComponent(base);
assert.deepEqual(errors, [], `поточний компонент статусу має пройти контракт: ${errors.join(" | ")}`);

const missing = JSON.parse(JSON.stringify(base.stringsUk));
delete missing.status.archived;
assert(auditStatusComponent({ ...base, stringsUk: missing }).some((e) => e.includes("текстової назви")),
  "має відхилити статус без текстової назви");
const colored = base.componentsCss + '\n.status-tag[data-status="active"] { background: var(--accent); }\n';
assert(auditStatusComponent({ ...base, componentsCss: colored }).some((e) => e.includes("покладатися лише на фон")),
  "має відхилити фон як єдиний сигнал");

console.log("✅ status-component drill: 4 локалізовані статуси, текстова назва + допоміжна риска, forced-colors underline.");
