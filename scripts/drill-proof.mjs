#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { auditProof } from "./proof-contract.mjs";

function mdUnder(dir, prefix = "") {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const rel = prefix + entry.name;
    if (entry.isDirectory()) return mdUnder(resolve(dir, entry.name), `${rel}/`);
    return entry.name.endsWith(".md") ? [{ path: `content/${rel}`, content: readFileSync(resolve(dir, entry.name), "utf8") }] : [];
  });
}
const base = {
  template: readFileSync(resolve("src/templates/proof.njk"), "utf8"),
  componentsCss: readFileSync(resolve("src/styles/components.css"), "utf8"),
  stringsUk: JSON.parse(readFileSync(resolve("src/_data/strings/uk.json"), "utf8")),
  stringsEn: JSON.parse(readFileSync(resolve("src/_data/strings/en.json"), "utf8")),
  contentFiles: mdUnder(resolve("content")),
};
const errors = auditProof(base);
assert.deepEqual(errors, [], `поточний компонент доказу має пройти контракт: ${errors.join(" | ")}`);

assert(auditProof({ ...base, template: base.template.replace("if proof and proof.result", "if proof") })
  .some((e) => e.includes("фактичним")), "має відхилити рендер без результату");
assert(auditProof({ ...base, template: base.template.replaceAll("proof.method", "") })
  .some((e) => e.includes("method")), "має відхилити відсутність методики");
assert(auditProof({ ...base, contentFiles: [{ path: "content/probe.md", content: "<badge color=\"success\">PASS</badge>" }] })
  .some((e) => e.includes("зелена позначка")), "має відхилити green badge без результату");

console.log(`✅ proof drill: 4 поля + результат, ${base.contentFiles.length} публічних файлів без порожніх зелених позначок.`);
