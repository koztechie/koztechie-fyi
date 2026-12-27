// Контракт етапу 109: адаптивні таблиці.
// Семантика <th scope="col">, локалізований aria-label області прокрутки,
// tabindex="0" + role="region" для клавіатури, overflow-x: auto без маскування.

export function auditAdaptiveTables({ config, componentsCss, stringsUk, stringsEn, htmlPages = [] }) {
  const errors = [];
  const require = (ok, message) => { if (!ok) errors.push(message); };

  require(/<div class="table-scroll" tabindex="0" role="region" aria-label="Таблиця \(прокрутка\)">/.test(config),
    "eleventy.config.js: table_open має створювати .table-scroll[tabindex=\"0\"][role=\"region\"]");
  require(/aria-label="\$\{strings\.nav\.table_scroll\}"/.test(config),
    "eleventy.config.js: transform має підставляти локалізований table_scroll");
  require(/replaceAll\("<th>",\s*'<th scope="col">'\s*\)/.test(config),
    "eleventy.config.js: заголовки мають отримувати scope=\"col\"");
  for (const [lang, data] of [["uk", stringsUk], ["en", stringsEn]]) {
    require(typeof data?.nav?.table_scroll === "string" && data.nav.table_scroll.length > 0,
      `strings/${lang}.json: відсутній nav.table_scroll`);
  }
  const scrollCss = componentsCss.match(/\.table-scroll\s*\{([^}]*)\}/)?.[1] ?? "";
  const focusCss = componentsCss.match(/\.table-scroll:focus-visible\s*\{([^}]*)\}/)?.[1] ?? "";
  require(/max-width:\s*100%/.test(scrollCss) && /overflow-x:\s*auto/.test(scrollCss),
    "components.css: .table-scroll має max-width: 100% і overflow-x: auto");
  require(/outline:/.test(focusCss), "components.css: .table-scroll:focus-visible має видимий outline");

  for (const { path, content } of htmlPages) {
    const tables = content.match(/<table\b[^>]*>/g) ?? [];
    const regions = [...content.matchAll(/<div\s+class="table-scroll"[^>]*>\s*<table\b/gi)].map(([m]) => m);
    const expected = /(?:^|\/)en\//.test(path) ? stringsEn.nav.table_scroll : stringsUk.nav.table_scroll;
    if (regions.length !== tables.length) {
      errors.push(`dist/${path}: ${tables.length} таблиць і ${regions.length} областей прокрутки (мають збігатися)`);
    }
    for (const region of regions) {
      require(/\btabindex="0"/.test(region) && /\brole="region"/.test(region)
        && region.includes(`aria-label="${expected}"`),
      `dist/${path}: область прокрутки без клавіатурного доступу або з нелокалізованим aria-label («${expected}»)`);
    }
    for (const th of content.matchAll(/<th\b[^>]*>/gi)) {
      require(/scope="col"/.test(th[0]), `dist/${path}: <th> без scope="col"`);
    }
  }
  return errors;
}
