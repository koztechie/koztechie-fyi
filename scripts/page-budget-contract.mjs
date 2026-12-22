function textOf(markup = "") {
  return markup.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export function auditPageBudgetColophon(html, lang) {
  const errors = [];
  const expectedHeading = lang === "en" ? "Performance budgets" : "Бюджет ваги сторінок";
  const headings = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)];
  const index = headings.findIndex((match) => textOf(match[1]) === expectedHeading);
  if (index < 0) return [`колофон має містити секцію «${expectedHeading}»`];

  const start = headings[index].index;
  const end = headings[index + 1]?.index ?? html.indexOf("</main>", start);
  const section = textOf(html.slice(start, end < 0 ? undefined : end));
  if (!/50\s*(?:KiB|КіБ)/i.test(section)) {
    errors.push("колофон має називати граничний бюджет 50 KiB");
  }
  if (!/Brotli/i.test(section) || !/\b11\b/.test(section)) {
    errors.push("колофон має вказувати Brotli та якість 11");
  }
  return errors;
}
