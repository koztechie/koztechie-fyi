// Контракт етапу 103: функціональний підвал без дублювання головної навігації.
// Контакти, RSS, приватність, доступність, вихідний код і технічні сторінки.

const HEADER_SECTIONS = ["/projects/", "/practice/", "/blog/", "/manifest/"];

export function auditFunctionalFooter({ template, stringsUk, stringsEn }) {
  const errors = [];
  const require = (ok, message) => { if (!ok) errors.push(message); };

  const nav = template.match(/<nav class="footer-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
  require(/<nav class="footer-nav"\s+aria-label=/.test(template), "підвал має мати <nav class=\"footer-nav\" aria-label=...>");
  for (const path of HEADER_SECTIONS) {
    if (nav.includes(`href: "${path}"`) || nav.includes(`href="${path}"`)) {
      errors.push(`footer.njk: розділ ${path} дублює головну навігацію`);
    }
  }
  for (const [name, pattern, message] of [
    ["контакти", /mailto:/, "відсутній робочий email (mailto:)"],
    ["RSS", /feed\.xml/, "відсутнє посилання на RSS"],
    ["приватність", /strings\.footer\.privacy/, "відсутнє посилання на приватність"],
    ["доступність", '"/accessibility/"', "відсутнє посилання на доступність"],
    ["технічні сторінки", '"/colophon/"', "відсутнє посилання на колофон"],
    ["вихідний код", '<a href="https://github.com/koztechie/koztechie-fyi" rel="me">', "відсутнє посилання на вихідний код із rel=\"me\""],
    ["підпис коду", "strings.footer.source", "підпис вихідного коду має йти зі словника"],
  ]) {
    require(pattern instanceof RegExp ? pattern.test(template) : template.includes(pattern),
      `footer.njk: ${message}`);
  }
  require(!/<form\b|<script\b/i.test(template), "підвал не може містити форму чи JavaScript");
  for (const [lang, data] of [["uk", stringsUk], ["en", stringsEn]]) {
    if (!data?.footer?.source) errors.push(`strings/${lang}.json: відсутній footer.source`);
  }
  return errors;
}
