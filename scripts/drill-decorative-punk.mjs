#!/usr/bin/env node
import assert from "node:assert/strict";
import { auditDecorativePunk } from "./decorative-punk-contract.mjs";

const clean = [
  { path: "src/styles/core.css", content: ":root{--paper:#eff1ee}.t{color:var(--paper)}" },
  { path: "src/templates/base.njk", content: "<main id=\"main\" tabindex=\"-1\">текст</main>" },
  { path: "static/og/home.svg", content: "<svg><rect width=\"64\" height=\"64\"/></svg>" },
];
assert.deepEqual(auditDecorativePunk(clean), [], "чисті файли мають пройти без помилок");

const violations = [
  ["src/styles/a.css", "@keyframes glitch{from{opacity:0}}", "glitch"],
  ["src/styles/b.css", "background-image:url(\"data:image/svg+xml,feTurbulence-base64\")", "шум"],
  ["src/templates/c.njk", "<div class=\"terminal-frame\">", "terminal"],
  ["static/og/d.svg", "<text>Ⓐ</text>", "символ"],
  ["src/styles/e.css", "transform: rotate(6deg);", "rotate"],
  ["src/styles/f.css", "font-style: oblique;", "oblique"],
  ["src/styles/g.css", "text-shadow: 1px 0 red, -1px 0 blue, 2px 0 green, -2px 0 white;", "text-shadow"],
];
for (const [path, content, needle] of violations) {
  const errors = auditDecorativePunk([{ path, content }]);
  assert(errors.length > 0, `має відхилити: ${path} → ${content}`);
  assert(
    errors.some((error) => error.includes(needle)),
    `очікувався меседж із «${needle}», отримано: ${errors.join(" | ")}`,
  );
}

// rotate дозволений в OG-композиціях поза styles/templates
assert.deepEqual(
  auditDecorativePunk([{ path: "static/og/x.svg", content: "<g transform=\"rotate(12 32 32)\"/>" }]),
  [],
  "rotate в OG-графіці не є порушенням цього контракту",
);

console.log("✅ decorative-punk drill: glitch, шум, псевдотермінали, символіка й хаотична типографіка відхилені; чисті файли проходять.");
