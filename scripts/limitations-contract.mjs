// Контракт етапу 107: спільний блок обмежень.
// Чотири категорії (відомі недоліки, непідтверджені твердження, експеримент,
// застереження) через один паршал; жодного inline-дублювання <aside> в шаблонах.

const CONSUMERS = ["case.njk", "cemetery-entry.njk", "page.njk", "poetry.njk", "post.njk", "project.njk"];
const CATEGORIES = ["known", "unverified", "experimental", "warning"];

export function auditLimitations({ partial, templates, stringsUk, stringsEn, htmlPages = [] }) {
  const errors = [];
  const require = (ok, message) => { if (!ok) errors.push(message); };

  require(/<aside class="content-warning"\s+role="note">/.test(partial), "limitations.njk: відсутній <aside role=\"note\">");
  require(/content_warning/.test(partial) && /limitations/.test(partial), "limitations.njk: має підтримувати content_warning і limitations");
  for (const kind of CATEGORIES) {
    require(!!stringsUk?.limitations?.[kind] && !!stringsEn?.limitations?.[kind],
      `strings: відсутній локалізований підпис limitations.${kind}`);
  }
  for (const name of CONSUMERS) {
    const content = templates[name] ?? "";
    require(content.includes('{% include "limitations.njk" %}'), `${name}: відсутній include limitations.njk`);
    require(!/<aside class="content-warning"/.test(content), `${name}: залишився inline-блок content-warning`);
  }
  for (const { path, content } of htmlPages) {
    if (/Попередження:|Warning:/.test(content)) {
      require(/<aside class="content-warning" role="note">/.test(content), `dist/${path}: застереження без <aside role="note">`);
    }
  }
  return errors;
}
