// Контракт етапу 106: компонент статусу з текстовою назвою.
// Колір (ліва риска) — лише допоміжний сигнал; статус ніколи не тримається
// на самому кольорі чи порожній позначці.

const STATUSES = ["active", "experimental", "concept", "archived"];

export function auditStatusComponent({ stringsUk, stringsEn, products, cemeteryTemplate, componentsCss, layoutCss }) {
  const errors = [];
  const require = (ok, message) => { if (!ok) errors.push(message); };

  for (const [lang, data] of [["uk", stringsUk], ["en", stringsEn]]) {
    for (const status of STATUSES) {
      const label = data?.status?.[status];
      require(typeof label === "string" && label.trim().length > 0,
        `strings/${lang}.json: статус «${status}» не має текстової назви`);
    }
  }
  for (const product of products ?? []) {
    if (product.status && !STATUSES.includes(product.status)) {
      errors.push(`products.json: невідомий статус «${product.status}» без локалізованої назви`);
    }
  }
  require(/class="[^"]*status-tag[^"]*"[^>]*data-status="[a-z]+"/.test(cemeteryTemplate),
    "cemetery-entry.njk: статус має мати клас status-tag і data-status");
  require(/status-tag[^>]*>[\s\S]*?strings\.post\.closed_label/.test(cemeteryTemplate),
    "cemetery-entry.njk: статус має містити текстову назву зі словника");

  const tagCss = componentsCss.match(/\.status-tag\s*\{([^}]*)\}/)?.[1] ?? "";
  require(/border-left:/.test(tagCss), "components.css: .status-tag має мати допоміжну ліву риску");
  require(/background:\s*transparent/.test(tagCss), "components.css: колір не може бути єдиним фоном статусу");
  require(!new RegExp(`\\.status-tag\\[data-status="[^"]+"\\]\\s*\\{[^}]*background:`).test(componentsCss),
    "components.css: варіант статусу не може покладатися лише на фон");
  require(/@media\s*\(forced-colors:\s*active\)[\s\S]*?\.status-tag\s*\{[^}]*text-decoration:\s*underline/s.test(layoutCss),
    "layout.css: у forced-colors статус має підкреслення");
  return errors;
}
