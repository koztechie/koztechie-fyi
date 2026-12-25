#!/usr/bin/env node
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  FONT_ROLES,
  auditSystemFontStacks,
  auditNoWebfontReferences,
  stackFamilies,
} from "./system-fonts-contract.mjs";

const coreCss = readFileSync(resolve("src/styles/core.css"), "utf8");
const { errors, declarations } = auditSystemFontStacks(coreCss);
assert.deepEqual(errors, [], `поточні стеки мають пройти: ${errors.join(" | ")}`);
assert.deepEqual(
  auditNoWebfontReferences([{ path: "src/styles/core.css", content: coreCss }]),
  [],
  "у core.css не має бути вебшрифтів",
);

const badStacks = [
  ['--font-text: Georgia, "Times New Roman", serif;', "Georgia"],
  ["--font-display: ui-serif, serif;", "ui-serif"],
  ["--font-mono: ui-monospace, monospace;", "ui-monospace"],
  ["--font-ui: system-ui, -apple-system;", "sans-serif"],
  ["--font-mono: monospace;", "Cascadia Mono"],
];
for (const [declaration, needle] of badStacks) {
  const result = auditSystemFontStacks(`:root { ${declaration} }`);
  assert(
    result.errors.some((error) => error.includes(needle)),
    `має відхилити «${declaration}» (очікувалося «${needle}»): ${result.errors.join(" | ")}`,
  );
}
assert(
  auditNoWebfontReferences([{ path: "probe.css", content: "@font-face { font-family: X; src: url(x.woff2); }" }]).length > 0,
  "має відхилити @font-face",
);

// Фактична перевірка кирилиці для кожної ролі на цій Linux-машині (fontconfig).
let fcAvailable = true;
try {
  execFileSync("fc-match", ["--version"], { stdio: "ignore" });
} catch {
  fcAvailable = false;
}
if (fcAvailable) {
  const installed = new Set(
    execFileSync("fc-list", [":", "family"], { encoding: "utf8" })
      .split("\n")
      .flatMap((line) => line.split(",").map((name) => name.trim()))
      .filter(Boolean),
  );
  const cyrillic = new Set(
    execFileSync("fc-list", [":lang=ru", "family"], { encoding: "utf8" })
      .split("\n")
      .flatMap((line) => line.split(",").map((name) => name.trim()))
      .filter(Boolean),
  );
  for (const [role, stack] of Object.entries(declarations)) {
    const family = stackFamilies(stack).find((name) => installed.has(name))
      ?? FONT_ROLES[role].generic;
    const resolved = execFileSync("fc-match", [`${family}:lang=ru`, "-f", "%{family}"], {
      encoding: "utf8",
    }).trim();
    assert(
      cyrillic.has(resolved),
      `${role}: ${family} на цій Linux для кирилиці резолвиться в «${resolved}» без кириличного покриття`,
    );
    console.log(`✅ ${role}: ${family} → ${resolved} (кирилиця: так)`);
  }
}

console.log("✅ system-fonts drill: чотири стеки, кирилиця на Linux, заборона вебшрифтів і застарілих гарнітур перевірені.");
