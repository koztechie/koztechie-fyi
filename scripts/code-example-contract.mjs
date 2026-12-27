// Контракт етапу 108: шаблони кодових прикладів.
// Копійований текст зберігається, горизонтальна прокрутка + клавіатурний
// доступ через <pre tabindex="0" role="region" aria-label=...>, без JS-підсвічування.

export function auditCodeExamples({ config, componentsCss, stringsUk, stringsEn, htmlPages = [] }) {
  const errors = [];
  const require = (ok, message) => { if (!ok) errors.push(message); };

  require(/replace\(\/\^<pre\/,\s*'<pre tabindex="0"'\s*\)/.test(config),
    "eleventy.config.js: fence має додавати tabindex=\"0\" до <pre>");
  require(/<pre tabindex="0" role="region" aria-label="\$\{strings\.nav\.code_scroll\}"/.test(config),
    "eleventy.config.js: transform scroll-labels має додавати role=\"region\" і локалізований aria-label");
  for (const [lang, data] of [["uk", stringsUk], ["en", stringsEn]]) {
    require(typeof data?.nav?.code_scroll === "string" && data.nav.code_scroll.length > 0,
      `strings/${lang}.json: відсутній nav.code_scroll`);
  }
  const preCss = componentsCss.match(/\.page-body pre,\s*\.entry-body pre\s*\{([^}]*)\}/)?.[1] ?? "";
  require(/overflow-x:\s*auto/.test(preCss), "components.css: <pre> має мати overflow-x: auto");
  require(!/white-space:\s*pre-wrap/.test(preCss), "components.css: pre-wrap ламає копійований текст рядків");
  require(!/highlight(?:\.js|\.min\.js)|prism(?:\.js|\.min\.js)|shiki/i.test(config + componentsCss),
    "не додавати JS-бібліотек підсвічування синтаксису без доведеної потреби");

  for (const { path, content } of htmlPages) {
    const expected = /(?:^|\/)en\//.test(path) ? stringsEn.nav.code_scroll : stringsUk.nav.code_scroll;
    for (const tag of content.matchAll(/<pre\b[^>]*>/g)) {
      const t = tag[0];
      require(/\btabindex="0"/.test(t) && /\brole="region"/.test(t) && t.includes(`aria-label="${expected}"`),
        `dist/${path}: <pre> без клавіатурного доступу або з нелокалізованим aria-label («${expected}»)`);
    }
    require(!/<script[^>]+src="[^"]*(?:highlight|prism|shiki)/i.test(content),
      `dist/${path}: виявлено зовнішню бібліотеку підсвічування`);
  }
  return errors;
}
