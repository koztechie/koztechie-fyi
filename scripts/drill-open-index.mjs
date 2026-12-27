#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { auditOpenIndex } from "./open-index-contract.mjs";

const base = {
  homeTemplate: readFileSync(resolve("src/templates/home.njk"), "utf8"),
  listTemplate: readFileSync(resolve("src/templates/list.njk"), "utf8"),
  htmlPages: [
    ["index.html", "dist/index.html"],
    ["blog/index.html", "dist/blog/index.html"],
    ["cemetery/index.html", "dist/cemetery/index.html"],
  ].map(([path, file]) => ({ path, content: readFileSync(resolve(file), "utf8") })),
};
const errors = auditOpenIndex(base);
assert.deepEqual(errors, [], `поточний відкритий індекс має пройти контракт: ${errors.join(" | ")}`);

const fakeButton = {
  ...base,
  listTemplate: base.listTemplate.replace('<a href="{{ item.url }}">', '<div role="button">'),
};
assert(auditOpenIndex(fakeButton).some((e) => e.includes("кнопки")), "має відхилити імітацію кнопки");
const noNumber = {
  ...base,
  htmlPages: [{ path: "blog/index.html", content: base.htmlPages[1].content.replace(/<span class="index-entry__number">[^<]*<\/span>/, "") }],
};
assert(auditOpenIndex(noNumber).some((e) => e.includes("без серійного номера")), "має відхилити рядок без номера");

console.log(`✅ open-index drill: ${base.htmlPages.length} індекси — <ol>/<li>/<a>, номер і <time>, без імітації кнопок.`);
