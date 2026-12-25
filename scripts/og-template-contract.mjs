// Контракт етапу 093: загальний шаблон Open Graph 1200×630.
// Склад: назва матеріалу, автор, тип запису, мінімальний акцент; без банерної графіки.
// Авторська спецкартка PUBLICATION 01 (point-of-no-return-*.svg, специфікація
// DEMOLITION) явно виключена — нові шаблони перевіряються автоматично.

const SPECIAL_CARDS = new Set(["point-of-no-return-uk.svg", "point-of-no-return-en.svg"]);
const BANNER_MARKERS = /<(?:linearGradient|radialGradient|image|filter|polygon|polyline|pattern)\b|\bopacity=/i;

export function auditOgTemplates(files) {
  const errors = [];
  for (const { path, content } of files) {
    const name = path.split("/").pop();
    if (SPECIAL_CARDS.has(name)) continue;
    const prefix = path;
    const check = (condition, message) => { if (!condition) errors.push(`${prefix}: ${message}`); };

    check(/width="1200"\s+height="630"/.test(content), "очікується полотно 1200×630");
    check(/<rect[^>]*width="1200"[^>]*height="8"/.test(content), "відсутня 8px акцентна смуга");
    check(/<text[^>]*font-size="32"[^>]*>koztechie<\/text>/.test(content), "відсутній автор koztechie у шапці");
    check(/<text[^>]*font-family="monospace"[^>]*font-size="18"/.test(content), "відсутня моно-мітка типу/номера запису");
    check(/<text[^>]*font-size="(?:68|76|82)"[^>]*font-weight="700"[^>]*>[^<]+<\/text>/.test(content),
      "відсутня назва матеріалу (display 68–82px)");
    check(/<text[^>]*font-family="monospace"[^>]*font-size="20"/.test(content), "відсутній моно-підпис");
    check((content.match(/stroke-width="2"/g) ?? []).length >= 2, "очікуються два лінійні роздільники (2px)");
    check(/<path[^>]*stroke-width="5"/.test(content), "відсутній мінімальний акцент (риска 5px)");
    check(content.includes("koztechie.fyi"), "відсутній домен у підвалі");
    check(!BANNER_MARKERS.test(content), "виявлено банерну графіку (градієнт/зображення/фільтр/фігури/opacity)");
    check(!/#(?:[0-9a-f]{3,8})\b/i.test(content), "колір має походити лише з {{THEME_*}}");
  }
  return errors;
}
