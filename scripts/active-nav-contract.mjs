// Контракт активного пункту навігації (жовтень/грудень 2026, авторська редакція):
// акцентна риска й вага, без помаранчевої «кнопкової» підсвітки та дужок [ ].

export function auditActiveNav({ template = "", css = "", html = "" }) {
  const errors = [];
  const require = (ok, message) => {
    if (!ok) errors.push(message);
  };

  require(template.includes('aria-current="page"')
    && template.includes('class="site-nav__label"'),
  "шаблон має позначати поточний пункт і виділяти його назву");
  require(/\.site-nav a\[aria-current="page"\]\s*\{[^}]*border-left:\s*3px solid var\(--accent-night\)/s.test(css),
    "активний пункт має мати акцентну риску 3px");
  require(/\.site-nav a\[aria-current="page"\]\s*\{[^}]*(?:font:\s*(?:[0-9]+|var\(--[a-z-]+\))\s+[^;]*var\(--font-ui\)|font-weight:\s*7(?:00|50))/s.test(css),
    "активний пункт має відрізнятися вагою (700/750) у тому ж інтерфейсному стеці");
  require(!/\.site-nav a\[aria-current="page"\]\s+\.site-nav__label\s*\{[^}]*background:\s*var\(--accent-night\)/s.test(css),
    "помаранчева підсвітка активної назви заборонена");
  require(!/\.site-nav a\[aria-current="page"\]\s+\.site-nav__label::(?:before|after)\s*\{[^}]*content:\s*"\s*[\[\]]/s.test(css),
    "квадратні дужки навколо активної назви заборонені");
  require(/@media\s*\(forced-colors:\s*active\)[\s\S]*?\.site-nav a\[aria-current="page"\][^{]*\{[^}]*text-decoration:\s*underline/.test(css),
    "у forced-colors активний пункт має мати підкреслення");

  if (html) {
    const nav = html.match(/<nav\b[^>]*class="site-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
    const current = [...nav.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)]
      .filter(([, attrs]) => /\baria-current="page"/.test(attrs));
    require(current.length === 1, "у розділі має бути рівно один активний пункт");
    if (current.length === 1) {
      require(/class="site-nav__label"/.test(current[0][2]),
        "активний пункт має містити стилізовану назву");
    }
  }
  return errors;
}
