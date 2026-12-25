#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { auditSpaceSystem } from "./space-system-contract.mjs";

const stylesDir = resolve("src/styles");
const files = readdirSync(stylesDir)
  .filter((name) => name.endsWith(".css"))
  .map((name) => ({ path: `src/styles/${name}`, content: readFileSync(resolve("src/styles", name), "utf8") }));

const errors = auditSpaceSystem(files);
assert.deepEqual(errors, [], `поточна система простору має пройти контракт: ${errors.join(" | ")}`);

const core = files.find((file) => file.path.endsWith("/core.css"));
const layout = files.find((file) => file.path.endsWith("/layout.css"));
const violations = [
  [{ ...core, content: core.content + "\n.x { box-shadow: 0 2px 8px #000; }\n" }, "box-shadow"],
  [{ ...core, content: core.content + "\n.x { border-radius: 4px; }\n" }, "border-radius"],
  [{ ...layout, content: layout.content + "\n.x { padding-left: 1.25rem; }\n" }, "поза шкалою"],
  [{ ...core, content: core.content.replace("--space-block: var(--s8);", "") }, "--space-block"],
  [{ ...layout, content: layout.content.replace(/border-(?:top|bottom)\s*:[^;]+;/g, "") }, "роздільники"],
];
for (const [override, needle] of violations) {
  const result = auditSpaceSystem(files.map((file) => (file.path === override.path ? override : file)));
  assert(result.some((error) => error.includes(needle)), `має відхилити «${needle}»: ${result.join(" | ")}`);
}

console.log("✅ space-system drill: 9 кроків, 5 рольових ритмів, 1px-роздільники, заборона карток і ад-hoc відступів перевірені.");
