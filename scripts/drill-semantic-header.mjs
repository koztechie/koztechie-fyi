#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { auditSemanticHeader } from "./semantic-header-contract.mjs";

const template = readFileSync(resolve("src/templates/header.njk"), "utf8");
assert.deepEqual(auditSemanticHeader(template), [], `поточна шапка має пройти контракт: ${auditSemanticHeader(template).join(" | ")}`);

assert(auditSemanticHeader(template + "\n<button class=\"menu-toggle\">Menu</button>").some((e) => e.includes("гамбургера")),
  "має відхилити кнопку меню");
assert(auditSemanticHeader(template.replace('<nav class="site-nav" aria-label="{{ strings.nav.sections_label }}">', '<nav class="site-nav">'))
  .some((e) => e.includes("aria-label")), "має відхилити навігацію без aria-label");
assert(auditSemanticHeader(template.replace('src="/favicon.svg" width="36" height="36" alt=""', 'src="/favicon.svg" width="36" height="36"'))
  .some((e) => e.includes("декоративним")), "має відхилити знак без alt");

console.log("✅ semantic-header drill: логотип, навігація, перемикач мови й відсутність JS-меню перевірені.");
