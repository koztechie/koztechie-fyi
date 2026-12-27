// Контракт етапу 098: єдиний базовий HTML-layout.
// base.njk володіє загальною структурою; дочірні шаблони лише розширюють
// блоки й не дублюють doctype/html/head/body/viewport/shell/header/main/footer/nav.

const STRUCTURAL = [
  "<!doctype",
  /<html\b/i,
  /<head\b/i,
  /<body\b/i,
  'name="viewport"',
  'class="site-shell"',
  'class="site-stage"',
  '<main id="main"',
  'class="site-header"',
  'class="site-footer"',
  'class="site-nav"',
];

const REQUIRED_ONCE = [
  ["<!doctype html>", /<!doctype html>/i],
  ["<html lang>", /<html lang="\{\{ lang \| default\("uk"\) \}\}">/],
  ["<meta charset>", /<meta charset="utf-8">/i],
  ["viewport", /<meta name="viewport" content="width=device-width, initial-scale=1">/],
  ["canonical", /<link rel="canonical" href="\{\{ site \+ rawUrl \}\}">/],
  ["site-header", /<header class="site-header">/],
  ["main#main", /<main id="main" class="site-main" tabindex="-1">/],
  ["site-footer", /<footer class="site-footer">/],
];

export function auditBaseLayout(templates, htmlPages) {
  const errors = [];
  const base = templates["base.njk"] ?? "";
  for (const [name, pattern] of REQUIRED_ONCE) {
    if (!pattern.test(base)) errors.push(`base.njk: відсутній обов'язковий елемент ${name}`);
  }
  if ((base.match(/<meta name="viewport"/g) ?? []).length !== 1) errors.push("base.njk: viewport має бути рівно один");
  if (!/{% include "header.njk" %}/.test(base)) errors.push("base.njk: шапка має йти через паршал header.njk");
  if (!/{% include "footer.njk" %}/.test(base)) errors.push("base.njk: підвал має йти через паршал footer.njk");

  const shared = new Set(["base.njk", "header.njk", "footer.njk", "proof.njk", "limitations.njk"]);
  for (const [name, content] of Object.entries(templates)) {
    if (shared.has(name)) continue;
    if (!/\{%\s*extends\s+"base\.njk"\s*%\}/.test(content)) {
      errors.push(`${name}: відсутній extends "base.njk"`);
    }
    for (const marker of STRUCTURAL) {
      const found = typeof marker === "string" ? content.includes(marker) : marker.test(content);
      if (found) errors.push(`${name}: дублює загальну структуру (${marker})`);
    }
  }

  const canonicalInHtml = /<link rel="canonical"/gi;
  for (const { path, content } of htmlPages) {
    for (const [name, pattern] of REQUIRED_ONCE) {
      if (name === "canonical" || name === "<html lang>") continue; // у dist ці значення підставлені, перевіряються окремо
      const count = (content.match(new RegExp(pattern.source, "gi")) ?? []).length;
      if (count !== 1) errors.push(`dist/${path}: ${name} зустрічається ${count} разів (очікується 1)`);
    }
    const langCount = (content.match(/<html lang="(?:uk|en)">/gi) ?? []).length;
    if (langCount !== 1) errors.push(`dist/${path}: <html lang> зустрічається ${langCount} разів (очікується 1)`);
    const canonicalCount = (content.match(canonicalInHtml) ?? []).length;
    const expected = /404\.html$/.test(path) ? 0 : 1; // §17.1: 404 поза canonical/hreflang
    if (canonicalCount !== expected) {
      errors.push(`dist/${path}: canonical зустрічається ${canonicalCount} разів (очікується ${expected})`);
    }
  }
  return errors;
}
