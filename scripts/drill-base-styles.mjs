#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { auditBaseStyles } from "./base-styles-contract.mjs";

const css = readFileSync(resolve("src/styles/core.css"), "utf8");
assert.deepEqual(auditBaseStyles(css), [], `поточні базові стилі мають пройти контракт: ${auditBaseStyles(css).join(" | ")}`);

const universal = css + "\n* { margin: 0; padding: 0; list-style: none; }\n";
assert(auditBaseStyles(universal).some((e) => e.includes("універсальне скидання")),
  "має відхилити універсальне скидання margin/padding/list-style");

const withoutMark = css.replace(/mark\s*\{[^}]*\}/, "");
assert(auditBaseStyles(withoutMark).some((e) => e.includes("виділення")),
  "має відхилити відсутнє базове правило для mark");

console.log("✅ base-styles drill: 8 ролей тексту визначені, універсальні скидання відхилені.");
