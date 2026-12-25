// Контракт етапу 095: структурні інваріанти деградації.
// Браузерні режими перевіряють a11y-matrix.mjs (7 режимів) і
// degradation-audit.mjs (без CSS / без зображень / без кольорів).

export function auditDegradation({ styles, baseMarkup, htmlPages }) {
  const errors = [];
  const allCss = Object.values(styles).join("\n");
  const core = styles["core.css"] ?? "";

  for (const [feature, pattern] of [
    ["forced-colors", /@media\s*\(forced-colors:\s*active\)/],
    ["prefers-contrast: more", /@media\s*\(prefers-contrast:\s*more\)/],
    ["prefers-reduced-motion: reduce", /@media\s*\(prefers-reduced-motion:\s*reduce\)/],
  ]) {
    if (!pattern.test(allCss)) errors.push(`у CSS відсутній режим ${feature}`);
  }
  if (!/\.entry-body,\s*\.page-body\s*\{\s*overflow-wrap:\s*break-word;/.test(core)) {
    errors.push("core.css: відсутній захист від переповнення довгими URL (.entry-body, .page-body)");
  }
  if (/html\s*,\s*body[^{]*\{[^}]*overflow-x:\s*hidden/.test(allCss)) {
    errors.push("overflow-x: hidden на html/body маскує переповнення замість виправлення");
  }
  const viewport = baseMarkup.match(/<meta\s+name="viewport"\s+content="([^"]*)"/i)?.[1] ?? "";
  if (/maximum-scale|user-scalable\s*=\s*no/i.test(viewport)) {
    errors.push("base.njk: viewport блокує масштабування тексту");
  }

  for (const { path, content } of htmlPages) {
    if (!/<main\b/.test(content)) errors.push(`${path}: відсутній <main>`);
    if (!/<nav\b/.test(content)) errors.push(`${path}: відсутній <nav>`);
    for (const img of content.matchAll(/<img\b[^>]*>/g)) {
      if (!/\balt=/.test(img[0])) errors.push(`${path}: <img> без alt`);
    }
  }
  return errors;
}
