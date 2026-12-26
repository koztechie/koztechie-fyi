#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { auditBaseLayout } from "./base-layout-contract.mjs";

const templatesDir = resolve("src/templates");
const templates = Object.fromEntries(
  readdirSync(templatesDir).filter((name) => name.endsWith(".njk"))
    .map((name) => [name, readFileSync(resolve(templatesDir, name), "utf8")]),
);
templates["404.njk"] = readFileSync(resolve("src/404.njk"), "utf8");
templates["en/404.njk"] = readFileSync(resolve("src/en/404.njk"), "utf8");

function htmlUnder(dir, prefix = "") {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const rel = prefix + entry.name;
    if (entry.isDirectory()) return htmlUnder(resolve(dir, entry.name), `${rel}/`);
    return entry.name.endsWith(".html") ? [{ path: rel, content: readFileSync(resolve(dir, entry.name), "utf8") }] : [];
  });
}
const htmlPages = htmlUnder(resolve("dist"));
const errors = auditBaseLayout(templates, htmlPages);
assert.deepEqual(errors, [], `поточна базова структура має пройти контракт: ${errors.join(" | ")}`);

const badChild = { ...templates, "post.njk": templates["post.njk"] + "\n<meta name=\"viewport\" content=\"width=device-width\">\n" };
assert(auditBaseLayout(badChild, htmlPages).some((e) => e.includes("дублює")), "має відхилити дублювання viewport у дочірньому шаблоні");
const noExtends = { ...templates, "page.njk": templates["page.njk"].replace('{% extends "base.njk" %}', "") };
assert(auditBaseLayout(noExtends, htmlPages).some((e) => e.includes("extends")), "має відхилити дочірній шаблон без extends");

console.log(`✅ base-layout drill: ${Object.keys(templates).length} шаблонів, ${htmlPages.length} HTML — структура єдина, дублювань 0.`);
