#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { auditFunctionalFooter } from "./functional-footer-contract.mjs";

const base = {
  template: readFileSync(resolve("src/templates/footer.njk"), "utf8"),
  stringsUk: JSON.parse(readFileSync(resolve("src/_data/strings/uk.json"), "utf8")),
  stringsEn: JSON.parse(readFileSync(resolve("src/_data/strings/en.json"), "utf8")),
};
assert.deepEqual(auditFunctionalFooter(base), [], `поточний підвал має пройти контракт: ${auditFunctionalFooter(base).join(" | ")}`);

assert(auditFunctionalFooter({
  ...base,
  template: base.template.replace('{ href: "/poetry/", key: "poetry" }', '{ href: "/poetry/", key: "poetry" },\n      { href: "/blog/", key: "blog" }'),
}).some((e) => e.includes("дублює")), "має відхилити дублювання /blog/ у підвалі");
assert(auditFunctionalFooter({ ...base, template: base.template.replace("strings.footer.source", "Source") })
  .some((e) => e.includes("підпис")), "має відхилити хардкод підпису");
assert(auditFunctionalFooter({ ...base, template: base.template + "\n<form></form>" })
  .some((e) => e.includes("форму")), "має відхилити форму в підвалі");

console.log("✅ functional-footer drill: контакти, RSS, приватність, доступність, колофон, вихідний код; дублі й форми відхилені.");
