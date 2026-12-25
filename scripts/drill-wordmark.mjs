#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { auditWordmark, auditWordmarkBuild } from "./wordmark-contract.mjs";

const read = (relative) => readFileSync(resolve(relative), "utf8");
const sources = {
  "strings/uk.json": read("src/_data/strings/uk.json"),
  "strings/en.json": read("src/_data/strings/en.json"),
  "header.njk": read("src/templates/header.njk"),
  "base.njk": read("src/templates/base.njk"),
  "site.webmanifest.njk": read("src/site.webmanifest.njk"),
  "print.css": read("src/styles/print.css"),
};
assert.deepEqual(auditWordmark(sources), [], "поточний текстовий логотип має пройти контракт");

const noDot = { ...sources, "strings/uk.json": sources["strings/uk.json"].replace('"name": "koztechie."', '"name": "koztechie"') };
assert(auditWordmark(noDot).some((error) => error.includes("site.name")), "має відхилити ім'я без крапки");
const hardcoded = { ...sources, "header.njk": sources["header.njk"].replace("<span>{{ strings.site.name }}</span>", "<span>koztechie.</span>") };
assert(auditWordmark(hardcoded).some((error) => error.includes("хардкоду")), "має відхилити хардкод у шапці");
const hiddenPrint = { ...sources, "print.css": sources["print.css"] + "\n.site-logo { display: none; }\n" };
assert(auditWordmark(hiddenPrint).some((error) => error.includes("друк")), "має відхилити приховування логотипа в друці");

if (existsSync(resolve("dist/index.html"))) {
  const dist = {
    "index.html": read("dist/index.html"),
    "en/index.html": read("dist/en/index.html"),
    "feed.xml": read("dist/feed.xml"),
    "en/feed.xml": read("dist/en/feed.xml"),
  };
  assert.deepEqual(auditWordmarkBuild(dist), [], "зібрані сторінки й RSS мають містити «koztechie.»");
}

console.log("✅ wordmark drill: «koztechie.» у тексті, RSS, og:site_name, маніфесті та друці; хардкод і приховування відхилені.");
