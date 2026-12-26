// Контракт етапу 100: базові стилі для 8 ролей тексту без універсальних скидань.
// Дозволені універсальні правила лише для box-sizing і prefers-reduced-motion;
// margin/padding/list-style/outline знімати через * заборонено.

const ROLE_RULES = [
  ["заголовки", /h1\s*\{[\s\S]*?font-family:\s*var\(--font-display\)/],
  ["абзаци", /\bp\s*,\s*\n?ul[\s\S]*?margin:\s*0 0 var\(--space-item\)/],
  ["списки", /ul,\s*ol\s*\{[^}]*padding-inline-start:/],
  ["цитати", /blockquote\s*\{[^}]*border-inline-start:/],
  ["таблиці", /table\s*\{[^}]*border-collapse:\s*collapse/],
  ["комірки", /th,\s*td\s*\{[^}]*border-bottom:/],
  ["код", /code\s*\{[^}]*font-family:\s*var\(--font-mono\)/],
  ["посилання", /^a\s*\{[\s\S]*?color:\s*var\(--link\)/m],
  ["виділення", /mark\s*\{[^}]*background:\s*var\(--accent-night\)/],
];

export function auditBaseStyles(css) {
  const errors = [];
  clean(css);
  function clean(source) {
    return source.replace(/\/\*[\s\S]*?\*\//g, "");
  }
  const body = clean(css);
  for (const [name, pattern] of ROLE_RULES) {
    if (!pattern.test(body)) errors.push(`core.css: відсутнє базове правило для «${name}»`);
  }
  for (const match of body.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = match[1].trim().replace(/\s+/g, " ");
    const declarations = match[2];
    const isUniversal = selector.split(",").some((part) => /^\*(?:::|$)/.test(part.trim()));
    if (!isUniversal) continue;
    if (/\b(?:margin|padding|list-style|outline|border)\s*:/.test(declarations)) {
      errors.push(`core.css: універсальне скидання в «${selector}» руйнує нативну доступність`);
    }
  }
  return errors;
}
