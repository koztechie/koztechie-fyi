#!/usr/bin/env node
// validate-strings.mjs: перевірка паритету словників локалізації (етап 073).
// Збірка МАЄ провалюватися за відсутності обов'язкового ключа в будь-якій мові
// або за порожнього обов'язкового значення — замість непомітно порожнього тексту.
// Виклик: node scripts/validate-strings.mjs (перший крок npm run build).

import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const stringsDir = join(here, "..", "src", "_data", "strings");

// Свідомо порожні значення (не помилка): англійська дата без українського
// суфікса « р.» — порожній рядок й є відповіддю.
const ALLOW_EMPTY = new Set(["en.site.date_suffix"]);

const load = (name) => {
  const p = join(stringsDir, name);
  if (!existsSync(p)) {
    console.error(`❌ strings/${name} не існує`);
    process.exit(1);
  }
  try {
    return JSON.parse(readFileSync(p, "utf8"));
  } catch (err) {
    console.error(`❌ strings/${name}: невалідний JSON — ${err.message}`);
    process.exit(1);
  }
};

// Плаский список ключів: масиви → `key[]`, об'єкти → рекурсія через крапку.
const keysOf = (obj, prefix = "") => {
  const out = [];
  for (const [k, v] of Object.entries(obj || {})) {
    if (Array.isArray(v)) out.push(prefix + k + "[]");
    else if (v && typeof v === "object") out.push(...keysOf(v, prefix + k + "."));
    else out.push(prefix + k);
  }
  return out.sort();
};

const valueOf = (obj, path) =>
  path
    .replace(/\[\]$/, "")
    .split(".")
    .reduce((acc, k) => (acc == null ? acc : acc[k]), obj);

const uk = load("uk.json");
const en = load("en.json");

let errors = 0;
const fail = (msg) => {
  console.error(`❌ ${msg}`);
  errors++;
};

// 1. Парність ключів: кожен ключ є в ОБОХ мовах.
const ku = keysOf(uk);
const ke = keysOf(en);
for (const k of ku) if (!ke.includes(k)) fail(`ключ лише в uk.json: ${k}`);
for (const k of ke) if (!ku.includes(k)) fail(`ключ лише в en.json: ${k}`);

// 2. Обов'язкові значення не порожні (allowlist — свідомо порожні).
for (const [lang, dict, keys] of [["uk", uk, ku], ["en", en, ke]]) {
  for (const k of keys) {
    if (k.endsWith("[]")) continue; // масиви перевіряються на порожнечу нижче
    if (ALLOW_EMPTY.has(`${lang}.${k}`)) continue;
    const v = valueOf(dict, k);
    if (v === "" || v == null) fail(`порожнє значення: ${lang}.${k}`);
    if (Array.isArray(v) && v.length === 0) fail(`порожній масив: ${lang}.${k}`);
  }
}

if (errors > 0) {
  console.error(`РЕЗУЛЬТАТ: помилок ${errors} — збірку зупинено (словники локалізації)`);
  process.exit(1);
}
console.log(`✅ Словники локалізації: парність ${ku.length}/${ke.length} ключів, порожніх обов'язкових значень немає.`);
