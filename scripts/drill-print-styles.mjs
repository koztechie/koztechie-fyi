#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { auditPrintStyles } from "./print-styles-contract.mjs";

const read = (p) => readFileSync(resolve(p), "utf8");
const base = {
  printCss: read("src/styles/print.css"),
  footerTemplate: read("src/templates/footer.njk"),
  baseTemplate: read("src/templates/base.njk"),
  stringsUk: JSON.parse(read("src/_data/strings/uk.json")),
  stringsEn: JSON.parse(read("src/_data/strings/en.json")),
};
const errors = auditPrintStyles(base);
assert.deepEqual(errors, [], `поточні друковані стилі мають пройти контракт: ${errors.join(" | ")}`);

const hideLicense = base.printCss + "\n@media print { .footer-license { display: none; } }\n";
assert(auditPrintStyles({ ...base, printCss: hideLicense }).some((e) => e.includes("не можна приховувати")),
  "має відхилити приховування ліцензії");
const noPagination = base.printCss.replace("  .pagination,\n", "");
assert(auditPrintStyles({ ...base, printCss: noPagination }).some((e) => e.includes("пагінація") || e.includes("pagination")),
  "має відхилити залишену пагінацію при друці");

console.log("✅ print-styles drill: навігація й пагінація приховані; автор, дата, зміст, посилання й ліцензія збережені.");
