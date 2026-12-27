// Контракт етапу 102: семантична шапка без JS-меню й нестандартної клавіатури.
// Мобільна поведінка (.site-nav горизонтальна прокрутка) окремо захищає
// scripts/mobile-nav-contract.mjs; активний пункт — scripts/active-nav-contract.mjs.

export function auditSemanticHeader(template) {
  const errors = [];
  const require = (ok, message) => { if (!ok) errors.push(message); };

  require(/<a\s+class="site-logo"[^>]*aria-label=/.test(template),
    "логотип має бути посиланням із aria-label");
  require(/<img\s+class="site-logo__mark"[^>]*alt=""/.test(template),
    "графічний знак у логотипі має бути декоративним (alt=\"\")");
  require(/<nav\s+class="site-nav"\s+aria-label=/.test(template),
    "розділи мають бути в <nav class=\"site-nav\" aria-label=...>");
  require(/aria-current="page"/.test(template),
    "поточний розділ має бути позначений aria-current=\"page\"");
  require(/<nav\s+class="lang-switch"\s+aria-label=/.test(template),
    "перемикач мови має бути окремим <nav> з aria-label");
  require(/hreflang="uk"\s+lang="uk"|hreflang="en"\s+lang="en"/.test(template),
    "іншомовне посилання має hreflang і lang");
  require(/aria-current="true"\s+lang="(?:uk|en)"/.test(template),
    "поточна мова має мати lang для скрінрідера");

  for (const [marker, message] of [
    ["<button", "шапка не може містити кнопку гамбургера без JS-поведінки"],
    ["aria-expanded", "шапка не може використовувати розгортуване меню (aria-expanded)"],
    ["<details", "шапка не може покладатися на <details> як нестандартне меню"],
    ["<script", "шапка не може містити виконуваний JavaScript"],
  ]) {
    if (template.includes(marker)) errors.push(`header.njk: ${message}`);
  }
  return errors;
}
