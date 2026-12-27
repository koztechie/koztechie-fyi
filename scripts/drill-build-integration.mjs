#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { auditBuildIntegration } from "./build-integration-contract.mjs";

const read = (p) => readFileSync(resolve(p), "utf8");
const scripts = Object.fromEntries(
  readdirSync(resolve("scripts")).filter((n) => n.endsWith(".mjs")).map((n) => [n, read(`scripts/${n}`)]),
);
function htmlUnder(dir, prefix = "") {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const rel = prefix + entry.name;
    if (entry.isDirectory()) return htmlUnder(resolve(dir, entry.name), `${rel}/`);
    return entry.name.endsWith(".html") ? [{ path: rel, content: read(`dist/${rel}`) }] : [];
  });
}
const base = {
  packageJson: JSON.parse(read("package.json")),
  config: read("eleventy.config.js"),
  scripts,
  htmlPages: htmlUnder(resolve("dist")),
  distStyles: new Set(readdirSync(resolve("dist/styles"))),
};
const errors = auditBuildIntegration(base);
assert.deepEqual(errors, [], `поточний конвеєр має пройти контракт: ${errors.join(" | ")}`);

const wrongOrder = {
  ...base,
  packageJson: { scripts: { build: "eleventy && node scripts/validate-strings.mjs" } },
};
assert(auditBuildIntegration(wrongOrder).some((e) => e.includes("поза порядком")), "має відхилити порушений порядок build");
const competing = {
  ...base,
  scripts: { ...scripts, "check.mjs": scripts["check.mjs"] + '\nwriteFileSync("dist/version.json", "{}");\n' },
};
assert(auditBuildIntegration(competing).some((e) => e.includes("version.json має записувати лише postbuild")),
  "має відхилити паралельного власника version.json");
const activeCss = read("dist/index.html").match(/href="\/styles\/(site\.[a-f0-9]{12}\.css)"/)?.[1];
const missingCss = { ...base, distStyles: new Set([...base.distStyles].filter((n) => n !== activeCss)) };
assert(auditBuildIntegration(missingCss).some((e) => e.includes("активний CSS")), "має відхилити відсутній активний CSS");

console.log(`✅ build-integration drill: 7 кроків, 4 passthrough, єдині власники, ${base.htmlPages.length} HTML з наявними CSS.`);
