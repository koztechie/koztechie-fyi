// Контракт етапу 101: геометрія layout без перестановки DOM-порядку.
// Grid/Flexbox застосовуються лише для структури; CSS не змінює послідовність
// читання (order, *-reverse, від'ємні grid-позиції заборонені).

export function auditLayoutGeometry({ layoutCss, coreCss, html }) {
  const errors = [];
  const clean = layoutCss.replace(/\/\*[\s\S]*?\*\//g, "");

  for (const [name, pattern, message] of [
    ["order", /\border\s*:\s*-?[1-9]/g, "CSS order переставляє DOM-порядок"],
    ["flex-reverse", /flex-direction\s*:\s*(?:row|column)-reverse/g, "flex-reverse переставляє порядок читання"],
    ["negative grid", /grid-(?:column|row)(?:-start|-end)?\s*:\s*-\d/g, "від'ємна grid-позиція переставляє порядок"],
  ]) {
    for (const match of clean.matchAll(pattern)) {
      const line = clean.slice(0, match.index).split("\n").length;
      errors.push(`layout.css:${line}: ${name} — ${message}`);
    }
  }

  if (!/\.site-shell\s*\{[^}]*display:\s*grid;\s*grid-template-columns:\s*minmax\(13rem,\s*var\(--rail\)\)\s+minmax\(0,\s*1fr\)/s.test(clean)) {
    errors.push("layout.css: .site-shell має бути Grid із гнучкою другою колонкою minmax(0, 1fr)");
  }
  if (!/\.site-header\s*\{[^}]*position:\s*sticky;\s*top:\s*0;/s.test(clean)) {
    errors.push("layout.css: десктопний сайдбар має лишатися sticky");
  }
  if (!/minmax\(0,\s*1fr\)/.test(clean)) {
    errors.push("layout.css: відсутній gutter minmax(0, 1fr) для захисту від переповнення");
  }
  if (!/\.site-header\s*\{[^}]*position:\s*static;\s*height:\s*auto;/s.test(clean)) {
    errors.push("layout.css: на вузькому екрані сайдбар має скидатися на static");
  }
  const withoutMarkSize = clean.replace(/width:\s*2\.25rem\s*;/g, "");
  if (/(?:^|\{\s*)width:\s*\d+(?:\.\d+)?(?:px|rem)\s*;/m.test(withoutMarkSize)) {
    errors.push("layout.css: виявлено фіксовану ширину, що ламає адаптивність");
  }
  if (!/--font-ui/.test(coreCss) || !/--leading/.test(coreCss)) {
    errors.push("core.css: відсутні базові токени геометрії тексту");
  }
  if (html) {
    const order = ["skip-link", "site-header", "site-main", "site-footer"];
    let cursor = -1;
    for (const marker of order) {
      const index = html.indexOf(marker);
      if (index <= cursor) {
        errors.push(`dist/index.html: DOM-порядок порушено на «${marker}»`);
        break;
      }
      cursor = index;
    }
  }
  return errors;
}
