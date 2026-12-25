#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { auditDegradation } from "./degradation-contract.mjs";

const stylesDir = resolve("src/styles");
const styles = Object.fromEntries(
  readdirSync(stylesDir).filter((name) => name.endsWith(".css"))
    .map((name) => [name, readFileSync(resolve(stylesDir, name), "utf8")]),
);

function htmlUnder(dir, prefix = "") {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const relative = prefix + entry.name;
    if (entry.isDirectory()) return htmlUnder(resolve(dir, entry.name), `${relative}/`);
    return entry.name.endsWith(".html") ? [{ path: `dist/${relative}`, content: readFileSync(resolve(dir, entry.name), "utf8") }] : [];
  });
}
const base = {
  styles,
  baseMarkup: readFileSync(resolve("src/templates/base.njk"), "utf8"),
  htmlPages: htmlUnder(resolve("dist")),
};

const errors = auditDegradation(base);
assert.deepEqual(errors, [], `поточний стан деградації має пройти контракт: ${errors.join(" | ")}`);

const noBreak = { ...base, styles: { ...styles, "core.css": styles["core.css"].replace(/overflow-wrap:\s*break-word;\s*\}/, "") } };
assert(auditDegradation(noBreak).some((error) => error.includes("переповнення")), "має відхилити втрату захисту від довгих URL");
const masked = { ...base, styles: { ...styles, "core.css": styles["core.css"] + "\nhtml, body { overflow-x: hidden; }\n" } };
assert(auditDegradation(masked).some((error) => error.includes("маскує")), "має відхилити overflow-x: hidden як маскування");
const noAlt = { ...base, htmlPages: [{ path: "dist/probe.html", content: "<main><nav></nav><img src=\"x.png\"></main>" }] };
assert(auditDegradation(noAlt).some((error) => error.includes("без alt")), "має відхилити img без alt");

console.log(`✅ degradation drill: ${base.htmlPages.length} HTML, forced-colors/contrast/motion, вільний zoom, захист 320px, alt і семантика — перевірено.`);
