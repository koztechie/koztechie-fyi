#!/usr/bin/env node
// Єдина послідовність QA для Netlify, GitHub Actions і pre-commit.

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const netlify = readFileSync("netlify.toml", "utf8");
if (!netlify.includes('ignore = "exit 0"')) {
  console.error("❌ qa-all: Netlify Git auto-deploy не вимкнений через ignore = \"exit 0\"");
  process.exit(1);
}

const commands = ["check", "facts-sync", "validate", "size", "voice-lint"];
console.log("\n=== QA: active navigation fixture ===");
execFileSync("npm", ["run", "test:active-nav"], { stdio: "inherit" });
console.log("\n=== QA: mobile navigation fixture ===");
execFileSync("npm", ["run", "test:mobile-nav"], { stdio: "inherit" });
console.log("\n=== QA: check-runbook-commands ===");
execFileSync("node", ["scripts/check-runbook-commands.mjs"], { stdio: "inherit" });
console.log("\n=== QA: check-deploy-pin ===");
execFileSync("npm", ["run", "check:deploy-pin"], { stdio: "inherit" });
console.log("\n=== QA: check-dist-inventory ===");
execFileSync("node", ["scripts/check-dist-inventory.mjs"], { stdio: "inherit" });
console.log("\n=== QA: D-01-ext email DNS fixture ===");
execFileSync("npm", ["run", "test:email-dns-gate"], { stdio: "inherit" });
console.log("\n=== QA: voice-lint morphology fixture ===");
execFileSync("npm", ["run", "test:voice-lint"], { stdio: "inherit" });
console.log("\n=== QA: homepage contact hierarchy fixture ===");
execFileSync("npm", ["run", "test:home-contact"], { stdio: "inherit" });

console.log("\n=== QA: homepage contact visual priority fixture ===");
execFileSync("npm", ["run", "test:home-contact-visual"], { stdio: "inherit" });
console.log("\n=== QA: homepage concept fixture ===");
execFileSync("npm", ["run", "test:home-concept"], { stdio: "inherit" });
console.log("\n=== QA: page-budget colophon fixture ===");
execFileSync("npm", ["run", "test:page-budget"], { stdio: "inherit" });
console.log("\n=== QA: composition signature fixture ===");
execFileSync("npm", ["run", "test:composition-signature"], { stdio: "inherit" });
console.log("\n=== QA: decorative punk fixture ===");
execFileSync("npm", ["run", "test:decorative-punk"], { stdio: "inherit" });
console.log("\n=== QA: system fonts fixture ===");
execFileSync("npm", ["run", "test:system-fonts"], { stdio: "inherit" });
console.log("\n=== QA: type scale fixture ===");
execFileSync("npm", ["run", "test:type-scale"], { stdio: "inherit" });
console.log("\n=== QA: space system fixture ===");
execFileSync("npm", ["run", "test:space-system"], { stdio: "inherit" });
console.log("\n=== QA: wordmark fixture ===");
execFileSync("npm", ["run", "test:wordmark"], { stdio: "inherit" });
console.log("\n=== QA: favicon fixture ===");
execFileSync("npm", ["run", "test:favicon"], { stdio: "inherit" });
console.log("\n=== QA: OG template fixture ===");
execFileSync("npm", ["run", "test:og-template"], { stdio: "inherit" });
console.log("\n=== QA: layouts fixture ===");
execFileSync("npm", ["run", "test:layouts"], { stdio: "inherit" });
console.log("\n=== QA: degradation fixture ===");
execFileSync("npm", ["run", "test:degradation"], { stdio: "inherit" });
console.log("\n=== QA: base layout fixture ===");
execFileSync("npm", ["run", "test:base-layout"], { stdio: "inherit" });
console.log("\n=== QA: base styles fixture ===");
execFileSync("npm", ["run", "test:base-styles"], { stdio: "inherit" });
console.log("\n=== QA: layout geometry fixture ===");
execFileSync("npm", ["run", "test:layout-geometry"], { stdio: "inherit" });
console.log("\n=== QA: semantic header fixture ===");
execFileSync("npm", ["run", "test:semantic-header"], { stdio: "inherit" });
console.log("\n=== QA: functional footer fixture ===");
execFileSync("npm", ["run", "test:functional-footer"], { stdio: "inherit" });
console.log("\n=== QA: open index fixture ===");
execFileSync("npm", ["run", "test:open-index"], { stdio: "inherit" });
console.log("\n=== QA: proof fixture ===");
execFileSync("npm", ["run", "test:proof"], { stdio: "inherit" });
console.log("\n=== QA: status component fixture ===");
execFileSync("npm", ["run", "test:status-component"], { stdio: "inherit" });
console.log("\n=== QA: limitations fixture ===");
execFileSync("npm", ["run", "test:limitations"], { stdio: "inherit" });
console.log("\n=== QA: code examples fixture ===");
execFileSync("npm", ["run", "test:code-examples"], { stdio: "inherit" });
console.log("\n=== QA: adaptive tables fixture ===");
execFileSync("npm", ["run", "test:adaptive-tables"], { stdio: "inherit" });
console.log("\n=== QA: print styles fixture ===");
execFileSync("npm", ["run", "test:print-styles"], { stdio: "inherit" });
console.log("\n=== QA: build integration fixture ===");
execFileSync("npm", ["run", "test:build-integration"], { stdio: "inherit" });
console.log("\n=== QA: page experience fixture ===");
execFileSync("npm", ["run", "test:page-experience"], { stdio: "inherit" });
console.log("\n=== QA: facts-sync seeded mismatch fixture ===");
execFileSync("npm", ["run", "test:facts-sync"], { stdio: "inherit" });
console.log("\n=== QA: live-probe provenance and rollback fixture ===");
execFileSync("npm", ["run", "test:live-probe"], { stdio: "inherit" });
for (const command of commands) {
  console.log(`\n=== QA: npm run ${command} ===`);
  execFileSync("npm", ["run", command], { stdio: "inherit" });
}
console.log("\nРЕЗУЛЬТАТ: усі QA-гейти пройдено");
