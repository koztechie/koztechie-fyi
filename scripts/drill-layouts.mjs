#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { auditLayouts } from "./layouts-contract.mjs";

const doc = readFileSync(resolve("docs/layouts-r4.md"), "utf8");
assert.deepEqual(auditLayouts(doc), [], `поточні 8 макетів мають пройти контракт: ${auditLayouts(doc).join(" | ")}`);

const sections = doc.split(/^## /m);
const withoutPoetry = sections.filter((part) => !part.startsWith("6. Поезія (")).join("## ");
assert(auditLayouts(withoutPoetry).some((error) => error.includes("Поезія")), "має відхилити втрату архетипу");

const brokenScheme = doc.replace(/```text\n[\s\S]*?```/, "```text\nH1: назва\n↓ текст\n```");
assert(auditLayouts(brokenScheme).some((error) => error.includes("структурних меж")), "має відхилити схему без меж");

const banner = doc.replace("│ H1: теза про сайт", "│ box-shadow: 0 2px 8px; H1: теза про сайт");
assert(auditLayouts(banner).some((error) => error.includes("картковий/банерний")), "має відхилити банерний прийом у схемі");

console.log("✅ layouts drill: 8 архетипів із власними ASCII-схемами, шаблонами й токенами; банерні прийоми відхилені.");
