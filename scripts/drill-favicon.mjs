#!/usr/bin/env node
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { auditFavicon } from "./favicon-contract.mjs";

const fromDist = (name) => (existsSync(resolve("dist", name)) ? readFileSync(resolve("dist", name)) : undefined);
const files = Object.fromEntries(["favicon.ico", "apple-touch-icon.png", "icon-192.png", "icon-512.png"].map((name) => [name, fromDist(name)]));
const base = {
  svgTemplate: readFileSync(resolve("src/favicon.svg.njk"), "utf8"),
  generator: readFileSync(resolve("scripts/optimize-og.mjs"), "utf8"),
  files,
};

const result = auditFavicon(base);
assert.deepEqual(result.errors, [], `поточний favicon має пройти контракт: ${result.errors.join(" | ")}`);

const no16 = Buffer.from(base.files["favicon.ico"]);
no16[6] = 32; // перший кадр ICO стає 32×32
assert(auditFavicon({ ...base, files: { ...files, "favicon.ico": no16 } }).errors.some((error) => error.includes("16×16")),
  "має відхилити ICO без кадру 16×16");

const padded = { ...files, "icon-512.png": Buffer.concat([files["icon-512.png"], Buffer.alloc(9 * 1024)]) };
assert(auditFavicon({ ...base, files: padded }).errors.some((error) => error.includes("бюджет")),
  "має відхилити перевищення бюджету растрової родини");

const complex = base.generator.replace('r="7" fill="${themeColors["accent-night"]}"', 'r="7" aria-label="X" fill="${themeColors["accent-night"]}"');
assert(auditFavicon({ ...base, generator: complex }).errors.some((error) => error.includes("спрощеним")),
  "має відхилити літери в растровому джерелі");

console.log(`✅ favicon drill: SVG 26 контурів, спрощені растри, ICO 16/32/48, PNG 180/192/512, бюджет ${result.rasterBytes} Б ≤ 8192 Б.`);
