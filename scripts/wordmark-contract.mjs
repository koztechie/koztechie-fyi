// Контракт етапу 091: текстовий логотип `koztechie.` як основна ідентифікація
// у звичайному тексті, RSS, og:site_name, маніфесті та друкованій версії.
// Поверхні прев'ю (OG-картки) і favicon несуть домен / графічний знак і
// перевіряються окремо — вони не є текстовим логотипом.

export const WORDMARK = "koztechie.";

export function auditWordmark(sources) {
  const errors = [];
  const need = (name, condition, message) => {
    if (!condition) errors.push(`${name}: ${message}`);
  };

  for (const lang of ["uk", "en"]) {
    const strings = JSON.parse(sources[`strings/${lang}.json`]);
    need(`strings/${lang}.json`, strings.site?.name === WORDMARK, `site.name має бути «${WORDMARK}»`);
    need(`strings/${lang}.json`, (strings.site?.feed_title ?? "").startsWith(WORDMARK), `site.feed_title має починатися з «${WORDMARK}»`);
  }

  const header = sources["header.njk"];
  need("header.njk", /class="site-logo"[^>]*>[\s\S]*?<span>\{\{\s*strings\.site\.name\s*\}\}<\/span>/.test(header),
    "текст логотипа має йти з strings.site.name, без хардкоду");
  need("header.njk", /<img class="site-logo__mark"[^>]*alt="">/.test(header),
    "графічний знак у логотипі має бути декоративним (alt=\"\")");

  need("base.njk", /<meta property="og:site_name" content="\{\{\s*socialStrings\.site\.name\s*\}\}">/.test(sources["base.njk"]),
    "og:site_name має походити зі словника");
  need("site.webmanifest.njk", /"name":\s*"koztechie\."/.test(sources["site.webmanifest.njk"]), `маніфест name має бути «${WORDMARK}»`);
  need("site.webmanifest.njk", /"short_name":\s*"koztechie"/.test(sources["site.webmanifest.njk"]),
    "маніфест short_name лишається короткою формою «koztechie»");

  const print = sources["print.css"].replace(/\/\*[\s\S]*?\*\//g, "");
  const logoRules = [...print.matchAll(/\.site-logo\s*\{([^}]*)\}/g)].map(([, body]) => body);
  need("print.css", /\.site-logo\s*\{/.test(print), "друкована версія має зберігати .site-logo");
  need("print.css", !logoRules.some((body) => /display\s*:\s*none/.test(body)), "друк не може приховувати текстовий логотип");

  return errors;
}

export function auditWordmarkBuild(dist) {
  const errors = [];
  for (const page of ["index.html", "en/index.html"]) {
    const html = dist[page] ?? "";
    if (!/<a class="site-logo"[^>]*>[\s\S]*?<span>koztechie\.<\/span>/.test(html)) {
      errors.push(`dist/${page}: у шапці відсутній текстовий логотип «${WORDMARK}»`);
    }
    if (!/<meta property="og:site_name" content="koztechie\.">/.test(html)) {
      errors.push(`dist/${page}: og:site_name ≠ «${WORDMARK}»`);
    }
  }
  for (const feed of ["feed.xml", "en/feed.xml"]) {
    const channelTitle = (dist[feed] ?? "").match(/<channel>[\s\S]*?<title>([^<]*)<\/title>/)?.[1] ?? "";
    if (!channelTitle.startsWith(WORDMARK)) {
      errors.push(`dist/${feed}: <title> каналу «${channelTitle}» не починається з «${WORDMARK}»`);
    }
  }
  return errors;
}
